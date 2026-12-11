/*
 * TEACHER'S ENGLISH AI – Service worker
 * Nhiệm vụ: lưu sẵn trang, dữ liệu và ảnh vào máy để vẫn dùng được khi mất mạng
 * (phù hợp trường vùng cao, sóng yếu).
 *
 * Khi cập nhật nội dung: tăng số VERSION bên dưới (ví dụ "1.3.1") để mọi máy tải bản mới.
 */
const VERSION = "1.3.0";
const CACHE_PREFIX = "teacher-english-ai-";
const CACHE = CACHE_PREFIX + VERSION;

// Các tệp lõi được lưu ngay lần đầu mở trang.
const CORE_FILES = [
  "./",
  "./index.html",
  "./data.js",
  "./qrcode.js",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
  "./langson-city.jpg",
  "./bac-son.jpg",
  "./tam-thanh.jpg",
  "./phai-ve.jpg"
];

// Không bao giờ lưu: dịch vụ AI và giọng đọc trực tuyến (luôn cần mạng, có thể chứa nội dung riêng).
const NEVER_CACHE_HOSTS = ["generativelanguage.googleapis.com", "translate.google.com"];

// Trang và dữ liệu: ưu tiên bản mới nhất từ mạng, quá thời gian này thì dùng bản đã lưu.
const NETWORK_TIMEOUT_MS = 4000;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) =>
      // Lưu từng tệp riêng lẻ: thiếu một tệp không làm hỏng cả quá trình.
      Promise.allSettled(CORE_FILES.map((url) => cache.add(new Request(url, { cache: "reload" }))))
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k.startsWith(CACHE_PREFIX) && k !== CACHE).map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

function isAppShell(request, url) {
  return request.mode === "navigate" ||
    (url.origin === self.location.origin && /\.(html|js|webmanifest)$/.test(url.pathname)) ||
    (url.origin === self.location.origin && url.pathname.endsWith("/"));
}

async function networkFirst(request) {
  const cache = await caches.open(CACHE);
  const fromNetwork = fetch(request).then((response) => {
    if (response && response.ok) cache.put(request, response.clone());
    return response;
  });
  const timeout = new Promise((resolve) => setTimeout(() => resolve(null), NETWORK_TIMEOUT_MS));
  try {
    const fast = await Promise.race([fromNetwork, timeout]);
    if (fast) return fast;
  } catch (e) { /* mất mạng: dùng bản đã lưu */ }
  const cached = await cache.match(request, { ignoreSearch: true });
  if (cached) return cached;
  if (request.mode === "navigate") {
    const shell = await cache.match("./index.html");
    if (shell) return shell;
  }
  return fromNetwork; // không có bản lưu: chờ mạng (có thể báo lỗi)
}

async function cacheFirst(request) {
  const cache = await caches.open(CACHE);
  const cached = await cache.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  // Lưu cả ảnh/phông chữ từ trang khác (phản hồi "opaque") để dùng khi mất mạng.
  if (response && (response.ok || response.type === "opaque")) cache.put(request, response.clone());
  return response;
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (!/^https?:$/.test(url.protocol)) return;
  if (NEVER_CACHE_HOSTS.includes(url.hostname)) return;
  event.respondWith(isAppShell(request, url) ? networkFirst(request) : cacheFirst(request));
});
