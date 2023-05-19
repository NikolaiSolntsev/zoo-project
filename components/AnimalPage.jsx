const React = require('react');

const Layout = require('./Layout');
const AnimalPhoto = require('./AnimalPhoto');

module.exports = function AnimalPage ({animal}) {
    return(
        <Layout>
            <div className='animalPhotoGallery'>
            <h2>{animal[0].name}</h2>
            <form className='formChangeFotosAnimal' method="POST" data-id={`${animal[0].id}`}>
                <label htmlFor='imageInput'>Добавить фотографии:  <input type="file" multiple id="imageInput" name="imageInput" /></label>
                <button type="submit">Добавить фотографии</button>
            </form>
            {/* action={`api/aboutAnimal/${animal[0].id}`} */}
            <p>{animal[0].description}</p>
            <div className='addedFotos'>
                {animal.map((el) =>  <AnimalPhoto el={el} key={el.id} />)}

            </div>
            </div>
        </Layout>
    );
}