const React = require('react');
const Layout = require('./Layout');
const AnimalItem = require('./AnimalItem')

module.exports = function MainPage({ user, animals, foto}) {
  return (
    <Layout user={user}>
      <div className='animals-container'>
{animals.map((animal)=>(
    <AnimalItem key={animal.id} foto={foto}/>
)) }
      </div>
    </Layout>
  );
};
