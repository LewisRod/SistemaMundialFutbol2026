const apiKey = import.meta.env.VITE_WEATHER_API_KEY;

export async function obtenerClima(ciudad) {
  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&appid=${apiKey}&units=metric&lang=es`
  );

  if (!response.ok) {
    throw new Error(`Error ${response.status}`);
  }

  return await response.json();
}