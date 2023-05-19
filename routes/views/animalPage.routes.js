const router = require('express').Router();
const AnimalPage = require('../../components/AnimalPage');
const { Animal } = require('../../db/models');
const { Foto } = require('../../db/models');

router.get('/:idAnimal', async (req, res) => {
  try {
    const { idAnimal } = req.params;
    const animal = await Animal.findAll({
      where: { id: idAnimal },
      include: [{ model: Foto }],
      order: [['id', 'ASC']],
      raw: true,
    });
    res.send(res.renderComponent(AnimalPage, { animal }));
  } catch (error) {
    res.json({ message: error.message });
  }
});

module.exports = router;
