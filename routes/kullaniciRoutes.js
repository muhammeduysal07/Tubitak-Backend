const express = require('express');
const router = express.Router();
const kullaniciController = require('../controllers/kullaniciController');

// Postman'den buraya POST isteği atacağız
router.post('/ekle', kullaniciController.kullaniciEkle);

module.exports = router;