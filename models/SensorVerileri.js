const mongoose = require('mongoose');

const sensorVerileriSchema = new mongoose.Schema({
  kutu_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Cihazlar', required: true },
  sefer_id: { type: mongoose.Schema.Types.ObjectId, ref: 'TasimaSeferleri' },
  zaman_damgasi: { type: Date, default: Date.now },
  sicaklik: { type: Number, required: true },
  nem: { type: Number },
  enlem: { type: Number },
  boylam: { type: Number },
  batarya_yuzdesi: { type: Number },
  peltier_durumu: { type: String },
  ag_tipi: { type: String }
});

module.exports = mongoose.model('SensorVerileri', sensorVerileriSchema);