const apiKey = "13a2986f78bcbc4c4ee79ad44ecf8982";

// Input field
const cityInput = document.getElementById("cityInput");

// Result div
const weatherResult = document.getElementById("weatherResult");

// Search function
async function getWeather() {

  // User city
  const city = cityInput.value.trim();

  // Empty input check
  if (city === "") {

    weatherResult.innerHTML =
    `<p>Please enter city name</p>`;

    return;
  }

  // API URL
  const apiUrl =
  `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {

    // Fetch API
    const response = await fetch(apiUrl);

    // Convert JSON
    const data = await response.json();

    console.log(data);

    // Invalid city check
    if (data.cod != 200) {

      weatherResult.innerHTML =
      `<p>❌ City not found</p>`;

      return;
    }

    // Weather icon
    const icon =
    `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    // Display weather
    weatherResult.innerHTML = `

      <div class="weather-box">

        <img src="${icon}" alt="Weather Icon">

        <h2>${data.name}</h2>

        <h1>${Math.round(data.main.temp)}°C</h1>

        <p>${data.weather[0].description}</p>

        <div class="details">

          <div>
            <h3>💧 Humidity</h3>
            <p>${data.main.humidity}%</p>
          </div>

          <div>
            <h3>🌬 Wind</h3>
            <p>${data.wind.speed} km/h</p>
          </div>

        </div>

      </div>

    `;

  }

  catch (error) {

    console.log(error);

    weatherResult.innerHTML =
    `<p>⚠ Something went wrong</p>`;
  }

}

// Enter key support
cityInput.addEventListener("keypress", function(event) {

  if (event.key === "Enter") {
    getWeather();
  }

});