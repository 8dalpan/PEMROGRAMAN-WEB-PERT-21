 $(document).ready(function () {

            // Soal 1 – IF ELSE: Cek Kelulusan Mahasiswa
            $("#cekNilai").click(function () {
                let inputVal = $("#nilai").val().trim();
                let nilai = Number(inputVal);
                let $hasil = $("#hasilNilai");

                if (inputVal === "" || isNaN(nilai) || nilai < 0 || nilai > 100) {
                    $hasil.text("Input tidak valid! Masukkan nilai antara 0 - 100.").css("color", "red");
                } else if (nilai >= 60) {
                    $hasil.text("Selamat, Anda LULUS!").css("color", "green");
                } else {
                    $hasil.text("Maaf, Anda TIDAK LULUS!").css("color", "red");
                }
            });

            // Soal 2 – EACH: Mengubah Warna Semua Kotak
            $("#ubahWarna").click(function () {
                $(".kotak").each(function () {
                    $(this).css("background-color", "#ffff00");
                });
            });

            // Soal 3 – EACH dan IF ELSE: Cek Stok Barang
            $("#cekStok").click(function () {
                $(".barang").each(function () {
                    let stok = Number($(this).data("stok"));

                    // Hapus status sebelumnya agar tidak terjadi pengulangan
                    $(this).find(".status-stok").remove();

                    if (stok === 0) {
                        $(this)
                            .css("background-color", "#fad2cf") // Merah muda
                            .append('<span class="status-stok"> - <strong>Habis</strong></span>');
                    } else if (stok < 5) {
                        $(this)
                            .css("background-color", "#feefa3") // Kuning
                            .append('<span class="status-stok"> - <strong>Stok Menipis</strong></span>');
                    } else {
                        $(this)
                            .css("background-color", "#c3f3d3") // Hijau
                            .append('<span class="status-stok"> - <strong>Tersedia</strong></span>');
                    }
                });

                $("#pesanStok").text("Pemeriksaan stok selesai!");
            });

        });