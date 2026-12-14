let kategoriAktif = "semua";
let produkDipilih = null;
let varianDipilih = "";
let jumlahDipilih = 1;

document.addEventListener("DOMContentLoaded", function () {
  const parameter = new URLSearchParams(location.search);
  if (parameter.get("kategori") && cariKategori(parameter.get("kategori"))) {
    kategoriAktif = parameter.get("kategori");
  }

  buatTombolKategori();
  tampilkanProduk();
  aturModal();

  document.getElementById("cariProduk").addEventListener("input", tampilkanProduk);
  document.getElementById("urutkan").addEventListener("change", tampilkanProduk);

  document.getElementById("gridProduk").addEventListener("click", function (e) {
    const tombolTambah = e.target.closest(".tombol-tambah");
    const tombolDetail = e.target.closest(".tombol-detail");

    if (tombolTambah) {
      const produk = cariProduk(tombolTambah.dataset.id);
      const hasil = tambahKeKeranjang(produk.id, produk.varian[0], 1);
      tampilkanToast(hasil.pesan, hasil.berhasil ? "sukses" : "gagal");
    } else if (tombolDetail) {
      bukaModal(tombolDetail.dataset.id);
    }
  });

  if (parameter.get("produk") && cariProduk(parameter.get("produk"))) {
    bukaModal(parameter.get("produk"));
  }
});

function buatTombolKategori() {
  const wadah = document.getElementById("filterKategori");
  const daftar = [{ id: "semua", nama: "Semua" }].concat(KATEGORI);

  daftar.forEach(function (kategori) {
    const tombol = document.createElement("button");
    tombol.type = "button";
    tombol.className = "chip" + (kategori.id === kategoriAktif ? " aktif" : "");
    tombol.dataset.kategori = kategori.id;
    tombol.textContent = kategori.nama;
    wadah.appendChild(tombol);
  });

  $("#filterKategori").on("click", ".chip", function () {
    $("#filterKategori .chip").removeClass("aktif");
    $(this).addClass("aktif");
    kategoriAktif = $(this).data("kategori");

    $("#gridProduk").fadeOut(150, function () {
      tampilkanProduk();
      $("#gridProduk").fadeIn(250);
    });
  });
}

function saringProduk() {
  const kataKunci = document.getElementById("cariProduk").value.trim().toLowerCase();
  const urutan = document.getElementById("urutkan").value;

  const hasil = DATA_PRODUK.filter(function (produk) {
    const cocokKategori = kategoriAktif === "semua" || produk.kategori === kategoriAktif;
    const teks = (produk.nama + " " + produk.merek + " " + cariKategori(produk.kategori).nama).toLowerCase();
    return cocokKategori && teks.includes(kataKunci);
  });

  switch (urutan) {
    case "termurah":
      hasil.sort(function (a, b) { return a.harga - b.harga; });
      break;
    case "termahal":
      hasil.sort(function (a, b) { return b.harga - a.harga; });
      break;
    case "nama":
      hasil.sort(function (a, b) { return a.nama.localeCompare(b.nama); });
      break;
    default:
      hasil.sort(function (a, b) { return Number(b.terlaris) - Number(a.terlaris); });
  }

  return hasil;
}

function tampilkanProduk() {
  const wadah = document.getElementById("gridProduk");
  const hasil = saringProduk();

  wadah.innerHTML = "";
  for (let i = 0; i < hasil.length; i++) {
    wadah.appendChild(buatKartuProduk(hasil[i]));
  }

  const namaKategori = kategoriAktif === "semua" ? "semua kategori" : cariKategori(kategoriAktif).nama;
  document.getElementById("infoHasil").textContent = "Menampilkan " + hasil.length + " produk dari " + namaKategori + ".";
  document.getElementById("produkKosong").classList.toggle("tersembunyi", hasil.length > 0);
}

function bukaModal(id) {
  const produk = cariProduk(id);
  const kategori = cariKategori(produk.kategori);
  const sisa = sisaStok(produk.id);

  produkDipilih = produk;
  varianDipilih = produk.varian[0];
  jumlahDipilih = 1;

  const gambar = document.getElementById("modalGambar");
  gambar.style.background = kategori.warna;
  gambar.classList.toggle("ada-foto", Boolean(produk.gambar));
  gambar.innerHTML = fotoProduk(produk);

  document.getElementById("modalKategori").textContent = kategori.nama;
  document.getElementById("modalJudul").textContent = produk.nama;
  document.getElementById("modalDeskripsi").textContent = produk.deskripsi;
  document.getElementById("modalHarga").innerHTML =
    "<strong>" + formatRupiah(produk.harga) + "</strong>" +
    (produk.hargaAwal > produk.harga ? "<s>" + formatRupiah(produk.hargaAwal) + "</s>" : "");

  const info = { Merek: produk.merek, Usia: produk.usia, Stok: sisa > 0 ? sisa + " tersedia" : "Habis" };
  let barisInfo = "";
  for (const label in info) {
    barisInfo += "<li><span>" + label + "</span><span>" + info[label] + "</span></li>";
  }
  document.getElementById("modalInfo").innerHTML = barisInfo;

  const wadahVarian = document.getElementById("modalVarian");
  wadahVarian.innerHTML = "";
  produk.varian.forEach(function (varian, urutan) {
    const tombol = document.createElement("button");
    tombol.type = "button";
    tombol.className = "chip" + (urutan === 0 ? " aktif" : "");
    tombol.textContent = varian;
    tombol.addEventListener("click", function () {
      wadahVarian.querySelectorAll(".chip").forEach(function (c) { c.classList.remove("aktif"); });
      tombol.classList.add("aktif");
      varianDipilih = varian;
    });
    wadahVarian.appendChild(tombol);
  });

  perbaruiJumlahModal();
  document.getElementById("modalProduk").classList.add("tampil");
  document.body.style.overflow = "hidden";
  document.getElementById("modalTutup").focus();
}

function perbaruiJumlahModal() {
  const batas = sisaStok(produkDipilih.id) - jumlahDiKeranjang(produkDipilih.id);
  const tombolMasukkan = document.getElementById("modalMasukkan");

  document.getElementById("modalJumlah").textContent = jumlahDipilih;
  document.getElementById("modalKurang").disabled = jumlahDipilih <= 1;
  document.getElementById("modalTambah").disabled = jumlahDipilih >= batas;

  if (batas <= 0) {
    tombolMasukkan.disabled = true;
    tombolMasukkan.textContent = sisaStok(produkDipilih.id) === 0 ? "Stok habis" : "Semua stok sudah di keranjang";
  } else {
    tombolMasukkan.disabled = false;
    tombolMasukkan.textContent = "Masukkan ke Keranjang";
  }
}

function tutupModal() {
  document.getElementById("modalProduk").classList.remove("tampil");
  document.body.style.overflow = "";
}

function aturModal() {
  const modal = document.getElementById("modalProduk");

  document.getElementById("modalKurang").addEventListener("click", function () {
    if (jumlahDipilih > 1) jumlahDipilih--;
    perbaruiJumlahModal();
  });

  document.getElementById("modalTambah").addEventListener("click", function () {
    jumlahDipilih++;
    perbaruiJumlahModal();
  });

  document.getElementById("modalMasukkan").addEventListener("click", function () {
    const hasil = tambahKeKeranjang(produkDipilih.id, varianDipilih, jumlahDipilih);
    tampilkanToast(hasil.pesan, hasil.berhasil ? "sukses" : "gagal");
    if (hasil.berhasil) {
      tutupModal();
      tampilkanProduk();
    }
  });

  document.getElementById("modalTutup").addEventListener("click", tutupModal);
  modal.addEventListener("click", function (e) {
    if (e.target === modal) tutupModal();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modal.classList.contains("tampil")) tutupModal();
  });
}
