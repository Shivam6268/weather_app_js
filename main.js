const form = document.querySelector('form')
const h2 = document.querySelector('h2')
const h3 = document.querySelector('h3')
const img = document.querySelector('img')
const p = document.querySelector('p')
const h4 = document.querySelector('h4')
const h5 = document.querySelector('h5')
const input = document.querySelector('input')
const container = document.querySelector('.container')


const getsuggetions = (tempreture) =>{
    if(tempreture < 10){
        h5.innerText = "❄️ Freezing/Very Cold"
        h4.innerText = "Wear layers, stay hydrated, warm up with hot drinks. Avoid early morning walks."
        
    }

    else  if(tempreture >= 10 && tempreture <= 18){
        h5.innerText = "🧥 Cold"
        h4.innerText = "Light jacket weather. Great for a morning jog or creative work indoors."
    }

    else  if(tempreture >= 19 && tempreture <= 25){
        h5.innerText = "🌤️ Pleasant"
        h4.innerText = "Best weather! Open windows, avoid AC, get fresh air. Plan outdoor activities."
    }

    else  if(tempreture >= 26 && tempreture <= 30){
        h5.innerText = "🌞 Warm"
        h4.innerText = "Stay cool. Use fans instead of AC if breezy. Dress light."
    }

    else  if(tempreture >= 31 && tempreture <= 35){
        h5.innerText = "🔥 Hot"
        h4.innerText = "Avoid peak sun hours. Drink more water. Close blinds to block heat."
    }

    else  if(tempreture >= 36 && tempreture <= 40){
        h5.innerText = "🥵 Very Hot"
        h4.innerText = "Suggest staying indoors, turn on cooling systems. Use cotton clothes."
    }
    else{
        h5.innerText = "🌋 Extreme Heat"
        h4.innerText = "	Emergency heat zone. Recommend reducing physical activity, check AC filters."
    }
}

const fetchWeather = async (e) => {
    e.preventDefault()
    try {
        const response = await fetch(`https://api.weatherapi.com/v1/current.json?key=2af679dc8d4f4de89ab61144250306&q=${input.value}&aqi=yes`)
        const data = await response.json()
        h2.innerText = data.current.temp_c + "°C"
        h3.innerText = data.location.name
        img.setAttribute('src', data.current.condition.icon)
        p.innerText = data.current.condition.text
        getsuggetions(data.current.temp_c)

        console.log(data)


    } catch (error) {
        window.alert('Please Enter Valid City Name!!')
    }
    form.reset()
}

form.addEventListener('submit', fetchWeather)