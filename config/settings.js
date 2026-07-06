/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║           OCEAN BIRTHDAY — SEMUA PENGATURAN DI SINI         ║
 * ║  Kamu HANYA perlu edit file ini. Tidak perlu buka file lain. ║
 * ╚══════════════════════════════════════════════════════════════╝
 *
 *  Cara pakai:
 *  1. Baca setiap bagian (1–7)
 *  2. Ganti nilai yang ada tanda  ← GANTI INI
 *  3. Simpan file → refresh browser
 */

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   1. PIN MASUK
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   PIN 4–6 angka yang harus diketik tamu untuk membuka website.  */
const WEBSITE_PIN = "1808";              // ← GANTI PIN

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   2. NAMA PENERIMA
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Nama yang muncul di halaman utama (hero).                      */
const RECIPIENT_NAME = "Princess Achin";           // ← GANTI NAMA


/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   3. MUSIK
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   FILE MUSIK  → taruh di:  assets/music/song1.mp3
   FOTO COVER  → taruh di:  assets/music/song1.jpeg  (rasio 3:4)
   Lalu ganti judul dan nama artis di bawah ini.                  */
const MUSIC_TRACKS = [
  {
    title:  "BUNGA MAAF",             // ← GANTI JUDUL LAGU
    artist: "THE LANTIS",                   // ← GANTI NAMA ARTIS
    src:    "assets/music/song1.mp3",    //   (nama file mp3 — jangan diubah kecuali nama filenya beda)
    cover:  "assets/music/song1.jpeg",   //   (nama file cover — jangan diubah kecuali nama filenya beda)
    startTime: 0,                           // ← MULAI DARI DETIK KE BERAPA
  },
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   4. FOTO GALERI
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Taruh foto di:  assets/images/
   Nama file harus:  img1.jpeg  img2.jpeg  … img8.jpeg
   Ganti caption (keterangan foto) di setiap baris.               */
const GALLERY_PHOTOS = [
  { file: "img1.jpeg", caption: "i'm sorry kalau selama ni i buat awak rasa tak dihargai, awak deserve so much better than that." },  // ← GANTI CAPTION
  { file: "img2.jpeg", caption: "maaf sebab i selalu ambil awak for granted, padahal awak selalu ada." },
  { file: "img3.jpeg", caption: "i genuinely regret buat awak sedih, that was never my intention pun." },
  { file: "img4.jpeg", caption: "maaf ya kalau kata-kata i pernah lukakan hati awak, i should've been more careful." },
  { file: "img5.jpeg", caption: "i'm sorry for not being there masa awak paling perlukan i." },
  { file: "img6.jpeg", caption: "maaf sebab i selalu keras kepala, padahal awak cuma nak yang terbaik untuk kita." },
  { file: "img7.jpeg", caption: "i owe you a proper apology, and i mean every word of it, fr." },
  { file: "img8.jpeg", caption: "maaf ya, i tau kata-kata je tak cukup, but i really am sorry." },
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   5. ISI SURAT
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Setiap string adalah satu paragraf.
   Bisa ditambah atau dikurangi paragrafnya.                       */
const LETTER_PARAGRAPHS = [
"Hi baobao achin❤️, i nak minta maaf kalau selama ni i pernah buat salah dengan you, sama ada besar atau kecil. i harap you tak simpan apa-apa dalam hati, and i really don't want you pendam rasa kecewa atau fikir nak revenge on me. kalau ada apa-apa yang buat hati you tak selesa, please bagitahu i sebab i nak kita settle everything together. i tak nak ada benda yang terbuku dalam hati you.",
"i cuma nak kita bahagia together, selalu rasa yang kita ada untuk each other tak kira apa pun yang jadi. i harap kita boleh go through everything together, support each other dalam susah dan senang, and slowly build the future yang kita sama-sama impikan. i really hope one day, insyaAllah soon, kita boleh jadi a happy couple and a happy family.",
"nothing will ever change how much i love you. i'm really, really sorry for every mistake yang i pernah buat. i tahu i tak perfect, but i akan always try to be a better person for you, sebab you memang sangat bermakna dalam hidup i. thank you sebab masih pilih i, masih sabar dengan i, dan masih sayang i sampai sekarang.",
"i nak you selalu ada dengan i, sebab honestly i tak boleh bayang hidup i tanpa you. i love you so much, baobao❤️ i rela buat apa yang i mampu untuk jaga hati you, bahagiakan you, dan terus dapatkan cinta (chinta😛) you setiap hari. thank you for always being here for me, and i harap kita akan terus pilih each other, today, tomorrow, and forever."

];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   6. KENANGAN (TIMELINE)
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   depth  = kedalaman yang ditampilkan (label saja)
   year   = judul bab
   title  = judul kenangan
   text   = isi cerita                                             */
const MEMORIES = [
  {
    depth: "2m",
    year:  "Chapter One",
    title: "where it went wrong",
    text:  "that exact moment i realized i'd messed up, dan tiba-tiba semuanya terasa berat sebab i tau i yang salah.",
  },
  {
    depth: "8m",
    year:  "Chapter Two",
    title: "the silent days",
    text:  "literally cuma kesunyian, i, and all the things i wish i'd said sooner, sorry.",
  },
  {
    depth: "16m",
    year:  "Chapter Three",
    title: "carrying the guilt",
    text:  "i've been carrying this guilt fr, rasa bersalah tu memang berat, but i knew i had to be honest and minta maaf.",
  },
  {
    depth: "24m",
    year:  "Chapter Four",
    title: "asking for forgiveness",
    text:  "you deserve honesty and a real apology, yang datang betul-betul dari hati i, tak kira berapa lama pun masa yang diperlukan.",
  },
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   7. UCAPAN
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   icon: wave | shell | star | compass | anchor | heart
   text: isi ucapannya                                            */
const WISHES = [
  { icon: "wave",    text: "i'm sorry, betul-betul minta maaf atas semua kesilapan i, awak tak patut rasa macam tu sebab i." },
  { icon: "shell",   text: "maaf sebab i tak selalu jaga hati awak macam sepatutnya, awak deserve someone yang lebih peka." },
  { icon: "star",    text: "i hope awak boleh nampak yang i genuinely regret buat awak sedih, and i'm working on being better, no cap." },
  { icon: "compass", text: "whatever happens lepas ni, i hope awak tau yang penyesalan i ini ikhlas, bukan sekadar kata-kata." },
  { icon: "anchor",  text: "i'm sorry, and i'll try untuk lebih bertanggungjawab lepas ni, sebab awak memang deserve better." },
  { icon: "heart",   text: "i'm truly sorry istg — harap awak boleh maafkan i, sikit demi sikit, bila awak dah bersedia." },
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   JANGAN EDIT DI BAWAH INI
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
(function (window) {
  window.WEBSITE_PIN = String(WEBSITE_PIN);
  /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   8. WHATSAPP REPLY BUTTON
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Nomor WA untuk membalas pesan setelah lilin ditiup.
   Gunakan format internasional tanpa tanda + (contoh: 62812...) */
const WHATSAPP_NUMBER = "60136506768";   // ← GANTI NOMOR WA YANG ORDER
const WHATSAPP_MESSAGE = "heyy i just opened the bottle, thank you sebab dengar minta maaf i, it means a lot ✨"; // ← GANTI PESAN OTOMATIS

window.OCEAN_SETTINGS = {
    recipientName:    String(RECIPIENT_NAME),
    galleryPhotos:    GALLERY_PHOTOS,
    musicTracks:      MUSIC_TRACKS,
    letterParagraphs: LETTER_PARAGRAPHS,
    memories:         MEMORIES,
    wishes:           WISHES,
    whatsappNumber:   WHATSAPP_NUMBER,
    whatsappMessage:  WHATSAPP_MESSAGE
  };
})(window);