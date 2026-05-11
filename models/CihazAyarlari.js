const mongoose = require('mongoose');

const cihazAyarlariSchema = new mongoose.Schema({
  kutu_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Cihazlar', required: true },
  hedef_sicaklik: { type: Number, required: true },
  pid_parametreleri: { type: Object }, // Örn: { kp: 1, ki: 0.5, kd: 0.1 }
  guncelleme_tarihi: { type: Date, default: Date.now }
});

module.exports = mongoose.model('CihazAyarlari', cihazAyarlariSchema);