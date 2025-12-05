'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('suscriptores', [
      {
        nombre: 'Juan Pérez',
        email: 'juan.perez@example.com',
        fecha_registro: new Date(),
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        nombre: 'María García',
        email: 'maria.garcia@example.com',
        fecha_registro: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ], {});
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('suscriptores', null, {});
  }
};