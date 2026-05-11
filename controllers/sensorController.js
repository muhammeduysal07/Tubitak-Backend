const SensorVerisi = require('../models/SensorVerileri');

exports.veriEkle = async (req, res) => {
    try {
        // ESP32'den (Postman'den) gelen veriyi al ve Atlas'a kaydet
        const yeniVeri = await SensorVerisi.create(req.body);
        res.status(201).json({ mesaj: "✅ Sensör verisi başarıyla Atlas'a kaydedildi!", veri: yeniVeri });
    } catch (error) {
        res.status(400).json({ hata: error.message });
    }
};