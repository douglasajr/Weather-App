import { renderError } from "./components/error"
import { renderWeather } from "./components/renderWeather"
import { fetchWeather } from "./fetch/fetchWeather"

export const App = (elementId) => {
    (() => {
        const div = document.createElement('div')
        div.innerHTML = `<main class="main">
                        <h1>Weather App</h1>
                        <input id="search" placeholder="Busca una ciudad..." />
                        <div class="result"></div>
                        </main>
                        `
        document.querySelector(elementId).append(div)
    })()

    const input = document.querySelector('#search')
    const result = document.querySelector('.result')

    input.addEventListener('keyup', async (e) => {
        if (e.keyCode === 13) {
            result.innerHTML = ''
            try {
                const data = await fetchWeather(e.target.value)
                input.value = ''
                renderWeather(result, data)
            } catch (error) {
                renderError(result, error.message)
            }

        }
    })
}
