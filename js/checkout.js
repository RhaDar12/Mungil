document.addEventListener("DOMContentLoaded", function () {
  const keranjang = hitungKeranjang();
  if (keranjang.item.length === 0) {
    document.getElementById("checkoutKosong").classList.remove("tersembunyi");
    document.getElementById("formCheckout").classList.add("tersembunyi");
    return;
  }

  buatPilihanKirim();
  tampilkanRingkasItem();
  hitungTotal();
  pasangEvent();
});

function buatPilihanKirim() {
  const wadah = document.getElementById("pilihanKirim");

  for (const kode in PENGIRIMAN) {
    const layanan = PENGIRIMAN[kode];
    const label = document.createElement("label");
    label.className = "opsi";
    label.innerHTML =
      '<input type="radio" name="kirim" value="' + kode + '"' + (kode === "reguler" ? " checked" : "") + ">" +
      '<span class="opsi-teks"><strong>' + layanan.nama + "</strong><small>Estimasi " + layanan.estimasi + "</small></span>" +
      '<span class="opsi-harga">' + (layanan.biaya === 0 ? "Gratis" : formatRupiah(layanan.biaya)) + "</span>";
    wadah.appendChild(label);
  }
  tandaiOpsi("kirim");
}

function tampilkanRingkasItem() {
  const daftar = document.getElementById("ringkasItem");
  const keranjang = hitungKeranjang();

  keranjang.item.forEach(function (item) {
    const produk = cariProduk(item.id);
    const li = document.createElement("li");
    li.innerHTML = "<span>" + item.jumlah + "x " + produk.nama + "</span><span>" + formatRupiah(produk.harga * item.jumlah) + "</span>";
    daftar.appendChild(li);
  });
}

function hitungOngkir(kodeKirim, totalBelanja) {
  if (kodeKirim === "ambil") return 0;
  if (kodeKirim === "reguler" && totalBelanja >= BATAS_GRATIS_ONGKIR) return 0;
  return PENGIRIMAN[kodeKirim].biaya;
}

function hitungPesanan() {
  const keranjang = hitungKeranjang();
  const pilihanKirim = document.querySelector('input[name="kirim"]:checked');
  const kodeKirim = pilihanKirim ? pilihanKirim.value : "reguler";
  const setelahDiskon = keranjang.subtotal - keranjang.diskon;
  const ongkir = hitungOngkir(kodeKirim, setelahDiskon);

  return {
    item: keranjang.item,
    subtotal: keranjang.subtotal,
    voucher: keranjang.voucher,
    diskon: keranjang.diskon,
    kirim: kodeKirim,
    ongkir: ongkir,
    total: setelahDiskon + ongkir
  };
}

function hitungTotal() {
  const h = hitungPesanan();

  document.getElementById("ckSubtotal").textContent = formatRupiah(h.subtotal);
  document.getElementById("ckDiskon").textContent = h.diskon > 0 ? "-" + formatRupiah(h.diskon) + " (" + h.voucher + ")" : "Rp0";
  document.getElementById("ckOngkir").textContent = h.ongkir === 0 ? "Gratis" : formatRupiah(h.ongkir);
  document.getElementById("ckTotal").textContent = formatRupiah(h.total);

  const catatan = document.getElementById("ckCatatan");
  if (h.kirim === "reguler" && h.ongkir === 0) {
    catatan.textContent = "Gratis ongkir Reguler karena belanja sudah mencapai " + formatRupiah(BATAS_GRATIS_ONGKIR) + ".";
  } else if (h.kirim === "ambil") {
    catatan.textContent = "Pesanan bisa diambil di toko Mungil, Serang.";
  } else {
    catatan.textContent = "";
  }
}

function pasangEvent() {
  const form = document.getElementById("formCheckout");

  form.querySelectorAll('input[name="kirim"]').forEach(function (radio) {
    radio.addEventListener("change", function () {
      tandaiOpsi("kirim");
      hitungTotal();
      bersihkanSalah("kirim");
    });
  });

  form.querySelectorAll('input[name="bayar"]').forEach(function (radio) {
    radio.addEventListener("change", function () {
      tandaiOpsi("bayar");
      bersihkanSalah("bayar");
    });
  });

  ["nama", "hp", "email", "alamat", "kota", "kodepos"].forEach(function (id) {
    document.getElementById(id).addEventListener("input", function () { bersihkanSalah(id); });
  });

  document.getElementById("setuju").addEventListener("change", function () { bersihkanSalah("setuju"); });

  document.getElementById("catatan").addEventListener("input", function () {
    document.getElementById("hitungCatatan").textContent = this.value.length;
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const data = ambilNilaiForm();
    const salah = validasi(data);

    if (Object.keys(salah).length > 0) {
      for (const kolom in salah) {
        tampilkanSalah(kolom, salah[kolom]);
      }
      const pertama = document.getElementById(Object.keys(salah)[0]) || document.getElementById("salah-" + Object.keys(salah)[0]);
      pertama.scrollIntoView({ behavior: "smooth", block: "center" });
      if (pertama.focus) pertama.focus({ preventScroll: true });
      tampilkanToast("Masih ada data yang perlu diperbaiki.", "gagal");
      return;
    }

    buatPesanan(data);
  });
}

function ambilNilaiForm() {
  const kirim = document.querySelector('input[name="kirim"]:checked');
  const bayar = document.querySelector('input[name="bayar"]:checked');

  return {
    nama: document.getElementById("nama").value.trim(),
    hp: document.getElementById("hp").value.trim(),
    email: document.getElementById("email").value.trim().toLowerCase(),
    alamat: document.getElementById("alamat").value.trim(),
    kota: document.getElementById("kota").value.trim(),
    kodepos: document.getElementById("kodepos").value.trim(),
    kirim: kirim ? kirim.value : "",
    bayar: bayar ? bayar.value : "",
    catatan: document.getElementById("catatan").value.trim(),
    setuju: document.getElementById("setuju").checked
  };
}

function validasi(d) {
  const salah = {};
  const polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const polaHp = /^08[0-9]{8,11}$/;
  const polaKodePos = /^[0-9]{5}$/;

  if (d.nama === "") salah.nama = "Nama penerima wajib diisi.";
  else if (d.nama.length < 3) salah.nama = "Nama minimal 3 huruf.";
  else if (/[0-9]/.test(d.nama)) salah.nama = "Nama tidak boleh berisi angka.";

  if (d.hp === "") salah.hp = "Nomor HP wajib diisi.";
  else if (!polaHp.test(d.hp)) salah.hp = "Gunakan format 08xxxxxxxxxx (10 sampai 13 digit).";

  if (d.email === "") salah.email = "Email wajib diisi.";
  else if (!polaEmail.test(d.email)) salah.email = "Format email belum benar.";

  if (d.kirim !== "ambil") {
    if (d.alamat.length < 10) salah.alamat = "Alamat terlalu singkat, minimal 10 karakter.";
    if (d.kota === "") salah.kota = "Kota wajib diisi.";
    if (!polaKodePos.test(d.kodepos)) salah.kodepos = "Kode pos harus 5 digit angka.";
  }

  if (!PENGIRIMAN[d.kirim]) salah.kirim = "Pilih metode pengiriman.";
  if (d.bayar === "") salah.bayar = "Pilih metode pembayaran.";
  if (d.bayar === "Bayar di Tempat" && d.kirim === "ambil") salah.bayar = "Bayar di Tempat hanya untuk pesanan yang dikirim.";
  if (!d.setuju) salah.setuju = "Centang persetujuan untuk melanjutkan.";

  return salah;
}

function tampilkanSalah(kolom, pesan) {
  const tempat = document.getElementById("salah-" + kolom);
  if (tempat) tempat.textContent = pesan;
  const input = document.getElementById(kolom);
  if (input) input.classList.add("salah");
}

function bersihkanSalah(kolom) {
  const tempat = document.getElementById("salah-" + kolom);
  if (tempat) tempat.textContent = "";
  const input = document.getElementById(kolom);
  if (input) input.classList.remove("salah");
}

function tandaiOpsi(nama) {
  document.querySelectorAll('input[name="' + nama + '"]').forEach(function (radio) {
    radio.closest(".opsi").classList.toggle("dipilih", radio.checked);
  });
}

function buatPesanan(data) {
  const h = hitungPesanan();

  for (const item of h.item) {
    if (item.jumlah > sisaStok(item.id)) {
      tampilkanToast("Stok " + cariProduk(item.id).nama + " tidak cukup. Cek lagi keranjangmu.", "gagal");
      return;
    }
  }

  const pesanan = {
    kode: buatKodePesanan(),
    tanggal: new Date().toISOString(),
    item: h.item.map(function (item) {
      const produk = cariProduk(item.id);
      return { id: item.id, nama: produk.nama, varian: item.varian, jumlah: item.jumlah, harga: produk.harga };
    }),
    subtotal: h.subtotal,
    voucher: h.voucher,
    diskon: h.diskon,
    kirim: PENGIRIMAN[h.kirim].nama,
    ongkir: h.ongkir,
    total: h.total,
    penerima: { nama: data.nama, hp: data.hp, email: data.email, alamat: data.alamat, kota: data.kota, kodepos: data.kodepos },
    bayar: data.bayar,
    catatan: data.catatan,
    status: "Diproses"
  };

  const semua = ambilData(KUNCI_PESANAN, []);
  semua.unshift(pesanan);
  simpanData(KUNCI_PESANAN, semua);
  simpanData(KUNCI_KERANJANG, []);
  simpanData(KUNCI_VOUCHER, "");
  perbaruiBadgeKeranjang();

  document.getElementById("suksesTeks").textContent =
    "Terima kasih, " + data.nama.split(" ")[0] + ". " + h.item.length + " jenis barang senilai " +
    formatRupiah(h.total) + " akan dibayar lewat " + data.bayar + ".";
  document.getElementById("suksesKode").textContent = pesanan.kode;
  document.getElementById("modalSukses").classList.add("tampil");
}

function buatKodePesanan() {
  const huruf = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let kode = "MGL-";
  for (let i = 0; i < 6; i++) {
    kode += huruf.charAt(Math.floor(Math.random() * huruf.length));
  }
  return kode;
}
