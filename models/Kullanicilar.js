const mongoose = require('mongoose');

const kullanicilarSchema = new mongoose.Schema({
    ad_soyad: { type: String, required: true },
    email: { type: String, required: true },
    sifre_hash: { type: String, required: true },
    rol: { type: String, required: true },
    jwt_token: { type: String }
});

module.exports = mongoose.model('Kullanicilar', kullanicilarSchema);