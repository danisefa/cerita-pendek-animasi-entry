import { mkdirSync, writeFileSync } from "node:fs";

const story = `Di ujung dermaga, Nek Sari menyimpan suara laut dalam botol-botol kaca. Setiap pagi ia menutup satu botol, menulis nama di kertas kecil, dan meletakkannya di rak bambu: suara ombak untuk nelayan yang tak pulang, suara hujan untuk anak yang merantau, suara tawa untuk ibu yang sudah tiada.

Sejak badai menelan perahu Bapak, laut di desa itu diam. Tak ada debur, tak ada desir — hanya botol-botol Nek Sari yang berdenting pelan saat angin lewat.

Suatu subuh, Dika, bocah sepuluh tahun, mengendap ke gubuk itu dan mengambil botol bertuliskan satu kata: Bapak. Tangannya gemetar membuka sumbat gabus. Yang keluar bukan ombak, melainkan tawa Bapak, memanggil namanya dari perahu, seperti dulu sebelum badai.

Nek Sari muncul di pintu, tidak marah. "Laut diam karena semua suaranya kusimpan," katanya, lalu membuka sumbat botol terakhir di atas ombak. Suara-suara itu pulang — dan untuk pertama kalinya sejak badai, laut berbunyi lagi, menjawab tawa Dika.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", story, "utf8");
