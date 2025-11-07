/**
 * 
 * @param {String} city mexico, honduras  
 * @returns {Promise<Object>}
 * 
 */

export const fetchWeather = async (city) => {
    if (!city.trim()) throw Error('No has ingresado una ciudad')
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city.trim()}&appid=${import.meta.env.VITE_KEY_URL}&units=metric&lang=es`

    const res = await fetch(url)
    if (!res.ok) throw new Error(`${city} no ha sido encontrado`)
    const data = await res.json()

    console.log(data)

    return data

}