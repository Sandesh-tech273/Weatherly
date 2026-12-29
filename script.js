function updateDateTime() {
    let now = new Date();
    let dayElements = document.getElementsByClassName("day");
    for (let i = 0; i < dayElements.length; i++) {
        dayElements[i].innerText =
            now.toLocaleDateString("en-US", {
                weekday: "long",
                day: "numeric",
                month: "long"
            });
    }

    let timeElements = document.getElementById("time");
    timeElements.innerText =
        now.toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit"
        });
}
updateDateTime();
setInterval(updateDateTime, 1000);


current_location();
function current_location() {
    navigator.geolocation.getCurrentPosition(
        (position) => {
            let latitude = position.coords.latitude;
            let longitude = position.coords.longitude;
            let your_location=`${latitude},${longitude}`;
            getWeather(your_location);
        },
        (error) => {
            default_value();
        }
    );
}


document.getElementById("search-bar").addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        location_search();
    }
})

function location_search() {
    let location = document.getElementById("search-bar").value.trim();
    getWeather(location);
    getAstronomy(location);
    getForecast(location);
}

let weatherData = {
    location: "",
    feel_like: "",
    sky_condition: "",
    air_quality: "",
    pressure: "",
    uv_index: "",
    wind: "",
    ppt: "",
    humidity: "",
    sunrise: "",
    sunset: "",
    moonrise: "",
    moonset: ""
}

function theme(){
   document.body.classList.toggle("night-mode");
}

function locationUpdate() {
    document.getElementById("location").innerText = `${weatherData.location}`;
    document.getElementById("heading").innerText = `${weatherData.location}`;
}
function weatherData_update() {
    document.getElementById("feels-like").innerText = `${weatherData.feel_like}`;
    document.getElementById("sky-condition").innerText = `${weatherData.sky_condition}`;
    document.getElementById("aqi").innerText = `${weatherData.air_quality}`;
    document.getElementById("pressure").innerText = `${weatherData.pressure}`;
    document.getElementById("uv-index").innerText = `${weatherData.uv_index}`;
    document.getElementById("wind").innerText = `${weatherData.wind}`;
    document.getElementById("ppt").innerText = `${weatherData.ppt}`;
    document.getElementById("humidity").innerText = `${weatherData.humidity}`;

    document.getElementById("sunrise-time").innerText = `${weatherData.sunrise}`;
    document.getElementById("sunset-time").innerText = `${weatherData.sunset}`;
    document.getElementById("moonrise-time").innerText = `${weatherData.moonrise}`;
    document.getElementById("moonset-time").innerText = `${weatherData.moonset}`;
}

//For default value
function default_value(){
getWeather("Kathmandu");
}

async function getWeather(location) {
    try {
        let response = await fetch(`https://api.weatherapi.com/v1/current.json?key=9e922689ffc9415184d91410262612&q=${location}&aqi=yes`);
        if (!response.ok) {
            throw new Error("An error occured.");
        }
        let data = await response.json();
        weatherData.location = `${data.location.name}, ${data.location.country}`;
        weatherData.feel_like = `Feels Like ${data.current.feelslike_c}°C`;
        weatherData.sky_condition = data.current.condition.text;
        weatherData.air_quality = data.current.air_quality["us-epa-index"];
        weatherData.pressure = `${data.current.pressure_mb} hPa`;
        weatherData.uv_index = `${data.current.uv}`;
        weatherData.wind = `${data.current.wind_kph} km/h`;
        weatherData.ppt = `${data.current.precip_mm} mm`;
        weatherData.humidity = `${data.current.humidity}%`;
        console.log(data);
        location_weatherDataUpdate();
        getForecast(location);
    }
    catch (error) {
        console.log(error);
    }
}



//FOR ASTRONOMY
getAstronomy("Kathmandu");
async function getAstronomy(locations) {

    try {
        let response = await fetch(`https://api.weatherapi.com/v1/astronomy.json?key=9e922689ffc9415184d91410262612&q=${locations}&aqi=yes`);
        if (!response.ok) {
            throw new Error("An error occured.");
        }
        let data = await response.json();
        weatherData.sunrise = `${data.astronomy.astro.sunrise}`;
        weatherData.sunset = `${data.astronomy.astro.sunset}`;
        weatherData.moonrise = `${data.astronomy.astro.moonrise}`;
        weatherData.moonset = `${data.astronomy.astro.moonset}`;
        location_weatherDataUpdate();
        console.log(data);
    }
    catch (error) {
        console.log(error);
    }
}


async function getForecast(locations){
    try {
        let response = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=9e922689ffc9415184d91410262612&q=${locations}&days=3`);
        if (!response.ok) {
            throw new Error("An error occured.");
        }
        let data = await response.json();

        let rainChance = [];
        let maxWind = [];
        let weather_condition=[];
        let weather_icon = [];
        // /*
        let today_weather_icon = data.forecast.forecastday[0].day.condition.icon;
        document.getElementById("weather0").src=`${today_weather_icon}`;
        // */

        for(let i=1;i<=2;i++){
            rainChance[i] = data.forecast.forecastday[i].day.daily_chance_of_rain;
            maxWind[i] = data.forecast.forecastday[i].day.maxwind_kph;
            weather_condition[i] = data.forecast.forecastday[i].day.condition.text;
            weather_icon[i] = data.forecast.forecastday[i].day.condition.icon;
            Forecast_Update(rainChance[i],maxWind[i],weather_condition[i],weather_icon[i],i);
        }

    }
    catch (error) {
        console.log(error);
    }
}

function location_weatherDataUpdate() {
    locationUpdate();
    weatherData_update();
}

function Forecast_Update(rainChance,maxWind,weather_condition,weather_icon,i){
    document.getElementById("rainchance" + [i]).innerText=`Rain Chance: ${rainChance}%`;
    document.getElementById("max-wind" + [i]).innerText=`Max Wind: ${maxWind}%`;
    document.getElementById("weather-condition" + [i]).innerText=`Sky Condition: ${weather_condition}`;
    document.getElementById("weather" + [i]).src=`${weather_icon}`;
}
