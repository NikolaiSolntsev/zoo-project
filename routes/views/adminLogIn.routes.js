const router = require('express').Router();
const AdminLogIn = require('../../components/AdminLogIn');

router.get('/', (req, res) => {
  try {
    res.send(res.renderComponent(AdminLogIn, { title: 'Admin Page' }));
  } catch (error) {
    res.json({ message: error.message });
  }
});

module.exports = router;
