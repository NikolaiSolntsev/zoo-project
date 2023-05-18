const router = require('express').Router();
const Page404 = require('../../components/Page404');

router.get('/', (req, res) => {
  try {
    res.send(res.renderComponent(Page404, { title: 'Error Page' }));
  } catch (error) {
    res.json({ message: error.message });
  }
});

module.exports = router;
