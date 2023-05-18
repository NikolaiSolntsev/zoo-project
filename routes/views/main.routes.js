const mainRouter = require('express').Router();
const MainPage = require('../../components/MainPage');

mainRouter.get('/', (req, res) => {
  const main = true;
  res.send(res.renderComponent(MainPage, { main }));
});

module.exports = mainRouter;
