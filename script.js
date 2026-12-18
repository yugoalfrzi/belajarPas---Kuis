const soalKuis = [
  {
    pertanyaan: "Ada materi baru yang harus kamu kuasai sendiri. Kamu mulai dari…",
    pilihan: [
      { teks: "Langsung mencoba contoh soal atau praktik kecil", gaya: "K" },
      { teks: "Mencari video atau infografis tentangnya", gaya: "V" },
      { teks: "Mencari penjelasan yang bisa didengarkan, atau bertanya ke teman", gaya: "A" },
    ],
  },
  {
    pertanyaan: "Cara kamu mengingat rumus atau istilah baru?",
    pilihan: [
      { teks: "Mengucapkannya atau menjelaskannya dengan suara", gaya: "A" },
      { teks: "Mengerjakannya berulang lewat latihan", gaya: "K" },
      { teks: "Membayangkan skema atau tulisannya", gaya: "V" },
    ],
  },
  {
    pertanyaan: "Teman minta diajari memakai aplikasi yang baru kamu kuasai. Kamu…",
    pilihan: [
      { teks: "Menunjukkan layar atau menggambar alurnya", gaya: "V" },
      { teks: "Mengajaknya langsung mencoba bersama", gaya: "K" },
      { teks: "Menjelaskannya lewat kata-kata", gaya: "A" },
    ],
  },
  {
    pertanyaan: "Saat ujian, apa yang paling membantu kamu mengingat?",
    pilihan: [
      { teks: "Penjelasan guru atau suaramu sendiri saat belajar", gaya: "A" },
      { teks: "Bayangan halaman catatan atau slide", gaya: "V" },
      { teks: "Momen saat kamu mengerjakan soal latihan", gaya: "K" },
    ],
  },
  {
    pertanyaan: "Saat menyusun catatan, kamu cenderung…",
    pilihan: [
      { teks: "Menulis ulang dan membuat contoh sendiri", gaya: "K" },
      { teks: "Memakai warna, tabel, atau diagram", gaya: "V" },
      { teks: "Merekam suara atau membacanya keras-keras", gaya: "A" },
    ],
  },
  {
    pertanyaan: "Apa yang paling cepat membuat konsentrasimu buyar?",
    pilihan: [
      { teks: "Suara bising atau obrolan di sekitar", gaya: "A" },
      { teks: "Harus duduk diam terlalu lama", gaya: "K" },
      { teks: "Ruangan berantakan atau banyak orang lalu-lalang", gaya: "V" },
    ],
  },
  {
    pertanyaan: "Di kerja kelompok, peran yang paling nyaman buatmu?",
    pilihan: [
      { teks: "Membuat prototipe atau demonstrasi", gaya: "K" },
      { teks: "Presentasi dan berdiskusi", gaya: "A" },
      { teks: "Membuat slide atau desain", gaya: "V" },
    ],
  },
  {
    pertanyaan: "Setelah belajar satu jam, cara kamu mengecek sudah paham atau belum?",
    pilihan: [
      { teks: "Menggambar ulang peta konsepnya dari ingatan", gaya: "V" },
      { teks: "Mengerjakan soal latihan", gaya: "K" },
      { teks: "Menjelaskan ulang ke orang lain", gaya: "A" },
    ],
  },
];

const hasilGaya = {
  V: {
    label: "Visual",
    deskripsi:
      "Kamu menyerap informasi paling baik lewat apa yang kamu lihat. Diagram, warna, dan gambaran visual membantu otakmu memproses dan mengingat lebih lama.",
    tips: [
      "Buat mind map atau peta konsep setelah belajar materi baru.",
      "Pakai stabilo warna berbeda untuk membedakan kategori catatan.",
      "Ubah teks panjang jadi tabel, skema, atau infografis sederhana.",
      "Pilih tempat belajar yang rapi dan minim gangguan visual.",
    ],
  },
  A: {
    label: "Auditori",
    deskripsi:
      "Kamu lebih mudah memahami lewat suara dan percakapan. Mendengar penjelasan langsung atau mendiskusikan materi membuatmu jauh lebih cepat menangkap isi.",
    tips: [
      "Baca catatan keras-keras atau rekam penjelasanmu sendiri.",
      "Diskusikan materi dengan teman, bahkan sekadar menjelaskan ulang.",
      "Gunakan podcast atau video penjelasan sebagai pelengkap buku.",
      "Belajar di tempat yang tenang, jauh dari obrolan yang mengganggu.",
    ],
  },
  K: {
    label: "Kinestetik",
    deskripsi:
      "Kamu belajar paling efektif lewat pengalaman langsung. Mencoba, mengerjakan, dan bergerak adalah cara otakmu membangun pemahaman yang kuat.",
    tips: [
      "Langsung kerjakan soal latihan setelah membaca materi, jangan tunggu paham dulu.",
      "Buat jadwal belajar dengan sesi pendek dan jeda aktif di antaranya.",
      "Kalau bisa, peragakan konsep secara fisik atau buat modelnya.",
      "Belajar sambil berjalan ringan atau dengan tangan yang bergerak (nulis, coret, dll).",
    ],
  },
};

// State
let jawabanUser = Array(soalKuis.length).fill(null);
let indeksSoalAktif = 0;
let timerAdvance = null;

// Elemen DOM
const layarOpening   = document.querySelector(".opening");
const layarQuiz      = document.getElementById("layar-quiz");
const layarFormulir  = document.getElementById("layar-formulir");
const layarHasil     = document.getElementById("layar-hasil");

const tombolMulai    = document.getElementById("start-btn");
const progresEl      = document.getElementById("progres");
const nomorSoalEl    = document.getElementById("nomor-soal");
const teksSoalEl     = document.getElementById("teks-soal");
const daftarPilihan  = document.getElementById("daftar-pilihan");
const tombolKembali  = document.getElementById("tombol-kembali");

const formulir       = document.getElementById("formulir");
const inputNama      = document.getElementById("input-nama");
const inputEmail     = document.getElementById("input-email");
const pesanError     = document.getElementById("pesan-error");

const sapaanEl       = document.getElementById("sapaan");
const jenisGayaEl    = document.getElementById("jenis-gaya");
const deskripsiGayaEl= document.getElementById("deskripsi-gaya");
const skorEl         = document.getElementById("skor");
const daftarTipsEl   = document.getElementById("daftar-tips");
const tombolUlang    = document.getElementById("tombol-ulang");

// Semua layar yang bisa aktif
const semuaLayar = [layarOpening, layarQuiz, layarFormulir, layarHasil];

// Utilitas: tampilkan satu layar, sembunyikan sisanya
function tampilkanLayar(target) {
  semuaLayar.forEach((l) => l.classList.remove("aktif"));
  target.classList.add("aktif");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Render soal
function renderSoal(indeks) {
  const soal  = soalKuis[indeks];
  const total = soalKuis.length;

  // Progress bar
  const persen = Math.round((indeks / total) * 100);
  progresEl.style.width = persen + "%";

  nomorSoalEl.textContent = `Pertanyaan ${indeks + 1} dari ${total}`;
  teksSoalEl.textContent  = soal.pertanyaan;

  // Render pilihan
  daftarPilihan.innerHTML = "";
  soal.pilihan.forEach((p, i) => {
    const btn = document.createElement("button");
    btn.type      = "button";
    btn.className = "pilihan-btn";
    btn.textContent = p.teks;
    if (jawabanUser[indeks] === i) btn.classList.add("terpilih");
    btn.addEventListener("click", () => pilihJawaban(indeks, i, btn));
    daftarPilihan.appendChild(btn);
  });

  // Tombol navigasi
  tombolKembali.style.display = indeks === 0 ? "none" : "inline-flex";
}

// Pilih jawaban
function pilihJawaban(indeksSoal, indeksPilihan, elBtn) {
  jawabanUser[indeksSoal] = indeksPilihan;

  daftarPilihan.querySelectorAll(".pilihan-btn").forEach((b) =>
    b.classList.remove("terpilih")
  );
  elBtn.classList.add("terpilih");

  // Auto advance ke soal berikutnya atau ke formulir kalau sudah soal terakhir
  timerAdvance = setTimeout(() => {
    if (indeksSoal < soalKuis.length - 1) {
      indeksSoalAktif = indeksSoal + 1;
      renderSoal(indeksSoalAktif);
    } else {
      tampilkanLayar(layarFormulir);
      inputNama.focus();
    }
  }, 400);
}

// Hitung skor
function hitungSkor() {
  const skor = { V: 0, A: 0, K: 0 };
  jawabanUser.forEach((indeksPilihan, indeksSoal) => {
    if (indeksPilihan !== null) {
      const gaya = soalKuis[indeksSoal].pilihan[indeksPilihan].gaya;
      skor[gaya]++;
    }
  });
  return skor;
}

// Menentukan gaya dominan (bisa lebih dari satu kalau skor sama)
function gayaDominan(skor) {
  const tertinggi = Math.max(skor.V, skor.A, skor.K);
  return ["V", "A", "K"].filter((g) => skor[g] === tertinggi);
}

// Validasi formulir 
function validasiFormulir() {
  const nama  = inputNama.value.trim();
  const email = inputEmail.value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!nama) {
    pesanError.textContent = "Nama tidak boleh kosong.";
    inputNama.focus();
    return false;
  }
  if (!email || !emailRegex.test(email)) {
    pesanError.textContent = "Masukkan alamat email yang valid.";
    inputEmail.focus();
    return false;
  }
  pesanError.textContent = "";
  return true;
}

// Tampilkan hasil
function tampilkanHasil(nama) {
  const skor    = hitungSkor();
  const dominan = gayaDominan(skor);
  const seri    = dominan.length > 1;
  const namaGaya = dominan.map((g) => hasilGaya[g].label);

  sapaanEl.textContent      = `Halo, ${nama}!`;
  jenisGayaEl.innerHTML     = `Gaya belajarmu cenderung <strong>${namaGaya.join(" + ")}</strong>`;
  deskripsiGayaEl.textContent = seri ? `Skormu seimbang antara ${namaGaya.join(" dan ")}, jadi kamu bisa memakai kombinasi keduanya. Coba tips dibawah dan lihat mana yang paling terasa cocok.`
  : hasilGaya[dominan[0]].deskripsi;

  // Skor bar
  skorEl.innerHTML = "";
  ["V", "A", "K"].forEach((g) => {
    const persen = Math.round((skor[g] / soalKuis.length) * 100);
    const wrap   = document.createElement("div");
    wrap.className = "skor-baris";
    wrap.innerHTML = `
      <span class="skor-label">${hasilGaya[g].label}</span>
      <div class="skor-track" role="progressbar" aria-valuenow="${persen}" aria-valuemin="0" aria-valuemax="100">
        <div class="skor-fill gaya-${g}" data-target="${persen}" style="width:0%"></div>
      </div>
      <span class="skor-persen">${persen}%</span>
    `;
    skorEl.appendChild(wrap);
  });

  // Tips
  daftarTipsEl.innerHTML = "";
  const batasTips = seri ? 2 : 4; // Kalau seri, ambil 2 tips per gaya
  dominan.forEach((g) => {
    hasilGaya[g].tips.slice(0, batasTips).forEach((tip) => {
      const li = document.createElement("li");
      li.textContent = tip;
      daftarTipsEl.appendChild(li);
    });
  });

  tampilkanLayar(layarHasil);

  // Animasi bar setelah layar muncul
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      document.querySelectorAll(".skor-fill").forEach((el) => {
        el.style.width = el.dataset.target + "%";
      });
    });
  });
}

// Event listeners
tombolMulai.addEventListener("click", () => {
  tampilkanLayar(layarQuiz);
  renderSoal(0);
});

tombolKembali.addEventListener("click", () => {
  clearTimeout(timerAdvance);
  if (indeksSoalAktif > 0) {
    indeksSoalAktif--;
    renderSoal(indeksSoalAktif);
  }
});

formulir.addEventListener("submit", (e) => {
  e.preventDefault();
  if (validasiFormulir()) {
    tampilkanHasil(inputNama.value.trim());
  }
});

tombolUlang.addEventListener("click", () => {
  jawabanUser     = Array(soalKuis.length).fill(null);
  indeksSoalAktif = 0;
  inputNama.value  = "";
  inputEmail.value = "";
  pesanError.textContent = "";
  progresEl.style.width  = "0%";
  tampilkanLayar(layarOpening);
});
