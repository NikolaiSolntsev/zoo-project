const { Animal, Foto } = require('../models');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up() {
    await Animal.bulkCreate(
      [
        {
          name: 'Жираф',
          description: 'Вася, ему 5 лет',
          Fotos: [
            {
              image:
                'https://www.mcb.nsc.ru/sites/mcb.nsc.ru/files/fck/media/Giraffe_1.jpg',
            },
            {
              image:
                'https://media.istockphoto.com/id/105286198/ru/%D1%84%D0%BE%D1%82%D0%BE/%D0%B6%D0%B8%D1%80%D0%B0%D1%84.jpg?s=612x612&w=0&k=20&c=PNAGlX49ehWJtFT8K4SK1rr8izfBARTwPMJyvTkLfmU=',
            },
          ],
        },
        {
          name: 'Тигр',
          description: 'Петя, весит 150кг и любит мясо',
          Fotos: [
            {
              image:
                'https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Siberischer_tiger_de_edit02.jpg/280px-Siberischer_tiger_de_edit02.jpg',
            },
          ],
        },
        {
          name: 'Бегимот',
          description: 'Жора, любит загорать',
          Fotos: [
            {
              image:
                'https://elementy.ru/images/kartinka_dnya/choeropsis_liberiensis_1.jpg',
            },
            {
              image:
                'https://arcticpost.ru/upload/iblock/53f/1n598c6dzhr63un7pc1uapvfxovmr3wt.jpg',
            },
          ],
        },
      ],
      {
        include: [Foto],
      }
    );
  },

  async down() {
    await Animal.destroy({ truncate: { cascade: true } });
  },
};
