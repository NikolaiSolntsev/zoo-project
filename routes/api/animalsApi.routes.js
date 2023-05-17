
const animalApiRouter = require('express').Router();
const {Animal} = require('../../db/models');
const AnimalAdd = require('../../components/Animal');/*компонент Animal для одного животного */
// добавление нового животного
animalApiRouter.post('/', async (req, res)=>{
    try {
        const {image, name, description} = req.body;
        const animal = await Animal.create({
            image, /* как мы добавляем в таблицу с изображениями фото? */
            name,
            description
        })
        res.json({success:true, html:res.renderComponent(AnimalAdd,{animal},{doctype: false} )})
    } catch (error) {res.status(500).json({message:error.message})
    
}
});
// удаление
animalApiRouter.delete('/:id', async (req, res)=>{
    try {
        const delAnimal = await Animal.destroy({where: {id:req.params.id}});
        if (delAnimal){
            res.status(200).json({message:'ок'})
        } else {res.status(400).json({message:'не выполнено, попробуйте позже'})}
    } catch (error) {res.status(500).json({message:error.message})
        
    }
});