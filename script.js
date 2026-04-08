function getWeather(){

let city = document.getElementById("city").value;

let apiKey = "YOUR_API_KEY";

let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

fetch(url)
.then(response => response.json())
.then(data => {

let temp = data.main.temp;
let weather = data.weather[0].description;

document.getElementById("result").innerHTML =
`Temperature: ${temp} °C <br> Weather: ${weather}`;

})
.catch(error =>{
document.getElementById("result").innerHTML = "City not found";
});

}