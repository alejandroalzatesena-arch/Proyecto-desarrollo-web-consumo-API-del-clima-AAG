const Service = {
    // Se busca la ciudad para obtener latitud y longitud
    async fetchLocation(cityName) {
        const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=es&format=json`;
        const res = await fetch(url);
        const data = await res.json();
        
        if (!data.results) throw new Error("Ciudad no encontrada");
        return data.results[0];
    },

    // Seobtiene el clima con las coordenadas obtenidas
    async fetchWeather(lat, lon) {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=auto`;
        const res = await fetch(url);
        if (!res.ok) throw new Error("Error al obtener datos del clima");
        return await res.json();
    }
};