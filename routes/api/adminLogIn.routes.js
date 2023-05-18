const router = require('express').Router();
const bcrypt = require('bcrypt');
const { User } = require('../../db/models');
// путь поменять


router.post('/', async (req, res) => {
  const { login, password } = req.body;
  if (login && password) {
    const user = await User.findOne({ where: { login } });
    if (user) {
      const isSame = await bcrypt.compare(password, user.password);
      if (isSame) {
        req.session.userId = user.id;
        res.json({ message: 'admin' });
      }else{
        res.json({ message: 'Неправильный пароль' });
      }
    } else{
        res.json({ message: 'Неправильный логин' });
    }
  }
});


module.exports = router;