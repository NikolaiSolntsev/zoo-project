const React = require('react');
const Layout = require('./Layout');

function AnimalChangeForm({ title, animal }) {
  return (
    <Layout title={title}>
      <h2>изменение информации о питомце {animal.name}</h2>
      <div>
        <form className="edit-form">
          <input name="name" type="text" defaultValue={animal.name} />
          <input
            name="description"
            type="text"
            defaultValue={animal.description}
          />
          <div className="image">
            <img src={animal.image} alt={animal.name} className="img"></img>
          </div>
          <input name="image" defaultValue={animal.image} />
          <button className="edit-btn">сохранить</button>
        </form>
      </div>
    </Layout>
  );
}

module.exports = AnimalChangeForm;
