const btnAgregar = document.getElementById('btnAgregar');
const tablaEstudiantes = document.getElementById('tablaEstudiantes');
const errorMessage = document.getElementById('errorMessage');
const deleteConfirm = document.getElementById('deleteConfirm');
const confirmYes = document.getElementById('confirmYes');
const confirmNo = document.getElementById('confirmNo');
const deleteText = document.getElementById('deleteText');

let editingRow = null;
let deleteRow = null;

function actualizarNumeros() {
    const filas = tablaEstudiantes.querySelectorAll('tr');
    filas.forEach((fila, index) => {
        fila.cells[0].textContent = index + 1;
    });
}

btnAgregar.addEventListener('click', function (event) {
    event.preventDefault();
    event.stopPropagation();
    const nombreInput = document.getElementById('nombre');
    const nombre = nombreInput.value.trim();
    const cuentas = document.getElementById('cuentas').value.trim();
    const carrera = document.getElementById('carrera').value.trim();
    errorMessage.textContent = '';
    errorMessage.classList.remove('visible');

    if (nombre === '' || cuentas === '' || carrera === '') {
        errorMessage.textContent = 'Por favor, complete todos los campos';
        errorMessage.classList.add('visible');
        nombreInput.focus();
        nombreInput.select();
        return;
    }

    if (editingRow) {
        // Actualizar fila existente
        editingRow.cells[1].textContent = nombre;
        editingRow.cells[2].textContent = cuentas;
        editingRow.cells[3].textContent = carrera;
        editingRow = null;
        btnAgregar.textContent = 'Registrar';
    } else {
        const fila = document.createElement('tr');
        const numero = tablaEstudiantes.querySelectorAll('tr').length + 1;
        fila.innerHTML = `
        <td>${numero}</td>
        <td>${nombre}</td>
        <td>${cuentas}</td>
        <td>${carrera}</td>
        <td class="acciones-cell"></td>
    `;
        // Crear botones de acción
        const btnEditar = document.createElement('button');
        btnEditar.textContent = 'Editar';
        btnEditar.className = 'btn-editar';

        const btnEliminar = document.createElement('button');
        btnEliminar.textContent = 'Eliminar';
        btnEliminar.className = 'btn-eliminar';

        const accionesTd = fila.querySelector('.acciones-cell');
        accionesTd.appendChild(btnEditar);
        accionesTd.appendChild(btnEliminar);

        // Editar
        btnEditar.addEventListener('click', () => {
            const nombreInput = document.getElementById('nombre');
            nombreInput.value = fila.cells[1].textContent;
            document.getElementById('cuentas').value = fila.cells[2].textContent;
            document.getElementById('carrera').value = fila.cells[3].textContent;
            editingRow = fila;
            btnAgregar.textContent = 'Guardar cambios';
            setTimeout(() => {
                nombreInput.focus();
                nombreInput.select();
            }, 0);
        });

        // Eliminar
        btnEliminar.addEventListener('click', () => {
            errorMessage.textContent = '';
            errorMessage.classList.remove('visible');
            deleteRow = fila;
            deleteText.textContent = `¿Desea eliminar el registro de ${fila.cells[1].textContent}?`;
            deleteConfirm.classList.add('visible');
        });

        tablaEstudiantes.appendChild(fila);
    }

    document.getElementById('nombre').value = '';
    document.getElementById('cuentas').value = '';
    document.getElementById('carrera').value = '';
});

confirmYes.addEventListener('click', () => {
    if (deleteRow) {
        if (editingRow === deleteRow) {
            editingRow = null;
            btnAgregar.textContent = 'Registrar';
        }
        deleteRow.remove();
        deleteRow = null;
        actualizarNumeros();
        deleteConfirm.classList.remove('visible');
        document.getElementById('nombre').focus();
    }
});

confirmNo.addEventListener('click', () => {
    deleteRow = null;
    deleteConfirm.classList.remove('visible');
    document.getElementById('nombre').focus();
});