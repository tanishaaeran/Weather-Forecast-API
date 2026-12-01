let form=document.querySelector("#form");
let input=document.querySelector("#city");
let btn=document.querySelector("#submitBtn");
let weather=document.querySelector("#weather");

form.addEventListener("submit", (e)=>{
    e.preventDefault();
    let city=input.value;
    console.log(city);
    knowcordinates(city);
})

async function knowcordinates(city) {
    let response= await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json&utm`);
    let data=await response.json();
    console.log(data.results);
    console.log("longitude",data.results[0].longitude);
    console.log("latitude" , data.results[0].latitude);
    knowWeather(data.results[0].latitude, data.results[0].longitude,city);
}

async function knowWeather(latitude,longitude,city) {
   let response = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m&wind_speed_unit=kmh`
);
   let data=await response.json();
   let airResponse=await fetch(`https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${latitude}&longitude=${longitude}&current=us_aqi`);
   let airData=await airResponse.json();
   console.log("weather:", data);
   console.log(data.current);
    console.log(data.current.wind_speed_10m);
   console.log("air quality:",airData);
   displayweather(data,airData,city);
}

function displayweather(data,airData,city){
  let temperature=data.current.temperature_2m;
  let tempStatus = "";

if (temperature < 0) {
    tempStatus = "🥶 Freezing";
}
else if (temperature < 10) {
    tempStatus = "❄️ Very Cold";
}
else if (temperature < 20) {
    tempStatus = "🌥️ Cold";
}
else if (temperature < 30) {
    tempStatus = "☀️ Pleasant";
}
else if (temperature < 40) {
    tempStatus = "🔥 Hot";
}
else {
    tempStatus = "🌡️ Very Hot";
}
    let humidity=data.current.relative_humidity_2m;
    let humidityStatus = "";

if (humidity < 30) {
    humidityStatus = "🏜️ Dry";
}
else if (humidity < 40) {
    humidityStatus = "🌵 Slightly Dry";
}
else if (humidity < 60) {
    humidityStatus = "💧 Comfortable";
}
else if (humidity < 80) {
    humidityStatus = "🌧️ Humid";
}
else {
    humidityStatus = "💦 Very Humid";
}
    let wind=data.current.wind_speed_10m;
    let windStatus = "";
if (wind < 5) {
    windStatus = "🍃 Calm";
}
else if (wind < 20) {
    windStatus = "🌿 Light Breeze";
}
else if (wind < 40) {
    windStatus = "💨 Moderate Wind";
}
else if (wind < 60) {
    windStatus = "🌬️ Strong Wind";
}
else {
    windStatus = "⚠️ Very Strong Wind";
}
    let aqi=airData.current.us_aqi;
    let airQuality = "";

if (aqi <= 50) {
    airQuality = "🟢 Good";
}
else if (aqi <= 100) {
    airQuality = "🟡 Moderate";
}
else if (aqi <= 150) {
    airQuality = "🟠 Unhealthy for Sensitive Groups";
}
else if (aqi <= 200) {
    airQuality = "🔴 Unhealthy";
}
else if (aqi <= 300) {
    airQuality = "🟣 Very Unhealthy";
}
else {
    airQuality = "🟤 Hazardous";
}

    weather.innerHTML = `
    <h2>📍 ${city}</h2>

    <p>
        🌡️ Temperature: ${temperature}℃<br>
        <span>☀️ ${tempStatus}</span>
    </p>

    <p>
        💧 Humidity: ${humidity}%<br>
        <span>🌿 ${humidityStatus}</span>
    </p>

    <p>
        🍃 AQI: ${aqi}<br>
        <span>${airQuality}</span>
    </p>

    <p>
        🌬️ Wind Speed: ${wind} km/h<br>
        <span>${windStatus}</span>
    </p>
`;}