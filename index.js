const base = "https://weather.visualcrossing.com/";
const path = "VisualCrossingWebServices/rest/services/";

async function getCurrentWeather(location) {
    const response = await fetch(base + path + `timeline/${location}?include=current`);
    if(!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    const now = data.currentConditions
    displayWeather(now.temp, now.conditions);
 }



    const input = document.getElementById("location");
    input.addEventListener('keydown', (e) => {
        if(e.key === 'Enter') {
            const text = e.target.value;
            getCurrentWeather(text);
        }
        
        
    })
 

function displayWeather(temp, conditions) {
    const display = document.querySelector('.display');

    const tempDisplay = document.createElement('h1');
    tempDisplay.textContent = temp;

    const conditionsDisplay = document.createElement('h2');
    conditionsDisplay.textContent = conditions;

    const changeTempBtn = document.createElement('button');
    changeTempBtn.textContent = 'Convert to Celsius';

    let isFahrenheit = true;
    changeTempBtn.addEventListener('click', () => {
        
        if(isFahrenheit) {
            isFahrenheit = false;
            temp = (temp - 32) * 5 / 9;
            tempDisplay.textContent = temp;
            changeTempBtn.textContent = 'Convert to Fahrenheit';
        }
        else {
            isFahrenheit = true
            temp = (temp * 1.8) + 32
            tempDisplay.textContent = temp;
            changeTempBtn.textContent = 'Convert to Celsius';
        }
    })
    display.append(tempDisplay, conditionsDisplay, changeTempBtn);

    
}
