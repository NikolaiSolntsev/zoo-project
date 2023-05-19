const React = require('react');

function AnimalItem({ animal, foto }) {
  console.log(animal, 3333333333333);
  return (
    <div
      data-id={animal.id}
      style={{ display: 'flex', flexDirection: 'column', width: '18rem', alignItems:'center'}}
    >
      <div className="name" style={{fontSize:'Xxx-large'}}>{animal.name}</div>
      <div className="image" style={{ width: '1200px',  overflow:'hidden'}}>
        <div style={{display:'flex', justifyContent:'center', width:'80rem'}}>
          {animal.Fotos.map((fot) => (
            <div style={{display:'flex', justifyContent:'center', width:'600px'}}>
              <img src={fot.image} alt={animal.name} style={{width:'100%'}}/>
            </div>
          ))}
        </div>
      </div>
      <div className="description" style={{width:'100%', fontSize:'X-large', border:'2px solid black', }}>{animal.description}</div>
   <div className="button-group">
    <a href={`/aboutAnimal/${animal.id}`}><button className="edit-btn" type='button'>изменить</button></a>
    <button className="delete-btn" type='button'>удалить</button>
   </div>
    </div>
  );
}

module.exports = AnimalItem;
