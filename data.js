/*
 * TEACHER'S ENGLISH AI – DỮ LIỆU NỘI DUNG (data.js) – phiên bản 1.3
 *
 * Tệp này chứa toàn bộ nội dung có sẵn của trang. Muốn dùng cho trường hoặc địa phương khác,
 * chỉ cần sửa tệp này, không cần sửa index.html.
 *
 * Một câu mẫu:
 *   { en: "Câu tiếng Anh", ipa: "/phiên âm/", vi: "Nghĩa tiếng Việt", speakEn: "Cách đọc cho giọng máy (tùy chọn)" }
 * Một câu trắc nghiệm:
 *   { q: "Câu hỏi", opts: ["A. ...", "B. ...", "C. ...", "D. ..."], ans: 1 }   // ans: 0 = A, 1 = B, 2 = C, 3 = D
 *
 * Phiên âm IPA theo Từ điển phát âm CMU (Đại học Carnegie Mellon), giọng Anh – Mỹ;
 * tên riêng Việt Nam là cách đọc gần đúng (kèm speakEn để giọng máy đọc dễ nghe hơn).
 *
 * Sau khi sửa: giữ đúng dấu phẩy và dấu ngoặc, rồi tăng VERSION trong sw.js
 * để điện thoại, máy tính đã cài trang nhận bản mới.
 */
"use strict";

// ===== GÓC ẢNH XỨ LẠNG – ảnh (tệp .jpg cùng thư mục), câu giới thiệu, phiên âm, nghĩa =====
const LANGSON_PHOTOS = [
  {
    name: "🏙️ Thành phố Lạng Sơn (Lang Son City)",
    en: "Welcome to Lang Son City, a peaceful mountainous city by the Ky Cung River.",
    speakEn: "Welcome to Lahng Surn City, a peaceful mountainous city by the Kee Koong River.",
    ipa: "/ˈwel.kəm tuː læŋ sɜːn ˈsɪt.i, ə ˈpiːs.fəl ˈmaʊn.tɪ.nəs ˈsɪt.i baɪ ðə kiː kʊŋ ˈrɪv.ər/",
    vi: "Chào mừng đến với Thành phố Lạng Sơn, một thành phố miền núi thanh bình bên dòng sông Kỳ Cùng."
  },
  {
    name: "🌾 Thung lũng Bắc Sơn (Bac Son Valley)",
    en: "Bac Son Valley in Lang Son is famous for its golden rice fields surrounded by green mountains.",
    speakEn: "Bahk Surn Valley in Lahng Surn is famous for its golden rice fields surrounded by green mountains.",
    ipa: "/bæk sɜːn ˈvæl.i ɪn læŋ sɜːn ɪz ˈfeɪ.məs fɔːr ɪts ˈɡoʊl.dən raɪs fiːldz səˈraʊn.dɪd baɪ ɡriːn ˈmaʊn.tɪnz/",
    vi: "Thung lũng Bắc Sơn ở Lạng Sơn nổi tiếng với những cánh đồng lúa chín vàng bao quanh bởi núi non xanh biếc."
  },
  {
    name: "⛰️ Động Tam Thanh (Tam Thanh Cave)",
    en: "Tam Thanh Cave is a famous natural and cultural landmark in Lang Son.",
    speakEn: "Tahm Tahn Cave is a famous natural and cultural landmark in Lahng Surn.",
    ipa: "/tæm tæn keɪv ɪz ə ˈfeɪ.məs ˈnætʃ.rəl ænd ˈkʌl.tʃər.əl ˈlænd.mɑːrk ɪn læŋ sɜːn/",
    vi: "Động Tam Thanh là một danh thắng thiên nhiên và di tích văn hóa nổi tiếng của Lạng Sơn."
  },
  {
    name: "🚩 Cột cờ núi Phai Vệ (Phai Ve Flagpole)",
    en: "Phai Ve Flagpole stands proudly on the mountain top, overlooking Lang Son City.",
    speakEn: "Fai Veh Flagpole stands proudly on the mountain top, overlooking Lahng Surn City.",
    ipa: "/faɪ veɪ ˈflæɡ.poʊl stændz ˈpraʊd.li ɒn ðə ˈmaʊn.tən tɒp, ˌoʊ.vərˈlʊk.ɪŋ læŋ sɜːn ˈsɪt.i/",
    vi: "Cột cờ núi Phai Vệ hiên ngang trên đỉnh núi, nhìn ra toàn cảnh Thành phố Lạng Sơn."
  }
];

// ===== BÀI HÁT LỚP HỌC – chỉ đặt đường dẫn tìm kiếm YouTube, không sao chép video =====
const CLASSROOM_SONGS = [
  { title: "1. Hello! How Are You?", level: "Lớp 1–5", lyrics: "Hello, hello, how are you?\nI'm good! I'm great! I'm wonderful!\nI'm ready for my class today!", vi: "Xin chào, em thế nào? Em ổn! Em tuyệt lắm! Em sẵn sàng cho tiết học hôm nay!", tip: "👋 Vẫy tay khi hát 'Hello', giơ ngón cái khi hát 'I'm great!'.", yt: "https://www.youtube.com/results?search_query=Hello+How+Are+You+song+for+kids" },
  { title: "2. If You're Happy and You Know It", level: "Lớp 1–6", lyrics: "If you're happy and you know it, clap your hands!\nIf you're happy and you know it, stomp your feet!\nIf you're happy and you know it, shout Hooray!", vi: "Nếu em vui, hãy vỗ tay! Hãy giậm chân! Hãy hô to Hooray!", tip: "👏 Vỗ tay 2 nhịp, giậm chân 2 nhịp, giơ 2 tay hô 'Hooray!'.", yt: "https://www.youtube.com/results?search_query=If+You+Are+Happy+And+You+Know+It+kids+song" },
  { title: "3. Head, Shoulders, Knees and Toes", level: "Lớp 1–5", lyrics: "Head, shoulders, knees and toes, knees and toes!\nEyes and ears and mouth and nose!", vi: "Đầu, vai, đầu gối và ngón chân! Mắt, tai, miệng và mũi!", tip: "🤸 Hát chậm vòng 1, tăng tốc dần để HS chạm đúng bộ phận cơ thể.", yt: "https://www.youtube.com/results?search_query=Head+Shoulders+Knees+And+Toes+song+for+kids" },
  { title: "4. Seven Days of the Week", level: "Lớp 1–6", lyrics: "Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday!\nThe days of the week! Let's clap and sing along!", vi: "Thứ Hai đến Chủ Nhật! Các ngày trong tuần!", tip: "📅 Đếm ngón tay từ 1 đến 7 theo từng thứ và vỗ tay theo nhịp.", yt: "https://www.youtube.com/results?search_query=Days+of+the+Week+Song+for+Kids" },
  { title: "5. Clean Up Song", level: "Lớp 1–5", lyrics: "Clean up, clean up, everybody, everywhere!\nClean up, clean up, everybody do your share!", vi: "Dọn dẹp nào mọi người ơi! Cùng cất đồ dùng gọn gàng nhé!", tip: "🧹 Bật khi kết thúc tiết Mỹ thuật hoặc thảo luận nhóm.", yt: "https://www.youtube.com/results?search_query=Clean+Up+Song+for+kids" },
  { title: "6. Bye Bye Goodbye", level: "Lớp 1–9", lyrics: "Bye bye, goodbye! Bye bye, bye bye, goodbye!\nSee you next time!", vi: "Tạm biệt nhé! Hẹn gặp lại các em vào tiết học sau!", tip: "🎒 Cả lớp đứng lên vẫy tay chào thầy/cô trước khi tan học.", yt: "https://www.youtube.com/results?search_query=Bye+Bye+Goodbye+song+for+kids" }
];

// ===== MỸ THUẬT – bảng màu song ngữ =====
const ART_COLORS = [
  { en: "Red", ipa: "/red/", vi: "Đỏ", hex: "#e53935" }, { en: "Blue", ipa: "/bluː/", vi: "Xanh lam", hex: "#1e88e5" },
  { en: "Yellow", ipa: "/ˈjel.oʊ/", vi: "Vàng", hex: "#fdd835" }, { en: "Green", ipa: "/ɡriːn/", vi: "Xanh lục", hex: "#43a047" },
  { en: "Orange", ipa: "/ˈɒr.ɪndʒ/", vi: "Cam", hex: "#fb8c00" }, { en: "Purple", ipa: "/ˈpɜːr.pəl/", vi: "Tím", hex: "#8e24aa" },
  { en: "Pink", ipa: "/pɪŋk/", vi: "Hồng", hex: "#ec407a" }, { en: "Brown", ipa: "/braʊn/", vi: "Nâu", hex: "#6d4c41" },
  { en: "Black", ipa: "/blæk/", vi: "Đen", hex: "#212121" }, { en: "White", ipa: "/waɪt/", vi: "Trắng", hex: "#ffffff" },
  { en: "Gray", ipa: "/ɡreɪ/", vi: "Xám", hex: "#9e9e9e" }, { en: "Sky blue", ipa: "/skaɪ bluː/", vi: "Xanh da trời", hex: "#29b6f6" }
];

// ===== ÂM NHẠC – nhạc cụ song ngữ =====
const MUSIC_INSTRUMENTS = [
  { en: "Piano", ipa: "/piˈæn.oʊ/", vi: "Đàn piano", icon: "🎹" }, { en: "Guitar", ipa: "/ɡɪˈtɑːr/", vi: "Đàn ghi-ta", icon: "🎸" },
  { en: "Violin", ipa: "/ˌvaɪ.əˈlɪn/", vi: "Đàn vi-ô-lông", icon: "🎻" }, { en: "Drum", ipa: "/drʌm/", vi: "Trống", icon: "🥁" },
  { en: "Tambourine", ipa: "/ˌtæm.bəˈriːn/", vi: "Trống lắc tay", icon: "🪘" }, { en: "Recorder", ipa: "/rɪˈkɔːr.dər/", vi: "Sáo recorder", icon: "🪈" },
  { en: "Bamboo flute", ipa: "/bæmˈbuː fluːt/", vi: "Sáo trúc", icon: "🎋" }, { en: "Tinh lute", ipa: "/tɪŋ luːt/", vi: "Đàn Tính (Tày – Nùng)", icon: "🪕" },
  { en: "Monochord", ipa: "/ˈmɒn.ə.kɔːrd/", vi: "Đàn bầu", icon: "🎶" }, { en: "Xylophone", ipa: "/ˈzaɪ.lə.foʊn/", vi: "Đàn mộc cầm / T'rưng", icon: "🎼" }
];

// ===== GIÁO DỤC THỂ CHẤT – môn thể thao và động tác =====
const PE_SPORTS = [
  { en: "Football", ipa: "/ˈfʊt.bɔːl/", vi: "Bóng đá", icon: "⚽" }, { en: "Badminton", ipa: "/ˈbæd.mɪn.tən/", vi: "Cầu lông", icon: "🏸" },
  { en: "Basketball", ipa: "/ˈbæs.kɪt.bɔːl/", vi: "Bóng rổ", icon: "🏀" }, { en: "Volleyball", ipa: "/ˈvɒl.i.bɔːl/", vi: "Bóng chuyền", icon: "🏐" },
  { en: "Table tennis", ipa: "/ˈteɪ.bəl ˈten.ɪs/", vi: "Bóng bàn", icon: "🏓" }, { en: "Swimming", ipa: "/ˈswɪm.ɪŋ/", vi: "Bơi lội", icon: "🏊" },
  { en: "Running", ipa: "/ˈrʌn.ɪŋ/", vi: "Chạy bộ", icon: "🏃" }, { en: "Jump rope", ipa: "/dʒʌmp roʊp/", vi: "Nhảy dây", icon: "🪢" },
  { en: "Push-up", ipa: "/ˈpʊʃ.ʌp/", vi: "Chống đẩy", icon: "💪" }, { en: "Stretching", ipa: "/ˈstretʃ.ɪŋ/", vi: "Giãn cơ / Khởi động", icon: "🤸" }
];

// ===== 10 NHÓM HOẠT ĐỘNG SƯ PHẠM × 3 CẤP LỚP (g12 = Lớp 1–2, g35 = Lớp 3–5, g69 = Lớp 6–9) =====
const ACTIVITIES = {
  "1": {
    "title": "1. Chào hỏi đầu giờ, Xin phép & Câu lệnh thường dùng",
    "g12": [
      {"en": "Hello, class!", "ipa": "/həˈloʊ klæs/", "vi": "Chào cả lớp!"},
      {"en": "Good morning, class!", "ipa": "/ɡʊd ˈmɔːr.nɪŋ klæs/", "vi": "GV: Chào buổi sáng cả lớp!"},
      {"en": "Good morning, teacher!", "ipa": "/ɡʊd ˈmɔːr.nɪŋ ˈtiː.tʃər/", "vi": "HS: Chúng em chào thầy/cô ạ!"},
      {"en": "Good afternoon, class!", "ipa": "/ɡʊd ˌæf.tərˈnuːn klæs/", "vi": "GV: Chào buổi chiều cả lớp!"},
      {"en": "How are you today?", "ipa": "/haʊ ɑːr juː təˈdeɪ/", "vi": "GV: Hôm nay các em thế nào?"},
      {"en": "I'm fine, thank you.", "ipa": "/aɪm faɪn θæŋk juː/", "vi": "HS: Em khỏe ạ, cảm ơn thầy/cô."},
      {"en": "Are you ready?", "ipa": "/ɑːr juː ˈred.i/", "vi": "GV: Các em sẵn sàng chưa?"},
      {"en": "Yes, we are!", "ipa": "/jes wiː ɑːr/", "vi": "HS: Rồi ạ!"},
      {"en": "May I go out, please?", "ipa": "/meɪ aɪ ɡoʊ aʊt pliːz/", "vi": "HS: Em xin phép ra ngoài ạ."},
      {"en": "Yes, you may.", "ipa": "/jes juː meɪ/", "vi": "GV: Được, em đi đi."},
      {"en": "May I come in?", "ipa": "/meɪ aɪ kʌm ɪn/", "vi": "HS: Em xin phép vào lớp ạ."},
      {"en": "Stand up, please!", "ipa": "/stænd ʌp pliːz/", "vi": "Các em đứng lên!"},
      {"en": "Sit down, please!", "ipa": "/sɪt daʊn pliːz/", "vi": "Các em ngồi xuống!"},
      {"en": "Be quiet, please!", "ipa": "/biː ˈkwaɪ.ət pliːz/", "vi": "Các em trật tự nào!"},
      {"en": "Listen carefully!", "ipa": "/ˈlɪs.ən ˈker.fə.li/", "vi": "Hãy lắng nghe nhé!"},
      {"en": "Look at the board!", "ipa": "/lʊk æt ðə bɔːrd/", "vi": "Nhìn lên bảng!"},
      {"en": "Repeat after me!", "ipa": "/rɪˈpiːt ˈæf.tər miː/", "vi": "Nhắc lại theo thầy/cô!"},
      {"en": "Clap your hands!", "ipa": "/klæp jɔːr hændz/", "vi": "Vỗ tay nào!"},
      {"en": "Very good!", "ipa": "/ˈver.i ɡʊd/", "vi": "Rất tốt!"},
      {"en": "Try again!", "ipa": "/traɪ əˈɡen/", "vi": "Thử lại nhé!"}
    ],
    "g35": [
      {"en": "Good morning, class!", "ipa": "/ɡʊd ˈmɔːr.nɪŋ klæs/", "vi": "Chào buổi sáng cả lớp!"},
      {"en": "Good afternoon, class!", "ipa": "/ɡʊd ˌæf.tərˈnuːn klæs/", "vi": "Chào buổi chiều cả lớp!"},
      {"en": "How are you today? Nice to see you!", "ipa": "/haʊ ɑːr juː təˈdeɪ naɪs tuː siː juː/", "vi": "Hôm nay các em thế nào? Rất vui được gặp các em!"},
      {"en": "Are you ready for the lesson? Let's warm up!", "ipa": "/ɑːr juː ˈred.i fɔːr ðə ˈles.ən lets wɔːrm ʌp/", "vi": "Cả lớp đã sẵn sàng cho bài học chưa? Cùng khởi động nhé!"},
      {"en": "May I go to the toilet, please?", "ipa": "/meɪ aɪ ɡoʊ tuː ðə ˈtɔɪ.lət pliːz/", "vi": "HS: Em xin phép đi vệ sinh ạ."},
      {"en": "Sorry, I'm late. May I come in?", "ipa": "/ˈsɑːr.i aɪm leɪt meɪ aɪ kʌm ɪn/", "vi": "HS: Em xin lỗi vì đến muộn. Em vào lớp được không ạ?"},
      {"en": "Take out your books and pencils.", "ipa": "/teɪk aʊt jɔːr bʊks ænd ˈpen.səlz/", "vi": "Các em lấy sách và bút chì ra nhé."},
      {"en": "Raise your hand if you want to answer.", "ipa": "/reɪz jɔːr hænd ɪf juː wɑːnt tuː ˈæn.sər/", "vi": "Em nào muốn trả lời thì giơ tay nhé."},
      {"en": "Who is absent today?", "ipa": "/huː ɪz ˈæb.sənt təˈdeɪ/", "vi": "Hôm nay lớp mình có bạn nào vắng không?"},
      {"en": "Please speak a little louder.", "ipa": "/pliːz spiːk ə ˈlɪt.əl ˈlaʊ.dər/", "vi": "Em nói to hơn một chút nhé."}
    ],
    "g69": [
      {"en": "Good morning, everyone!", "ipa": "/ɡʊd ˈmɔːr.nɪŋ ˈev.ri.wʌn/", "vi": "Chào buổi sáng tất cả các em!"},
      {"en": "Good afternoon, everyone!", "ipa": "/ɡʊd ˌæf.tərˈnuːn ˈev.ri.wʌn/", "vi": "Chào buổi chiều tất cả các em!"},
      {"en": "Let's settle down and get started.", "ipa": "/lets ˈset.əl daʊn ænd ɡet ˈstɑːr.tɪd/", "vi": "Chúng ta ổn định trật tự và bắt đầu tiết học nhé."},
      {"en": "Is anyone absent today, class monitor?", "ipa": "/ɪz ˈen.i.wʌn ˈæb.sənt təˈdeɪ klæs ˈmɑː.nə.tər/", "vi": "Lớp trưởng ơi, hôm nay lớp mình có bạn nào vắng không?"},
      {"en": "Please put your phones away and take out your notebooks.", "ipa": "/pliːz pʊt jɔːr foʊnz əˈweɪ ænd teɪk aʊt jɔːr ˈnoʊt.bʊks/", "vi": "Các em cất điện thoại và lấy vở ra nhé."},
      {"en": "Excuse me, may I leave the room for a moment?", "ipa": "/ɪkˈskjuːs miː meɪ aɪ liːv ðə ruːm fɔːr ə ˈmoʊ.mənt/", "vi": "HS: Thưa thầy/cô, em xin phép ra ngoài một lát ạ."},
      {"en": "Sorry for being late. May I come in?", "ipa": "/ˈsɑːr.i fɔːr ˈbiː.ɪŋ leɪt meɪ aɪ kʌm ɪn/", "vi": "HS: Em xin lỗi vì đến muộn. Em xin phép vào lớp ạ."},
      {"en": "Could you say that again, please?", "ipa": "/kʊd juː seɪ ðæt əˈɡen pliːz/", "vi": "HS: Thầy/cô có thể nói lại được không ạ?"},
      {"en": "Write the date and today's title in your notebooks.", "ipa": "/raɪt ðə deɪt ænd təˈdeɪz ˈtaɪ.təl ɪn jɔːr ˈnoʊt.bʊks/", "vi": "Các em ghi ngày tháng và tên bài hôm nay vào vở."},
      {"en": "If you have any questions, feel free to ask.", "ipa": "/ɪf juː hæv ˈen.i ˈkwes.tʃənz fiːl friː tuː æsk/", "vi": "Nếu có câu hỏi, các em cứ mạnh dạn hỏi nhé."}
    ]
  },
  "2": {
    "title": "2. Kiểm tra bài cũ",
    "g12": [
      {"en": "Who remembers the last lesson?", "ipa": "/huː rɪˈmem.bərz ðə læst ˈles.ən/", "vi": "Ai nhớ bài học trước nào?"},
      {"en": "What is this?", "ipa": "/wʌt ɪz ðɪs/", "vi": "Đây là cái gì?"},
      {"en": "Can you say it again?", "ipa": "/kæn juː seɪ ɪt əˈɡen/", "vi": "Em nói lại được không?"},
      {"en": "Come to the board, please.", "ipa": "/kʌm tuː ðə bɔːrd pliːz/", "vi": "Em lên bảng nhé."},
      {"en": "Show me your homework.", "ipa": "/ʃoʊ miː jɔːr ˈhoʊm.wɜːrk/", "vi": "Cho thầy/cô xem bài về nhà của em nào."},
      {"en": "Well done! Go back to your seat.", "ipa": "/wel dʌn ɡoʊ bæk tuː jɔːr siːt/", "vi": "Giỏi lắm! Em về chỗ nhé."}
    ],
    "g35": [
      {"en": "Let's review what we learned in the previous lesson.", "ipa": "/lets rɪˈvjuː wʌt wiː lɜːrnd ɪn ðə ˈpriː.vi.əs ˈles.ən/", "vi": "Chúng ta cùng ôn lại kiến thức tiết trước nhé."},
      {"en": "Who can tell me what we learned yesterday?", "ipa": "/huː kæn tel miː wʌt wiː lɜːrnd ˈjes.tər.deɪ/", "vi": "Em nào nhắc lại hôm qua chúng ta đã học gì?"},
      {"en": "Please hand in your homework.", "ipa": "/pliːz hænd ɪn jɔːr ˈhoʊm.wɜːrk/", "vi": "Các em nộp bài tập về nhà nhé."},
      {"en": "Can you answer this question without your book?", "ipa": "/kæn juː ˈæn.sər ðɪs ˈkwes.tʃən wɪˈθaʊt jɔːr bʊk/", "vi": "Em có thể trả lời câu này mà không xem sách không?"},
      {"en": "Is your friend's answer right or wrong?", "ipa": "/ɪz jɔːr frendz ˈæn.sər raɪt ɔːr rɔːŋ/", "vi": "Câu trả lời của bạn đúng hay sai?"},
      {"en": "Let's check the answers together.", "ipa": "/lets tʃek ði ˈæn.sərz təˈɡeð.ər/", "vi": "Chúng ta cùng kiểm tra đáp án nhé."}
    ],
    "g69": [
      {"en": "Let's briefly recap the key concepts from our previous session.", "ipa": "/lets ˈbriː.fli ˈriː.kæp ðə kiː ˈkɑːn.septs frʌm ˈaʊ.ər ˈpriː.vi.əs ˈseʃ.ən/", "vi": "Chúng ta hãy tóm tắt nhanh các khái niệm chính tiết trước."},
      {"en": "Could you summarize the main points of the last lesson?", "ipa": "/kʊd juː ˈsʌm.ə.raɪz ðə meɪn pɔɪnts ʌv ðə læst ˈles.ən/", "vi": "Em hãy tóm tắt các ý chính của bài trước."},
      {"en": "Who would like to come to the board and solve this problem?", "ipa": "/huː wʊd laɪk tuː kʌm tuː ðə bɔːrd ænd sɑːlv ðɪs ˈprɑː.bləm/", "vi": "Em nào xung phong lên bảng giải bài này?"},
      {"en": "Explain your answer in your own words.", "ipa": "/ɪkˈspleɪn jɔːr ˈæn.sər ɪn jɔːr oʊn wɜːrdz/", "vi": "Hãy giải thích câu trả lời bằng lời của em."},
      {"en": "Do you agree with your classmate? Why or why not?", "ipa": "/duː juː əˈɡriː wɪð jɔːr ˈklæs.meɪt waɪ ɔːr waɪ nɑːt/", "vi": "Em có đồng ý với bạn không? Vì sao?"},
      {"en": "Exchange notebooks and check each other's homework.", "ipa": "/ɪksˈtʃeɪndʒ ˈnoʊt.bʊks ænd tʃek iːtʃ ˈʌð.ərz ˈhoʊm.wɜːrk/", "vi": "Các em đổi vở và kiểm tra bài về nhà cho nhau."}
    ]
  },
  "3": {
    "title": "3. Giới thiệu bài mới",
    "g12": [
      {"en": "Today we will learn a new lesson!", "ipa": "/təˈdeɪ wiː wɪl lɜːrn ə nuː ˈles.ən/", "vi": "Hôm nay chúng ta học một bài mới nhé!"},
      {"en": "Look at this picture.", "ipa": "/lʊk æt ðɪs ˈpɪk.tʃər/", "vi": "Các em nhìn bức tranh này."},
      {"en": "What can you see?", "ipa": "/wʌt kæn juː siː/", "vi": "Các em nhìn thấy gì?"},
      {"en": "Let's sing a song first!", "ipa": "/lets sɪŋ ə sɔːŋ fɜːrst/", "vi": "Chúng ta cùng hát một bài trước nhé!"},
      {"en": "Open your books, please.", "ipa": "/ˈoʊ.pən jɔːr bʊks pliːz/", "vi": "Các em mở sách ra nhé."},
      {"en": "Let's start!", "ipa": "/lets stɑːrt/", "vi": "Chúng ta bắt đầu nào!"}
    ],
    "g35": [
      {"en": "Please open your textbooks to today's lesson.", "ipa": "/pliːz ˈoʊ.pən jɔːr ˈtekst.bʊks tuː təˈdeɪz ˈles.ən/", "vi": "Các em mở sách giáo khoa đến bài học hôm nay nhé."},
      {"en": "Open your books to page twenty.", "ipa": "/ˈoʊ.pən jɔːr bʊks tuː peɪdʒ ˈtwen.ti/", "vi": "Các em mở sách trang 20."},
      {"en": "Today's lesson is about animals.", "ipa": "/təˈdeɪz ˈles.ən ɪz əˈbaʊt ˈæn.ə.məlz/", "vi": "Bài học hôm nay nói về các loài vật."},
      {"en": "Look at the title on the board.", "ipa": "/lʊk æt ðə ˈtaɪ.təl ɑːn ðə bɔːrd/", "vi": "Các em nhìn tên bài trên bảng."},
      {"en": "What do you think we will learn today?", "ipa": "/wʌt duː juː θɪŋk wiː wɪl lɜːrn təˈdeɪ/", "vi": "Các em đoán xem hôm nay chúng ta sẽ học gì?"},
      {"en": "Let's watch a short video.", "ipa": "/lets wɑːtʃ ə ʃɔːrt ˈvɪd.i.oʊ/", "vi": "Chúng ta cùng xem một đoạn video ngắn nhé."}
    ],
    "g69": [
      {"en": "In today's lesson, we are going to explore a new topic.", "ipa": "/ɪn təˈdeɪz ˈles.ən wiː ɑːr ˈɡoʊ.ɪŋ tuː ɪkˈsplɔːr ə nuː ˈtɑː.pɪk/", "vi": "Trong bài học hôm nay, chúng ta sẽ khám phá một chủ đề mới."},
      {"en": "By the end of this lesson, you will be able to explain the main idea.", "ipa": "/baɪ ði end ʌv ðɪs ˈles.ən juː wɪl biː ˈeɪ.bəl tuː ɪkˈspleɪn ðə meɪn aɪˈdiː.ə/", "vi": "Cuối bài học này, các em sẽ giải thích được ý chính."},
      {"en": "Let's start with a question: what do you already know about this topic?", "ipa": "/lets stɑːrt wɪð ə ˈkwes.tʃən wʌt duː juː ɔːlˈred.i noʊ əˈbaʊt ðɪs ˈtɑː.pɪk/", "vi": "Chúng ta bắt đầu bằng một câu hỏi: các em đã biết gì về chủ đề này?"},
      {"en": "Look at the slide and write down the title of the lesson.", "ipa": "/lʊk æt ðə slaɪd ænd raɪt daʊn ðə ˈtaɪ.təl ʌv ðə ˈles.ən/", "vi": "Các em xem trang chiếu và ghi tên bài học vào vở."},
      {"en": "This lesson connects to what we studied last week.", "ipa": "/ðɪs ˈles.ən kəˈnekts tuː wʌt wiː ˈstʌd.id læst wiːk/", "vi": "Bài này có liên hệ với nội dung chúng ta đã học tuần trước."},
      {"en": "Watch this short clip and think about the question.", "ipa": "/wɑːtʃ ðɪs ʃɔːrt klɪp ænd θɪŋk əˈbaʊt ðə ˈkwes.tʃən/", "vi": "Các em xem đoạn phim ngắn này và suy nghĩ về câu hỏi nhé."}
    ]
  },
  "4": {
    "title": "4. Giao nhiệm vụ & Thảo luận nhóm",
    "g12": [
      {"en": "Work with your friend!", "ipa": "/wɜːrk wɪð jɔːr frend/", "vi": "Làm việc cùng bạn bên cạnh nhé!"},
      {"en": "Make a circle.", "ipa": "/meɪk ə ˈsɜːr.kəl/", "vi": "Các em xếp thành vòng tròn."},
      {"en": "Work in pairs.", "ipa": "/wɜːrk ɪn perz/", "vi": "Các em làm việc theo cặp."},
      {"en": "Take turns, please.", "ipa": "/teɪk tɜːrnz pliːz/", "vi": "Các em lần lượt từng bạn nhé."},
      {"en": "Help your friend.", "ipa": "/help jɔːr frend/", "vi": "Giúp đỡ bạn nhé."},
      {"en": "Share with your group.", "ipa": "/ʃer wɪð jɔːr ɡruːp/", "vi": "Chia sẻ với nhóm của em nhé."}
    ],
    "g35": [
      {"en": "Work in groups and complete the worksheet.", "ipa": "/wɜːrk ɪn ɡruːps ænd kəmˈpliːt ðə ˈwɜːrk.ʃiːt/", "vi": "Các em làm việc theo nhóm và hoàn thành phiếu học tập."},
      {"en": "Get into groups of four.", "ipa": "/ɡet ˈɪn.tuː ɡruːps ʌv fɔːr/", "vi": "Các em chia thành nhóm 4 bạn."},
      {"en": "Each group has ten minutes.", "ipa": "/iːtʃ ɡruːp hæz ten ˈmɪn.əts/", "vi": "Mỗi nhóm có 10 phút."},
      {"en": "Choose a group leader and a secretary.", "ipa": "/tʃuːz ə ɡruːp ˈliː.dər ænd ə ˈsek.rə.ter.i/", "vi": "Các em chọn nhóm trưởng và thư ký."},
      {"en": "Discuss the question with your group.", "ipa": "/dɪˈskʌs ðə ˈkwes.tʃən wɪð jɔːr ɡruːp/", "vi": "Thảo luận câu hỏi cùng nhóm của em."},
      {"en": "Which group wants to present first?", "ipa": "/wɪtʃ ɡruːp wɑːnts tuː prɪˈzent fɜːrst/", "vi": "Nhóm nào muốn trình bày trước?"}
    ],
    "g69": [
      {"en": "Collaborate in your teams and prepare a short presentation.", "ipa": "/kəˈlæb.ə.reɪt ɪn jɔːr tiːmz ænd prɪˈper ə ʃɔːrt ˌprez.ənˈteɪ.ʃən/", "vi": "Hãy hợp tác theo nhóm và chuẩn bị bài trình bày ngắn."},
      {"en": "Each member should have a clear role in the group.", "ipa": "/iːtʃ ˈmem.bər ʃʊd hæv ə klɪr roʊl ɪn ðə ɡruːp/", "vi": "Mỗi thành viên cần có nhiệm vụ rõ ràng trong nhóm."},
      {"en": "You have fifteen minutes to discuss and write your answers on the poster.", "ipa": "/juː hæv fɪfˈtiːn ˈmɪn.əts tuː dɪˈskʌs ænd raɪt jɔːr ˈæn.sərz ɑːn ðə ˈpoʊ.stər/", "vi": "Các em có 15 phút để thảo luận và ghi câu trả lời lên giấy khổ lớn."},
      {"en": "Listen to different opinions before you make a decision.", "ipa": "/ˈlɪs.ən tuː ˈdɪf.rənt əˈpɪn.jənz bɪˈfɔːr juː meɪk ə dɪˈsɪʒ.ən/", "vi": "Hãy lắng nghe các ý kiến khác nhau trước khi quyết định."},
      {"en": "The group leader will report the results to the class.", "ipa": "/ðə ɡruːp ˈliː.dər wɪl rɪˈpɔːrt ðə rɪˈzʌlts tuː ðə klæs/", "vi": "Nhóm trưởng sẽ báo cáo kết quả trước lớp."},
      {"en": "Other groups, please listen and give comments.", "ipa": "/ˈʌð.ər ɡruːps pliːz ˈlɪs.ən ænd ɡɪv ˈkɑː.ments/", "vi": "Các nhóm khác lắng nghe và nhận xét nhé."}
    ]
  },
  "5": {
    "title": "5. Thực hành & Luyện tập",
    "g12": [
      {"en": "Try it by yourself!", "ipa": "/traɪ ɪt baɪ jɔːrˈself/", "vi": "Tự làm thử nhé!"},
      {"en": "Point to the picture.", "ipa": "/pɔɪnt tuː ðə ˈpɪk.tʃər/", "vi": "Chỉ vào bức tranh."},
      {"en": "Draw a circle.", "ipa": "/drɔː ə ˈsɜːr.kəl/", "vi": "Vẽ một hình tròn."},
      {"en": "Count from one to ten.", "ipa": "/kaʊnt frʌm wʌn tuː ten/", "vi": "Đếm từ 1 đến 10."},
      {"en": "Say it with me!", "ipa": "/seɪ ɪt wɪð miː/", "vi": "Nói cùng thầy/cô nào!"},
      {"en": "Show me your work.", "ipa": "/ʃoʊ miː jɔːr wɜːrk/", "vi": "Cho thầy/cô xem bài làm của em."}
    ],
    "g35": [
      {"en": "Now, let's practice the exercises in your textbook.", "ipa": "/naʊ lets ˈpræk.təs ði ˈek.sər.saɪ.zəz ɪn jɔːr ˈtekst.bʊk/", "vi": "Bây giờ chúng ta cùng thực hành các bài tập nhé."},
      {"en": "Do exercise one on your own.", "ipa": "/duː ˈek.sər.saɪz wʌn ɑːn jɔːr oʊn/", "vi": "Các em tự làm bài tập 1."},
      {"en": "Fill in the blanks with the correct words.", "ipa": "/fɪl ɪn ðə blæŋks wɪð ðə kəˈrekt wɜːrdz/", "vi": "Điền từ đúng vào chỗ trống."},
      {"en": "Match the words with the pictures.", "ipa": "/mætʃ ðə wɜːrdz wɪð ðə ˈpɪk.tʃərz/", "vi": "Nối từ với tranh."},
      {"en": "Underline the key words in the question.", "ipa": "/ˈʌn.dər.laɪn ðə kiː wɜːrdz ɪn ðə ˈkwes.tʃən/", "vi": "Gạch chân từ khóa trong câu hỏi."},
      {"en": "Check your answers with your partner.", "ipa": "/tʃek jɔːr ˈæn.sərz wɪð jɔːr ˈpɑːrt.nər/", "vi": "Kiểm tra đáp án với bạn cùng bàn."}
    ],
    "g69": [
      {"en": "Apply what we just learned to solve this problem.", "ipa": "/əˈplaɪ wʌt wiː dʒʌst lɜːrnd tuː sɑːlv ðɪs ˈprɑː.bləm/", "vi": "Hãy vận dụng kiến thức vừa học để giải quyết vấn đề này."},
      {"en": "Complete the exercises on page thirty-five.", "ipa": "/kəmˈpliːt ði ˈek.sər.saɪ.zəz ɑːn peɪdʒ ˈθɜːr.ti faɪv/", "vi": "Các em hoàn thành bài tập ở trang 35."},
      {"en": "Show your work step by step.", "ipa": "/ʃoʊ jɔːr wɜːrk step baɪ step/", "vi": "Trình bày bài làm từng bước nhé."},
      {"en": "Compare your results and find the mistakes.", "ipa": "/kəmˈper jɔːr rɪˈzʌlts ænd faɪnd ðə mɪˈsteɪks/", "vi": "So sánh kết quả và tìm lỗi sai."},
      {"en": "If you finish early, try the challenge question.", "ipa": "/ɪf juː ˈfɪn.ɪʃ ˈɜːr.li traɪ ðə ˈtʃæl.əndʒ ˈkwes.tʃən/", "vi": "Em nào làm xong sớm thì thử câu hỏi nâng cao nhé."},
      {"en": "You have five minutes left.", "ipa": "/juː hæv faɪv ˈmɪn.əts left/", "vi": "Các em còn 5 phút."}
    ]
  },
  "6": {
    "title": "6. Khen ngợi & Động viên",
    "g12": [
      {"en": "Good job! High five!", "ipa": "/ɡʊd dʒɑːb haɪ faɪv/", "vi": "Làm tốt lắm! Đập tay nào!"},
      {"en": "Excellent!", "ipa": "/ˈek.sə.lənt/", "vi": "Xuất sắc!"},
      {"en": "Well done!", "ipa": "/wel dʌn/", "vi": "Làm tốt lắm!"},
      {"en": "You are a star!", "ipa": "/juː ɑːr ə stɑːr/", "vi": "Em là ngôi sao của lớp!"},
      {"en": "Don't worry. Try again!", "ipa": "/doʊnt ˈwɜːr.i traɪ əˈɡen/", "vi": "Đừng lo. Thử lại nhé!"},
      {"en": "Let's clap for your friend!", "ipa": "/lets klæp fɔːr jɔːr frend/", "vi": "Cả lớp vỗ tay cho bạn nào!"}
    ],
    "g35": [
      {"en": "Excellent answer! Let's give a big hand!", "ipa": "/ˈek.sə.lənt ˈæn.sər lets ɡɪv ə bɪɡ hænd/", "vi": "Câu trả lời xuất sắc! Cả lớp vỗ tay khen bạn nào!"},
      {"en": "Great work! You are getting better every day.", "ipa": "/ɡreɪt wɜːrk juː ɑːr ˈɡet.ɪŋ ˈbet.ər ˈev.ri deɪ/", "vi": "Làm tốt lắm! Em tiến bộ hơn mỗi ngày."},
      {"en": "Nice try! You are almost there.", "ipa": "/naɪs traɪ juː ɑːr ˈɔːl.moʊst ðer/", "vi": "Cố gắng tốt lắm! Em gần đúng rồi."},
      {"en": "I like your idea very much.", "ipa": "/aɪ laɪk jɔːr aɪˈdiː.ə ˈver.i mʌtʃ/", "vi": "Thầy/cô rất thích ý tưởng của em."},
      {"en": "Your handwriting is very neat.", "ipa": "/jɔːr ˈhæn.draɪ.tɪŋ ɪz ˈver.i niːt/", "vi": "Chữ viết của em rất đẹp."},
      {"en": "Mistakes help us learn. Keep going!", "ipa": "/mɪˈsteɪks help ʌs lɜːrn kiːp ˈɡoʊ.ɪŋ/", "vi": "Sai là để học. Cố lên em nhé!"}
    ],
    "g69": [
      {"en": "That is a very insightful explanation. Well done!", "ipa": "/ðæt ɪz ə ˈver.i ˈɪn.saɪt.fəl ˌek.spləˈneɪ.ʃən wel dʌn/", "vi": "Đó là một lời giải thích rất sâu sắc. Làm tốt lắm!"},
      {"en": "You have made great progress this term.", "ipa": "/juː hæv meɪd ɡreɪt ˈprɑː.ɡres ðɪs tɜːrm/", "vi": "Em đã tiến bộ rất nhiều trong học kỳ này."},
      {"en": "That's a creative solution. Can you explain how you got it?", "ipa": "/ðæts ə kriˈeɪ.tɪv səˈluː.ʃən kæn juː ɪkˈspleɪn haʊ juː ɡɑːt ɪt/", "vi": "Đó là cách giải sáng tạo. Em giải thích cách em làm được không?"},
      {"en": "Thank you for sharing your opinion with the class.", "ipa": "/θæŋk juː fɔːr ˈʃer.ɪŋ jɔːr əˈpɪn.jən wɪð ðə klæs/", "vi": "Cảm ơn em đã chia sẻ ý kiến với cả lớp."},
      {"en": "Your group worked really well together.", "ipa": "/jɔːr ɡruːp wɜːrkt ˈriː.li wel təˈɡeð.ər/", "vi": "Nhóm của các em đã phối hợp rất tốt."},
      {"en": "Don't give up. You can do it!", "ipa": "/doʊnt ɡɪv ʌp juː kæn duː ɪt/", "vi": "Đừng bỏ cuộc. Em làm được mà!"}
    ]
  },
  "7": {
    "title": "7. Quản lý kỷ luật lớp học",
    "g12": [
      {"en": "Be quiet, please!", "ipa": "/biː ˈkwaɪ.ət pliːz/", "vi": "Giữ trật tự nào cả lớp!"},
      {"en": "Eyes on me!", "ipa": "/aɪz ɑːn miː/", "vi": "Các em nhìn lên thầy/cô nào!"},
      {"en": "Sit nicely, please.", "ipa": "/sɪt ˈnaɪ.sli pliːz/", "vi": "Các em ngồi ngay ngắn nhé."},
      {"en": "Put up your hand, please.", "ipa": "/pʊt ʌp jɔːr hænd pliːz/", "vi": "Các em giơ tay xin phát biểu nhé."},
      {"en": "Don't run in the classroom.", "ipa": "/doʊnt rʌn ɪn ðə ˈklæs.ruːm/", "vi": "Không chạy trong lớp nhé."},
      {"en": "Stop talking, please.", "ipa": "/stɑːp ˈtɔː.kɪŋ pliːz/", "vi": "Các em dừng nói chuyện nhé."}
    ],
    "g35": [
      {"en": "Pay attention, please. Listen to your classmate.", "ipa": "/peɪ əˈten.ʃən pliːz ˈlɪs.ən tuː jɔːr ˈklæs.meɪt/", "vi": "Chú ý nào các em. Hãy lắng nghe bạn phát biểu."},
      {"en": "Please wait for your turn.", "ipa": "/pliːz weɪt fɔːr jɔːr tɜːrn/", "vi": "Các em chờ đến lượt mình nhé."},
      {"en": "Put your hand up before you speak.", "ipa": "/pʊt jɔːr hænd ʌp bɪˈfɔːr juː spiːk/", "vi": "Giơ tay trước khi phát biểu."},
      {"en": "Please keep your desk clean and tidy.", "ipa": "/pliːz kiːp jɔːr desk kliːn ænd ˈtaɪ.di/", "vi": "Giữ bàn học sạch sẽ, gọn gàng nhé."},
      {"en": "Let's lower our voices, please.", "ipa": "/lets ˈloʊ.ər ˈaʊ.ər ˈvɔɪ.səz pliːz/", "vi": "Các em nói nhỏ lại nhé."},
      {"en": "Remember our class rules.", "ipa": "/rɪˈmem.bər ˈaʊ.ər klæs ruːlz/", "vi": "Hãy nhớ nội quy lớp mình nhé."}
    ],
    "g69": [
      {"en": "Could I have everyone's attention at the front, please?", "ipa": "/kʊd aɪ hæv ˈev.ri.wʌnz əˈten.ʃən æt ðə frʌnt pliːz/", "vi": "Cả lớp vui lòng hướng sự chú ý lên phía trên bảng nhé."},
      {"en": "Please respect others when they are speaking.", "ipa": "/pliːz rɪˈspekt ˈʌð.ərz wen ðeɪ ɑːr ˈspiː.kɪŋ/", "vi": "Hãy tôn trọng người khác khi họ đang phát biểu."},
      {"en": "Phones should be switched off during the lesson.", "ipa": "/foʊnz ʃʊd biː swɪtʃt ɔːf ˈdʊr.ɪŋ ðə ˈles.ən/", "vi": "Điện thoại phải tắt trong giờ học."},
      {"en": "Let's keep the noise down so everyone can concentrate.", "ipa": "/lets kiːp ðə nɔɪz daʊn soʊ ˈev.ri.wʌn kæn ˈkɑːn.sən.treɪt/", "vi": "Chúng ta giữ yên lặng để mọi người tập trung."},
      {"en": "Please stay on task and finish your work.", "ipa": "/pliːz steɪ ɑːn tæsk ænd ˈfɪn.ɪʃ jɔːr wɜːrk/", "vi": "Hãy tập trung làm đúng nhiệm vụ và hoàn thành bài."},
      {"en": "Let's agree on our group rules before we start.", "ipa": "/lets əˈɡriː ɑːn ˈaʊ.ər ɡruːp ruːlz bɪˈfɔːr wiː stɑːrt/", "vi": "Chúng ta thống nhất nội quy nhóm trước khi bắt đầu."}
    ]
  },
  "8": {
    "title": "8. Chuyển tiếp hoạt động",
    "g12": [
      {"en": "Time is up! Stop now.", "ipa": "/taɪm ɪz ʌp stɑːp naʊ/", "vi": "Hết giờ rồi! Dừng tay nào."},
      {"en": "Put your pencils down.", "ipa": "/pʊt jɔːr ˈpen.səlz daʊn/", "vi": "Đặt bút chì xuống nào."},
      {"en": "Close your books.", "ipa": "/kloʊz jɔːr bʊks/", "vi": "Gấp sách lại."},
      {"en": "Come to the front, please.", "ipa": "/kʌm tuː ðə frʌnt pliːz/", "vi": "Các em lên phía trước nhé."},
      {"en": "Go back to your seats.", "ipa": "/ɡoʊ bæk tuː jɔːr siːts/", "vi": "Các em về chỗ ngồi."},
      {"en": "Now, let's play!", "ipa": "/naʊ lets pleɪ/", "vi": "Bây giờ chúng ta cùng chơi nào!"}
    ],
    "g35": [
      {"en": "Great! Now let's move on to the next activity.", "ipa": "/ɡreɪt naʊ lets muːv ɑːn tuː ðə nekst ækˈtɪv.ə.ti/", "vi": "Tuyệt vời! Bây giờ chúng ta chuyển sang hoạt động tiếp theo."},
      {"en": "Please finish your sentence and put your pen down.", "ipa": "/pliːz ˈfɪn.ɪʃ jɔːr ˈsen.təns ænd pʊt jɔːr pen daʊn/", "vi": "Các em viết nốt câu rồi đặt bút xuống nhé."},
      {"en": "Pass your papers to the front.", "ipa": "/pæs jɔːr ˈpeɪ.pərz tuː ðə frʌnt/", "vi": "Chuyển bài lên phía trên."},
      {"en": "Let's go to page twelve.", "ipa": "/lets ɡoʊ tuː peɪdʒ twelv/", "vi": "Chúng ta chuyển sang trang 12."},
      {"en": "Turn your chairs back to the board.", "ipa": "/tɜːrn jɔːr tʃerz bæk tuː ðə bɔːrd/", "vi": "Quay ghế về phía bảng."},
      {"en": "One more minute, then we will stop.", "ipa": "/wʌn mɔːr ˈmɪn.ət ðen wiː wɪl stɑːp/", "vi": "Còn một phút nữa, rồi chúng ta dừng lại."}
    ],
    "g69": [
      {"en": "Now that we've mastered the theory, let's shift to practice.", "ipa": "/naʊ ðæt wiːv ˈmæs.tərd ðə ˈθɪr.i lets ʃɪft tuː ˈpræk.təs/", "vi": "Sau khi nắm vững lý thuyết, chúng ta chuyển sang thực hành."},
      {"en": "Let's wrap up this part and move on to the next task.", "ipa": "/lets ræp ʌp ðɪs pɑːrt ænd muːv ɑːn tuː ðə nekst tæsk/", "vi": "Chúng ta kết thúc phần này và chuyển sang nhiệm vụ tiếp theo."},
      {"en": "Please return to your original seats.", "ipa": "/pliːz rɪˈtɜːrn tuː jɔːr əˈrɪdʒ.ə.nəl siːts/", "vi": "Các em trở về chỗ ngồi ban đầu."},
      {"en": "Before we continue, does anyone have a question?", "ipa": "/bɪˈfɔːr wiː kənˈtɪn.juː dʌz ˈen.i.wʌn hæv ə ˈkwes.tʃən/", "vi": "Trước khi tiếp tục, có em nào có câu hỏi không?"},
      {"en": "Now let's apply this to a real-life situation.", "ipa": "/naʊ lets əˈplaɪ ðɪs tuː ə riːl laɪf ˌsɪtʃ.uˈeɪ.ʃən/", "vi": "Bây giờ chúng ta vận dụng vào một tình huống thực tế."},
      {"en": "Let's take a two-minute break and stretch.", "ipa": "/lets teɪk ə tuː ˈmɪn.ət breɪk ænd stretʃ/", "vi": "Chúng ta nghỉ 2 phút và vươn vai nhé."}
    ]
  },
  "9": {
    "title": "9. Củng cố & Trò chơi",
    "g12": [
      {"en": "Let's play a fun game!", "ipa": "/lets pleɪ ə fʌn ɡeɪm/", "vi": "Chúng ta cùng chơi một trò chơi vui nhé!"},
      {"en": "Make two teams.", "ipa": "/meɪk tuː tiːmz/", "vi": "Chia thành hai đội."},
      {"en": "Ready, steady, go!", "ipa": "/ˈred.i ˈsted.i ɡoʊ/", "vi": "Chuẩn bị, sẵn sàng, bắt đầu!"},
      {"en": "Who is the winner?", "ipa": "/huː ɪz ðə ˈwɪn.ər/", "vi": "Ai là người chiến thắng?"},
      {"en": "Your turn!", "ipa": "/jɔːr tɜːrn/", "vi": "Đến lượt em!"},
      {"en": "Hooray! We did it!", "ipa": "/hʊˈreɪ wiː dɪd ɪt/", "vi": "Hoan hô! Chúng ta làm được rồi!"}
    ],
    "g35": [
      {"en": "Let's check your understanding with a quick quiz!", "ipa": "/lets tʃek jɔːr ˌʌn.dərˈstæn.dɪŋ wɪð ə kwɪk kwɪz/", "vi": "Hãy kiểm tra mức độ hiểu bài bằng một bài đố nhanh nhé!"},
      {"en": "Let's play Lucky Numbers!", "ipa": "/lets pleɪ ˈlʌk.i ˈnʌm.bərz/", "vi": "Chúng ta chơi trò Con số may mắn nhé!"},
      {"en": "Each correct answer gets one point.", "ipa": "/iːtʃ kəˈrekt ˈæn.sər ɡets wʌn pɔɪnt/", "vi": "Mỗi câu trả lời đúng được một điểm."},
      {"en": "Write your answer on your mini whiteboard.", "ipa": "/raɪt jɔːr ˈæn.sər ɑːn jɔːr ˈmɪn.i ˈwaɪt.bɔːrd/", "vi": "Viết câu trả lời lên bảng con."},
      {"en": "Hold up your board when I say go.", "ipa": "/hoʊld ʌp jɔːr bɔːrd wen aɪ seɪ ɡoʊ/", "vi": "Giơ bảng con lên khi thầy/cô hô \"bắt đầu\"."},
      {"en": "The team with the most points wins.", "ipa": "/ðə tiːm wɪð ðə moʊst pɔɪnts wɪnz/", "vi": "Đội nào nhiều điểm nhất sẽ thắng."}
    ],
    "g69": [
      {"en": "Let's wrap up with a quick bilingual challenge.", "ipa": "/lets ræp ʌp wɪð ə kwɪk baɪˈlɪŋ.ɡwəl ˈtʃæl.əndʒ/", "vi": "Chúng ta chốt kiến thức bằng một thử thách song ngữ nhanh nhé."},
      {"en": "Work in teams and answer as many questions as you can.", "ipa": "/wɜːrk ɪn tiːmz ænd ˈæn.sər æz ˈmen.i ˈkwes.tʃənz æz juː kæn/", "vi": "Làm việc theo đội và trả lời càng nhiều câu càng tốt."},
      {"en": "Use the key words from today's lesson in your answer.", "ipa": "/juːz ðə kiː wɜːrdz frʌm təˈdeɪz ˈles.ən ɪn jɔːr ˈæn.sər/", "vi": "Dùng từ khóa của bài hôm nay trong câu trả lời."},
      {"en": "Let's make a mind map to review the lesson.", "ipa": "/lets meɪk ə maɪnd mæp tuː rɪˈvjuː ðə ˈles.ən/", "vi": "Chúng ta vẽ sơ đồ tư duy để củng cố bài học."},
      {"en": "You have thirty seconds for each question.", "ipa": "/juː hæv ˈθɜːr.ti ˈsek.əndz fɔːr iːtʃ ˈkwes.tʃən/", "vi": "Mỗi câu hỏi các em có 30 giây."},
      {"en": "Explain why the other answers are wrong.", "ipa": "/ɪkˈspleɪn waɪ ði ˈʌð.ər ˈæn.sərz ɑːr rɔːŋ/", "vi": "Giải thích vì sao các đáp án còn lại sai."}
    ]
  },
  "10": {
    "title": "10. Tổng kết & Dặn dò",
    "g12": [
      {"en": "Goodbye, class! See you next time!", "ipa": "/ɡʊdˈbaɪ klæs siː juː nekst taɪm/", "vi": "Tạm biệt cả lớp! Hẹn gặp lại!"},
      {"en": "What did we learn today?", "ipa": "/wʌt dɪd wiː lɜːrn təˈdeɪ/", "vi": "Hôm nay chúng ta học gì nào?"},
      {"en": "Tidy up your desks.", "ipa": "/ˈtaɪ.di ʌp jɔːr desks/", "vi": "Các em dọn bàn gọn gàng nhé."},
      {"en": "Put your books in your bags.", "ipa": "/pʊt jɔːr bʊks ɪn jɔːr bæɡz/", "vi": "Cất sách vào cặp nhé."},
      {"en": "Goodbye, teacher! See you tomorrow!", "ipa": "/ɡʊdˈbaɪ ˈtiː.tʃər siː juː təˈmɑː.roʊ/", "vi": "HS: Chúng em chào thầy/cô! Hẹn gặp lại ngày mai ạ!"},
      {"en": "Have a nice day!", "ipa": "/hæv ə naɪs deɪ/", "vi": "Chúc các em một ngày vui vẻ!"}
    ],
    "g35": [
      {"en": "Don't forget to review the lesson and prepare for the next class.", "ipa": "/doʊnt fərˈɡet tuː rɪˈvjuː ðə ˈles.ən ænd prɪˈper fɔːr ðə nekst klæs/", "vi": "Đừng quên ôn bài và chuẩn bị cho tiết học tới nhé."},
      {"en": "Let's say what we learned today.", "ipa": "/lets seɪ wʌt wiː lɜːrnd təˈdeɪ/", "vi": "Chúng ta cùng nói lại hôm nay đã học được gì."},
      {"en": "Your homework is exercise two on page fifteen.", "ipa": "/jɔːr ˈhoʊm.wɜːrk ɪz ˈek.sər.saɪz tuː ɑːn peɪdʒ fɪfˈtiːn/", "vi": "Bài tập về nhà là bài 2 trang 15."},
      {"en": "Please bring your colored pencils tomorrow.", "ipa": "/pliːz brɪŋ jɔːr ˈkʌl.ərd ˈpen.səlz təˈmɑː.roʊ/", "vi": "Ngày mai các em mang bút chì màu nhé."},
      {"en": "Stand up and say goodbye.", "ipa": "/stænd ʌp ænd seɪ ɡʊdˈbaɪ/", "vi": "Các em đứng dậy chào tạm biệt."},
      {"en": "See you next week. Take care!", "ipa": "/siː juː nekst wiːk teɪk ker/", "vi": "Hẹn gặp lại tuần sau. Các em giữ gìn sức khỏe nhé!"}
    ],
    "g69": [
      {"en": "To summarize, remember the key takeaways we discussed today.", "ipa": "/tuː ˈsʌm.ə.raɪz rɪˈmem.bər ðə kiː ˈteɪ.kə.weɪz wiː dɪˈskʌst təˈdeɪ/", "vi": "Tóm lại, hãy ghi nhớ những nội dung trọng tâm hôm nay."},
      {"en": "What are the three most important things you learned today?", "ipa": "/wʌt ɑːr ðə θriː moʊst ɪmˈpɔːr.tənt θɪŋz juː lɜːrnd təˈdeɪ/", "vi": "Ba điều quan trọng nhất em học được hôm nay là gì?"},
      {"en": "For homework, complete the exercises at the end of the lesson.", "ipa": "/fɔːr ˈhoʊm.wɜːrk kəmˈpliːt ði ˈek.sər.saɪ.zəz æt ði end ʌv ðə ˈles.ən/", "vi": "Bài về nhà: hoàn thành các bài tập cuối bài."},
      {"en": "Please read the next lesson before our next class.", "ipa": "/pliːz riːd ðə nekst ˈles.ən bɪˈfɔːr ˈaʊ.ər nekst klæs/", "vi": "Các em đọc trước bài mới trước tiết học sau."},
      {"en": "If you have any questions, you can ask me after class.", "ipa": "/ɪf juː hæv ˈen.i ˈkwes.tʃənz juː kæn æsk miː ˈæf.tər klæs/", "vi": "Nếu có thắc mắc, các em hỏi thầy/cô sau giờ học nhé."},
      {"en": "Thank you for your hard work today. Goodbye!", "ipa": "/θæŋk juː fɔːr jɔːr hɑːrd wɜːrk təˈdeɪ ɡʊdˈbaɪ/", "vi": "Cảm ơn các em đã học tập chăm chỉ hôm nay. Tạm biệt!"}
    ]
  }
};

// ===== 16 MÔN HỌC – items (một cấp) hoặc byStage.primary / byStage.secondary; quiz = ngân hàng trắc nghiệm =====
const SUBJECTS = {
  "tinhoc": {
    "title": "Môn Tin học (Informatics)",
    "byStage": {
      "primary": [
        {"en": "Turn on your computer and open Scratch.", "ipa": "/tɜːrn ɑːn jɔːr kəmˈpjuː.tər ænd ˈoʊ.pən skrætʃ/", "vi": "Hãy bật máy tính và mở phần mềm Scratch."},
        {"en": "Drag and drop the green flag block.", "ipa": "/dræɡ ænd drɑːp ðə ɡriːn flæɡ blɑːk/", "vi": "Kéo và thả khối lệnh lá cờ màu xanh."},
        {"en": "Save your file in your folder before closing.", "ipa": "/seɪv jɔːr faɪl ɪn jɔːr ˈfoʊl.dər bɪˈfɔːr ˈkloʊ.zɪŋ/", "vi": "Lưu tệp vào thư mục trước khi tắt máy."},
        {"en": "Hold the mouse gently and click once.", "ipa": "/hoʊld ðə maʊs ˈdʒent.li ænd klɪk wʌns/", "vi": "Cầm chuột nhẹ nhàng và nháy chuột một lần."},
        {"en": "Double-click the icon to open the program.", "ipa": "/ˈdʌb.əl klɪk ði ˈaɪ.kɑːn tuː ˈoʊ.pən ðə ˈproʊ.ɡræm/", "vi": "Nháy đúp chuột vào biểu tượng để mở chương trình."},
        {"en": "Sit up straight and do not sit too close to the screen.", "ipa": "/sɪt ʌp streɪt ænd duː nɑːt sɪt tuː kloʊz tuː ðə skriːn/", "vi": "Ngồi thẳng lưng và không ngồi quá gần màn hình."},
        {"en": "Type your name using the keyboard.", "ipa": "/taɪp jɔːr neɪm ˈjuː.zɪŋ ðə ˈkiː.bɔːrd/", "vi": "Gõ tên của em bằng bàn phím."},
        {"en": "Never share your password with strangers.", "ipa": "/ˈnev.ər ʃer jɔːr ˈpæs.wɜːrd wɪð ˈstreɪn.dʒərz/", "vi": "Không bao giờ chia sẻ mật khẩu với người lạ."}
      ],
      "secondary": [
        {"en": "Open the browser and search for information safely.", "ipa": "/ˈoʊ.pən ðə ˈbraʊ.zər ænd sɜːrtʃ fɔːr ˌɪn.fərˈmeɪ.ʃən ˈseɪ.fli/", "vi": "Mở trình duyệt và tìm kiếm thông tin một cách an toàn."},
        {"en": "Create a new folder and name it with your class.", "ipa": "/kriˈeɪt ə nuː ˈfoʊl.dər ænd neɪm ɪt wɪð jɔːr klæs/", "vi": "Tạo thư mục mới và đặt tên theo lớp của em."},
        {"en": "Write an algorithm before you start coding.", "ipa": "/raɪt ən ˈæl.ɡə.rɪð.əm bɪˈfɔːr juː stɑːrt ˈkoʊ.dɪŋ/", "vi": "Viết thuật toán trước khi bắt đầu lập trình."},
        {"en": "Check the information from reliable sources.", "ipa": "/tʃek ði ˌɪn.fərˈmeɪ.ʃən frʌm rɪˈlaɪ.ə.bəl ˈsɔːr.səz/", "vi": "Kiểm tra thông tin từ các nguồn đáng tin cậy."},
        {"en": "Insert a table and format the text in your document.", "ipa": "/ɪnˈsɜːrt ə ˈteɪ.bəl ænd ˈfɔːr.mæt ðə tekst ɪn jɔːr ˈdɑː.kjə.mənt/", "vi": "Chèn bảng và định dạng văn bản trong tài liệu."},
        {"en": "Run the program and fix any errors.", "ipa": "/rʌn ðə ˈproʊ.ɡræm ænd fɪks ˈen.i ˈer.ərz/", "vi": "Chạy chương trình và sửa lỗi nếu có."},
        {"en": "Back up your files to a flash drive.", "ipa": "/bæk ʌp jɔːr faɪlz tuː ə flæʃ draɪv/", "vi": "Sao lưu tệp vào ổ USB."},
        {"en": "Always log out when you finish using a shared computer.", "ipa": "/ˈɔːl.weɪz lɔːɡ aʊt wen juː ˈfɪn.ɪʃ ˈjuː.zɪŋ ə ʃerd kəmˈpjuː.tər/", "vi": "Luôn đăng xuất khi dùng xong máy tính dùng chung."}
      ]
    },
    "quiz": [
      {"q": "What does 'Drag and drop' mean in Scratch?", "opts": ["A. Xóa khối lệnh", "B. Kéo và thả", "C. Lưu tệp", "D. Tắt máy"], "ans": 1},
      {"q": "Which button starts a Scratch program?", "opts": ["A. Red stop", "B. Green flag", "C. Blue arrow", "D. Yellow star"], "ans": 1},
      {"q": "Always _____ your file before shutting down.", "opts": ["A. delete", "B. hide", "C. save", "D. close"], "ans": 2},
      {"q": "What does 'keyboard' mean?", "opts": ["A. Bàn phím", "B. Loa", "C. Con chuột", "D. Màn hình"], "ans": 0},
      {"q": "Which word means 'thuật toán'?", "opts": ["A. Browser", "B. Folder", "C. Password", "D. Algorithm"], "ans": 3},
      {"q": "'Double-click' means _____.", "opts": ["A. Nháy chuột một lần", "B. Kéo thả", "C. Gõ phím", "D. Nháy đúp chuột"], "ans": 3},
      {"q": "You should never share your _____ with strangers.", "opts": ["A. password", "B. book", "C. song", "D. smile"], "ans": 0},
      {"q": "What does 'save' mean?", "opts": ["A. Lưu", "B. Mở", "C. In", "D. Xóa"], "ans": 0}
    ]
  },
  "toan": {
    "title": "Môn Toán học (Mathematics)",
    "byStage": {
      "primary": [
        {"en": "Let's count from one to twenty.", "ipa": "/lets kaʊnt frʌm wʌn tuː ˈtwen.ti/", "vi": "Cùng đếm từ 1 đến 20 nào."},
        {"en": "Read the word problem carefully.", "ipa": "/riːd ðə wɜːrd ˈprɑː.bləm ˈker.fə.li/", "vi": "Đọc kỹ bài toán có lời văn nhé."},
        {"en": "What is five plus three?", "ipa": "/wʌt ɪz faɪv plʌs θriː/", "vi": "Năm cộng ba bằng mấy?"},
        {"en": "Write the numbers in order from smallest to largest.", "ipa": "/raɪt ðə ˈnʌm.bərz ɪn ˈɔːr.dər frʌm ˈsmɔː.ləst tuː ˈlɑːr.dʒəst/", "vi": "Viết các số theo thứ tự từ bé đến lớn."},
        {"en": "Use a ruler to draw a straight line.", "ipa": "/juːz ə ˈruː.lər tuː drɔː ə streɪt laɪn/", "vi": "Dùng thước để kẻ đường thẳng."},
        {"en": "How many triangles can you see?", "ipa": "/haʊ ˈmen.i ˈtraɪ.æŋ.ɡəlz kæn juː siː/", "vi": "Em nhìn thấy bao nhiêu hình tam giác?"},
        {"en": "Check your subtraction by using addition.", "ipa": "/tʃek jɔːr səbˈtræk.ʃən baɪ ˈjuː.zɪŋ əˈdɪʃ.ən/", "vi": "Kiểm tra phép trừ bằng phép cộng."},
        {"en": "Find the numerator and the denominator of this fraction.", "ipa": "/faɪnd ðə ˈnuː.mə.reɪ.tər ænd ðə dɪˈnɑː.mə.neɪ.tər ʌv ðɪs ˈfræk.ʃən/", "vi": "Tìm tử số và mẫu số của phân số này."}
      ],
      "secondary": [
        {"en": "Solve the equation and show each step.", "ipa": "/sɑːlv ði ɪˈkweɪ.ʒən ænd ʃoʊ iːtʃ step/", "vi": "Giải phương trình và trình bày từng bước."},
        {"en": "Draw a diagram to represent the problem.", "ipa": "/drɔː ə ˈdaɪ.ə.ɡræm tuː ˌrep.rɪˈzent ðə ˈprɑː.bləm/", "vi": "Vẽ hình biểu diễn bài toán."},
        {"en": "Calculate the area of the triangle.", "ipa": "/ˈkæl.kjə.leɪt ði ˈer.i.ə ʌv ðə ˈtraɪ.æŋ.ɡəl/", "vi": "Tính diện tích hình tam giác."},
        {"en": "Round the answer to two decimal places.", "ipa": "/raʊnd ði ˈæn.sər tuː tuː ˈdes.ə.məl ˈpleɪ.səz/", "vi": "Làm tròn kết quả đến hai chữ số thập phân."},
        {"en": "Prove that the two triangles are congruent.", "ipa": "/pruːv ðæt ðə tuː ˈtraɪ.æŋ.ɡəlz ɑːr kənˈɡruː.ənt/", "vi": "Chứng minh hai tam giác bằng nhau."},
        {"en": "Read the data in the chart and answer the questions.", "ipa": "/riːd ðə ˈdeɪ.tə ɪn ðə tʃɑːrt ænd ˈæn.sər ðə ˈkwes.tʃənz/", "vi": "Đọc dữ liệu trong biểu đồ và trả lời câu hỏi."},
        {"en": "What is the value of x?", "ipa": "/wʌt ɪz ðə ˈvæl.juː ʌv eks/", "vi": "Giá trị của x là bao nhiêu?"},
        {"en": "Check whether your answer is reasonable.", "ipa": "/tʃek ˈweð.ər jɔːr ˈæn.sər ɪz ˈriː.zə.nə.bəl/", "vi": "Kiểm tra xem đáp số có hợp lý không."}
      ]
    },
    "quiz": [
      {"q": "What is 'fraction' in Vietnamese?", "opts": ["A. Số thập phân", "B. Phân số", "C. Chu vi", "D. Diện tích"], "ans": 1},
      {"q": "The top number of a fraction is the _____.", "opts": ["A. numerator", "B. denominator", "C. angle", "D. radius"], "ans": 0},
      {"q": "1/2 + 1/2 equals _____.", "opts": ["A. 2/4", "B. 0", "C. 1", "D. 2"], "ans": 2},
      {"q": "What is 'triangle' in Vietnamese?", "opts": ["A. Hình tròn", "B. Hình tam giác", "C. Hình vuông", "D. Hình chữ nhật"], "ans": 1},
      {"q": "Seven plus eight equals _____.", "opts": ["A. 15", "B. 14", "C. 16", "D. 13"], "ans": 0},
      {"q": "Which word means 'diện tích'?", "opts": ["A. Area", "B. Perimeter", "C. Angle", "D. Volume"], "ans": 0},
      {"q": "What does 'equation' mean?", "opts": ["A. Góc", "B. Phương trình", "C. Phân số", "D. Biểu đồ"], "ans": 1},
      {"q": "Ten minus four equals _____.", "opts": ["A. 5", "B. 14", "C. 7", "D. 6"], "ans": 3}
    ]
  },
  "tiengviet": {
    "title": "Môn Tiếng Việt (Tiểu học)",
    "items": [
      {"en": "Read the passage aloud with clear pronunciation.", "ipa": "/riːd ðə ˈpæs.ədʒ əˈlaʊd wɪð klɪr proʊˌnʌn.siˈeɪ.ʃən/", "vi": "Đọc to đoạn văn với phát âm rõ ràng nhé."},
      {"en": "Write neatly in your notebook.", "ipa": "/raɪt ˈniːt.li ɪn jɔːr ˈnoʊt.bʊk/", "vi": "Viết thật nắn nót vào vở của em nhé."},
      {"en": "Let's spell this word together.", "ipa": "/lets spel ðɪs wɜːrd təˈɡeð.ər/", "vi": "Chúng ta cùng đánh vần từ này nhé."},
      {"en": "Read the poem and learn it by heart.", "ipa": "/riːd ðə ˈpoʊ.əm ænd lɜːrn ɪt baɪ hɑːrt/", "vi": "Đọc bài thơ và học thuộc lòng nhé."},
      {"en": "Find the words that describe the little bird.", "ipa": "/faɪnd ðə wɜːrdz ðæt dɪˈskraɪb ðə ˈlɪt.əl bɜːrd/", "vi": "Tìm những từ ngữ tả chú chim nhỏ."},
      {"en": "Make a sentence with this word.", "ipa": "/meɪk ə ˈsen.təns wɪð ðɪs wɜːrd/", "vi": "Đặt câu với từ này."},
      {"en": "Tell the story to your partner.", "ipa": "/tel ðə ˈstɔːr.i tuː jɔːr ˈpɑːrt.nər/", "vi": "Kể lại câu chuyện cho bạn bên cạnh nghe."},
      {"en": "Start each sentence with a capital letter.", "ipa": "/stɑːrt iːtʃ ˈsen.təns wɪð ə ˈkæp.ə.təl ˈlet.ər/", "vi": "Chữ đầu câu viết hoa nhé."}
    ],
    "quiz": [
      {"q": "What does 'story' mean?", "opts": ["A. Bài thơ", "B. Câu chuyện", "C. Bức tranh", "D. Quyển vở"], "ans": 1},
      {"q": "Which word means 'đọc to'?", "opts": ["A. Read aloud", "B. Write down", "C. Sit down", "D. Stand up"], "ans": 0},
      {"q": "What does 'notebook' mean?", "opts": ["A. Bút chì", "B. Thước kẻ", "C. Quyển vở", "D. Cái bảng"], "ans": 2},
      {"q": "What does 'poem' mean?", "opts": ["A. Bức tranh", "B. Bài hát", "C. Câu chuyện", "D. Bài thơ"], "ans": 3},
      {"q": "Which word means 'đánh vần'?", "opts": ["A. Jump", "B. Count", "C. Spell", "D. Draw"], "ans": 2},
      {"q": "'Capital letter' means _____.", "opts": ["A. Chữ thường", "B. Dấu chấm", "C. Dấu phẩy", "D. Chữ hoa"], "ans": 3},
      {"q": "What does 'sentence' mean?", "opts": ["A. Chữ cái", "B. Trang sách", "C. Đoạn văn", "D. Câu"], "ans": 3},
      {"q": "'Learn by heart' means _____.", "opts": ["A. Học thuộc lòng", "B. Viết chính tả", "C. Kể chuyện", "D. Đọc thầm"], "ans": 0}
    ]
  },
  "nguvan": {
    "title": "Môn Ngữ văn (THCS)",
    "items": [
      {"en": "What is the main message of this literary work?", "ipa": "/wʌt ɪz ðə meɪn ˈmes.ədʒ ʌv ðɪs ˈlɪt.ə.rer.i wɜːrk/", "vi": "Thông điệp chính của tác phẩm văn học này là gì?"},
      {"en": "Analyze the main character using supporting details.", "ipa": "/ˈæn.ə.laɪz ðə meɪn ˈker.ɪk.tər ˈjuː.zɪŋ səˈpɔːr.tɪŋ dɪˈteɪlz/", "vi": "Phân tích nhân vật chính kèm dẫn chứng."},
      {"en": "Read the text and find the topic sentence.", "ipa": "/riːd ðə tekst ænd faɪnd ðə ˈtɑː.pɪk ˈsen.təns/", "vi": "Đọc văn bản và tìm câu chủ đề."},
      {"en": "What feelings does the poet express in this poem?", "ipa": "/wʌt ˈfiː.lɪŋz dʌz ðə ˈpoʊ.ət ɪkˈspres ɪn ðɪs ˈpoʊ.əm/", "vi": "Nhà thơ thể hiện cảm xúc gì trong bài thơ này?"},
      {"en": "Identify the figure of speech in this line.", "ipa": "/aɪˈden.tə.faɪ ðə ˈfɪɡ.jər ʌv spiːtʃ ɪn ðɪs laɪn/", "vi": "Xác định biện pháp tu từ trong câu thơ này."},
      {"en": "Write a paragraph of about two hundred words.", "ipa": "/raɪt ə ˈper.ə.ɡræf ʌv əˈbaʊt tuː ˈhʌn.drəd wɜːrdz/", "vi": "Viết một đoạn văn khoảng 200 chữ."},
      {"en": "Support your opinion with evidence from the text.", "ipa": "/səˈpɔːrt jɔːr əˈpɪn.jən wɪð ˈev.ə.dəns frʌm ðə tekst/", "vi": "Chứng minh ý kiến của em bằng dẫn chứng trong văn bản."},
      {"en": "Make an outline before you write your essay.", "ipa": "/meɪk ən ˈaʊt.laɪn bɪˈfɔːr juː raɪt jɔːr ˈes.eɪ/", "vi": "Lập dàn ý trước khi viết bài văn."}
    ],
    "quiz": [
      {"q": "What does 'main character' mean?", "opts": ["A. Tác giả", "B. Nhân vật chính", "C. Bối cảnh", "D. Kết truyện"], "ans": 1},
      {"q": "Which word means 'đoạn văn'?", "opts": ["A. Title", "B. Paragraph", "C. Author", "D. Poem"], "ans": 1},
      {"q": "A word that describes a noun is an _____.", "opts": ["A. adjective", "B. verb", "C. number", "D. symbol"], "ans": 0},
      {"q": "What does 'poet' mean?", "opts": ["A. Nhà văn", "B. Nhà thơ", "C. Nhạc sĩ", "D. Họa sĩ"], "ans": 1},
      {"q": "Which word means 'dàn ý'?", "opts": ["A. Ending", "B. Essay", "C. Outline", "D. Title"], "ans": 2},
      {"q": "'Figure of speech' means _____.", "opts": ["A. Biện pháp tu từ", "B. Thể loại", "C. Bố cục", "D. Nhân vật"], "ans": 0},
      {"q": "What does 'essay' mean?", "opts": ["A. Bài hát", "B. Bài văn", "C. Bài thơ", "D. Bài toán"], "ans": 1},
      {"q": "'Evidence' means _____.", "opts": ["A. Mở bài", "B. Dẫn chứng", "C. Nhan đề", "D. Kết bài"], "ans": 1}
    ]
  },
  "tnxh": {
    "title": "Môn Tự nhiên & Xã hội (Lớp 1–3)",
    "items": [
      {"en": "Look at the plants and animals around us.", "ipa": "/lʊk æt ðə plænts ænd ˈæn.ə.məlz əˈraʊnd ʌs/", "vi": "Quan sát cây cối và các loài vật xung quanh chúng ta."},
      {"en": "Wash your hands with soap before eating.", "ipa": "/wɑːʃ jɔːr hændz wɪð soʊp bɪˈfɔːr ˈiː.tɪŋ/", "vi": "Rửa tay bằng xà phòng trước khi ăn nhé."},
      {"en": "Name the parts of a plant: root, stem, leaf, and flower.", "ipa": "/neɪm ðə pɑːrts ʌv ə plænt ruːt stem liːf ænd ˈflaʊ.ər/", "vi": "Gọi tên các bộ phận của cây: rễ, thân, lá và hoa."},
      {"en": "Who are the members of your family?", "ipa": "/huː ɑːr ðə ˈmem.bərz ʌv jɔːr ˈfæm.li/", "vi": "Gia đình em có những ai?"},
      {"en": "Brush your teeth twice a day.", "ipa": "/brʌʃ jɔːr tiːθ twaɪs ə deɪ/", "vi": "Đánh răng hai lần mỗi ngày."},
      {"en": "Look left and right before crossing the road.", "ipa": "/lʊk left ænd raɪt bɪˈfɔːr ˈkrɔː.sɪŋ ðə roʊd/", "vi": "Nhìn trái, nhìn phải trước khi qua đường."},
      {"en": "Which animals live in water?", "ipa": "/wɪtʃ ˈæn.ə.məlz lɪv ɪn ˈwɔː.tər/", "vi": "Những con vật nào sống dưới nước?"},
      {"en": "Keep our school clean and green.", "ipa": "/kiːp ˈaʊ.ər skuːl kliːn ænd ɡriːn/", "vi": "Giữ trường học xanh, sạch."}
    ],
    "quiz": [
      {"q": "What does 'plants' mean?", "opts": ["A. Động vật", "B. Thực vật", "C. Bầu trời", "D. Dòng sông"], "ans": 1},
      {"q": "We should wash our hands before _____.", "opts": ["A. eating", "B. sleeping", "C. singing", "D. running"], "ans": 0},
      {"q": "Which word means 'sạch sẽ'?", "opts": ["A. Dirty", "B. Clean", "C. Big", "D. Small"], "ans": 1},
      {"q": "What does 'root' mean?", "opts": ["A. Quả", "B. Hoa", "C. Lá", "D. Rễ"], "ans": 3},
      {"q": "Which word means 'gia đình'?", "opts": ["A. Family", "B. Teacher", "C. Friend", "D. School"], "ans": 0},
      {"q": "We brush our teeth _____ a day.", "opts": ["A. twice", "B. never", "C. once a week", "D. ten times"], "ans": 0},
      {"q": "Fish live in _____.", "opts": ["A. sand", "B. water", "C. the sky", "D. trees"], "ans": 1},
      {"q": "Before crossing the road, look _____.", "opts": ["A. left and right", "B. at your feet", "C. at the sky", "D. up and down"], "ans": 0}
    ]
  },
  "khoahoc": {
    "title": "Môn Khoa học (Lớp 4–5)",
    "items": [
      {"en": "Plants need sunlight, water, and air to grow.", "ipa": "/plænts niːd ˈsʌn.laɪt ˈwɔː.tər ænd er tuː ɡroʊ/", "vi": "Cây xanh cần ánh sáng, nước và không khí để phát triển."},
      {"en": "How can we save clean water in our daily life?", "ipa": "/haʊ kæn wiː seɪv kliːn ˈwɔː.tər ɪn ˈaʊ.ər ˈdeɪ.li laɪf/", "vi": "Chúng ta tiết kiệm nước sạch hàng ngày bằng cách nào?"},
      {"en": "Water can be a solid, a liquid, or a gas.", "ipa": "/ˈwɔː.tər kæn biː ə ˈsɑː.ləd ə ˈlɪk.wəd ɔːr ə ɡæs/", "vi": "Nước có thể ở thể rắn, thể lỏng hoặc thể khí."},
      {"en": "Let's do a simple experiment with ice and warm water.", "ipa": "/lets duː ə ˈsɪm.pəl ɪkˈsper.ə.mənt wɪð aɪs ænd wɔːrm ˈwɔː.tər/", "vi": "Cùng làm một thí nghiệm đơn giản với nước đá và nước ấm."},
      {"en": "Eat a balanced diet with vegetables, fruit, and protein.", "ipa": "/iːt ə ˈbæl.ənst ˈdaɪ.ət wɪð ˈvedʒ.tə.bəlz fruːt ænd ˈproʊ.tiːn/", "vi": "Ăn uống cân đối với rau, hoa quả và chất đạm."},
      {"en": "Write down what you observe in your notebook.", "ipa": "/raɪt daʊn wʌt juː əbˈzɜːrv ɪn jɔːr ˈnoʊt.bʊk/", "vi": "Ghi lại những gì em quan sát được vào vở."},
      {"en": "Turn off the lights when you leave the room.", "ipa": "/tɜːrn ɔːf ðə laɪts wen juː liːv ðə ruːm/", "vi": "Tắt đèn khi ra khỏi phòng."},
      {"en": "Why do we need to protect forests?", "ipa": "/waɪ duː wiː niːd tuː prəˈtekt ˈfɔːr.əsts/", "vi": "Vì sao chúng ta cần bảo vệ rừng?"}
    ],
    "quiz": [
      {"q": "Plants need sunlight, air, and _____ to grow.", "opts": ["A. plastic", "B. water", "C. metal", "D. glass"], "ans": 1},
      {"q": "Which action helps protect water?", "opts": ["A. Throw trash", "B. Turn off the tap", "C. Waste water", "D. Cut trees"], "ans": 1},
      {"q": "Ice is water in the _____ state.", "opts": ["A. solid", "B. liquid", "C. gas", "D. wind"], "ans": 0},
      {"q": "What does 'liquid' mean?", "opts": ["A. Nhiệt độ", "B. Thể rắn", "C. Thể khí", "D. Thể lỏng"], "ans": 3},
      {"q": "Which word means 'rừng'?", "opts": ["A. Forest", "B. Desert", "C. Island", "D. River"], "ans": 0},
      {"q": "Vegetables and fruit help us stay _____.", "opts": ["A. healthy", "B. sleepy", "C. sick", "D. tired"], "ans": 0},
      {"q": "To save energy, turn off the _____ when you leave.", "opts": ["A. chairs", "B. lights", "C. doors", "D. books"], "ans": 1},
      {"q": "What does 'observe' mean?", "opts": ["A. Tưởng tượng", "B. Tô màu", "C. Quan sát", "D. Học thuộc"], "ans": 2}
    ]
  },
  "khtn": {
    "title": "Môn Khoa học tự nhiên (THCS)",
    "items": [
      {"en": "Observe the experiment carefully and record the results.", "ipa": "/əbˈzɜːrv ði ɪkˈsper.ə.mənt ˈker.fə.li ænd rɪˈkɔːrd ðə rɪˈzʌlts/", "vi": "Quan sát thí nghiệm cẩn thận và ghi kết quả."},
      {"en": "Wear safety glasses in the laboratory.", "ipa": "/wer ˈseɪf.ti ˈɡlæs.əz ɪn ðə ˈlæb.rə.tɔːr.i/", "vi": "Đeo kính bảo hộ trong phòng thí nghiệm."},
      {"en": "Measure the mass of the object with a scale.", "ipa": "/ˈmeʒ.ər ðə mæs ʌv ði ˈɑːb.dʒekt wɪð ə skeɪl/", "vi": "Đo khối lượng của vật bằng cân."},
      {"en": "Use a thermometer to measure the temperature.", "ipa": "/juːz ə θərˈmɑː.mə.tər tuː ˈmeʒ.ər ðə ˈtem.prə.tʃər/", "vi": "Dùng nhiệt kế để đo nhiệt độ."},
      {"en": "Make a hypothesis before you do the experiment.", "ipa": "/meɪk ə haɪˈpɑː.θə.səs bɪˈfɔːr juː duː ði ɪkˈsper.ə.mənt/", "vi": "Đưa ra giả thuyết trước khi làm thí nghiệm."},
      {"en": "Look at the cells under the microscope.", "ipa": "/lʊk æt ðə selz ˈʌn.dər ðə ˈmaɪ.krə.skoʊp/", "vi": "Quan sát tế bào dưới kính hiển vi."},
      {"en": "Draw a table to record your data.", "ipa": "/drɔː ə ˈteɪ.bəl tuː rɪˈkɔːrd jɔːr ˈdeɪ.tə/", "vi": "Kẻ bảng để ghi số liệu."},
      {"en": "What is the difference between a physical change and a chemical change?", "ipa": "/wʌt ɪz ðə ˈdɪf.ər.əns bɪˈtwiːn ə ˈfɪz.ɪ.kəl tʃeɪndʒ ænd ə ˈkem.ə.kəl tʃeɪndʒ/", "vi": "Sự khác nhau giữa biến đổi vật lý và biến đổi hóa học là gì?"}
    ],
    "quiz": [
      {"q": "What does 'observe' mean?", "opts": ["A. Quan sát", "B. Vẽ tranh", "C. Đọc thuộc", "D. Xóa bỏ"], "ans": 0},
      {"q": "What does 'experiment' mean?", "opts": ["A. Bài tập", "B. Thí nghiệm", "C. Biểu đồ", "D. Kính lúp"], "ans": 1},
      {"q": "Which word means 'khối lượng'?", "opts": ["A. Speed", "B. Mass", "C. Light", "D. Heat"], "ans": 1},
      {"q": "What does 'microscope' mean?", "opts": ["A. Thước đo", "B. Kính hiển vi", "C. Cái cân", "D. Nhiệt kế"], "ans": 1},
      {"q": "Which tool measures temperature?", "opts": ["A. Thermometer", "B. Ruler", "C. Scale", "D. Clock"], "ans": 0},
      {"q": "'Cell' in biology means _____.", "opts": ["A. Tế bào", "B. Nguyên tử", "C. Mô hình", "D. Phân tử"], "ans": 0},
      {"q": "What does 'hypothesis' mean?", "opts": ["A. Số liệu", "B. Kết luận", "C. Giả thuyết", "D. Dụng cụ"], "ans": 2},
      {"q": "In the laboratory, wear safety _____.", "opts": ["A. ties", "B. glasses", "C. earrings", "D. slippers"], "ans": 1}
    ]
  },
  "lsdl": {
    "title": "Môn Lịch sử & Địa lý",
    "byStage": {
      "primary": [
        {"en": "Look at the map and find the northern provinces of Vietnam.", "ipa": "/lʊk æt ðə mæp ænd faɪnd ðə ˈnɔːr.ðərn ˈprɑː.vən.səz ʌv viˌetˈnɑːm/", "vi": "Nhìn vào bản đồ và tìm các tỉnh phía Bắc Việt Nam."},
        {"en": "Point to Lang Son on the map of Vietnam.", "ipa": "/pɔɪnt tuː læŋ sɜːn ɑːn ðə mæp ʌv viˌetˈnɑːm/", "vi": "Chỉ vị trí tỉnh Lạng Sơn trên bản đồ Việt Nam.", "speakEn": "Point to Lahng Surn on the map of Vietnam."},
        {"en": "Find north, south, east, and west on the map.", "ipa": "/faɪnd nɔːrθ saʊθ iːst ænd west ɑːn ðə mæp/", "vi": "Tìm các hướng Bắc, Nam, Đông, Tây trên bản đồ."},
        {"en": "Hanoi is the capital of Vietnam.", "ipa": "/hæˈnɔɪ ɪz ðə ˈkæp.ə.təl ʌv viˌetˈnɑːm/", "vi": "Hà Nội là thủ đô của Việt Nam."},
        {"en": "Look at the map key to understand the symbols.", "ipa": "/lʊk æt ðə mæp kiː tuː ˌʌn.dərˈstænd ðə ˈsɪm.bəlz/", "vi": "Xem bảng chú giải để hiểu các kí hiệu."},
        {"en": "Tell the class about a historical site in your hometown.", "ipa": "/tel ðə klæs əˈbaʊt ə hɪˈstɔːr.ɪ.kəl saɪt ɪn jɔːr ˈhoʊm.taʊn/", "vi": "Kể cho cả lớp nghe về một di tích lịch sử ở quê em."}
      ],
      "secondary": [
        {"en": "Read the timeline and find the important events.", "ipa": "/riːd ðə ˈtaɪm.laɪn ænd faɪnd ði ɪmˈpɔːr.tənt ɪˈvents/", "vi": "Đọc trục thời gian và tìm các sự kiện quan trọng."},
        {"en": "Compare the climate of the north and the south of Vietnam.", "ipa": "/kəmˈper ðə ˈklaɪ.mət ʌv ðə nɔːrθ ænd ðə saʊθ ʌv viˌetˈnɑːm/", "vi": "So sánh khí hậu miền Bắc và miền Nam Việt Nam."},
        {"en": "Use evidence from historical sources to support your answer.", "ipa": "/juːz ˈev.ə.dəns frʌm hɪˈstɔːr.ɪ.kəl ˈsɔːr.səz tuː səˈpɔːrt jɔːr ˈæn.sər/", "vi": "Dùng tư liệu lịch sử để chứng minh câu trả lời."},
        {"en": "Identify the main causes and results of this event.", "ipa": "/aɪˈden.tə.faɪ ðə meɪn ˈkɑː.zəz ænd rɪˈzʌlts ʌv ðɪs ɪˈvent/", "vi": "Xác định nguyên nhân chính và kết quả của sự kiện này."},
        {"en": "Lang Son has a long border with China.", "ipa": "/læŋ sɜːn hæz ə lɔːŋ ˈbɔːr.dər wɪð ˈtʃaɪ.nə/", "vi": "Lạng Sơn có đường biên giới dài với Trung Quốc.", "speakEn": "Lahng Surn has a long border with China."},
        {"en": "Draw a mind map about the natural features of the region.", "ipa": "/drɔː ə maɪnd mæp əˈbaʊt ðə ˈnætʃ.ər.əl ˈfiː.tʃərz ʌv ðə ˈriː.dʒən/", "vi": "Vẽ sơ đồ tư duy về đặc điểm tự nhiên của vùng."}
      ]
    },
    "quiz": [
      {"q": "What does 'map' mean?", "opts": ["A. Bản đồ", "B. Lịch sử", "C. Ngọn núi", "D. Dòng sông"], "ans": 0},
      {"q": "Which direction is 'North'?", "opts": ["A. Nam", "B. Đông", "C. Bắc", "D. Tây"], "ans": 2},
      {"q": "'Historical site' means _____.", "opts": ["A. Di tích lịch sử", "B. Công viên", "C. Trường học", "D. Bệnh viện"], "ans": 0},
      {"q": "What does 'capital' mean in geography?", "opts": ["A. Thủ đô", "B. Thị trấn", "C. Biên giới", "D. Làng"], "ans": 0},
      {"q": "Which word means 'biên giới'?", "opts": ["A. Mountain", "B. Bridge", "C. Border", "D. Market"], "ans": 2},
      {"q": "'Timeline' means _____.", "opts": ["A. Khí hậu", "B. Trục thời gian", "C. Bảng chú giải", "D. Bản đồ"], "ans": 1},
      {"q": "What does 'climate' mean?", "opts": ["A. Địa hình", "B. Sông ngòi", "C. Dân số", "D. Khí hậu"], "ans": 3},
      {"q": "The opposite of 'north' is _____.", "opts": ["A. west", "B. up", "C. south", "D. east"], "ans": 2}
    ]
  },
  "daoduc": {
    "title": "Môn Đạo đức (Tiểu học)",
    "items": [
      {"en": "Always say 'Thank you' and 'Sorry' politely.", "ipa": "/ˈɔːl.weɪz seɪ θæŋk juː ænd ˈsɑːr.i pəˈlaɪt.li/", "vi": "Luôn nói 'Cảm ơn' và 'Xin lỗi' một cách lễ phép."},
      {"en": "Greet your teachers and parents politely.", "ipa": "/ɡriːt jɔːr ˈtiː.tʃərz ænd ˈper.ənts pəˈlaɪt.li/", "vi": "Lễ phép chào hỏi thầy cô và bố mẹ."},
      {"en": "Help your friends when they need it.", "ipa": "/help jɔːr frendz wen ðeɪ niːd ɪt/", "vi": "Giúp đỡ bạn bè khi bạn cần."},
      {"en": "Tell the truth, even when it is difficult.", "ipa": "/tel ðə truːθ ˈiː.vɪn wen ɪt ɪz ˈdɪf.ə.kəlt/", "vi": "Luôn nói thật, kể cả khi điều đó khó khăn."},
      {"en": "Take care of your books and school things.", "ipa": "/teɪk ker ʌv jɔːr bʊks ænd skuːl θɪŋz/", "vi": "Giữ gìn sách vở và đồ dùng học tập."},
      {"en": "Share your toys with your friends.", "ipa": "/ʃer jɔːr tɔɪz wɪð jɔːr frendz/", "vi": "Chia sẻ đồ chơi với bạn bè."},
      {"en": "Keep your promises.", "ipa": "/kiːp jɔːr ˈprɑː.mə.səz/", "vi": "Giữ lời hứa nhé."},
      {"en": "Be kind to old people and young children.", "ipa": "/biː kaɪnd tuː oʊld ˈpiː.pəl ænd jʌŋ ˈtʃɪl.drən/", "vi": "Đối xử tốt với người già và em nhỏ."}
    ],
    "quiz": [
      {"q": "What do you say when someone helps you?", "opts": ["A. Goodbye", "B. Thank you", "C. Sit down", "D. Be quiet"], "ans": 1},
      {"q": "What does 'honest' mean?", "opts": ["A. Trung thực", "B. Nhanh nhẹn", "C. Khỏe mạnh", "D. Vui vẻ"], "ans": 0},
      {"q": "When you make a mistake, say _____.", "opts": ["A. Hello", "B. Good job", "C. I'm sorry", "D. Welcome"], "ans": 2},
      {"q": "What does 'kind' mean?", "opts": ["A. Lười biếng", "B. Tốt bụng", "C. Buồn bã", "D. Ồn ào"], "ans": 1},
      {"q": "If you find something that is not yours, you should _____.", "opts": ["A. hide it", "B. keep it", "C. give it back", "D. throw it away"], "ans": 2},
      {"q": "'Keep your promise' means _____.", "opts": ["A. Nói dối", "B. Quên lời hứa", "C. Hứa nhiều", "D. Giữ lời hứa"], "ans": 3},
      {"q": "Which word means 'chia sẻ'?", "opts": ["A. Sleep", "B. Share", "C. Shout", "D. Shop"], "ans": 1},
      {"q": "When you meet your teacher in the morning, you say _____.", "opts": ["A. Good morning, teacher!", "B. Be quiet!", "C. Sit down!", "D. Go away!"], "ans": 0}
    ]
  },
  "gdcd": {
    "title": "Môn Giáo dục công dân (THCS)",
    "items": [
      {"en": "Every citizen must obey traffic laws.", "ipa": "/ˈev.ri ˈsɪt.ə.zən mʌst oʊˈbeɪ ˈtræf.ɪk lɔːz/", "vi": "Mỗi công dân đều phải tuân thủ luật giao thông."},
      {"en": "Respect the rights and opinions of others.", "ipa": "/rɪˈspekt ðə raɪts ænd əˈpɪn.jənz ʌv ˈʌð.ərz/", "vi": "Tôn trọng quyền và ý kiến của người khác."},
      {"en": "Protect the environment by reducing plastic waste.", "ipa": "/prəˈtekt ði ɪnˈvaɪr.ən.mənt baɪ rəˈduː.sɪŋ ˈplæs.tɪk weɪst/", "vi": "Bảo vệ môi trường bằng cách giảm rác thải nhựa."},
      {"en": "Children have the right to education.", "ipa": "/ˈtʃɪl.drən hæv ðə raɪt tuː ˌedʒ.əˈkeɪ.ʃən/", "vi": "Trẻ em có quyền được học tập."},
      {"en": "Always wear a helmet when you ride on a motorbike.", "ipa": "/ˈɔːl.weɪz wer ə ˈhel.mət wen juː raɪd ɑːn ə ˈmoʊ.tər.baɪk/", "vi": "Luôn đội mũ bảo hiểm khi ngồi trên xe máy."},
      {"en": "Be honest and responsible for your actions.", "ipa": "/biː ˈɑː.nəst ænd rɪˈspɑːn.sə.bəl fɔːr jɔːr ˈæk.ʃənz/", "vi": "Sống trung thực và có trách nhiệm với việc làm của mình."},
      {"en": "Say no to bullying at school.", "ipa": "/seɪ noʊ tuː ˈbʊl.i.ɪŋ æt skuːl/", "vi": "Nói không với bắt nạt học đường."},
      {"en": "Discuss what makes a good citizen.", "ipa": "/dɪˈskʌs wʌt meɪks ə ɡʊd ˈsɪt.ə.zən/", "vi": "Thảo luận: thế nào là một công dân tốt."}
    ],
    "quiz": [
      {"q": "What does 'responsible' mean?", "opts": ["A. Có trách nhiệm", "B. Tự do", "C. Kiên nhẫn", "D. Tự tin"], "ans": 0},
      {"q": "What does 'traffic laws' mean?", "opts": ["A. Nội quy", "B. Luật giao thông", "C. Quyền trẻ em", "D. Môi trường"], "ans": 1},
      {"q": "Which word means 'công dân'?", "opts": ["A. Teacher", "B. Citizen", "C. Doctor", "D. Tourist"], "ans": 1},
      {"q": "What does 'helmet' mean?", "opts": ["A. Mũ bảo hiểm", "B. Kính", "C. Giày", "D. Áo mưa"], "ans": 0},
      {"q": "Which word means 'bắt nạt'?", "opts": ["A. Bullying", "B. Reading", "C. Sharing", "D. Helping"], "ans": 0},
      {"q": "'The right to education' means _____.", "opts": ["A. Quyền được vui chơi", "B. Quyền được học tập", "C. Nghĩa vụ lao động", "D. Luật giao thông"], "ans": 1},
      {"q": "What does 'environment' mean?", "opts": ["A. Môi trường", "B. Trường học", "C. Gia đình", "D. Xã hội"], "ans": 0},
      {"q": "'Honest' means _____.", "opts": ["A. Trung thực", "B. Khiêm tốn", "C. Dũng cảm", "D. Chăm chỉ"], "ans": 0}
    ]
  },
  "congnghe": {
    "title": "Môn Công nghệ (Technology)",
    "byStage": {
      "primary": [
        {"en": "Always follow safety rules when using tools.", "ipa": "/ˈɔːl.weɪz ˈfɑː.loʊ ˈseɪf.ti ruːlz wen ˈjuː.zɪŋ tuːlz/", "vi": "Luôn tuân thủ quy tắc an toàn khi sử dụng dụng cụ."},
        {"en": "Let's make a paper flower step by step.", "ipa": "/lets meɪk ə ˈpeɪ.pər ˈflaʊ.ər step baɪ step/", "vi": "Cùng làm bông hoa giấy theo từng bước nhé."},
        {"en": "Use scissors carefully.", "ipa": "/juːz ˈsɪz.ərz ˈker.fə.li/", "vi": "Dùng kéo cẩn thận nhé."},
        {"en": "Prepare paper, glue, and colored pencils.", "ipa": "/prɪˈper ˈpeɪ.pər ɡluː ænd ˈkʌl.ərd ˈpen.səlz/", "vi": "Chuẩn bị giấy, hồ dán và bút chì màu."},
        {"en": "Water the plants every morning.", "ipa": "/ˈwɔː.tər ðə plænts ˈev.ri ˈmɔːr.nɪŋ/", "vi": "Tưới cây mỗi buổi sáng."},
        {"en": "Tidy up your table after you finish.", "ipa": "/ˈtaɪ.di ʌp jɔːr ˈteɪ.bəl ˈæf.tər juː ˈfɪn.ɪʃ/", "vi": "Dọn dẹp bàn sau khi làm xong."}
      ],
      "secondary": [
        {"en": "Read the technical drawing carefully.", "ipa": "/riːd ðə ˈtek.nɪ.kəl ˈdrɔː.ɪŋ ˈker.fə.li/", "vi": "Đọc kỹ bản vẽ kỹ thuật."},
        {"en": "Measure and mark the wood before cutting.", "ipa": "/ˈmeʒ.ər ænd mɑːrk ðə wʊd bɪˈfɔːr ˈkʌt.ɪŋ/", "vi": "Đo và lấy dấu trên gỗ trước khi cắt."},
        {"en": "Turn off the power before checking the electrical circuit.", "ipa": "/tɜːrn ɔːf ðə ˈpaʊ.ər bɪˈfɔːr ˈtʃek.ɪŋ ði ɪˈlek.trɪ.kəl ˈsɜːr.kət/", "vi": "Ngắt điện trước khi kiểm tra mạch điện."},
        {"en": "Choose healthy food and cook it safely.", "ipa": "/tʃuːz ˈhel.θi fuːd ænd kʊk ɪt ˈseɪ.fli/", "vi": "Chọn thực phẩm lành mạnh và chế biến an toàn."},
        {"en": "Plant the seedlings and water them regularly.", "ipa": "/plænt ðə ˈsiːd.lɪŋz ænd ˈwɔː.tər ðem ˈreɡ.jə.lər.li/", "vi": "Trồng cây con và tưới nước thường xuyên."},
        {"en": "Explain how this machine works.", "ipa": "/ɪkˈspleɪn haʊ ðɪs məˈʃiːn wɜːrks/", "vi": "Giải thích cách hoạt động của chiếc máy này."}
      ]
    },
    "quiz": [
      {"q": "What does 'safety rules' mean?", "opts": ["A. Quy tắc an toàn", "B. Bài tập", "C. Trò chơi", "D. Thời khóa biểu"], "ans": 0},
      {"q": "Before making a model, prepare _____.", "opts": ["A. materials", "B. songs", "C. poems", "D. exams"], "ans": 0},
      {"q": "Which word means 'lắp ráp'?", "opts": ["A. Sing", "B. Assemble", "C. Sleep", "D. Run"], "ans": 1},
      {"q": "What does 'scissors' mean?", "opts": ["A. Cái thước", "B. Cái cưa", "C. Cái búa", "D. Cái kéo"], "ans": 3},
      {"q": "Which word means 'mạch điện'?", "opts": ["A. Glue", "B. Electrical circuit", "C. Seedling", "D. Technical drawing"], "ans": 1},
      {"q": "Before checking a circuit, turn off the _____.", "opts": ["A. book", "B. power", "C. music", "D. window"], "ans": 1},
      {"q": "What does 'technical drawing' mean?", "opts": ["A. Bản đồ", "B. Tranh phong cảnh", "C. Biểu đồ", "D. Bản vẽ kỹ thuật"], "ans": 3},
      {"q": "'Seedling' means _____.", "opts": ["A. Lá khô", "B. Hạt muối", "C. Cây con", "D. Quả chín"], "ans": 2}
    ]
  },
  "amnhac": {
    "title": "🎵 Môn Âm nhạc (Music)",
    "byStage": {
      "primary": [
        {"en": "Let's sing together! One, two, three!", "ipa": "/lets sɪŋ təˈɡeð.ər wʌn tuː θriː/", "vi": "Cả lớp cùng hát nào! Một, hai, ba!"},
        {"en": "Clap your hands to the beat and rhythm!", "ipa": "/klæp jɔːr hændz tuː ðə biːt ænd ˈrɪð.əm/", "vi": "Vỗ tay theo phách và nhịp điệu nào!"},
        {"en": "Listen to the song first, then sing along.", "ipa": "/ˈlɪs.ən tuː ðə sɔːŋ fɜːrst ðen sɪŋ əˈlɔːŋ/", "vi": "Nghe bài hát trước, rồi hát theo nhé."},
        {"en": "Sing softly, then sing loudly.", "ipa": "/sɪŋ ˈsɔːft.li ðen sɪŋ ˈlaʊd.li/", "vi": "Hát nhỏ, rồi hát to nào."},
        {"en": "Keep the beat with your hands and feet.", "ipa": "/kiːp ðə biːt wɪð jɔːr hændz ænd fiːt/", "vi": "Giữ nhịp bằng tay và chân nhé."},
        {"en": "Let's listen to Then singing from our hometown.", "ipa": "/lets ˈlɪs.ən tuː ten ˈsɪŋ.ɪŋ frʌm ˈaʊ.ər ˈhoʊm.taʊn/", "vi": "Cùng nghe hát Then của quê hương mình nhé.", "speakEn": "Let's listen to Ten singing from our hometown."}
      ],
      "secondary": [
        {"en": "Analyze the melody, tempo, and dynamics of this musical piece.", "ipa": "/ˈæn.ə.laɪz ðə ˈmel.ə.di ˈtem.poʊ ænd daɪˈnæm.ɪks ʌv ðɪs ˈmjuː.zɪ.kəl piːs/", "vi": "Phân tích giai điệu, nhịp độ và sắc thái tác phẩm."},
        {"en": "Read the notes on the staff and clap the rhythm.", "ipa": "/riːd ðə noʊts ɑːn ðə stæf ænd klæp ðə ˈrɪð.əm/", "vi": "Đọc các nốt nhạc trên khuông và vỗ tay theo tiết tấu."},
        {"en": "Practice the song in two parts.", "ipa": "/ˈpræk.təs ðə sɔːŋ ɪn tuː pɑːrts/", "vi": "Luyện bài hát theo hai bè."},
        {"en": "Play the melody on the recorder.", "ipa": "/pleɪ ðə ˈmel.ə.di ɑːn ðə rɪˈkɔːr.dər/", "vi": "Thổi giai điệu bằng sáo recorder."},
        {"en": "What emotions does this piece of music express?", "ipa": "/wʌt ɪˈmoʊ.ʃənz dʌz ðɪs piːs ʌv ˈmjuː.zɪk ɪkˈspres/", "vi": "Tác phẩm âm nhạc này thể hiện cảm xúc gì?"},
        {"en": "Introduce a traditional instrument of the Tay and Nung people.", "ipa": "/ˌɪn.trəˈduːs ə trəˈdɪʃ.ə.nəl ˈɪn.strə.mənt ʌv ðə taɪ ænd nʊŋ ˈpiː.pəl/", "vi": "Giới thiệu một nhạc cụ truyền thống của người Tày, Nùng.", "speakEn": "Introduce a traditional instrument of the Tai and Noong people."}
      ]
    },
    "quiz": [
      {"q": "What does 'rhythm' mean?", "opts": ["A. Màu sắc", "B. Nhịp điệu", "C. Hình vuông", "D. Bản đồ"], "ans": 1},
      {"q": "What does 'melody' mean?", "opts": ["A. Giai điệu", "B. Nhạc cụ", "C. Ca sĩ", "D. Sân khấu"], "ans": 0},
      {"q": "Which instrument is used in Then singing?", "opts": ["A. Tinh lute (Đàn Tính)", "B. Piano", "C. Drum", "D. Violin"], "ans": 0},
      {"q": "What does 'sing along' mean?", "opts": ["A. Hát to", "B. Hát theo", "C. Hát một mình", "D. Ngừng hát"], "ans": 1},
      {"q": "Which word means 'nốt nhạc'?", "opts": ["A. Dance", "B. Notebook", "C. Drum", "D. Note"], "ans": 3},
      {"q": "'Loudly' is the opposite of _____.", "opts": ["A. happily", "B. quickly", "C. early", "D. softly"], "ans": 3},
      {"q": "What does 'staff' mean in music?", "opts": ["A. Sân khấu", "B. Khuông nhạc", "C. Nhạc sĩ", "D. Ban nhạc"], "ans": 1},
      {"q": "Which instrument do you blow to play?", "opts": ["A. Guitar", "B. Drum", "C. Piano", "D. Recorder"], "ans": 3}
    ]
  },
  "mythuat": {
    "title": "🎨 Môn Mỹ thuật (Fine Arts)",
    "byStage": {
      "primary": [
        {"en": "Take out your drawing paper, pencils, and crayons.", "ipa": "/teɪk aʊt jɔːr ˈdrɔː.ɪŋ ˈpeɪ.pər ˈpen.səlz ænd ˈkreɪ.ɑːnz/", "vi": "Cả lớp lấy giấy vẽ, bút chì và bút sáp màu ra nào."},
        {"en": "Color your picture neatly using bright colors!", "ipa": "/ˈkʌl.ər jɔːr ˈpɪk.tʃər ˈniːt.li ˈjuː.zɪŋ braɪt ˈkʌl.ərz/", "vi": "Tô màu bức tranh thật gọn gàng nhé!"},
        {"en": "Draw your family and color the picture.", "ipa": "/drɔː jɔːr ˈfæm.li ænd ˈkʌl.ər ðə ˈpɪk.tʃər/", "vi": "Vẽ tranh về gia đình em và tô màu."},
        {"en": "Use big shapes and bright colors.", "ipa": "/juːz bɪɡ ʃeɪps ænd braɪt ˈkʌl.ərz/", "vi": "Dùng hình khối lớn và màu sắc tươi sáng."},
        {"en": "Cut and paste paper to make a picture.", "ipa": "/kʌt ænd peɪst ˈpeɪ.pər tuː meɪk ə ˈpɪk.tʃər/", "vi": "Cắt dán giấy để tạo thành bức tranh."},
        {"en": "Show your picture and tell us about it.", "ipa": "/ʃoʊ jɔːr ˈpɪk.tʃər ænd tel ʌs əˈbaʊt ɪt/", "vi": "Giới thiệu bức tranh của em cho cả lớp."}
      ],
      "secondary": [
        {"en": "Pay attention to composition, proportion, and light-shadow contrast.", "ipa": "/peɪ əˈten.ʃən tuː ˌkɑːm.pəˈzɪʃ.ən prəˈpɔːr.ʃən ænd laɪt ˈʃæd.oʊ ˈkɑːn.træst/", "vi": "Chú ý đến bố cục, tỷ lệ và độ tương phản sáng tối."},
        {"en": "Sketch lightly with a pencil first.", "ipa": "/sketʃ ˈlaɪt.li wɪð ə ˈpen.səl fɜːrst/", "vi": "Phác thảo nhẹ bằng bút chì trước."},
        {"en": "Mix the primary colors to make new colors.", "ipa": "/mɪks ðə ˈpraɪ.mer.i ˈkʌl.ərz tuː meɪk nuː ˈkʌl.ərz/", "vi": "Pha các màu cơ bản để tạo ra màu mới."},
        {"en": "Draw a still life with fruit and a vase.", "ipa": "/drɔː ə stɪl laɪf wɪð fruːt ænd ə veɪs/", "vi": "Vẽ tĩnh vật với hoa quả và bình hoa."},
        {"en": "Use patterns from Tay and Nung brocade in your design.", "ipa": "/juːz ˈpæt.ərnz frʌm taɪ ænd nʊŋ broʊˈkeɪd ɪn jɔːr dɪˈzaɪn/", "vi": "Dùng họa tiết thổ cẩm Tày, Nùng trong thiết kế của em.", "speakEn": "Use patterns from Tai and Noong brocade in your design."},
        {"en": "Give feedback on your classmates' artwork.", "ipa": "/ɡɪv ˈfiːd.bæk ɑːn jɔːr ˈklæs.meɪts ˈɑːr.twɜːrk/", "vi": "Nhận xét tác phẩm của các bạn."}
      ]
    },
    "quiz": [
      {"q": "Red, blue, and yellow are primary _____.", "opts": ["A. songs", "B. colors", "C. notes", "D. lines"], "ans": 1},
      {"q": "What does 'sketch' mean?", "opts": ["A. Phác thảo", "B. Ca hát", "C. Nhảy múa", "D. Đọc thơ"], "ans": 0},
      {"q": "Which word means 'tác phẩm mỹ thuật'?", "opts": ["A. Artwork", "B. Homework", "C. Rhythm", "D. Melody"], "ans": 0},
      {"q": "What does 'brush' mean in art class?", "opts": ["A. Thước kẻ", "B. Giấy màu", "C. Cục tẩy", "D. Bút lông"], "ans": 3},
      {"q": "Which word means 'tĩnh vật'?", "opts": ["A. Cartoon", "B. Portrait", "C. Landscape", "D. Still life"], "ans": 3},
      {"q": "Blue and yellow make _____.", "opts": ["A. black", "B. red", "C. green", "D. purple"], "ans": 2},
      {"q": "What does 'pattern' mean?", "opts": ["A. Họa tiết", "B. Khung tranh", "C. Màu nước", "D. Bức tượng"], "ans": 0},
      {"q": "'Portrait' means _____.", "opts": ["A. Tranh cổ động", "B. Tranh chân dung", "C. Tranh tĩnh vật", "D. Tranh phong cảnh"], "ans": 1}
    ]
  },
  "thechat": {
    "title": "🏃 Môn Giáo dục thể chất (PE)",
    "byStage": {
      "primary": [
        {"en": "Line up in four rows and stretch your arms.", "ipa": "/laɪn ʌp ɪn fɔːr roʊz ænd stretʃ jɔːr ɑːrmz/", "vi": "Xếp thành 4 hàng và vươn giãn cánh tay nào."},
        {"en": "Let's warm up before doing exercise.", "ipa": "/lets wɔːrm ʌp bɪˈfɔːr ˈduː.ɪŋ ˈek.sər.saɪz/", "vi": "Chúng ta cùng khởi động trước khi tập luyện nhé."},
        {"en": "Run slowly around the yard two times.", "ipa": "/rʌn ˈsloʊ.li əˈraʊnd ðə jɑːrd tuː taɪmz/", "vi": "Chạy chậm hai vòng quanh sân."},
        {"en": "Jump up and down ten times.", "ipa": "/dʒʌmp ʌp ænd daʊn ten taɪmz/", "vi": "Bật nhảy tại chỗ mười lần."},
        {"en": "Throw the ball to your friend.", "ipa": "/θroʊ ðə bɔːl tuː jɔːr frend/", "vi": "Ném bóng cho bạn nhé."},
        {"en": "Stop and drink some water.", "ipa": "/stɑːp ænd drɪŋk sʌm ˈwɔː.tər/", "vi": "Dừng lại uống nước nào."}
      ],
      "secondary": [
        {"en": "Do some stretching exercises to avoid injury.", "ipa": "/duː sʌm ˈstretʃ.ɪŋ ˈek.sər.saɪ.zəz tuː əˈvɔɪd ˈɪn.dʒər.i/", "vi": "Tập các động tác giãn cơ để tránh chấn thương."},
        {"en": "Dribble the ball and pass it to your teammate.", "ipa": "/ˈdrɪb.əl ðə bɔːl ænd pæs ɪt tuː jɔːr ˈtiː.meɪt/", "vi": "Dẫn bóng và chuyền cho đồng đội."},
        {"en": "Keep your back straight and bend your knees.", "ipa": "/kiːp jɔːr bæk streɪt ænd bend jɔːr niːz/", "vi": "Giữ thẳng lưng và khuỵu gối."},
        {"en": "Breathe in through your nose and breathe out through your mouth.", "ipa": "/briːð ɪn θruː jɔːr noʊz ænd briːð aʊt θruː jɔːr maʊθ/", "vi": "Hít vào bằng mũi, thở ra bằng miệng."},
        {"en": "Play fair and respect your opponents.", "ipa": "/pleɪ fer ænd rɪˈspekt jɔːr əˈpoʊ.nənts/", "vi": "Thi đấu trung thực và tôn trọng đối thủ."},
        {"en": "Cool down and stretch after the game.", "ipa": "/kuːl daʊn ænd stretʃ ˈæf.tər ðə ɡeɪm/", "vi": "Thả lỏng và giãn cơ sau trận đấu."}
      ]
    },
    "quiz": [
      {"q": "What does 'Line up' mean?", "opts": ["A. Ngồi xuống", "B. Xếp hàng", "C. Chạy nhanh", "D. Nghỉ giải lao"], "ans": 1},
      {"q": "Before exercise, we should _____.", "opts": ["A. warm up", "B. sleep", "C. eat candy", "D. sit still"], "ans": 0},
      {"q": "'Breathe in' means _____.", "opts": ["A. Thở ra", "B. Hít vào", "C. Nhảy lên", "D. Vỗ tay"], "ans": 1},
      {"q": "What does 'teammate' mean?", "opts": ["A. Trọng tài", "B. Khán giả", "C. Đồng đội", "D. Đối thủ"], "ans": 2},
      {"q": "Which word means 'chấn thương'?", "opts": ["A. Victory", "B. Energy", "C. Holiday", "D. Injury"], "ans": 3},
      {"q": "'Pass the ball' means _____.", "opts": ["A. Giữ bóng", "B. Ném rổ", "C. Chuyền bóng", "D. Sút bóng"], "ans": 2},
      {"q": "After the game, we should _____.", "opts": ["A. sleep on the field", "B. cool down", "C. shout loudly", "D. eat candy"], "ans": 1},
      {"q": "What does 'opponent' mean?", "opts": ["A. Đối thủ", "B. Huấn luyện viên", "C. Đồng đội", "D. Bạn thân"], "ans": 0}
    ]
  },
  "hdtn": {
    "title": "Hoạt động trải nghiệm / Hướng nghiệp",
    "byStage": {
      "primary": [
        {"en": "Let's work together to plan our class activity.", "ipa": "/lets wɜːrk təˈɡeð.ər tuː plæn ˈaʊ.ər klæs ækˈtɪv.ə.ti/", "vi": "Cùng nhau lập kế hoạch cho hoạt động của lớp nhé."},
        {"en": "Let's clean our classroom together.", "ipa": "/lets kliːn ˈaʊ.ər ˈklæs.ruːm təˈɡeð.ər/", "vi": "Cùng nhau làm sạch lớp học nào."},
        {"en": "What do you want to be when you grow up?", "ipa": "/wʌt duː juː wɑːnt tuː biː wen juː ɡroʊ ʌp/", "vi": "Lớn lên em muốn làm nghề gì?"},
        {"en": "Make a card for your teacher.", "ipa": "/meɪk ə kɑːrd fɔːr jɔːr ˈtiː.tʃər/", "vi": "Làm một tấm thiệp tặng thầy cô."},
        {"en": "Let's plant a tree in the school garden.", "ipa": "/lets plænt ə triː ɪn ðə skuːl ˈɡɑːr.dən/", "vi": "Cùng trồng cây trong vườn trường nào."},
        {"en": "Share one thing you are proud of.", "ipa": "/ʃer wʌn θɪŋ juː ɑːr praʊd ʌv/", "vi": "Chia sẻ một điều em tự hào nhé."}
      ],
      "secondary": [
        {"en": "Set a goal for this semester and make a plan to achieve it.", "ipa": "/set ə ɡoʊl fɔːr ðɪs səˈmes.tər ænd meɪk ə plæn tuː əˈtʃiːv ɪt/", "vi": "Đặt mục tiêu cho học kỳ này và lập kế hoạch thực hiện."},
        {"en": "Learn about the jobs in your local area.", "ipa": "/lɜːrn əˈbaʊt ðə dʒɑːbz ɪn jɔːr ˈloʊ.kəl ˈer.i.ə/", "vi": "Tìm hiểu các nghề nghiệp ở địa phương em."},
        {"en": "Work in teams to organize a charity event.", "ipa": "/wɜːrk ɪn tiːmz tuː ˈɔːr.ɡə.naɪz ə ˈtʃer.ɪ.ti ɪˈvent/", "vi": "Làm việc nhóm để tổ chức một hoạt động thiện nguyện."},
        {"en": "Manage your time wisely between study and rest.", "ipa": "/ˈmæn.ədʒ jɔːr taɪm ˈwaɪz.li bɪˈtwiːn ˈstʌd.i ænd rest/", "vi": "Sắp xếp thời gian hợp lý giữa học tập và nghỉ ngơi."},
        {"en": "Talk about your strengths and weaknesses.", "ipa": "/tɔːk əˈbaʊt jɔːr streŋkθs ænd ˈwiːk.nə.səz/", "vi": "Nói về điểm mạnh và điểm yếu của bản thân."},
        {"en": "What skills do you need for your dream job?", "ipa": "/wʌt skɪlz duː juː niːd fɔːr jɔːr driːm dʒɑːb/", "vi": "Nghề mơ ước của em cần những kỹ năng gì?"}
      ]
    },
    "quiz": [
      {"q": "What does 'experience' mean?", "opts": ["A. Trải nghiệm", "B. Bài kiểm tra", "C. Sách", "D. Bảng"], "ans": 0},
      {"q": "What does 'teamwork' mean?", "opts": ["A. Cá nhân", "B. Làm việc nhóm", "C. Nghỉ", "D. Tự học"], "ans": 1},
      {"q": "'Dream job' means _____.", "opts": ["A. Nghề nghiệp mơ ước", "B. Bài tập khó", "C. Môn học", "D. Du lịch"], "ans": 0},
      {"q": "What does 'plan' mean?", "opts": ["A. Trò chơi", "B. Cái cây", "C. Kế hoạch", "D. Bài hát"], "ans": 2},
      {"q": "Which word means 'điểm mạnh'?", "opts": ["A. Rest", "B. Teamwork", "C. Strength", "D. Weakness"], "ans": 2},
      {"q": "'Charity event' means _____.", "opts": ["A. Buổi thi đấu", "B. Bữa tiệc sinh nhật", "C. Hoạt động thiện nguyện", "D. Giờ kiểm tra"], "ans": 2},
      {"q": "What does 'skill' mean?", "opts": ["A. Kỹ năng", "B. Thời gian", "C. Trường học", "D. Sở thích"], "ans": 0},
      {"q": "'Grow up' means _____.", "opts": ["A. Đi học", "B. Chơi đùa", "C. Lớn lên", "D. Ngủ dậy"], "ans": 2}
    ]
  },
  "langson": {
    "title": "🏔️ Giáo dục địa phương Lạng Sơn",
    "items": [
      {"en": "Welcome to Lang Son, a beautiful mountainous province in northern Vietnam!", "ipa": "/ˈwel.kəm tuː læŋ sɜːn ə ˈbjuː.tə.fəl ˈmaʊn.tə.nəs ˈprɑː.vəns ɪn ˈnɔːr.ðərn viˌetˈnɑːm/", "vi": "Chào mừng đến với Lạng Sơn, tỉnh miền núi xinh đẹp ở phía Bắc Việt Nam!", "speakEn": "Welcome to Lahng Surn, a beautiful mountainous province in northern Vietnam!"},
      {"en": "Chi Lang Pass is a famous historical site symbolizing Vietnamese patriotism.", "ipa": "/tʃiː læŋ pæs ɪz ə ˈfeɪ.məs hɪˈstɔːr.ɪ.kəl saɪt ˈsɪm.bə.laɪ.zɪŋ viˌet.nɑːˈmiːs ˈpeɪ.tri.ə.tɪz.əm/", "vi": "Ải Chi Lăng là di tích lịch sử nổi tiếng biểu tượng cho lòng yêu nước của dân tộc.", "speakEn": "Chee Lahng Pass is a famous historical site symbolizing Vietnamese patriotism."},
      {"en": "Tam Thanh Cave and Mac Dynasty Citadel are must-visit landmarks in Lang Son.", "ipa": "/tæm tæn keɪv ænd mæk ˈdaɪ.nə.sti ˈsɪt.ə.del ɑːr mʌst ˈvɪz.ɪt ˈlænd.mɑːrks ɪn læŋ sɜːn/", "vi": "Động Tam Thanh và Thành nhà Mạc là những danh thắng không thể bỏ qua ở Lạng Sơn.", "speakEn": "Tahm Tahn Cave and Mahk Dynasty Citadel are must-visit landmarks in Lahng Surn."},
      {"en": "Practices of Then by the Tay, Nung, and Thai ethnic groups are inscribed by UNESCO as an Intangible Cultural Heritage of Humanity.", "ipa": "/ˈpræk.tə.səz ʌv ten baɪ ðə taɪ nʊŋ ænd taɪ ˈeθ.nɪk ɡruːps ɑːr ɪnˈskraɪbd baɪ juˈnes.koʊ æz ən ɪnˈtæn.dʒə.bəl ˈkʌl.tʃər.əl ˈher.ə.tədʒ ʌv hjuˈmæn.ɪ.ti/", "vi": "Thực hành Then của đồng bào dân tộc Tày – Nùng – Thái được UNESCO ghi danh là di sản văn hóa phi vật thể đại diện nhân loại.", "speakEn": "Practices of Ten by the Tai, Noong, and Thai ethnic groups are inscribed by UNESCO as an Intangible Cultural Heritage of Humanity."},
      {"en": "Lang Son is famous for roast duck and roast pork.", "ipa": "/læŋ sɜːn ɪz ˈfeɪ.məs fɔːr roʊst dʌk ænd roʊst pɔːrk/", "vi": "Lạng Sơn nổi tiếng với món vịt quay, lợn quay.", "speakEn": "Lahng Surn is famous for roast duck and roast pork."},
      {"en": "Mau Son Mountain is famous for its cool weather and sometimes frost in winter.", "ipa": "/maʊ sɜːn ˈmaʊn.tən ɪz ˈfeɪ.məs fɔːr ɪts kuːl ˈweð.ər ænd ˈsʌm.taɪmz frɔːst ɪn ˈwɪn.tər/", "vi": "Núi Mẫu Sơn nổi tiếng với khí hậu mát mẻ, mùa đông có khi có băng giá.", "speakEn": "Mow Surn Mountain is famous for its cool weather and sometimes frost in winter."},
      {"en": "The Ky Cung River flows through Lang Son City.", "ipa": "/ðə kiː kʊŋ ˈrɪv.ər floʊz θruː læŋ sɜːn ˈsɪt.i/", "vi": "Sông Kỳ Cùng chảy qua thành phố Lạng Sơn.", "speakEn": "The Kee Koong River flows through Lahng Surn City."},
      {"en": "Chi Lang custard apples are sweet and famous across Vietnam.", "ipa": "/tʃiː læŋ ˈkʌs.tərd ˈæp.əlz ɑːr swiːt ænd ˈfeɪ.məs əˈkrɔːs viˌetˈnɑːm/", "vi": "Na Chi Lăng ngọt và nổi tiếng khắp cả nước.", "speakEn": "Chee Lahng custard apples are sweet and famous across Vietnam."},
      {"en": "Lang Son is famous for star anise, a fragrant spice.", "ipa": "/læŋ sɜːn ɪz ˈfeɪ.məs fɔːr stɑːr ˈæn.əs ə ˈfreɪ.ɡrənt spaɪs/", "vi": "Lạng Sơn nổi tiếng với hoa hồi, một loại gia vị thơm.", "speakEn": "Lahng Surn is famous for star anise, a fragrant spice."},
      {"en": "The Long Tong Festival is held in spring to pray for a good harvest.", "ipa": "/ðə lɔːŋ tɔːŋ ˈfes.tə.vəl ɪz held ɪn sprɪŋ tuː preɪ fɔːr ə ɡʊd ˈhɑːr.vəst/", "vi": "Lễ hội Lồng Tồng được tổ chức vào mùa xuân để cầu mùa màng bội thu."}
    ],
    "quiz": [
      {"q": "Which traditional music is UNESCO-recognized in Lang Son?", "opts": ["A. Quan ho", "B. Practices of Then (Thực hành Then)", "C. Opera", "D. Jazz"], "ans": 1},
      {"q": "What is 'Chi Lang Pass' in Vietnamese?", "opts": ["A. Động Tam Thanh", "B. Mẫu Sơn", "C. Ải Chi Lăng", "D. Chợ Đông Kinh"], "ans": 2},
      {"q": "Which dishes are famous specialties of Lang Son?", "opts": ["A. Roast duck & Roast pork", "B. Pizza", "C. Sushi", "D. Burger"], "ans": 0},
      {"q": "What is 'custard apple' in Vietnamese?", "opts": ["A. Quả mận", "B. Quả quýt", "C. Quả hồng", "D. Quả na"], "ans": 3},
      {"q": "Which river flows through Lang Son City?", "opts": ["A. Perfume River", "B. Mekong River", "C. Red River", "D. Ky Cung River"], "ans": 3},
      {"q": "Mau Son Mountain is famous for its _____ weather.", "opts": ["A. dry desert", "B. very hot", "C. tropical beach", "D. cool"], "ans": 3},
      {"q": "'Star anise' in Vietnamese is _____.", "opts": ["A. Hoa hồi", "B. Hạt tiêu", "C. Quế", "D. Gừng"], "ans": 0},
      {"q": "The Long Tong Festival is held in _____.", "opts": ["A. autumn", "B. spring", "C. summer", "D. winter"], "ans": 1}
    ]
  }
};
