const weatherData = {
  hyderabad: {
    temp: "32°C",
    condition: "Sunny",
    icon: "☀️"
  },
  delhi: {
    temp: "28°C",
    condition: "Cloudy",
    icon: "☁️"
  },
  mumbai: {
    temp: "30°C",
    condition: "Rainy",
    icon: "🌧️"
  },
  bangalore: {
    temp: "26°C",
    condition: "Partly Cloudy",
    icon: "⛅"
  }
};

function showWeather() {
  const city = document.getElementById("citySelect").value;
  const display = document.getElementById("weatherDisplay");

  if (weatherData[city]) {
    const { temp, condition, icon } = weatherData[city];
    display.innerHTML = `
      <h3>${icon} ${city.charAt(0).toUpperCase() + city.slice(1)}</h3>
      <p><strong>Temperature:</strong> ${temp}</p>
      <p><strong>Condition:</strong> ${condition}</p>
    `;
    changeBackground(condition); // 👉 Call background changer here
  } else {
    display.innerHTML = "";
  }
}

function changeBackground(condition) {
  const body = document.body;

  switch (condition.toLowerCase()) {
    case "sunny":
      body.style.background = "linear-gradient(to right, #fbc531, #f5f6fa)";
      break;
    case "cloudy":
      body.style.background = "linear-gradient(to right, #bdc3c7, #2c3e50)";
      break;
    case "rainy":
      body.style.background = "linear-gradient(to right, #4b79a1, #283e51)";
      break;
    case "partly cloudy":
      body.style.background = "linear-gradient(to right, #d7d2cc, #304352)";
      break;
    default:
      body.style.background = "#f0f8ff"; // default fallback
  }
}
