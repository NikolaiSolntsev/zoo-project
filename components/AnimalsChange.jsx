const React = require('react');
const Layout = require('./Layout');
const AnimalItem = require('./AnimalItem');

module.exports = function AnimalsChange({ title, animals, user }) {
  return (
    <Layout title={title} user={user}>
      <div>
        <div className="add-form">
          <form className="add-form" method="POST" action="/api/animals/">
            <input name="name" type="text" placeholder="   кличка животного" />
            <input
              name="description"
              type="text"
              placeholder="    что-то о питомце"
            />
            <label>выбери фото</label>
            <input name="image" type="file" />
            <button className="add-btn">добавить</button>
          </form>
        </div>
        <div className="animalList">

          {animals.map((animal) => (
            <AnimalItem key={animal.id} animal={animal} user={user} />
          ))}
        </div>
      </div>
    </Layout>
  );
};
