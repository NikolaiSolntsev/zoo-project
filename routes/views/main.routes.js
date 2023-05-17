const React = require('react');
const ReactDOMServer = require('react-dom/server');

const mainRouter = require('express').Router();
const MainPage = require('../../components/MainPage');

mainRouter.get('/', (req, res) => {
  const mainPage = true;
  const element = React.createElement(MainPage, { mainPage });
  const html = ReactDOMServer.renderToStaticMarkup(element);
  // отправить пользователю текст (html)
  res.send(`<!DOCTYPE html>${html}`);
});

module.exports = mainRouter;
