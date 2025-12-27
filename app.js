const fetchBtn = document.getElementById('fetch-btn');
const axiosBtn = document.getElementById('axios-btn');
const clearBtn = document.getElementById('clear-btn');
const dataContainer = document.getElementById('data-container');
const loading = document.getElementById('loading');

const API_URL = 'https://rickandmortyapi.com/api/character';

const showLoading = () => {
  loading.style.display = 'block';
  dataContainer.innerHTML = '';
};

const hideLoading = () => {
  loading.style.display = 'none';
};

/**
 * @param {Array} characters
 */
const renderCharacters = (characters) => {
  dataContainer.innerHTML = '';
  
  characters.forEach(character => {
    const characterCard = document.createElement('div');
    characterCard.className = 'character-card';
    
    const statusClass = character.status.toLowerCase();
    
    characterCard.innerHTML = `
      <img src="${character.image}" alt="${character.name}">
      <h3>${character.name}</h3>
      <div class="character-info">Especie: ${character.species}</div>
      <div class="character-info">Género: ${character.gender}</div>
      <div class="status ${statusClass}">${character.status}</div>
    `;
    
    dataContainer.appendChild(characterCard);
  });
};

fetchBtn.addEventListener('click', () => {
  showLoading();
  
  fetch(API_URL)
    .then(response => {
      if (!response.ok) {
        throw new Error('Error en la solicitud');
      }
      return response.json();
    })
    .then(data => {
      hideLoading();
      console.log('Datos obtenidos con Fetch:', data);
      renderCharacters(data.results);
    })
    .catch(error => {
      hideLoading();
      console.error('Error con Fetch:', error);
      dataContainer.innerHTML = '<p style="color: #ff6b6b; text-align: center;">Hubo un error al obtener los datos con Fetch.</p>';
    });
});

axiosBtn.addEventListener('click', () => {
  showLoading();
  
  axios.get(API_URL)
    .then(response => {
      hideLoading();
      const data = response.data;
      console.log('Datos obtenidos con Axios:', data);
      renderCharacters(data.results);
    })
    .catch(error => {
      hideLoading();
      console.error('Error con Axios:', error);
      dataContainer.innerHTML = '<p style="color: #ff6b6b; text-align: center;">Hubo un error al obtener los datos con Axios.</p>';
    });
});


clearBtn.addEventListener('click', () => {
  dataContainer.innerHTML = '';
  console.log('Contenedor limpiado');
});

/**

 * @param {number} id
 */
const getCharacterById = (id) => {
  axios.get(`${API_URL}/${id}`)
    .then(response => {
      console.log(`Personaje ${id}:`, response.data);
    })
    .catch(error => {
      console.error(`Error al obtener personaje ${id}:`, error);
    });
};

const compararFetchVsAxios = () => {
  console.log('=== COMPARACIÓN FETCH VS AXIOS ===');
  console.log('');
  
  console.log('FETCH:');
  console.log('- Nativo de JavaScript (no requiere instalación)');
  console.log('- Requiere .json() para parsear la respuesta');
  console.log('- Manejo de errores menos intuitivo');
  console.log('- Sintaxis: fetch(url).then(res => res.json()).then(data => ...)');
  console.log('');
  
  console.log('AXIOS:');
  console.log('- Librería externa (requiere CDN o npm)');
  console.log('- Convierte JSON automáticamente');
  console.log('- Manejo de errores más simple');
  console.log('- Sintaxis: axios.get(url).then(res => res.data)');
  console.log('- Más funcionalidades (interceptores, timeouts, etc.)');
};

compararFetchVsAxios();