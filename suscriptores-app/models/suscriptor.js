'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class suscriptor extends Model {
    static associate(models) {
      models.suscriptor.belongsToMany(models.interes, { 
        through: 'suscriptor_interes', 
        foreignKey: "suscriptores_id" 
      });
    }
  }
  suscriptor.init({
    nombre: DataTypes.STRING,
    email: DataTypes.STRING,
    fecha_registro: DataTypes.DATE
  }, {
    sequelize,
    modelName: 'suscriptor',
    tableName: 'suscriptores'  
  });
  return suscriptor;
};