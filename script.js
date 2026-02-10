const apiKey = "a58f630bd23b859ca77c5ebc3edc2c7a";

// Fetch weather by city name
function getWeatherByCity() {
    const city = document.getElementById("cityInput").value;
    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;
    fetchWeather(url);
}

// Fetch weather by user location
function getWeatherByLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(position => {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;

            const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;
            fetchWeather(url);
        }, () => {
            alert("Location access denied");
        });
    } else {
        alert("Geolocation is not supported by this browser");
    }
}

// Fetch weather data
function fetchWeather(url) {
    fetch(url)
        .then(response => response.json())
        .then(data => displayWeather(data))
        .catch(() => alert("Error fetching weather data"));
}

// Display weather data
function displayWeather(data) {
    document.getElementById("location").innerText =
        `${data.name}, ${data.sys.country}`;

    document.getElementById("temperature").innerText =
        `🌡 Temperature: ${data.main.temp} °C`;

    document.getElementById("condition").innerText =
        `☁ Condition: ${data.weather[0].description}`;

    document.getElementById("humidity").innerText =
        `💧 Humidity: ${data.main.humidity}%`;

    document.getElementById("wind").innerText =
        `🌬 Wind Speed: ${data.wind.speed} m/s`;
}
