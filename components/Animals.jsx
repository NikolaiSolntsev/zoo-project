const React = require('react');
const Layout = require('./Layout');
const AnimalItem = require('./AnimalItem');

module.exports = function Animals({ user, animals }) {
  return (
    <Layout user={user}>
      <div className="animals-container">
        {animals.map((animal) => (
          <AnimalItem key={animal.id} animal={animal} user={user} />
        ))}
      </div>
    </Layout>
  );
};
