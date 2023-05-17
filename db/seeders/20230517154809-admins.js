const bcrypt = require('bcrypt');

const { Admin } = require('../models');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await Admin.bulkCreate([
      {
        login: 'Alex',
        password: await bcrypt.hash('123', 10),
      },
      {
        login: 'Dima',
        password: await bcrypt.hash('222', 10),
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await Admin.destroy({ truncate: { cascade: true } });
  },
};
