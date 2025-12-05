var express = require('express');
var router = express.Router();

router.get('/', function(req, res, next) {
  res.json({ 
    message: 'API de Suscriptores',
    version: '1.0.0',
    endpoints: {
      suscriptores: '/suscriptores',
      intereses: '/suscriptores/intereses/all'
    }
  });
});

module.exports = router;