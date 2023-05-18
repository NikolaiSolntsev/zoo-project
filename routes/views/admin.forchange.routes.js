const router = require('express').Router();
const MainPageAdmin = require('../../components/MainPageAdmin');
const Page404 = require('../../components/Page404');
// неправильно написан в адрес get
// req.session должна быть

router.get('/', (req, res) => {
  if (req.session.adminId) {
    res.renderComponent(MainPageAdmin, { title: 'Админ Главная' });
  } else {
    res.redirect('/page404');
  }
});

module.exports = router;
