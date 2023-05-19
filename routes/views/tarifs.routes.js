const router = require('express').Router();

const { Tarif } = require('../../db/models');
const Tarifes = require('../../components/Tarifs');

router.get('/', async (req, res) => {
  try {
    const tarifs = await Tarif.findAll({ raw: true });
    res.send(res.renderComponent(Tarifes, { title: 'Tarifes', tarifs }));
  } catch (error) {
    res.json({ message: error.message });
  }
});

module.exports = router;
