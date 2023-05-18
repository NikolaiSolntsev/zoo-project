const React = require('react');
const Layout = require('/Layout');
// сделать правильные 

module.exports = function MainPageAdmin({ title, user }) {
  return (
    <Layout title={title}>
      <h1>{`Привет! ${user.name}`}</h1>
      <div>
        <a href="/admin/сhangePage/changeTarif"><p>Изменить тарифы</p></a>
        <a href="/admin/сhangePage/changeAnimals"><p>Изменить животных</p></a>
      </div>
    </Layout>
  );
};
