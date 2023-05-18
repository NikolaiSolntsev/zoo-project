const router = require('express').Router();
const MainPageAdmin = require('../../components/MainPageAdmin');
// const Page404 = require('../../components/Page404');

router.get('/', (req, res) => {
  if (req.session.userId) {
    res.renderComponent(MainPageAdmin, { title: 'Админ Главная' });
  } else {
    res.redirect('/page404');
  }
});

module.exports = router;
