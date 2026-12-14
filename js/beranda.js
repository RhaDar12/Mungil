document.addEventListener("DOMContentLoaded", function () {
  tampilkanStatistik();
  tampilkanKategori();
  tampilkanTerlaris();
  aturVoucher();
  aturFaq();
});

function tampilkanStatistik() {
  const pesanan = ambilData(KUNCI_PESANAN, []);
  const aktif = pesanan.filter(function (p) { return p.status !== "Dibatalkan"; });

  document.getElementById("statProduk").textContent = DATA_PRODUK.length;
  document.getElementById("statKategori").textContent = KATEGORI.length;
  document.getElementById("statKeranjang").textContent = hitungKeranjang().jumlahBarang;
  document.getElementById("statPesanan").textContent = aktif.length;
}

function tampilkanKategori() {
  const wadah = document.getElementById("gridKategori");

  for (const kategori of KATEGORI) {
    let jumlah = 0;
    for (let i = 0; i < DATA_PRODUK.length; i++) {
      if (DATA_PRODUK[i].kategori === kategori.id) jumlah++;
    }

    const kartu = document.createElement("a");
    kartu.className = "kartu-kategori";
    kartu.href = "katalog.html?kategori=" + kategori.id;
    kartu.style.background = kategori.warna;
    kartu.innerHTML =
      gambarProduk(kategori.id) +
      "<small>" + jumlah + " produk</small>" +
      "<h3>" + kategori.nama + "</h3>" +
      "<p>" + kategori.ringkas + "</p>" +
      '<span class="lihat">Lihat produk</span>';
    wadah.appendChild(kartu);
  }
}

function tampilkanTerlaris() {
  const wadah = document.getElementById("gridTerlaris");
  const terlaris = DATA_PRODUK.filter(function (p) { return p.terlaris; }).slice(0, 4);

  terlaris.forEach(function (produk) {
    wadah.appendChild(buatKartuProduk(produk));
  });

  wadah.addEventListener("click", function (e) {
    const tombolTambah = e.target.closest(".tombol-tambah");
    const tombolDetail = e.target.closest(".tombol-detail");

    if (tombolTambah) {
      const produk = cariProduk(tombolTambah.dataset.id);
      const hasil = tambahKeKeranjang(produk.id, produk.varian[0], 1);
      tampilkanToast(hasil.pesan, hasil.berhasil ? "sukses" : "gagal");
      tampilkanStatistik();
    } else if (tombolDetail) {
      location.href = "katalog.html?produk=" + tombolDetail.dataset.id;
    }
  });
}

function aturVoucher() {
  const tombol = document.getElementById("salinVoucher");
  const kode = document.getElementById("kodeVoucher").textContent;

  tombol.addEventListener("click", function () {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(kode).catch(function () {});
    }
    simpanData(KUNCI_VOUCHER, kode);
    tombol.textContent = "Kode tersalin";
    tampilkanToast("Kode " + kode + " disalin dan otomatis dipakai di keranjang.");
    setTimeout(function () { tombol.textContent = "Salin kode"; }, 2500);
  });
}

function aturFaq() {
  $("#faq").on("click", ".faq-tanya", function () {
    const item = $(this).closest(".faq-item");
    const sudahBuka = item.hasClass("buka");

    $("#faq .faq-item").removeClass("buka");
    $("#faq .faq-jawab").slideUp(250);

    if (!sudahBuka) {
      item.addClass("buka");
      item.find(".faq-jawab").slideDown(250);
    }
  });
}
