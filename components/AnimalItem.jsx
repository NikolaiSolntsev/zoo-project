const React = require('react');


function AnimalItem({ animal, foto, user }) {
  return (
    <div className="animalContainer" data-id={animal.id}>
      <div className="name">{animal.name}</div>
      <div className="image">
        <div className="fotoArea">
          <div>
            <img
              className="img"
              src={animal.Fotos[0].image}
              alt={animal.name}
            />
            <div className="description">{animal.description}</div>
            <button type="button" className="btn">
              <a href={`/aboutAnimal${animal.id}`}> Подробнее </a>
            </button>
          </div>
        </div>
      </div>
      {user ? (
        <div className="button-group">
          <a href={`/aboutAnimal/${animal.id}`}>
            <button className="edit-btn btn " type="button">
              изменить
            </button>
          </a>
          <button className="delete-btn btn" type="button">
            удалить
          </button>
        </div>
      ) : (
        <> </>
      )}
    </div>
  );
}

module.exports = AnimalItem;
