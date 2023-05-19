const React = require('react');
const Layout = require('./Layout');

module.exports = function AnimalPhotos({ photos }) {
  return (
    <div className="onePhotoAnimal">
      {/* <img src={`${el['Fotos.image']}`} alt="Animal" /> */}
      {photos.map((img) => <img src={`${img}`} alt="Animal" />)}
    </div>
  );
};