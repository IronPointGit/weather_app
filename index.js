const base = "https://weather.visualcrossing.com/";
const path = "VisualCrossingWebServices/rest/services/";

async function getCurrentWeather(location) {
    const response = await fetch(base + path + `timeline/${location}?include=current`);
    if(!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    const now = data.currentConditions
    console.log(now.temp, now.conditions);
 }



    const input = document.getElementById("location");
    input.addEventListener('keydown', (e) => {
        if(e.key === 'Enter') {
            const text = e.target.value;
            getCurrentWeather(text);
        }
        
        
    })
 

