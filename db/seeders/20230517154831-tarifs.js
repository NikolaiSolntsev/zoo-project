const bcrypt = require('bcrypt');

const { Tarif } = require('../models');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await Tarif.bulkCreate([
      {
        tarif_description: 'Взрослый выходного дня',
        price: '1000 руб',
      },
      {
        tarif_description: 'Детский выходного дня',
        price: '500 руб',
      },
      {
        tarif_description: 'Взрослый будний день',
        price: '700 руб',
      },
      {
        tarif_description: 'Детский будний день',
        price: '300 руб',
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await Tarif.destroy({ truncate: { cascade: true } });
  },
};
