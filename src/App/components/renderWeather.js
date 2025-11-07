/**
 * 
 * @param {HTMLDivElement} element 
 * @param {Object<Weather>} data 
 */

export const renderWeather = (element, data) => {
  element.innerHTML = `
    <div class="card">
      <h2>${data.name}</h2>
      <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" />
      <p>celsius</p>
      <p>🌡️ ${data.main.temp}°C</p>
      <p>💧 ${data.main.humidity}%</p>
    </div>
  `
}