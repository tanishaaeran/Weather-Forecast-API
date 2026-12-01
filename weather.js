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
    let response= await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json&utm`)
    let data=await response.json();
    console.log(data.results);
    console.log("longitude",data.results[0].longitude);
    console.log("latitude" , data.results[0].latitude);
    knowWeather(data.results[0].latitude, data.results[0].longitude,city);
}

async function knowWeather(latitude,longitude,city) {
   let response=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m&utm_source=chatgpt.com`) 
   let data=await response.json();
   console.log("weather:", data);
   displayweather(data,city);
}

function displayweather(data,city){
    weather.innerHTML=`<h2>${city}</h2>
                        <p>Temperature: ${data.current.temperature_2m}℃</p>
                        <p>Humidity: ${data.current.relative_humidity_2m}%</p>`;
}