const router = require('express').Router();
const MainPageAdmin = require('../../components/MainPageAdmin');

router.get('/', (req, res) => {
  try {
    if (req.session.userId) {
      res.send(res.renderComponent(MainPageAdmin, { title: 'Админ Главная' }));
    } else {
      res.redirect('/page404');
    }
  } catch (error) {
    res.json({ message: error.message });
  }
});

module.exports = router;
