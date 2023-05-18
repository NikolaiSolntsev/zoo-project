const router = require('express').Router();
// const ChangeTarif = require('./ChangeTarif');
const { Tarif } = require('../../db/models');

router.put('/:idTarif', async (req, res) => {
  try {
    const { tarif_description, price } = req.body;
    const { idTarif } = req.params;
    // правильно написано?????
    const currTarif = await Tarif.findOne({where: {id: idTarif}});
    if(currTarif){
        currTarif.tarif_description = tarif_description;
        currTarif.price = price;
        //// правильно написано?????
        currTarif.save();
        res.json({ message: 'changed' });
    } else {
        res.json({ message: 'no tarif' });
    }
  } catch (error) {
    res.json({ message: error.message });
  }
});
