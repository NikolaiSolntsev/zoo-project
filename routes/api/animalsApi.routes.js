
const animalApiRouter = require('express').Router();
const {Animal, Foto} = require('../../db/models');
const AnimalAdd = require('../../components/AnimalItem');
const storage = require('../../middlewares/storage');

animalApiRouter.post('/photo', async (req, res)=>{
    try {
        const file = req.files?.homesImg;
       
        const avatar= await storage(file);
        res.json(avatar)
        } 
     catch (error) {res.status(500).json({message:error.message})
        
    }
});


// добавление нового животного
animalApiRouter.post('/', async (req, res)=>{
    try {
        const { name, description, data} = req.body;
        
        const animalNew = await Animal.create({
            name,
            description
        });
        // console.log(animal,'7777777777777777777777777');

        const foto = await Foto.create ({animal_id:animalNew.id, image:data});
        // console.log(foto,'8888888888888888888888888888888');

const animal = await Animal.findOne({where:{id:animalNew.id}, include:{model:Foto, attribute:['image'] }});

console.log(animal);

        res.json({success:true, html:res.renderComponent(AnimalAdd,{animal},{doctype: false} )})
    } catch (error) {res.status(500).json({message:error.message})
    
}
});
// удаление
animalApiRouter.delete('/:id', async (req, res)=>{
    try {
        const delAnimal = await Animal.destroy({where: {id:req.params.id, user_id: req.session.userId}});
        if (delAnimal){
            res.status(200).json({message:'ок'})
        } else {res.status(400).json({message:'не выполнено, попробуйте позже'})}
    } catch (error) {res.status(500).json({message:error.message})
        
    }
});


module.exports=animalApiRouter