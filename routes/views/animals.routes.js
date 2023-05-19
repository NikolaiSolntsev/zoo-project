const animalRouter = require('express').Router();
const AnimalsChange = require('../../components/AnimalsChange');
const Animals = require('../../components/Animals');
const AnimalChangeForm = require('../../components/AnimalChangeForm');
const { Animal, Foto } = require('../../db/models');

// отрисовка страницы (для клиента) со всеми животными
animalRouter.get('/', async (req, res) => {
  try { 
      const animals = await Animal.findAll({order: [['id', 'DESC']],include:{model:Foto, attribute:[['image']] }});
      
      res.send(res.renderComponent(Animals, {title:'наши питомцы', animals}));
    } catch ({ message }) {
      res.json(message);
    }
});
//отрисовка страницы изменения животных
animalRouter.get('/change', async (req, res) => {
    try { 
        const animals = await Animal.findAll({order: [['id', 'DESC']], include:{model:Foto, attribute:[['image']] }});
        res.send(res.renderComponent(AnimalsChange, {title:'изменение инфы', animals}));
      } catch ({ message }) {
        res.json(message);
      }
  });
//рендер страницы изменения одного животного с формой
  animalRouter.get('/change/:id/put', async (req, res) => {
    try { 
        const {id} = req.params;
           
            const animal = await Animal.findOne({where:{id}, include:{model:Foto, attribute:['image'] }});
            console.log(animal,'!!!!!!!!!!!!!!!!!!!!!!!');
             res.send(res.renderComponent(AnimalChangeForm, {title:'форма изменения', animal}));
      } catch ({ message }) {
        res.json(message);
      }
  });
  module.exports= animalRouter;