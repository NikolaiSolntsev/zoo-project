const React = require('react');


function AnimalItem({ animal, user }) {
  return (
      <div data-id={animal.id} style={{display:'flex', flexDirection: 'column', width:'18rem'}} >
       <div className="name">{animal.name}</div>
       <div className="image" style={{width:'100%'}}>foto</div>
       <div className="description">{animal.description}</div>
      </div>
  );
}

module.exports = AnimalItem;