const React = require('react');
const Layout = require('./Layout');
const AnimalItem = require('./AnimalItem')

module.exports = function Animals({ user, animals, foto}) {
    console.log(animals,'+++++++++++++++++++++++++++++++++++++');
  return (
    <Layout user={user}>
      <div className='animals-container'>
{animals.map((animal)=>(
    <AnimalItem key={animal.id} foto={foto} animal={animal}/>
)) }
      </div>
    </Layout>
  );
};
