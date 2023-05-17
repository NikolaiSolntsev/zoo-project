const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Tarif extends Model {
    static associate(models) {
      // define association here
    }
  }
  Tarif.init(
    {
      tarif_description: {
        allowNull: false,
        type: DataTypes.TEXT,
      },
      price: {
        allowNull: false,
        type: DataTypes.TEXT,
      },
    },
    {
      sequelize,
      modelName: 'Tarif',
    }
  );
  return Tarif;
};
