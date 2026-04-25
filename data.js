// ════════════════════════════════════════════════════════
// FILE: data.js  —  DỮ LIỆU BỘ FLASHCARD
// ════════════════════════════════════════════════════════
// Nhiệm vụ: Chứa toàn bộ dữ liệu của bài học:
//           tiêu đề, danh mục, và danh sách từ vựng.
//
// ĐỂ DÙNG CHO BÀI HỌC MỚI, chỉ sửa file này:
//
//   Bước 1 — Đổi LESSON_INFO:
//     • unitTag  : tên hiển thị trên badge (vd. "CAM 19 · Test 3.2")
//     • title    : tiêu đề lớn của bộ flashcard
//     • subtitle : tên paragraph / phần (vd. "Paragraph 1")
//
//   Bước 2 — Thay allCards bằng từ vựng mới:
//     Mỗi card gồm 5 trường:
//       cat      → danh mục (phải trùng tên với một phần tử trong CATS)
//       type     → nhãn hiển thị trên thẻ (vd. "Noun", "Verb", "Phrase")
//       word     → từ cần học
//       phonetic → phiên âm IPA; để chuỗi rỗng "" nếu không có
//       example  → câu ví dụ; bọc từ cần học bằng <strong>...</strong>
//
//   Bước 3 — Cập nhật CATS nếu cần:
//     Phần tử đầu tiên LUÔN là "All".
//     Thêm/bớt danh mục cho khớp với cat trong allCards.
// ════════════════════════════════════════════════════════

// ── Thông tin tiêu đề ──────────────────────────────────
const LESSON_INFO = {
  unitTag: "CAM 19 · Test 3.2",
  title: "The Global Importance of Wetlands",
  subtitle: "Paragraph C",
};

// ── Danh sách từ vựng ──────────────────────────────────
const allCards = [

  // NOUNS

  {
    cat: "Nouns", type: "Noun", word: "purpose", phonetic: "/ˈpɜːpəs/",
    example: "His <strong>purpose</strong> is to study, not scroll all day."
  },
  {
    cat: "Nouns", type: "Noun", word: "key tools", phonetic: "/kiː tuːlz/",
    example: "His <strong>key tools</strong> are a phone and a notebook."
  },
  {
    cat: "Nouns", type: "Noun", word: "climate change", phonetic: "/ˈklaɪmət tʃeɪndʒ/",
    example: "<strong>Climate change</strong> makes summers too hot now."
  },
  {
    cat: "Nouns", type: "Noun", word: "the planet", phonetic: "/ˈplænɪt/",
    example: "<strong>The planet</strong> is tired of your trash."
  },
  {
    cat: "Nouns", type: "Noun", word: "coastal areas", phonetic: "/ˈkəʊstl ˈeəriəz/",
    example: "<strong>Coastal areas</strong> have many beaches."
  },
  {
    cat: "Nouns", type: "Noun", word: "sea-level rise", phonetic: "/ˈsiː ˌlevl raɪz/",
    example: "<strong>Sea-level rise</strong> affects many homes."
  },
  {
    cat: "Nouns", type: "Noun", word: "extreme weather event", phonetic: "/ɪkˈstriːm ˈweðə(r) ɪˈvent/",
    example: "An <strong>extreme weather event</strong> brings heavy rain."
  },
  {
    cat: "Nouns", type: "Noun", word: "hurricanes", phonetic: "/ˈhʌrɪkənz/",
    example: "<strong>Hurricanes</strong> hit the coast every year."
  },
  {
    cat: "Nouns", type: "Noun", word: "shelter", phonetic: "/ˈʃeltə(r)/",
    example: "The <strong>shelter</strong> keeps people safe."
  },
  {
    cat: "Nouns", type: "Noun", word: "flooding", phonetic: "/ˈflʌdɪŋ/",
    example: "<strong>Flooding</strong> covers the streets after rain."
  },
  {
    cat: "Nouns", type: "Noun", word: "storms", phonetic: "/stɔːmz/",
    example: "<strong>Storms</strong> bring strong wind and rain."
  },
  {
    cat: "Nouns", type: "Noun", word: "shade", phonetic: "/ʃeɪd/",
    example: "The <strong>shade</strong> under the tree is cool."
  },

  // VERBS

  {
    cat: "Verbs", type: "Verb", word: "serve", phonetic: "/sɜːv/",
    example: "He <strong>serves</strong> food but eats first."
  },
  {
    cat: "Verbs", type: "Verb", word: "mitigate", phonetic: "/ˈmɪtɪɡeɪt/",
    example: "Wetlands help to <strong>mitigate</strong> climate change."
  },
  {
    cat: "Verbs", type: "Verb", word: "provide", phonetic: "/prəˈvaɪd/",
    example: "He <strong>provides</strong> snacks but takes most."
  },
  {
    cat: "Verbs", type: "Verb", word: "restore", phonetic: "/rɪˈstɔː(r)/",
    example: "They <strong>restore</strong> the room after the mess."
  },
  {
    cat: "Verbs", type: "Verb", word: "create", phonetic: "/kriˈeɪt/",
    example: "She <strong>creates</strong> a plan in five minutes."
  },
  {
    cat: "Verbs", type: "Verb", word: "implement", phonetic: "/ˈɪmplɪment/",
    example: "They <strong>implement</strong> the plan today."
  },

  // ADJECTIVES

  {
    cat: "Adjectives", type: "Adjective", word: "crucial", phonetic: "/ˈkruːʃl/",
    example: "This step is <strong>crucial</strong> for the test."
  },

  // ADVERBS

  {
    cat: "Adverbs", type: "Adverb", word: "substantially", phonetic: "/səbˈstænʃəli/",
    example: "His score improves <strong>substantially</strong>."
  },

];

// ── Danh mục tab ───────────────────────────────────────
// Phần tử đầu tiên phải luôn là "All".
// Các phần tử còn lại phải khớp với giá trị cat trong allCards.
const CATS = ["All", "Nouns", "Verbs", "Adjectives", "Adverbs"];
