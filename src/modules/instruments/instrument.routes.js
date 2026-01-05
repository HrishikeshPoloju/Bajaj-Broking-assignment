const express = require('express');
const instrumentController = require('./instrument.controller');

const router = express.Router();

router.get('/', instrumentController.getInstruments);

module.exports = router;
