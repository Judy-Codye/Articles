function showSection(id) {
      const allSections = document.querySelectorAll('.section');
      allSections.forEach(section => section.style.display = 'none');
      const selectedSection = document.getElementById(id);
      if (selectedSection) {
        selectedSection.style.display = 'block';
      }
    }

    
    document.addEventListener('DOMContentLoaded', () => {
      showSection('react');
    });

