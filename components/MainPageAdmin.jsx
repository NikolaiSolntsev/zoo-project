const React = require('react');
const Layout = require('./Layout');
// сделать правильные 

module.exports = function MainPageAdmin({ title, user }) {
  return (
    <Layout title={title}>
      <h1>{`Привет! ${user.login}`}</h1>
      <div>
        <a href="/tarif/admin"><p>Изменить тарифы</p></a>
        <a href="/animals/change/admin"><p>Изменить животных</p></a>
      </div>
    </Layout>
  );
};
