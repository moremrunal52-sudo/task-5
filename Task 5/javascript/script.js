function getWeather() {
    const city = document.getElementById("city").value;
    const apiKey = "YOUR_API_KEY"; // Replace with your API key
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data.cod === "404") {
                alert("City not found");
                return;
            }

            document.getElementById("location").innerText =
                data.name + ", " + data.sys.country;

            document.getElementById("temperature").innerText =
                "🌡️ Temperature: " + data.main.temp + " °C";

            document.getElementById("condition").innerText =
                "☁️ Condition: " + data.weather[0].description;

            document.getElementById("humidity").innerText =
                "💧 Humidity: " + data.main.humidity + "%";

            document.getElementById("wind").innerText =
                "🌬️ Wind Speed: " + data.wind.speed + " m/s";
        })
        .catch(error => {
            alert("Error fetching weather data");
        });
}
