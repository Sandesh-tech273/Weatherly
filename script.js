function updateDateTime(){
    let now  = new Date();
    let dayElements =document.getElementsByClassName("day");
    for(let i=0;i<dayElements.length;i++){
        dayElements[i].innerText = 
        now.toLocaleDateString("en-US",{
            weekday: "long",
            day: "numeric",
            month: "long"
        });
    }

    let timeElements = document.getElementById("time");
        timeElements.innerText = 
        now.toLocaleTimeString("en-US",{
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit"
        });
    }
updateDateTime();
setInterval(updateDateTime,1000);

document.getElementById("search-bar").addEventListener("keydown",function(event){
    if(event.key==="Enter"){
        location_search();
    }
})

function location_search(){
    let location = document.getElementById("search-bar").value.trim();

    if (location.length === 0) {
        return;
    }

    if(cities[location]){
        weatherData = cities[location];
        weatherData_update();
        locationUpdate();
    }
    else{
        alert("City not found!");
    }
}

let temp = 25;

let cities = {
    Kathmandu: {
        location: "Kathmandu, Nepal",
        feel_like: "Feels Like 25°C",
        sky_condition: "Partly Cloudy",
        air_quality: "AQI 45",
        pressure: "1013 hPa",
        uv_index: "5",
        wind: "6 km/h",
        ppt: "10%",
        humidity: "65%",
        sunrise: "06:45 AM",
        sunset: "05:15 PM",
        moonrise: "08:20 PM",
        moonset: "09:30 AM"
    },

    Pokhara: {
        location: "Pokhara, Nepal",
        feel_like: "Feels Like 22°C",
        sky_condition: "Cloudy",
        air_quality: "AQI 32",
        pressure: "1015 hPa",
        uv_index: "4",
        wind: "8 km/h",
        ppt: "25%",
        humidity: "72%",
        sunrise: "06:43 AM",
        sunset: "05:17 PM",
        moonrise: "08:15 PM",
        moonset: "09:25 AM"
    }
};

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

function locationUpdate(){
    document.getElementById("location").innerText = `${weatherData.location}`;
    document.getElementById("heading").innerText = `${weatherData.location}`;
}
function weatherData_update(){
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


