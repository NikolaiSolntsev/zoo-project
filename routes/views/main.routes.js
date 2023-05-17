const mainRouter = require('express').Router();
const MainPage = require('../../components/MainPage');

mainRouter.get('/', (req, res) => {
  const mainPage = true;
  res.renderComponent(MainPage, { mainPage });
});

module.exports = mainRouter;
