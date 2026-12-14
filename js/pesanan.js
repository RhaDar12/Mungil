let filterStatus = "Semua";

$(function () {
  tampilkanPesanan();

  $("#filterStatus").on("click", ".chip", function () {
    $("#filterStatus .chip").removeClass("aktif");
    $(this).addClass("aktif");
    filterStatus = $(this).data("status");
    tampilkanPesanan();
  });

  $("#daftarPesanan").on("click", ".lihat-detail", function () {
    const kartu = $(this).closest(".pesanan");
    const tombol = $(this);
    kartu.find(".pesanan-detail").slideToggle(250, function () {
      tombol.text($(this).is(":visible") ? "Tutup Detail" : "Lihat Detail");
    });
  });

  $("#daftarPesanan").on("click", ".minta-batal", function () {
    $(this).closest(".pesanan").find(".konfirmasi").slideDown(200);
  });

  $("#daftarPesanan").on("click", ".batal-tidak", function () {
    $(this).closest(".konfirmasi").slideUp(200);
  });

  $("#daftarPesanan").on("click", ".batal-ya", function () {
    batalkanPesanan($(this).data("kode"));
  });
});

function tampilkanPesanan() {
  const semua = ambilData(KUNCI_PESANAN, []);
  const wadah = document.getElementById("daftarPesanan");
  const kosong = document.getElementById("pesananKosong");

  let jumlahAktif = 0;
  let totalBelanja = 0;
  semua.forEach(function (p) {
    if (p.status !== "Dibatalkan") {
      jumlahAktif++;
      totalBelanja += p.total;
    }
  });
  document.getElementById("ringkasPesanan").textContent = semua.length > 0
    ? semua.length + " pesanan, " + jumlahAktif + " aktif, total belanja " + formatRupiah(totalBelanja)
    : "";

  const hasil = semua.filter(function (p) {
    return filterStatus === "Semua" || p.status === filterStatus;
  });

  wadah.innerHTML = "";
  if (hasil.length === 0) {
    kosong.classList.remove("tersembunyi");
    document.getElementById("kosongJudul").textContent = semua.length === 0 ? "Belum ada pesanan" : "Tidak ada pesanan " + filterStatus.toLowerCase();
    return;
  }
  kosong.classList.add("tersembunyi");

  for (const p of hasil) {
    wadah.appendChild(buatKartuPesanan(p));
  }
}

function buatKartuPesanan(p) {
  const batal = p.status === "Dibatalkan";
  const jumlahBarang = p.item.reduce(function (total, item) { return total + item.jumlah; }, 0);
  const judul = p.item[0].nama + (p.item.length > 1 ? " dan " + (p.item.length - 1) + " produk lain" : "");

  let barisItem = "";
  for (let i = 0; i < p.item.length; i++) {
    const item = p.item[i];
    barisItem += "<tr><td>" + item.jumlah + "x " + item.nama + "<br><small>" + item.varian + "</small></td><td>" + formatRupiah(item.harga * item.jumlah) + "</td></tr>";
  }

  const kartu = document.createElement("article");
  kartu.className = "pesanan" + (batal ? " batal" : "");
  kartu.innerHTML =
    '<div class="pesanan-atas">' +
      "<div>" +
        '<span class="pesanan-kode">' + p.kode + "</span> " +
        '<span class="badge' + (batal ? " badge--merah" : "") + '">' + p.status + "</span>" +
        "<h3>" + judul + "</h3>" +
        '<div class="pesanan-meta"><span>' + formatTanggalWaktu(p.tanggal) + "</span><span>" + jumlahBarang + " barang</span><span>" + p.kirim + "</span><span>" + p.bayar + "</span></div>" +
      "</div>" +
      '<div class="pesanan-kanan">' +
        "<strong>" + formatRupiah(p.total) + "</strong>" +
        '<div class="pesanan-tombol">' +
          '<button type="button" class="tombol tombol--garis tombol--kecil lihat-detail">Lihat Detail</button>' +
          (batal ? "" : '<button type="button" class="tombol tombol--bahaya tombol--kecil minta-batal">Batalkan</button>') +
        "</div>" +
      "</div>" +
    "</div>" +
    '<div class="pesanan-detail">' +
      '<div class="pesanan-detail-isi">' +
        "<div><h4>Isi pesanan</h4><table class=\"tabel-item\">" + barisItem +
          "<tr><td>Subtotal</td><td>" + formatRupiah(p.subtotal) + "</td></tr>" +
          (p.diskon > 0 ? "<tr><td>Diskon " + p.voucher + "</td><td>-" + formatRupiah(p.diskon) + "</td></tr>" : "") +
          "<tr><td>Ongkos kirim</td><td>" + (p.ongkir === 0 ? "Gratis" : formatRupiah(p.ongkir)) + "</td></tr>" +
        "</table></div>" +
        "<div><h4>Penerima</h4><dl>" +
          "<dt>Nama</dt><dd>" + amankanTeks(p.penerima.nama) + "</dd>" +
          "<dt>HP</dt><dd>" + amankanTeks(p.penerima.hp) + "</dd>" +
          "<dt>Alamat</dt><dd>" + (p.kirim === "Ambil di toko" ? "Diambil di toko" : amankanTeks(p.penerima.alamat + ", " + p.penerima.kota + " " + p.penerima.kodepos)) + "</dd>" +
          (p.catatan ? "<dt>Catatan</dt><dd>" + amankanTeks(p.catatan) + "</dd>" : "") +
        "</dl></div>" +
      "</div>" +
    "</div>" +
    '<div class="konfirmasi"><div class="konfirmasi-isi">' +
      "<span>Batalkan pesanan " + p.kode + "? Stok produk akan dikembalikan.</span>" +
      '<span class="pesanan-tombol">' +
        '<button type="button" class="tombol tombol--garis tombol--kecil batal-tidak">Tidak</button>' +
        '<button type="button" class="tombol tombol--bahaya tombol--kecil batal-ya" data-kode="' + p.kode + '">Ya, batalkan</button>' +
      "</span>" +
    "</div></div>";

  kartu.querySelector("h3").textContent = judul;
  return kartu;
}

function batalkanPesanan(kode) {
  const semua = ambilData(KUNCI_PESANAN, []);

  for (let i = 0; i < semua.length; i++) {
    if (semua[i].kode === kode) {
      semua[i].status = "Dibatalkan";
      break;
    }
  }

  simpanData(KUNCI_PESANAN, semua);
  tampilkanToast("Pesanan " + kode + " dibatalkan.");
  tampilkanPesanan();
}
