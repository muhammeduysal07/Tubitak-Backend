const mongoose = require('mongoose');

const alarmlarSchema = new mongoose.Schema({
  sefer_id: { type: mongoose.Schema.Types.ObjectId, ref: 'TasimaSeferleri' },
  kutu_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Cihazlar', required: true },
  olay_tipi: { type: String, required: true }, // Örn: "Kritik Sıcaklık", "Kapak Açıldı"
  kritik_deger: { type: Number },
  olay_zamani: { type: Date, default: Date.now },
  onaylandi_mi: { type: Boolean, default: false }
});

module.exports = mongoose.model('Alarmlar', alarmlarSchema);