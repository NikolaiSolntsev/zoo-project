const React = require('react');
const Layout = require('./Layout');
const AnimalItem = require('./AnimalItem');


module.exports = function AnimalsChange({ title, animals }) {
  return (
    <Layout title={title}>
      <div>
        <div className="animalList">
          {animals.map((animal) => (
            <AnimalItem key={animal.id} animal={animal}/>
          ))}
        </div>
        <form className="add-form" method='POST' action='/api/animals/'>
          <input name="name" type="text" placeholder="   кличка животного" />
          <input
            name="description"
            type="text"
            placeholder="    что-то о питомце"
          />
          <input name="image" placeholder="    фото питомца" />
          <button className='add-btn'>добавить</button>
        </form>
      </div>
    </Layout>
  );
}


