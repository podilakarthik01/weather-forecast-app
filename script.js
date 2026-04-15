const apiKey = "7a58b6a489d61be6b0098055ce6b66b5"; // paste your key here

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherBox = document.getElementById("weatherBox");
const errorMsg = document.getElementById("errorMsg");

searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  getWeather(city);
});


async function getWeather(city) {

  if (!city) {
    showError("Please enter a city name");
    return;
  }

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );

    const data = await response.json();

    // 🔥 IMPORTANT FIX
    if (data.cod !== 200) {
      showError("City not found");
      return;
    }

    displayWeather(data);

  } catch (error) {
    showError("Something went wrong");
  }
}

async function getWeather(city) {

  if (!city) {
    showError("Please enter a city name");
    return;
  }

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );

    if (!response.ok) {
      throw new Error("City not found");
    }

    const data = await response.json();

    displayWeather(data);

  } catch (error) {
    showError(error.message);
  }
}

function displayWeather(data) {
  weatherBox.classList.remove("hidden");
  errorMsg.classList.add("hidden");

  document.getElementById("cityName").innerText = data.name;
  document.getElementById("temp").innerText =
    "Temperature: " + data.main.temp + " °C";

  document.getElementById("humidity").innerText =
    "Humidity: " + data.main.humidity + " %";

  document.getElementById("wind").innerText =
    "Wind Speed: " + data.wind.speed + " m/s";
}

function showError(message) {
  weatherBox.classList.add("hidden");
  errorMsg.innerText = message;
  errorMsg.classList.remove("hidden");
}