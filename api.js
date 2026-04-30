// --- KONFIGURASI GOOGLE SPREADSHEET ---
        const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwnMMAila7T9Z7Fz9e20go0-DHlOJKYgyf0c4GSuIYw5CN9fVAq1nKcV8813CAvsBJw9Q/exec';

// Spreadsheet Sender
        function sendDataToSpreadsheet(missionTitle) {
            if (!SCRIPT_URL || SCRIPT_URL === 'MASUKKAN_URL_WEB_APP_DI_SINI') {
                console.warn("URL Google Apps Script belum disetel! Data tidak terekam.");
                return;
            }

            const userData = JSON.parse(localStorage.getItem('gfe_user'));
            if (!userData) return;

            const now = new Date();
            const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
            const hariTanggal = now.toLocaleDateString('id-ID', options);

            const payload = {
                hariTanggal: hariTanggal,
                nama: userData.nama,
                sekolah: userData.sekolah,
                kecamatan: userData.kecamatan,
                guru: userData.guru,
                kelas: userData.kelas,
                misi: missionTitle 
            };

            fetch(SCRIPT_URL, {
                method: 'POST',
                mode: 'no-cors', 
                headers: { 'Content-Type': 'text/plain' },
                body: JSON.stringify(payload)
            }).then(() => {
                console.log(`Data misi '${missionTitle}' berhasil dikirim ke Spreadsheet!`);
            }).catch((error) => {
                console.error("Gagal mengirim data ke Spreadsheet:", error);
            });
        }