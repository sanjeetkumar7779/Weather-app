async function getWeather() {

  // Input box se city name lena
  var city = document.getElementById("cityInput").value;

  // Agar city empty ho
  if (city == "") {
    alert("Please enter city name");
    return;
  }

  // City se latitude aur longitude nikalne ke liye API
  var geoURL =
    "https://geocoding-api.open-meteo.com/v1/search?name=" + city;

  var geoResponse = await fetch(geoURL);
  var geoData = await geoResponse.json();

  // Agar city nahi mili
  if (geoData.results == undefined) {
    alert("City not found");
    return;
  }

  // First city ka data
  var lat = geoData.results[0].latitude;
  var lon = geoData.results[0].longitude;
  var cityName = geoData.results[0].name;
  var country = geoData.results[0].country;

  // Weather API
  var weatherURL =
    "https://api.open-meteo.com/v1/forecast?latitude=" +
    lat +
    "&longitude=" +
    lon +
    "&current_weather=true";

  var weatherResponse = await fetch(weatherURL);
  var weatherData = await weatherResponse.json();

  // Weather details
  var temperature = weatherData.current_weather.temperature;
  var windSpeed = weatherData.current_weather.windspeed;
  var weatherCode = weatherData.current_weather.weathercode;

  // HTML me data show karna
  document.getElementById("cityName").innerText =
    cityName + ", " + country;

  document.getElementById("temperature").innerText =
    "Temperature: " + temperature + " °C";

  document.getElementById("weather").innerText =
    "Weather Code: " + weatherCode;

  document.getElementById("wind").innerText =
    "Wind Speed: " + windSpeed + " km/h";
}
