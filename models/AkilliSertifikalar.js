const mongoose = require('mongoose');

const akilliSertifikalarSchema = new mongoose.Schema({
    sefer_id: { type: mongoose.Schema.Types.ObjectId, ref: 'TasimaSeferleri' },
    hash_degeri: { type: String },
    olusturulma_tarihi: { type: Date, default: Date.now }
});

module.exports = mongoose.model('AkilliSertifikalar', akilliSertifikalarSchema);
