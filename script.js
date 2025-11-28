// Variables para almacenar el estado
let selectedModel = null;

// Elementos del DOM
const selectModelBtn = document.getElementById('selectModelBtn');
const modelLabel = document.getElementById('modelLabel');
const publishTextBtn = document.getElementById('publishTextBtn');
const publishPhotoBtn = document.getElementById('publishPhotoBtn');
const pinPostBtn = document.getElementById('pinPostBtn');
const userProfileBtn = document.getElementById('userProfileBtn');
const userDropdown = document.getElementById('userDropdown');
const logoutBtn = document.getElementById('logoutBtn');

// Event listeners para la funcionalidad de la interfaz

// Funcionalidad del botón de selección de modelo
selectModelBtn.addEventListener('click', function() {
    // En una implementación real, aquí se abriría un selector de modelos
    // Por ahora, mostramos un prompt simple para simular la selección
    const modelName = prompt('Introduce el nombre del modelo:');
    if (modelName) {
        selectedModel = modelName;
        modelLabel.textContent = `Modelo seleccionado: ${selectedModel}`;
    } else {
        modelLabel.textContent = 'Ningún modelo seleccionado';
    }
});

// Funcionalidad para publicar texto - Aquí irá tu llamada a la API
publishTextBtn.addEventListener('click', function() {
    if (!selectedModel) {
        alert('Por favor selecciona un modelo antes de publicar');
        return;
    }
    
    // ESPACIO PARA TU LLAMADA A LA API
    console.log('Publicando texto con el modelo:', selectedModel);
    alert('Botón "Publicar Texto" presionado. Aquí irá tu llamada a la API.');
    
    // Ejemplo de llamada a la API (descomentar cuando esté lista):
    /*
    fetch('/api/publish-text', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            model: selectedModel,
            // otros parámetros necesarios
        })
    })
    .then(response => response.json())
    .then(data => {
        console.log('Éxito:', data);
    })
    .catch((error) => {
        console.error('Error:', error);
    });
    */
});

// Funcionalidad para publicar foto - Aquí irá tu llamada a la API
publishPhotoBtn.addEventListener('click', function() {
    if (!selectedModel) {
        alert('Por favor selecciona un modelo antes de publicar');
        return;
    }
    
    // ESPACIO PARA TU LLAMADA A LA API
    console.log('Publicando foto con el modelo:', selectedModel);
    alert('Botón "Publicar Foto" presionado. Aquí irá tu llamada a la API.');
    
    // Ejemplo de llamada a la API (descomentar cuando esté lista):
    /*
    fetch('/api/publish-photo', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            model: selectedModel,
            // otros parámetros necesarios
        })
    })
    .then(response => response.json())
    .then(data => {
        console.log('Éxito:', data);
    })
    .catch((error) => {
        console.error('Error:', error);
    });
    */
});

// Funcionalidad para fijar publicación - Aquí irá tu llamada a la API
pinPostBtn.addEventListener('click', function() {
    if (!selectedModel) {
        alert('Por favor selecciona un modelo antes de fijar la publicación');
        return;
    }
    
    // ESPACIO PARA TU LLAMADA A LA API
    console.log('Fijando publicación con el modelo:', selectedModel);
    alert('Botón "Fijar Publicación" presionado. Aquí irá tu llamada a la API.');
    
    // Ejemplo de llamada a la API (descomentar cuando esté lista):
    /*
    fetch('/api/pin-post', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            model: selectedModel,
            // otros parámetros necesarios
        })
    })
    .then(response => response.json())
    .then(data => {
        console.log('Éxito:', data);
    })
    .catch((error) => {
        console.error('Error:', error);
    });
    */
});

// Funcionalidad del menú de usuario
userProfileBtn.addEventListener('click', function() {
    userDropdown.classList.toggle('show');
});

// Cerrar el menú desplegable si se hace clic fuera de él
window.addEventListener('click', function(event) {
    if (!userProfileBtn.contains(event.target) && !userDropdown.contains(event.target)) {
        userDropdown.classList.remove('show');
    }
});

// Funcionalidad de cierre de sesión
logoutBtn.addEventListener('click', function() {
    // ESPACIO PARA TU LLAMADA A LA API DE CIERRE DE SESIÓN
    console.log('Cerrando sesión...');
    alert('Cierre de sesión. Aquí irá tu llamada a la API.');
    
    // Ejemplo de llamada a la API (descomentar cuando esté lista):
    /*
    fetch('/api/logout', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        }
    })
    .then(response => response.json())
    .then(data => {
        console.log('Sesión cerrada:', data);
        // Redirigir o actualizar la interfaz según sea necesario
    })
    .catch((error) => {
        console.error('Error al cerrar sesión:', error);
    });
    */
});