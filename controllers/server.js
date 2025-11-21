const express = require('express');
const userRoutes = require('./routes/userRoutes');

const app = express();
const PORT = 3000;


app.use(express.json()); 


app.get('/', (req, res) => {
    res.send('<h1>Selamat Datang di Simple User API Express!</h1><p>Akses /api/users untuk data pengguna.</p>');
});


app.use('/api/users', userRoutes);


app.use((req, res, next) => {
    res.status(404).json({ message: "Endpoint tidak ditemukan. Cek URL Anda." });
});

app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
    console.log('Tekan CTRL+C untuk menghentikan server.');
});