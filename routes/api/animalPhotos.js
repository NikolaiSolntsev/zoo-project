const router = require('express').Router();
const fileuploadMiddeleware = require('../../middlewares/storage');
router.post('/:idAnimal', async (req, res) => {
  try {
    // проверка на 1 картинку!!!!!!!!!!! добавить
    // что-то не так с приемом файлов, в ошибке file.map не функция
    // почему-то не получается сделать в app.use(мидлварка), сразу выдает ошибку, как будто нужна дополнительная проверка
    const file = req.files?.homesImg;
    const arrUrl = await Promise.all(
      file.map(async (el) => await fileuploadMiddeleware(el))
    );
    res.json({ arrUrl });
  } catch (error) {
    res.json({ message: error.message });
  }
});
module.exports = router;
