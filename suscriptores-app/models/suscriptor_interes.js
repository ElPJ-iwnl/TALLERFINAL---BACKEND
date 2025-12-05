'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class suscriptor_interes extends Model {
    static associate(models) {
    }
  }
  suscriptor_interes.init({
    suscriptores_id: DataTypes.INTEGER,
    intereses_id: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'suscriptor_interes',
    tableName: 'suscriptor_interes'  
  });
  return suscriptor_interes;
};