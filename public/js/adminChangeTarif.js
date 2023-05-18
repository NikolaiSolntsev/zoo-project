const changeTarifGeneral = document.querySelector('.changeTarifGeneral');
const formChangeTarif = document.querySelectorAll('.formChangeTarif');

if(changeTarifGeneral){
    if(formChangeTarif){
        changeTarifGeneral.addEventListener("submit", async (event) => {
            event.preventDefault();
            if(event.target.classList.contains(`formChangeTarif${event.target.dataset.id}`)){
                const tarifId = event.target.dataset.id;
                const {tarifDescription, price} = event.target;
                const res = await fetch(`/api/admin/tarifs/${event.target.dataset.id}`, {
                    method: "PUT",
                    headers: {
                        'Content-Type': 'application/json',
                      },
                      body: JSON.stringify({
                        tarifDescription: tarifDescription.value,
                        price: price.value,
                      }),
                });
                const data = await res.json();
                if(data.message === 'changed'){
                    const descriptionDiv = document.querySelector(`.tarifDescription${tarifId}`);
                    descriptionDiv.innerHTML = tarifDescription.value;
                    const priceDiv = document.querySelector(`.price${tarifId}`);
                    priceDiv.innerHTML = price.value;
                } 
            }
        })
    }
    
}