const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();

// Gelen JSON verilerini okuyabilmek için gerekli ayar
app.use(express.json());

// MongoDB Atlas Bağlantısı
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("✅ Veritabanı (Atlas) Bağlantısı Başarılı!"))
  .catch((err) => console.log("❌ Veritabanı Bağlantı Hatası: ", err));

// Kapıları (Routes) Tanımlama
const sensorRoutes = require('./routes/sensorRoutes');
const kullaniciRoutes = require('./routes/kullaniciRoutes');

app.use('/api/sensor', sensorRoutes);
app.use('/api/kullanici', kullaniciRoutes);

// Sunucuyu Başlatma
const PORT = process.env.PORT || 5005;
app.listen(PORT, () => {
    console.log(`🚀 Garson (Backend) ${PORT} portunda servise başladı!`);
});