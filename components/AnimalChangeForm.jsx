const React = require('react');
const Layout = require('./Layout');

function AnimalChangeForm({ title, animal }) {
  return (
    <Layout title={title}>
      <h2>изменение информации о {animal.name}</h2>
      <div>
        <form className="edit-form">
          <input name="name" type="text" defaultValue={animal.name}/>
          <input
            name="description"
            type="text"
            defaultValue={animal.description}/>
          <input name="image" defaultValue={animal.image} />
        </form>
      </div>
    </Layout>
  );
}

module.exports = AnimalChangeForm;
