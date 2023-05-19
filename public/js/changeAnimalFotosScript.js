const formChangeFotosAnimal = document.querySelector('.formChangeFotosAnimal');

if(formChangeFotosAnimal) {
    formChangeFotosAnimal.addEventListener("submit", async (e) => {
        e.preventDefault();
        const {
            imageInput
        } = e.target;
        const picturesData = [...imageInput.files];
        const dataFile = new FormData();
        picturesData.forEach((img) => {
            dataFile.append('homesImg', img);
        })
        const res = await fetch(`/api/animalFotos/${e.target.dataset.id}`,{ method: "POST", body: dataFile});

    })
}