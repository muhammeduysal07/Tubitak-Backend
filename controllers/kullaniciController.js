const Kullanici = require('../models/Kullanicilar');

exports.kullaniciEkle = async (req, res) => {
    try {
        // Postman'den gelen veriyi al ve veritabanına kaydet
        const yeniKullanici = await Kullanici.create(req.body);
        res.status(201).json({ mesaj: "✅ Kullanıcı başarıyla Atlas'a kaydedildi!", veri: yeniKullanici });
    } catch (error) {
        res.status(400).json({ hata: error.message });
    }
};