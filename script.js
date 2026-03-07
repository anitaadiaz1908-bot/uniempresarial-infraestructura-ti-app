document.addEventListener('DOMContentLoaded', function() {
    const button = document.getElementById('actionButton');
    const reflexionDiv = document.getElementById('reflexion');

    button.addEventListener('click', function() {
        // Alternar la visibilidad de la reflexión
        if (reflexionDiv.classList.contains('hidden')) {
            reflexionDiv.classList.remove('hidden');
            button.textContent = '📘 Ocultar detalles de la actividad final';
        } else {
            reflexionDiv.classList.add('hidden');
            button.textContent = '🎓 ¿Qué aprenderás en la actividad final?';
        }

        // Pequeño efecto de scroll suave hacia la reflexión cuando aparece
        if (!reflexionDiv.classList.contains('hidden')) {
            setTimeout(() => {
                reflexionDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }, 100);
        }
    });

    // Opcional: Mostrar un mensaje en consola (para debugging)
    console.log('✅ Aplicación de resumen del curso cargada. ¡Lista para desplegar!');
});