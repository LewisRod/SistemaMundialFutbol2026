const apiUrl = import.meta.env.VITE_API_URL;
const apiKey = import.meta.env.VITE_API_KEY;

//para el post
export async function registrarFanatico(fanatico) {
  const response = await fetch(
    `${apiUrl}/collections/sistemaMundialFutbol2026/objects`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
      },
      body: JSON.stringify({
        name: fanatico.nombre,
        data: {
          boleta: fanatico.boleta,
          pais: fanatico.pais,
          edad: fanatico.edad,
        },
      }),
    },
  );

  if (!response.ok) {
    throw new Error(`Error ${response.status}`);
  }

  return await response.json();
}




//  para el get

export async function obtenerFanaticos() {
  const response = await fetch(
    `${apiUrl}/collections/sistemaMundialFutbol2026/objects`,
    {
      headers: {
        "x-api-key": apiKey,
      },
    },
  );
  if (!response.ok) {
    throw new Error(`Error ${response.status}`);
  }

  return await response.json();
}



//para el put

export async function editarFanatico(id, fanatico) {
  const response = await fetch(
    `${apiUrl}/collections/sistemaMundialFutbol2026/objects/${id}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
      },
      body: JSON.stringify({
        name: fanatico.nombre,
        data: {
          boleta: fanatico.boleta,
          pais: fanatico.pais,
          edad: fanatico.edad,
        },
      }),
    },
  );
  if (!response.ok) {
    throw new Error(`Error ${response.status}`);
  }

  return await response.json();
}



export async function obtenerFanaticoPorId(id) {
  const response = await fetch(
    `${apiUrl}/collections/sistemaMundialFutbol2026/objects/${id}`,
    {
      headers: {
        "x-api-key": apiKey,
      },
    },
  );

  if (!response.ok) {
    throw new Error(`Error ${response.status}`);
  }

  return await response.json();
}



//para el delete

export async function eliminarFanatico(id) {
  const response = await fetch(
    `${apiUrl}/collections/sistemaMundialFutbol2026/objects/${id}`,
    {
      method: "DELETE",
      headers: {
        "x-api-key": apiKey,
      },
    },
  );

if (!response.ok) {
  throw new Error(`Error ${response.status}`);
}

return true;
}

