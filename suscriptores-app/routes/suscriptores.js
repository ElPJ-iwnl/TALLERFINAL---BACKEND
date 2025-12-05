const express = require('express');
const router = express.Router();
const suscriptorService = require('../services/suscriptorService');

router.get('/', async (req, res) => {
  try {
    const suscriptores = await suscriptorService.obtenerTodos();
    res.json(suscriptores);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const suscriptor = await suscriptorService.obtenerPorId(req.params.id);
    if (!suscriptor) {
      return res.status(404).json({ error: 'Suscriptor no encontrado' });
    }
    res.json(suscriptor);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const suscriptor = await suscriptorService.crear(req.body);
    res.status(201).json(suscriptor);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.get('/fecha/:inicio/:fin', async (req, res) => {
  try {
    const suscriptores = await suscriptorService.obtenerPorRangoFechas(
      req.params.inicio, 
      req.params.fin
    );
    res.json(suscriptores);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/intereses/all', async (req, res) => {
  try {
    const intereses = await suscriptorService.obtenerIntereses();
    res.json(intereses);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;