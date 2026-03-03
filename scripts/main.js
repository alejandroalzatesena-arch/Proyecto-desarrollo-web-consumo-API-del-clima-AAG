   // Referencias a elementos
const weatherForm = document.getElementById('searchForm');
const cityInput = document.getElementById('cityInput');

// Manejador del evento para el formulario de búsqueda
weatherForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const city = cityInput.value.trim();

    if (!city) return;

    UI.setLoading();

    try {
        // Aqui se produce la ejecución secuencial de promesas 
        const locationData = await Service.fetchLocation(city);
        const weatherData = await Service.fetchWeather(locationData.latitude, locationData.longitude);
        
        // Se muestran los resultados renderizados
        UI.displayWeather(locationData, weatherData);

    } catch (error) {
        console.error(error);
        UI.setError(error.message);
    }
}); 