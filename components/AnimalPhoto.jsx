const React = require('react');
const Layout = require('./Layout');

module.exports = function AnimalPhoto({ el }) {
  return (
    <div className="onePhotoAnimal">
      <img src={`${el['Fotos.image']}`} alt="Animal" />
    </div>
  );
};
