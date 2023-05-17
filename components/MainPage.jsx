const React = require('react');
const Layout = require('./Layout');

module.exports = function MainPage({ mainPage }) {
  return (
    <Layout mainPage={mainPage}>
      <div> main page</div>
    </Layout>
  );
};
