// Отримати список користувачів з GitHub API Опис: Використайте публічне API GitHub для
//  отримання списку користувачів. Зробіть GET-запит за адресою https://api.github.com/users та
//   перегляньте отримані дані щодо користувачів.

// fetch('https://api.github.com/users')
//     .then(res => res.json())
//     .then(data => renderUsers(data))
//     .catch(err => console.error(err))

// const container = document.getElementById('user') 

// function renderUsers(users) {
//     container.innerHTML = ''

//     users.forEach(user => {
//         const userCard = `
//             <div class="user-card">
//                 <img src="${user.avatar_url}" alt="">
//                 <a href="${user.html_url}" target="_blank">${user.login}</a>
//             </div>
//         `
//         container.insertAdjacentHTML('beforeend', userCard)
//     })
// }



// Отримати погоду за допомогою OpenWeatherMap API Опис: Використайте публічне API OpenWeatherMap для 
// отримання поточної погоди. Зробіть GET-запит за адресою
//  https://api.openweathermap.org/data/2.5/weather?q={city}&appid={API_KEY}, де {city} 
//  - назва міста, а {API_KEY} - ваш ключ API OpenWeatherMap.
//  Перегляньте отримані дані щодо погоди.

const API_KEY = 'd47570ea3dbd21dcc35dca01334c2555' 
const container = document.getElementById('weather')
const city = 'Barcelona,ES'

fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`)
    .then(res => res.json())
    .then(data => {
        container.innerHTML = `
            <h2>Погода в ${data.name}</h2>
            <p>Температура: ${data.main.temp} °C</p>
        `
    })
    .catch(err => {
        container.textContent = 'Не вдалося завантажити погоду.'
        console.error(err)
    })

    // <p>${data.weather[0].description}</p>