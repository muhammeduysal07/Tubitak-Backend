const express = require('express');
const router = express.Router();
const sensorController = require('../controllers/sensorController');

// Postman'den buraya POST isteği atacağız
router.post('/ekle', sensorController.veriEkle);

module.exports = router;