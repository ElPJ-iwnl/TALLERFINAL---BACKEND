var express = require('express');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

var indexRouter = require('./routes/index');
var suscriptoresRouter = require('./routes/suscriptores');

var app = express();

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

// Rutas de la API
app.use('/api', indexRouter);
app.use('/api/suscriptores', suscriptoresRouter);

// Manejo de errores 404
app.use(function(req, res, next) {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

// Manejo de errores generales
app.use(function(err, req, res, next) {
  res.status(err.status || 500);
  res.json({
    error: {
      message: err.message,
      error: req.app.get('env') === 'development' ? err : {}
    }
  });
});

module.exports = app;