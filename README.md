# 📒 Agenda de Contactos - CRUD Asistido por IA

## 📝 Descripción del Proyecto
Esta es una aplicación web interactiva para la gestión de contactos (Crear, Leer, Actualizar y Eliminar). El proyecto fue desarrollado utilizando **Inteligencia Artificial** como copiloto de programación, optimizando el tiempo de desarrollo y aplicando buenas prácticas de estructuración de código.

## 🚀 Características
* **CRUD Completo:** Funcionalidades de creación, lectura, edición y eliminación de registros.
* **Diseño Moderno:** Interfaz responsiva y limpia maquetada con **Tailwind CSS**.
* **Persistencia de Datos:** Los registros se guardan localmente en el navegador a través de **LocalStorage**, evitando la pérdida de información al recargar la página.

## 🦾 Historial de Prompts Utilizados (Evidencia de IA)
Para construir esta aplicación de forma incremental, se utilizaron las siguientes instrucciones con la IA:

1.  **Prompt 1 (Interfaz):** *"Hola. Necesito crear una aplicación web tipo Agenda de Contactos. Quiero que tenga un diseño moderno, limpio y responsivo usando HTML y Tailwind CSS. Debe incluir un formulario a la izquierda para ingresar Nombre, Teléfono y Correo, y una tabla a la derecha para mostrar la lista de contactos con botones para Editar y Eliminar."*
2.  **Prompt 2 (Lógica):** *"Ahora necesito el archivo JavaScript para que el formulario funcione. Quiero poder agregar contactos a la tabla, editarlos cuando presione 'Editar' y borrarlos con el botón 'Eliminar' (mostrando una alerta de confirmación antes de borrar). Asegúrate de que el código esté bien estructurado y con comentarios explicativos."*
3.  **Prompt 3 (Persistencia):** *"El código funciona, pero si recargo la página, los contactos se borran. Modifica el código de JavaScript para usar LocalStorage, de modo que los contactos se queden guardados en el navegador aunque cierre la pestaña o refresque la página."*
4.  **Prompt 4 (UX):** *"Agrega un botón de 'Cancelar Edición' en el formulario. Si el usuario está editando un contacto pero se arrepiente, debe poder presionar este botón para limpiar el formulario, ocultar el botón de cancelar y volver al modo de 'Agregar Contacto' normal."*

## 🛠️ Tecnologías Utilizadas
* HTML5
* Tailwind CSS (vía CDN)
* JavaScript Vanilla
* LocalStorage API
