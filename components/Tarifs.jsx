const React = require('react');
const Layout = require('./Layout');

module.exports = function Tarifs({ tarifs }) {
  return (
    <Layout>
      <div className="tarifs-conteiner">
        {tarifs.map((tarif) => (
          <div>
            <h1>{tarif.tarifDescription}</h1>
            <br />
            <h3>Цена тарифа</h3>
            <h3>{tarif.price}</h3>
            <br />
            <br />
          </div>
        ))}
      </div>
    </Layout>
  );
};
