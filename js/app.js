const KUNCI_KERANJANG = "mungil_keranjang";
const KUNCI_PESANAN = "mungil_pesanan";
const KUNCI_VOUCHER = "mungil_voucher";

function ambilData(kunci, nilaiAwal) {
  try {
    const teks = localStorage.getItem(kunci);
    return teks ? JSON.parse(teks) : nilaiAwal;
  } catch (e) {
    return nilaiAwal;
  }
}

function simpanData(kunci, nilai) {
  localStorage.setItem(kunci, JSON.stringify(nilai));
}

function formatRupiah(angka) {
  return "Rp" + Number(angka).toLocaleString("id-ID");
}

function formatTanggalWaktu(iso) {
  return new Date(iso).toLocaleString("id-ID", {
    day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit"
  });
}

function amankanTeks(teks) {
  return String(teks)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function cariProduk(id) {
  return DATA_PRODUK.find(function (p) { return p.id === id; });
}

function cariKategori(id) {
  return KATEGORI.find(function (k) { return k.id === id; });
}

function hitungTerjual(idProduk) {
  const pesanan = ambilData(KUNCI_PESANAN, []);
  let total = 0;
  for (let i = 0; i < pesanan.length; i++) {
    if (pesanan[i].status === "Dibatalkan") continue;
    for (let j = 0; j < pesanan[i].item.length; j++) {
      if (pesanan[i].item[j].id === idProduk) total += pesanan[i].item[j].jumlah;
    }
  }
  return total;
}

function sisaStok(idProduk) {
  const produk = cariProduk(idProduk);
  return Math.max(produk.stok - hitungTerjual(idProduk), 0);
}

function ambilKeranjang() {
  return ambilData(KUNCI_KERANJANG, []);
}

function jumlahDiKeranjang(idProduk) {
  return ambilKeranjang()
    .filter(function (item) { return item.id === idProduk; })
    .reduce(function (total, item) { return total + item.jumlah; }, 0);
}

function tambahKeKeranjang(idProduk, varian, jumlah) {
  const sisa = sisaStok(idProduk) - jumlahDiKeranjang(idProduk);
  if (sisa <= 0) return { berhasil: false, pesan: "Stok produk ini sudah habis atau sudah semua ada di keranjang." };
  if (jumlah > sisa) return { berhasil: false, pesan: "Stok tersisa hanya " + sisa + " lagi." };

  const keranjang = ambilKeranjang();
  const ada = keranjang.find(function (item) { return item.id === idProduk && item.varian === varian; });
  if (ada) {
    ada.jumlah += jumlah;
  } else {
    keranjang.push({ id: idProduk, varian: varian, jumlah: jumlah });
  }
  simpanData(KUNCI_KERANJANG, keranjang);
  perbaruiBadgeKeranjang();
  return { berhasil: true, pesan: cariProduk(idProduk).nama + " masuk ke keranjang." };
}

function hitungKeranjang() {
  const keranjang = ambilKeranjang();
  let subtotal = 0;
  let jumlahBarang = 0;
  for (const item of keranjang) {
    subtotal += cariProduk(item.id).harga * item.jumlah;
    jumlahBarang += item.jumlah;
  }

  let diskon = 0;
  let voucher = null;
  const kode = ambilData(KUNCI_VOUCHER, "");
  if (kode && KODE_VOUCHER[kode]) {
    if (subtotal >= KODE_VOUCHER[kode].minimal) {
      voucher = kode;
      diskon = Math.round(subtotal * KODE_VOUCHER[kode].persen / 100);
    }
  }

  return { item: keranjang, subtotal: subtotal, jumlahBarang: jumlahBarang, voucher: voucher, diskon: diskon };
}

function gambarProduk(kategori) {
  const bentuk = {
    pakaian: '<path d="M40 28 L52 24 Q60 33 68 24 L80 28 L95 44 L85 55 L78 48 L78 84 Q78 94 68 94 L64 94 L60 86 L56 94 L52 94 Q42 94 42 84 L42 48 L35 55 L25 44 Z"/><path d="M60 40 L60 70" class="tipis"/><circle cx="60" cy="48" r="2.2" class="isi"/><circle cx="60" cy="60" r="2.2" class="isi"/>',
    popok: '<path d="M22 44 Q60 36 98 44 L93 62 Q83 94 60 94 Q37 94 27 62 Z"/><path d="M30 52 L42 50 M78 50 L90 52" class="tipis"/><path d="M48 62 Q60 70 72 62" class="tipis"/>',
    makan: '<path d="M54 24 Q60 14 66 24 L66 31 L54 31 Z"/><path d="M45 31 L75 31 L75 41 L45 41 Z"/><path d="M48 41 L72 41 Q79 49 79 59 L79 90 Q79 99 70 99 L50 99 Q41 99 41 90 L41 59 Q41 49 48 41 Z"/><path d="M50 62 L59 62 M50 73 L59 73 M50 84 L59 84" class="tipis"/>',
    mandi: '<circle cx="44" cy="44" r="8"/><circle cx="62" cy="36" r="11"/><circle cx="79" cy="47" r="7"/><path d="M20 58 L100 58 L94 82 Q92 91 83 91 L37 91 Q28 91 26 82 Z"/><path d="M37 91 L33 100 M83 91 L87 100" class="tipis"/>',
    mainan: '<circle cx="60" cy="44" r="24"/><circle cx="52" cy="38" r="3" class="isi"/><circle cx="68" cy="38" r="3" class="isi"/><path d="M50 52 Q60 60 70 52" class="tipis"/><path d="M60 68 L60 90"/><circle cx="60" cy="97" r="7"/>'
  };
  return '<svg viewBox="0 0 120 120" class="ilustrasi" aria-hidden="true">' + (bentuk[kategori] || "") + "</svg>";
}

function fotoProduk(produk) {
  if (produk.gambar) {
    return '<img src="' + produk.gambar + '" alt="' + produk.nama + '" loading="lazy">';
  }
  return gambarProduk(produk.kategori);
}

function buatKartuProduk(produk) {
  const kategori = cariKategori(produk.kategori);
  const sisa = sisaStok(produk.id);

  let labelStok = "";
  if (sisa === 0) {
    labelStok = '<span class="badge badge--merah">Habis</span>';
  } else if (sisa <= 5) {
    labelStok = '<span class="badge badge--kuning">Sisa ' + sisa + "</span>";
  } else if (produk.hargaAwal > produk.harga) {
    const hemat = Math.round((produk.hargaAwal - produk.harga) / produk.hargaAwal * 100);
    labelStok = '<span class="badge">Hemat ' + hemat + "%</span>";
  }

  const kartu = document.createElement("article");
  kartu.className = "produk";
  kartu.dataset.kategori = produk.kategori;
  kartu.innerHTML =
    '<button type="button" class="produk-gambar tombol-detail' + (produk.gambar ? " ada-foto" : "") + '" data-id="' + produk.id + '" style="background:' + kategori.warna + '" aria-label="Lihat detail ' + produk.nama + '">' +
      fotoProduk(produk) + labelStok +
    "</button>" +
    '<div class="produk-info">' +
      '<span class="produk-kategori">' + kategori.nama + "</span>" +
      "<h3>" + produk.nama + "</h3>" +
      '<p class="produk-usia">Usia ' + produk.usia + "</p>" +
      '<div class="produk-harga"><strong>' + formatRupiah(produk.harga) + "</strong>" +
        (produk.hargaAwal > produk.harga ? "<s>" + formatRupiah(produk.hargaAwal) + "</s>" : "") +
      "</div>" +
      '<div class="produk-aksi">' +
        '<button type="button" class="tombol tombol--garis tombol--kecil tombol-detail" data-id="' + produk.id + '">Detail</button>' +
        '<button type="button" class="tombol tombol--utama tombol--kecil tombol-tambah" data-id="' + produk.id + '"' + (sisa === 0 ? " disabled" : "") + ">" + (sisa === 0 ? "Habis" : "Tambah") + "</button>" +
      "</div>" +
    "</div>";
  return kartu;
}

function tampilkanToast(pesan, jenis) {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.setAttribute("role", "status");
    document.body.appendChild(toast);
  }
  toast.className = "toast toast--" + (jenis || "sukses");
  toast.textContent = pesan;
  setTimeout(function () { toast.classList.add("tampil"); }, 10);
  clearTimeout(toast.timer);
  toast.timer = setTimeout(function () { toast.classList.remove("tampil"); }, 3000);
}

function perbaruiBadgeKeranjang() {
  const badge = document.getElementById("badgeKeranjang");
  if (!badge) return;
  const jumlah = hitungKeranjang().jumlahBarang;
  badge.textContent = jumlah;
  badge.classList.toggle("tersembunyi", jumlah === 0);
}

document.addEventListener("DOMContentLoaded", function () {
  const tombolMenu = document.getElementById("tombolMenu");
  const menuNav = document.getElementById("menuNav");

  if (tombolMenu && menuNav) {
    tombolMenu.addEventListener("click", function () {
      const terbuka = menuNav.classList.toggle("terbuka");
      tombolMenu.setAttribute("aria-expanded", terbuka);
    });

    menuNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        menuNav.classList.remove("terbuka");
        tombolMenu.setAttribute("aria-expanded", "false");
      });
    });
  }

  const halaman = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-link").forEach(function (link) {
    if (link.getAttribute("href") === halaman) {
      link.classList.add("aktif");
      link.setAttribute("aria-current", "page");
    }
  });

  perbaruiBadgeKeranjang();

  const tahun = document.getElementById("tahun");
  if (tahun) tahun.textContent = new Date().getFullYear();
});
