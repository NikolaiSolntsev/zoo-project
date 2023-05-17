const formLogIn = document.querySelector('.formLogIn');
const mistakeLogIn = document.querySelector('.mistakeLogIn');

// исправить адрес фетча 

if (formLogIn){
    formLogIn.addEventListener('submit', async (event) => {
        event.preventDefault();
        if(event.target.classList.contains('buttonLogIn')){
            const {login, password} = event.target;
            const res = await fetch('/admin/enter', {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                  },
                  body: JSON.stringify({
                    login: login.value,
                    password: password.value,
                  }),
            });
            const data = res.json();
            if(data.message === 'admin'){
                // перекинуть на страницу админа
                window.location.href = '/';
            } else if(data.message === 'Неправильный логин'){
                mistakeLogIn.innerHTML = data.message;
            } else if(data.message === 'Неправильный пароль'){
                mistakeLogIn.innerHTML = data.message;
            }
        }
    })
}