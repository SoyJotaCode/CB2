    // Lista de las secciones principales para volver a mostrarlas.
    const seccionesPrincipales = ['inicio', 'servicios', 'asesorias', 'sobre-mi', 'contacto'];

    /**
     * Función que oculta la vista de categorías y muestra una sección específica.
     * @param {string} id - El ID de la sección principal a la que se desea navegar.
     */
    function navegarSeccion(id) {
      // 1. Mostrar todas las secciones principales (resetea la vista)
      document.querySelectorAll('section').forEach(sec => sec.style.display = '');

      // 2. Ocultar específicamente todas las categorías (Arriendos, Ventas, Vehículos)
      document.querySelectorAll('.categoria').forEach(cat => cat.style.display = 'none');

      // 3. Desplazarse suavemente a la sección deseada.
      const targetElement = document.getElementById(id);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
      }
    }

    /**
     * Función que muestra una categoría específica (Arriendos, Ventas, Vehículos) y oculta las demás.
     * Esta función es solo para la navegación DENTRO de las categorías.
     * @param {string} id - El ID de la categoría a mostrar.
     */
    function mostrarCategoria(id) {
      // Oculta todas las secciones (incluyendo inicio, servicios, sobre-mi, etc.)
      document.querySelectorAll('section').forEach(sec => sec.style.display = 'none');

      // Muestra solo la categoría deseada
      document.getElementById(id).style.display = 'block';

      // Sube al inicio de la página para ver la categoría
      window.scrollTo(0, 0);
    }

    /**
     * Función que restablece la vista principal mostrando todas las secciones.
     */
    function volverInicio() {
      // Restablece la vista principal
      document.querySelectorAll('section').forEach(sec => sec.style.display = '');
      document.querySelectorAll('.categoria').forEach(cat => cat.style.display = 'none');
      window.scrollTo(0, 0);
    }


    

    
    function irAPagina() {
        // Define la URL a la que quieres ir
        const urlDestino = 'destacado1.html'; 
        
        // Redirecciona al usuario a esa URL
        window.location.href = urlDestino;
    }

