const router = require('express').Router();
const bcrypt = require('bcrypt');
const { Admin } = require('../../db/models');
// путь поменять
// подключить бикрипт

router.post('/', async (req, res) => {
  const { login, password } = req.body;
  if (login && password) {
    const admin = await Admin.findOne({ where: { login } });
    if (admin) {
      const isSame = await bcrypt.compare(password, admin.password);
      if (isSame) {
        req.session.adminId = admin.id;
        res.json({ message: 'admin' });
      }else{
        res.json({ message: 'Неправильный пароль' });
      }
    } else{
        res.json({ message: 'Неправильный логин' });
    }
  }
});
