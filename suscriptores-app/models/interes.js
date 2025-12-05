'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class interes extends Model {
    static associate(models) {
      models.interes.belongsToMany(models.suscriptor, { 
        through: 'suscriptor_interes', 
        foreignKey: "intereses_id" 
      });
    }
  }
  interes.init({
    descripcion: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'interes',
    tableName: 'intereses' 
  });
  return interes;
};