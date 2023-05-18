const React = require('react');


function AnimalItem({ animal }) {
    
  return (
      <div data-id='1' style={{display:'flex', flexDirection: 'column', width:'18rem'}} >
       <div className="name">{animal.name}</div>
       <div className="image" style={{width:'100%'}}>foto</div>
       <div className="description">{animal.description}</div>
      </div>
  );
}

module.exports = AnimalItem;