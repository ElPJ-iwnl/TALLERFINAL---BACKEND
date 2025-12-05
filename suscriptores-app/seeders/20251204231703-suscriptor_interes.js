'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    const [suscriptores] = await queryInterface.sequelize.query(
      'SELECT id FROM suscriptores ORDER BY id'
    );
    
    const [intereses] = await queryInterface.sequelize.query(
      'SELECT id FROM intereses ORDER BY id'
    );

    await queryInterface.bulkInsert('suscriptor_interes', [
      { 
        suscriptores_id: suscriptores[0].id, 
        intereses_id: intereses[0].id, 
        createdAt: new Date(), 
        updatedAt: new Date() 
      },
      { 
        suscriptores_id: suscriptores[0].id, 
        intereses_id: intereses[2].id, 
        createdAt: new Date(), 
        updatedAt: new Date() 
      },
      { 
        suscriptores_id: suscriptores[0].id, 
        intereses_id: intereses[3].id, 
        createdAt: new Date(), 
        updatedAt: new Date() 
      },
      { 
        suscriptores_id: suscriptores[1].id, 
        intereses_id: intereses[1].id, 
        createdAt: new Date(), 
        updatedAt: new Date() 
      },
      { 
        suscriptores_id: suscriptores[1].id, 
        intereses_id: intereses[4].id, 
        createdAt: new Date(), 
        updatedAt: new Date() 
      },
      { 
        suscriptores_id: suscriptores[1].id, 
        intereses_id: intereses[7].id, 
        createdAt: new Date(), 
        updatedAt: new Date() 
      }
    ], {});
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('suscriptor_interes', null, {});
  }
};