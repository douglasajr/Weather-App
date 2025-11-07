export const renderError = (element, message = 'Ocurrio un error') => {
    element.innerHTML = `
    <div class="error-card">
      <p class="error-text">⚠️ ${message}</p>
    </div>
  `
}