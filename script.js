const options = {
  method: 'GET',
  headers: {
    'x-rapidapi-key': '15fe89dc50mshdeae54f7c822646p1c8a32jsnf62a6369025a',
    'x-rapidapi-host': 'weatherapi-com.p.rapidapi.com'
  }
};


async function getWeather(city = 'Kolkata') {
  document.getElementById('cityname').innerHTML = city;

  const currentUrl = `https://weatherapi-com.p.rapidapi.com/current.json?q=${city}`;
  const forecastUrl = `https://weatherapi-com.p.rapidapi.com/forecast.json?q=${city}&days=1`;
  const astronomyUrl = `https://weatherapi-com.p.rapidapi.com/astronomy.json?q=${city}`;

  try {
    const currentRes = await fetch(currentUrl, options);
    const currentData = await currentRes.json();
    const current = currentData.current;

    document.getElementById('temp').innerText = current.temp_c;
    document.getElementById('temp2').innerText = current.temp_c;
    document.getElementById('feels_like').innerText = current.feelslike_c;
    document.getElementById('humidity').innerText = current.humidity;
    document.getElementById('wind_degree').innerText = current.wind_degree;
    document.getElementById('wind_speed').innerText = current.wind_kph;
    document.getElementById('wind_speed2').innerText = current.wind_kph;

    const forecastRes = await fetch(forecastUrl, options);
    const forecastData = await forecastRes.json();
    const today = forecastData.forecast.forecastday[0].day;

    document.getElementById('min_temp').innerText = today.mintemp_c;
    document.getElementById('max_temp').innerText = today.maxtemp_c;

    const astronomyRes = await fetch(astronomyUrl, options);
    const astronomyData = await astronomyRes.json();
    const astro = astronomyData.astronomy.astro;

    document.getElementById('sunrise').innerText = astro.sunrise;
    document.getElementById('sunset').innerText = astro.sunset;

  } catch (error) {
    console.error('Error fetching weather:', error);
  }
}


async function updateOtherCities() {
  const cities = ['Kolkata', 'Delhi', 'Rajasthan', 'Karnataka'];

  for (let city of cities) {
    try {
      const currentUrl = `https://weatherapi-com.p.rapidapi.com/current.json?q=${city}`;
      const forecastUrl = `https://weatherapi-com.p.rapidapi.com/forecast.json?q=${city}&days=1`;
      const astronomyUrl = `https://weatherapi-com.p.rapidapi.com/astronomy.json?q=${city}`;

      const [currentRes, forecastRes, astronomyRes] = await Promise.all([
        fetch(currentUrl, options),
        fetch(forecastUrl, options),
        fetch(astronomyUrl, options)
      ]);

      const currentData = await currentRes.json();
      const forecastData = await forecastRes.json();
      const astronomyData = await astronomyRes.json();

      const current = currentData.current;
      const today = forecastData.forecast.forecastday[0].day;
      const astro = astronomyData.astronomy.astro;

     
      document.getElementById(`${city}-feels_like`).innerText = current.feelslike_c;
      document.getElementById(`${city}-humidity`).innerText = current.humidity;
      document.getElementById(`${city}-max_temp`).innerText = today.maxtemp_c;
      document.getElementById(`${city}-min_temp`).innerText = today.mintemp_c;
      document.getElementById(`${city}-sunrise`).innerText = astro.sunrise;
      document.getElementById(`${city}-sunset`).innerText = astro.sunset;
      document.getElementById(`${city}-temp`).innerText = current.temp_c;
      document.getElementById(`${city}-wind_degrees`).innerText = current.wind_degree;
      document.getElementById(`${city}-wind_speed`).innerText = current.wind_kph;

    } catch (error) {
      console.error(`Error fetching weather for ${city}:`, error);
    }
  }
}

document.getElementById('submit').addEventListener("click", (e) => {
  e.preventDefault();
  const city = document.getElementById('city').value;
  getWeather(city);
});


getWeather();
updateOtherCities();
