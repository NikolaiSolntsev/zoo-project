const { User } = require('../db/models');

async function getUser(req, res, next) {
<<<<<<< HEAD
  const { adminId } = req.session;
  res.locals.admin = adminId && (await Admin.findByPk(adminId));
=======
  const { userId } = req.session;

  res.locals.admin = userId && (await User.findByPk(userId));

>>>>>>> dev
  next();
}

module.exports = getUser;
