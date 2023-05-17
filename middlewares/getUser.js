const { Admin } = require('../db/models');

async function getUser(req, res, next) {
  const { adminId } = req.session;

  res.locals.admin = adminId && (await Admin.findByPk(adminId));

  next();
}

module.exports = getUser;
