const dropdown = document.getElementById('dropdown');
const dropdownHeader = document.getElementById('dropdownHeader');
const dropdownMenu = document.getElementById('dropdownMenu');
const selectedText = document.querySelector('.selected-text');
const selectedItem = document.getElementById('selectedItem');
const dropdownItems = document.querySelectorAll('.dropdown-item');

let isOpen = false;
let selectedValue = null;

// Abrir/cerrar el dropdown
dropdownHeader.addEventListener('click', function() {
    isOpen = !isOpen;
    
    if (isOpen) {
        dropdown.classList.add('open');
    } else {
        dropdown.classList.remove('open');
    }
});

// Seleccionar un item
dropdownItems.forEach(item => {
    item.addEventListener('click', function() {
        // Remover selección anterior
        dropdownItems.forEach(i => i.classList.remove('selected'));
        
        // Marcar como seleccionado
        this.classList.add('selected');
        
        // Actualizar texto
        const text = this.textContent;
        selectedText.textContent = text;
        selectedItem.textContent = text;
        
        // Guardar valor
        selectedValue = this.getAttribute('data-value');
        
        // Cerrar dropdown
        isOpen = false;
        dropdown.classList.remove('open');
        
        console.log('Elemento seleccionado:', text, '(Valor:', selectedValue + ')');
    });
});

// Cerrar dropdown al hacer clic fuera
document.addEventListener('click', function(event) {
    if (!dropdown.contains(event.target)) {
        isOpen = false;
        dropdown.classList.remove('open');
    }
});