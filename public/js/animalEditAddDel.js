const addedForm = document.querySelector('.add-form');
const animalList= document.getElementById('animalList');
// const Form = document.querySelector('.edit-form');
if (addedForm) {
  addedForm.addEventListener('submit', async (event)=>{
    event.preventDefault();
    
    const addForm = event.target;
    
    const name = addForm.name.value;
      const description = addForm.description.value;
    // const image = addForm.image.value;
  

    const pictureData = [...addForm.image.files];
  
    const dataFile = new FormData();
    pictureData.forEach((img) => {
      dataFile.append('homesImg', img);
    });
   const res = await fetch ('/api/animals/photo', {method:'POST', body:dataFile});
   const data = await res.json()
  


    const response = await fetch('/api/animals', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, description, data}),
    });
    const result = await response.json();
    console.log(result,'+================================');

    if (result.success) {
      animalList.insertAdjacentHTML('afterbegin', result.html);
  
    } else {
      console.log(result);
    }
  });
}

// удаление 
  
  animalList.addEventListener('click', async (event) => {
  if (event.target.classList.contains('delete-btn')) {
    
    const button = event.target;
    const animalDiv = button.closest('.animalContainer');
    const animalId = animalDiv.dataset.id;
    const response = await fetch(`/api/animals/${animalId}`, { method: 'DELETE' });
    animalDiv.remove();
    const result = await response.json();
    if (result.success) {
      console.log(result);
    }
  
  }})





