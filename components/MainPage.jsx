const React = require('react');
const Layout = require('./Layout');

module.exports = function MainPage({ user }) {
  return (
    <Layout user={user}>
      <div> main page</div>
    </Layout>
  );
};
