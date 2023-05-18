const React = require('react');
const Layout = require('./Layout');

module.exports = function MainPage({ user, main }) {
  return (
    <Layout user={user} main={main}>
      <div> </div>
    </Layout>
  );
};
