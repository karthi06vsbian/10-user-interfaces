/**
 * 10 User Interfaces Interactive Logic
 * Author: karthi06vsbian (Developer)
 * Tier 1 Beginner Project
 */

function triggerToast() {
  const toast = document.getElementById('toast');
  toast.style.display = 'block';
  setTimeout(() => {
    toast.style.display = 'none';
  }, 2500);
}

// Accordion Toggle
document.querySelectorAll('.accordion-header').forEach(button => {
  button.addEventListener('click', () => {
    const content = button.nextElementSibling;
    const isOpen = content.style.display === 'block';
    content.style.display = isOpen ? 'none' : 'block';
    button.querySelector('span').textContent = isOpen ? '+' : '-';
  });
});
