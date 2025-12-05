'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('suscriptor_interes', {  
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      suscriptores_id: {
        type: Sequelize.INTEGER,
        references: {  
          model: 'suscriptores',
          key: 'id'
        },
        onDelete: 'CASCADE'
      },
      intereses_id: {
        type: Sequelize.INTEGER,
        references: {  
          model: 'intereses',
          key: 'id'
        },
        onDelete: 'CASCADE'
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('suscriptor_interes');
  }
};