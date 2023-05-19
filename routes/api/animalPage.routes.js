const router = require('express').Router();
const AnimalPage = require('../../components/AnimalPage')

router.post('/:idAnimal', async (req, res) => {
  try {
    
  } catch (error) {
    res.json({ message: error.message });
  }
});

module.exports = router;