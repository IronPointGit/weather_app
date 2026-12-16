import "./styles.css"

const base = "https://weather.visualcrossing.com/";
const path = "VisualCrossingWebServices/rest/services/";

async function getCurrentWeather(location) {
    const response = await fetch(base + path + `timeline/${location}?include=current&iconSet=icons1`);
    if(!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    const now = data.currentConditions
    console.log(now.temp, now.conditions, now.icon);
    displayWeather(now.temp, now.conditions, now.icon);
 }



    const input = document.getElementById("location");
    input.addEventListener('keydown', (e) => {
        if(e.key === 'Enter') {
            const text = e.target.value;
            getCurrentWeather(text).catch(console.error);
        }
        
        
    })


async function setWeatherIcon(iconName, imgElement) {
    try {
        const iconModule = await import(`./icons${iconName}.svg`);
        imgElement.src = iconModule.default;
        imgElement.width = '50px'
    } catch (error) {
        const fallback = await import("./icons/clear-day.svg");
        imgElement.src = fallback.default;
    }
};

function displayWeather(temp, conditions, icon) {
    const display = document.querySelector('.display');
    display.textContent = "";

    const tempDisplay = document.createElement('h1');
    tempDisplay.textContent = `${temp}\u00B0F`;

    const iconsDisplay = document.createElement('img');
    setWeatherIcon(icon, iconsDisplay);

    const conditionsDisplay = document.createElement('h2');
    conditionsDisplay.textContent = conditions;

    const changeTempBtn = document.createElement('button');
    changeTempBtn.textContent = 'Convert to Celsius';

    let isFahrenheit = true;
    changeTempBtn.addEventListener('click', () => {
        
        if(isFahrenheit) {
            isFahrenheit = false;
            temp = Math.round((temp - 32) * 5 / 9);
            tempDisplay.textContent = `${temp}\u00B0C`;
            changeTempBtn.textContent = 'Convert to Fahrenheit';
        }
        else {
            isFahrenheit = true
            temp = (temp * 1.8) + 32
            tempDisplay.textContent = `${temp}\u00B0F`;
            changeTempBtn.textContent = 'Convert to Celsius';
        }
    })
    display.append(tempDisplay, iconsDisplay, conditionsDisplay, changeTempBtn);

    
};


