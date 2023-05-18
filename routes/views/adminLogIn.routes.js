const router = require('express').Router();
const AdminLogIn = require('../../components/AdminLogIn');

router.get('/', (req, res) => {
  try {
    res.send(res.renderComponent(AdminLogIn, { title: 'Admin Page' }));
  } catch (error) {
    res.json({ message: error.message });
  }
});

// * очишаем куки можно посмотреть в консоли браузера Application
router.get('/logout', (req, res) => {
  req.session.destroy(() => {
    res.clearCookie('user_sid');
    res.redirect('/');
  });
});

module.exports = router;
