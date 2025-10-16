// ====== Import Library ======
const bcrypt = require('bcrypt');
const readlineSync = require('readline-sync');

// ====== Fungsi Hash Password ======
async function hashPassword(password) {
  const saltRounds = 10;
  const salt = await bcrypt.genSalt(saltRounds);
  const hashed = await bcrypt.hash(password, salt);

  console.log("\n✨ Password asli    :", password);
  console.log("🧂 Salt unik         :", salt);
  console.log("🔒 Password ter-hash :", hashed);
  return hashed;
}

// ====== Fungsi Verifikasi (dengan batas percobaan) ======
async function multiTryVerify(hashedPassword, maxAttempts = 5) {
  console.log(`\n🔁 Kamu bisa mencoba verifikasi hingga ${maxAttempts} kali. Ketik 'q' lalu Enter untuk keluar.`);
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const input = readlineSync.question(`\n🔐 Percobaan ${attempt}/${maxAttempts} — Masukkan password: `, {
      hideEchoBack: true // menyembunyikan input user
    });

    // Jika user mengetik 'q', keluar dari program
    if (input.trim().toLowerCase() === 'q') {
      console.log("ℹ️  Dibatalkan oleh pengguna.");
      return false;
    }

    const ok = await bcrypt.compare(input, hashedPassword);
    if (ok) {
      console.log("\n✅ Password valid! Akses diizinkan!");
      return true;
    } else {
      console.log("❌ Password salah!");
      if (attempt < maxAttempts) {
        console.log("➡️  Coba lagi atau ketik 'q' untuk keluar.");
      } else {
        console.log("⚠️  Batas percobaan habis.");
      }
    }
  }
  return false;
}

// ====== Program Utama ======
(async () => {
  console.log("🔐 Program Hashing & Verifikasi Password (Versi Readline-Sync)\n");

  // Input password untuk di-hash
  const pw = readlineSync.question("🔑 Masukkan password yang ingin di-hash: ", {
    hideEchoBack: true // agar input tersembunyi
  });

  // Hash password + tampilkan hasil
  const hashed = await hashPassword(pw);

  // Lakukan verifikasi
  await multiTryVerify(hashed, 5);

  console.log("\n👋 Program selesai!");
})();