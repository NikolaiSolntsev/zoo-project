const formChangeFotosAnimal = document.querySelector('.formChangeFotosAnimal');


// почему в app не нужно делать app use мидлварки
// почему дурацкий путь во втором фетче 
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
        const resUrl = await fetch(`/api/animalFotos/${e.target.dataset.id}`,{ method: "POST", body: dataFile});
        const dataUrl = await resUrl.json();
        console.log(dataUrl);
        const res = await fetch( `/api/aboutAnimal/${e.target.dataset.id}`, {
            method: "POST",
            headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                dataUrl,
              }),
        }
        )
        const data = await res.json();
        if (data.message === 'ok'){
            document.querySelector('.animalPhotoGallery').insertAdjacentHTML('beforeend', data.html);
            // ДОДЕЛАТЬ!!!!! на сервере делать сам компонент и сделать компонент 
            // тут придумать как добавить фотки, отдельный компонент????
            // после фетча все фотки удалятся, на их месте будет url

            // document.querySelectorAll('.addedFotos').innerHTML = urlArr;
        }
    })
}