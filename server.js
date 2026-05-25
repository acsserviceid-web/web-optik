const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = 8080;
const DATA_DIR = path.join(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'database.json');

app.use(cors());
app.use(express.json({ limit: '50mb' }));

// Ini adalah kunci agar Node.js membaca file index.html yang terpisah
app.use(express.static(__dirname));

// Memastikan folder data tersedia
if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR);
}

// Data awal (Default)
const defaultState = {
    orders: [],
    expenses: [],
    settings: {
        name: "Optik An-Nur",
        phone: "081234567890",
        tagline: "Solusi Penglihatan Prima & Terpercaya.",
        address: "Jl. Raya Pusat Pertokoan, Bandung",
        waTemplateBaru: "Halo Kak {nama},\n\nKami dari *{nama_optik}* menginfokan pesanan (Resi: *{resi}*) terdaftar. Berkas antrean sedang disiapkan.",
        waTemplateProses: "Halo Kak {nama},\n\nKacamata Anda (Resi: *{resi}*) sedang diproses di lab *{nama_optik}*.",
        waTemplateSiap: "Halo Kak {nama},\n\nKacamata (Resi: *{resi}*) SIAP DIAMBIL di *{nama_optik}*.\nSisa: *{sisa}*.",
        waTemplateSelesai: "Halo Kak {nama},\n\nKacamata (Resi: *{resi}*) telah diserahkan. Garansi 3 bulan aktif!"
    }
};

function loadDB() {
    if (!fs.existsSync(DB_FILE)) {
        fs.writeFileSync(DB_FILE, JSON.stringify(defaultState, null, 2));
        return defaultState;
    }
    try { return JSON.parse(fs.readFileSync(DB_FILE, 'utf8')); } 
    catch (e) { return defaultState; }
}

function saveDB(state) {
    fs.writeFileSync(DB_FILE, JSON.stringify(state, null, 2));
}

// Jalur Komunikasi (API)
app.get('/api/state', (req, res) => res.json(loadDB()));
app.post('/api/state', (req, res) => {
    saveDB(req.body);
    res.json({ success: true });
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server Optik berjalan di port ${PORT}`);
});
