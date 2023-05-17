const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Foto extends Model {
    static associate({ Animal }) {
      this.belongsTo(Animal, { foreignKey: 'animal_id' });
    }
  }
  Foto.init(
    {
      image: {
        allowNull: false,
        type: DataTypes.TEXT,
      },
      animal_id: {
        type: DataTypes.INTEGER,
        references: {
          model: 'Animals',
          key: 'id',
        },
        onDelete: 'CASCADE',
      },
    },
    {
      sequelize,
      modelName: 'Foto',
    }
  );
  return Foto;
};
