const router = require('express').Router();
const AnimalPage = require('../../components/AnimalPage');
const AnimalPhoto = require('../../components/AnimalPhoto');
const AnimalPhotos = require('../../components/AnimalPhotos');
const { Animal } = require('../../db/models');
const { Foto } = require('../../db/models');

router.post('/:idAnimal', async (req, res) => {
  try {
    const { dataUrl } = req.body;
    const { idAnimal } = req.params;
    const newPhotoEl = dataUrl.arrUrl.map(
      async (el) => await Foto.create({ image: el, animal_id: idAnimal })
    );

    res.json({ message: 'ok',
      html: res.renderComponent(AnimalPhotos, { photos: dataUrl.arrUrl }),
    });

    // if(true){
    //   res.json({message: 'ok', data: dataUrl.arrUrl});
    // } else {
    //   res.json('not added');
    // }
  } catch (error) {
    res.json({ message: error.message });
  }
});

module.exports = router;
