/* BrewVerse Table Reservation Handler */
document.addEventListener('DOMContentLoaded', () => {
  const resForm = document.getElementById('reservation-form');
  const resModal = document.getElementById('reservation-modal');
  const modalClose = document.getElementById('reservation-modal-close');
  const resSummaryText = document.getElementById('res-summary-text');

  if (resForm) {
    resForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('res-name').value;
      const guests = document.getElementById('res-guests').value;
      const date = document.getElementById('res-date').value;
      const time = document.getElementById('res-time').value;

      if (resSummaryText) {
        resSummaryText.innerHTML = `Thank you, <strong>${name}</strong>! Your table for <strong>${guests} guest(s)</strong> is provisionally reserved for <strong>${date}</strong> at <strong>${time}</strong>. We look forward to welcoming you to BrewVerse.`;
      }

      if (resModal) {
        resModal.classList.add('active');
      }

      resForm.reset();
    });
  }

  if (modalClose && resModal) {
    modalClose.addEventListener('click', () => {
      resModal.classList.remove('active');
    });
  }
});
