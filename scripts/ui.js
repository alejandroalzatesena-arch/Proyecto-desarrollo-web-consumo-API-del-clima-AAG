const UI = {
    main: document.getElementById('appContent'),

    // Traductor de códigos de clima WMO
    translateCode(code) {
        const mapping = {
            0: "Despejado ☀️",
            1: "Casi Despejado 🌤️", 2: "Nubosidad Parcial ⛅", 3: "Nublado ☁️",
            45: "Niebla 🌫️", 48: "Niebla rima 🌫️",
            51: "Llovizna ligera 🌦️", 61: "Lluvia ligera 🌧️", 80: "Lluvia intensa ⛈️",
            95: "Tormenta eléctrica 🌩️"
        };
        return mapping[code] || "Condiciones variables";
    },

    setLoading() {
        this.main.innerHTML = `<div style="text-align:center;">Cargando...</div>`;
    },

    setError(msg) {
        this.main.innerHTML = `<div class="error-box">⚠️ ${msg}</div>`;
    },

    displayWeather(city, weather) {
        const cur = weather.current;
        const description = this.translateCode(cur.weather_code);
        
        this.main.innerHTML = `
            <article class="weather-card">
                <h2 class="city-title">${city.name}, ${city.country}</h2>
                <p style="color: #95a5a6; font-size: 0.9rem;">${new Date(cur.time).toLocaleString()}</p>
                
                <div class="temp-val">${Math.round(cur.temperature_2m)}°C</div>
                <div class="weather-desc">${description}</div>
                
                <div class="details-grid">
                    <div>
                        <strong>Viento</strong><br>
                        ${cur.wind_speed_10m} km/h
                    </div>
                    <div>
                        <strong>Humedad</strong><br>
                        ${cur.relative_humidity_2m}%
                    </div>
                </div>
            </article>
        `;
    }
};

