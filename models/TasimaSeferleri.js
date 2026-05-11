const mongoose = require('mongoose');

const tasimaSeferleriSchema = new mongoose.Schema({
    kutu_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Cihazlar' },
    kurye_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Kullanicilar' },
    arac_plakasi: { type: String },
    ilac_barkodu: { type: String },
    durum: { type: String },
    baslangic: { type: Date },
    bitis: { type: Date }
});

module.exports = mongoose.model('TasimaSeferleri', tasimaSeferleriSchema);