const { Tarif } = require('../models');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await Tarif.bulkCreate([
      {
        tarifDescription: 'Взрослый выходного дня',
        price: '1000 руб',
      },
      {
        tarifDescription: 'Детский выходного дня',
        price: '500 руб',
      },
      {
        tarifDescription: 'Взрослый будний день',
        price: '700 руб',
      },
      {
        tarifDescription: 'Детский будний день',
        price: '300 руб',
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await Tarif.destroy({ truncate: { cascade: true } });
  },
};
