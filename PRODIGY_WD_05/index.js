const apiKey = "863242cfb2b1d357e6093d9a4df19a4b"; // Use a demo key or prompt user for one
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherContent = document.getElementById("weatherContent");
const weatherIcon = document.getElementById("weatherIcon");
const loader = document.getElementById("loader");
const errorMsg = document.getElementById("errorMsg");

async function checkWeather(city) {
    // UI state management
    weatherContent.classList.add("hide");
    errorMsg.classList.remove("show");
    loader.classList.add("show");

    try {
        const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

        if (response.status == 404) {
            errorMsg.classList.add("show");
            loader.classList.remove("show");
        } else {
            let data = await response.json();

            document.getElementById("cityName").innerHTML = data.name;
            document.getElementById("temp").innerHTML = Math.round(data.main.temp) + "°C";
            document.getElementById("description").innerHTML = data.weather[0].description;
            document.getElementById("humidity").innerHTML = data.main.humidity + "%";
            document.getElementById("windSpeed").innerHTML = data.wind.speed + " km/h";
            document.getElementById("feelsLike").innerHTML = Math.round(data.main.feels_like) + "°C";
            document.getElementById("visibility").innerHTML = (data.visibility / 1000) + " km";

            // Update Date
            const now = new Date();
            const options = { weekday: 'long', day: 'numeric', month: 'long' };
            document.getElementById("dateTime").innerHTML = now.toLocaleDateString('en-US', options);

            // Update Icon
            const iconCode = data.weather[0].icon;
            weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@4x.png`;

            loader.classList.remove("show");
            weatherContent.classList.remove("hide");
        }
    } catch (err) {
        console.error(err);
        errorMsg.innerHTML = "<p>Network error. Please try again.</p>";
        errorMsg.classList.add("show");
        loader.classList.remove("show");
    }
}

searchBtn.addEventListener("click", () => {
    if (searchBox.value.trim()) {
        checkWeather(searchBox.value);
    }
});

searchBox.addEventListener("keypress", (e) => {
    if (e.key === "Enter" && searchBox.value.trim()) {
        checkWeather(searchBox.value);
    }
});

// Load default city
window.onload = () => {
    checkWeather("London");
    lucide.createIcons();
};
