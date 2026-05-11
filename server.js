const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Kapıları (Routes) Tanımlama
const kullaniciRoutes = require('./routes/kullaniciRoutes');
const sensorRoutes = require('./routes/sensorRoutes');

app.use('/api/kullanici', kullaniciRoutes);
app.use('/api/sensor', sensorRoutes);

// Veritabanı Bağlantısı
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('✅ MongoDB Mutfağı Hazır!'))
    .catch((err) => console.log('❌ Mutfakta Yangın Var:', err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Garson (Backend) ${PORT} portunda servise başladı!`);
});