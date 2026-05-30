// --- CONFIGURACIÓN E INICIALIZACIÓN ---
// Cargar los contactos guardados de LocalStorage, si no hay, inicia vacío
let contactos = JSON.parse(localStorage.getItem('contactos')) || [];
let editandoId = null; // Controla si estamos creando o editando

// Referencias a los elementos del HTML
const form = document.getElementById('contact-form');
const tablaBody = document.getElementById('contacts-table-body');
const emptyState = document.getElementById('empty-state');
const formTitle = document.getElementById('form-title');
const btnSubmit = document.getElementById('btn-submit');
const btnCancel = document.getElementById('btn-cancel');

// --- FUNCIONES DEL CRUD ---

// 1. LEER (Read) - Muestra los contactos en la tabla
function renderizarContactos() {
    tablaBody.innerHTML = ''; // Limpiar tabla antes de pintar
    
    if (contactos.length === 0) {
        emptyState.classList.remove('hidden');
    } else {
        emptyState.classList.add('hidden');
    }

    contactos.forEach(contacto => {
        const tr = document.createElement('tr');
        tr.className = "hover:bg-gray-50 transition duration-150";
        tr.innerHTML = `
            <td class="px-4 py-4 whitespace-nowrap">
                <div class="text-sm font-semibold text-gray-900">${contacto.nombre}</div>
                <div class="text-xs text-gray-500">ID: ${contacto.id}</div>
            </td>
            <td class="px-4 py-4 whitespace-nowrap">
                <div class="text-sm text-gray-700">📞 ${contacto.telefono}</div>
                <div class="text-sm text-gray-500">✉️ ${contacto.correo}</div>
            </td>
            <td class="px-4 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                <button onclick="prepararEdicion('${contacto.id}')" class="text-blue-600 hover:text-blue-900 font-bold cursor-pointer">Editar</button>
                <button onclick="eliminarContacto('${contacto.id}')" class="text-red-600 hover:text-red-900 font-bold cursor-pointer">Eliminar</button>
            </td>
        `;
        tablaBody.appendChild(tr);
    });
}

// Guarda el estado actual en el LocalStorage
function guardarEnLocalStorage() {
    localStorage.setItem('contactos', JSON.stringify(contactos));
}

// 2. CREAR (Create) y ACTUALIZAR (Update)
form.addEventListener('submit', (e) => {
    e.preventDefault(); // Evita que la página se recargue

    const nombre = document.getElementById('nombre').value.trim();
    const telefono = document.getElementById('telefono').value.trim();
    const correo = document.getElementById('correo').value.trim();

    if (editandoId) {
        // MODO ACTUALIZAR
        contactos = contactos.map(c => c.id === editandoId ? { id: editandoId, nombre, telefono, correo } : c);
        editandoId = null;
        formTitle.textContent = "Agregar Contacto";
        btnSubmit.textContent = "Guardar Contacto";
        btnCancel.classList.add('hidden');
    } else {
        // MODO CREAR
        const nuevoContacto = {
            id: Date.now().toString(), // Genera un ID único basado en el tiempo
            nombre,
            telefono,
            correo
        };
        contactos.push(nuevoContacto);
    }

    guardarEnLocalStorage();
    renderizarContactos();
    form.reset();
});

// Pone el formulario en modo edición con los datos cargados
window.prepararEdicion = function(id) {
    const contacto = contactos.find(c => c.id === id);
    if (!contacto) return;

    document.getElementById('nombre').value = contacto.nombre;
    document.getElementById('telefono').value = contacto.telefono;
    document.getElementById('correo').value = contacto.correo;

    editandoId = id;
    formTitle.textContent = "Editar Contacto";
    btnSubmit.textContent = "Actualizar Cambios";
    btnCancel.classList.remove('hidden');
}

// Cancela la edición y limpia el formulario
btnCancel.addEventListener('click', () => {
    editandoId = null;
    formTitle.textContent = "Agregar Contacto";
    btnSubmit.textContent = "Guardar Contacto";
    btnCancel.classList.add('hidden');
    form.reset();
});

// 3. ELIMINAR (Delete)
window.eliminarContacto = function(id) {
    if (confirm('¿Estás seguro de que deseas eliminar este contacto?')) {
        contactos = contactos.filter(c => c.id !== id);
        guardarEnLocalStorage();
        renderizarContactos();
        
        if (editandoId === id) {
            btnCancel.click();
        }
    }
}

// Ejecución inicial al cargar la página
renderizarContactos();