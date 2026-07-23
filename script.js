
let city = "Kurukshetra";
const cityInput = document.getElementById("cityInput");
const searchButton = document.getElementById("searchButton");
searchButton.addEventListener("click", () => {

    console.log(cityInput.value);
	
city=cityInput.value;
const url = `https://weather-q2a9.onrender.com/weather?city=${city}`;
// `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
fetch(url)
    .then((response) => {
		return response.json();
        // console.log(response.json());
    })
	.then((data) => {
console.log("FULL DATA =", data);
console.log("City:", data.name);
console.log("Temperature:", data.main.temp);
console.log("Feels Like:", data.main.feels_like);
console.log("Humidity:", data.main.humidity);
console.log("Pressure:", data.main.pressure);
console.log("Wind Speed:", data.wind.speed);
console.log("Condition:", data.weather[0].main);
console.log("Description:", data.weather[0].description);
const City=
document.getElementById("city");
City.textContent =
"City: " + data.name ;
const temperatureElement =
document.getElementById("temperature");

temperatureElement.textContent =
"Temperature: " + data.main.temp + "°C";
   
let p=document.getElementById("feelsLike");

p.textContent=
"Feels LIke: " + data.main.feels_like + "°C";

   
let q=document.getElementById("humidity");

q.textContent=
"Humidity: " + data.main.humidity;

   
let r=document.getElementById("pressure");

r.textContent=
"Pressure: " + data.main.pressure + "Pa";

let Wind=document.getElementById("windSpeed");

Wind.textContent=
"Wind Speed: " + data.wind.speed + "km/h";
let condition=document.getElementById("condition");

condition.textContent=
"Condition: " + data.weather[0].main ;
let description=document.getElementById("description");

description.textContent=
"Description: " + data.weather[0].description ;
     });
});


