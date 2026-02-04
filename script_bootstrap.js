// Bootstrap form validation + detalles pequeños
(() => {
  'use strict';

  // Año en el footer
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // Validación Bootstrap (works for any .needs-validation form)
  const forms = document.querySelectorAll('.needs-validation');
  Array.from(forms).forEach((form) => {
    form.addEventListener('submit', (event) => {
      if (!form.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
      } else {
        // Demo: evita envío real (sin backend). Puedes quitar esto si conectas un backend.
        event.preventDefault();

        // Mostrar alerta Bootstrap (opcional)
        const alertHost = form.closest('.p-4') || form;
        const existing = alertHost.querySelector('.alert-success');
        if (!existing) {
          const div = document.createElement('div');
          div.className = 'alert alert-success mt-3 mb-0';
          div.role = 'alert';
          div.innerHTML = '<strong>¡Listo!</strong> Tu mensaje pasó la validación. (Para envío real, conecta un backend).';
          alertHost.appendChild(div);
        }
        form.reset();
        form.classList.remove('was-validated');
        return;
      }
      form.classList.add('was-validated');
    }, false);

    form.addEventListener('reset', () => {
      form.classList.remove('was-validated');
      const host = form.closest('.p-4') || form;
      const ok = host.querySelector('.alert-success');
      if (ok) ok.remove();
    });
  });
})();
