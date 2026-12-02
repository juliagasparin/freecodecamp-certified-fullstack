async function getWeather(city) {
  try {
    const response = await fetch(
      `https://weather-proxy.freecodecamp.rocks/api/city/${city}`
    );
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error(error);
  }
}

async function showWeather(city) {
  const selectEl = document.querySelector("select");
  const selectedCity = city !== undefined ? city : selectEl ? selectEl.value : "";

  if (!selectedCity) {
    return;
  }

  const data = await getWeather(selectedCity);

  if (!data || typeof data !== "object") {
    alert("Something went wrong, please try again later");
    return;
  }

  const weatherItem =
    Array.isArray(data.weather) && data.weather.length > 0
      ? data.weather[0]
      : undefined;
  const mainData = data.main !== undefined ? data.main : undefined;
  const windData = data.wind !== undefined ? data.wind : undefined;

  const iconSrc =
    weatherItem && weatherItem.icon !== undefined ? weatherItem.icon : "";
  const weatherMain =
    weatherItem && weatherItem.main !== undefined ? weatherItem.main : "N/A";
  const temp =
    mainData && mainData.temp !== undefined ? mainData.temp : "N/A";
  const feelsLike =
    mainData && mainData.feels_like !== undefined ? mainData.feels_like : "N/A";
  const humidity =
    mainData && mainData.humidity !== undefined ? mainData.humidity : "N/A";
  const windSpeed =
    windData && windData.speed !== undefined ? windData.speed : "N/A";
  const windGust =
    windData && windData.gust !== undefined ? windData.gust : "N/A";
  const locationName = data.name !== undefined ? data.name : "N/A";

  const weatherIconEl = document.getElementById("weather-icon");
  const mainTempEl = document.getElementById("main-temperature");
  const feelsLikeEl = document.getElementById("feels-like");
  const humidityEl = document.getElementById("humidity");
  const windEl = document.getElementById("wind");
  const windGustEl = document.getElementById("wind-gust");
  const weatherMainEl = document.getElementById("weather-main");
  const locationEl = document.getElementById("location");

  if (weatherIconEl) {
    weatherIconEl.src = iconSrc;
    weatherIconEl.alt = weatherMain !== "N/A" ? weatherMain : "Weather icon";
  }
  if (mainTempEl) {
    mainTempEl.textContent = temp === "N/A" ? "N/A" : `${temp} °C`;
  }
  if (feelsLikeEl) {
    feelsLikeEl.textContent = feelsLike === "N/A" ? "N/A" : `${feelsLike} °C`;
  }
  if (humidityEl) {
    humidityEl.textContent = humidity === "N/A" ? "N/A" : `${humidity}%`;
  }
  if (windEl) {
    windEl.textContent = windSpeed === "N/A" ? "N/A" : `${windSpeed} m/s`;
  }
  if (windGustEl) {
    windGustEl.textContent = windGust === "N/A" ? "N/A" : `${windGust} m/s`;
  }
  if (weatherMainEl) {
    weatherMainEl.textContent = weatherMain;
  }
  if (locationEl) {
    locationEl.textContent = locationName;
  }
}

window.getWeather = getWeather;
window.showWeather = showWeather;

const getWeatherBtnEl = document.getElementById("get-weather-btn");
if (getWeatherBtnEl) {
  getWeatherBtnEl.addEventListener("click", () => {
    const selectEl = document.querySelector("select");
    const selectedCity = selectEl ? selectEl.value : "";
    if (!selectedCity) {
      return;
    }
    showWeather(selectedCity);
  });
}