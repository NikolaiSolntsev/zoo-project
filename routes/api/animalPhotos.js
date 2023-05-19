const router = require('express').Router();

router.post('/:idAnimal', async (req, res) => {
  const file = req.files?.homesImg;
  const arrUrl = await Promise.all(
    file.map(async (el) => await fileuploadMiddeleware(el))
  );
  res.json({ message: 'ok' });
});
module.exports = router;
