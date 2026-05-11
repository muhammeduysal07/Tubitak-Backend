const mongoose = require('mongoose');

const cihazlarSchema = new mongoose.Schema({
  mac_adresi: { type: String, required: true, unique: true },
  durum: { type: String, default: 'aktif' },
  kayit_tarihi: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Cihazlar', cihazlarSchema);