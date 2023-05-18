const router = require('express').Router();
const ChangeTarif = require('../../components/ChangeTarif');
const { Tarif } = require('../../db/models');
// const Page404 = require('./Page404');

router.get('/', async (req, res) => {
  try {
    if (req.session.userId) {
      const tarifes = await Tarif.findAll({ raw: true });
      res.send(res.renderComponent(ChangeTarif, {title: 'Tarifes', tarifes}));
    } else {
      res.redirect('/page404');
    }
  } catch (error) {
    res.json({ message: error.message });
  }
});

module.exports = router;
