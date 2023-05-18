const mainRouter = require('express').Router();
const MainPage = require('../../components/MainPage');

mainRouter.get('/', (req, res) => {
  res.send(res.renderComponent(MainPage, {}));
});

module.exports = mainRouter;
