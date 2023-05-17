
const animalRouter = require('express').Router();

const AnimalsChange = require('../../components/AnimalsChange');
const AnimalChangeForm = require('../../components/AnimalChangeForm');


const { Animal } = require('../../db/models');


animalRouter.get('/change', async (req, res) => {
    try { 
        const animals = await Animal.findAll({order: [['date', 'DESC']]});
        res.send(res.renderComponent(AnimalsChange, {title:'изменение инфы', animals}));
      } catch ({ message }) {
        res.json(message);
      }
  });

  animalRouter.get('/change/:id/put', async (req, res) => {
    try { 
        const {id} = req.params.id;
        const animal = Animal.findByPk(id)
         res.send(res.renderComponent(AnimalChangeForm, {title:'форма изменения', animal}));
      } catch ({ message }) {
        res.json(message);
      }
  });