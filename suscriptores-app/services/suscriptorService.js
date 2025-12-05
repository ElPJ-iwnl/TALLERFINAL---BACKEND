const { interes, suscriptor } = require('../models');
const { Op } = require('sequelize');

class SuscriptorService {
  
  async crear(data) {
    const nuevoSuscriptor = await suscriptor.create({
      nombre: data.nombre,
      email: data.email,
      fecha_registro: new Date()
    });

    if (data.intereses && data.intereses.length > 0) {
      await nuevoSuscriptor.setIntereses(data.intereses);
    }

    return nuevoSuscriptor;
  }

  async obtenerPorId(id) {
    return await suscriptor.findOne({
      where: { id: id },
      include: [{
        model: interes,
        through: { attributes: [] }
      }]
    });
  }

  async obtenerPorRangoFechas(fechaInicio, fechaFin) {
    return await suscriptor.findAll({
      where: {
        fecha_registro: {
          [Op.between]: [fechaInicio, fechaFin]
        }
      },
      include: [{
        model: interes,
        through: { attributes: [] }
      }],
      order: [['fecha_registro', 'DESC']]
    });
  }

  async obtenerTodos() {
    return await suscriptor.findAll({
      include: [{
        model: interes,
        through: { attributes: [] }
      }],
      order: [['createdAt', 'DESC']]
    });
  }

  async obtenerIntereses() {
    return await interes.findAll({
      order: [['descripcion', 'ASC']]
    });
  }
}

module.exports = new SuscriptorService();