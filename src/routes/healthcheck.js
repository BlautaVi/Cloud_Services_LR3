const express = require('express');
const router = express.Router();

router.get('/healthcheck', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'Service is running' });
});

router.get('/', (req, res) => {
  res.status(200).send('Service is up. See /healthcheck for status.');
});

module.exports = router;