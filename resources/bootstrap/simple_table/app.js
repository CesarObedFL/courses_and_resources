document.addEventListener('DOMContentLoaded', () => {
    const table = document.getElementById('data-table');
    const editModalEl = document.getElementById('editModal');
    const editModal = new bootstrap.Modal(editModalEl);

    // Delegación de eventos para Edit y Delete
    table.addEventListener('click', (e) => {
        const editBtn = e.target.closest('.btn-edit');
        const deleteBtn = e.target.closest('.btn-delete');

        if (editBtn) {
            openEditModal(editBtn.dataset.id);
        }
        if (deleteBtn) {
            deleteRow(deleteBtn.dataset.id);
        }
    });

    // Guardar cambios del modal
    document.getElementById('saveEdit').addEventListener('click', saveEdit);

    // === EDITAR ===
    async function openEditModal(id) {
        try {
            const res = await fetch(`/api/rows/${id}`);
            if (!res.ok) throw new Error('Error al obtener el registro');
            const data = await res.json();

            document.getElementById('edit-id').value = data.id;
            document.getElementById('edit-one').value = data.one;
            document.getElementById('edit-two').value = data.two;
            document.getElementById('edit-three').value = data.three;
            document.getElementById('edit-four').value = data.four;
            document.getElementById('edit-five').value = data.five;
            document.getElementById('edit-six').value = data.six;
            document.getElementById('edit-seven').value = data.seven;
            document.getElementById('edit-eight').value = data.eight;
            document.getElementById('edit-nine').value = data.nine;
            document.getElementById('edit-ten').value = data.ten;

            editModal.show();
        } catch (err) {
            console.error(err);
            alert('No se pudo cargar el registro.');
        }
    }

    async function saveEdit() {
        const id = document.getElementById('edit-id').value;
        const payload = {
            one: document.getElementById('edit-one').value,
            two: document.getElementById('edit-two').value,
            three: document.getElementById('edit-three').value,
            four: document.getElementById('edit-four').value,
            five: document.getElementById('edit-five').value,
            six: document.getElementById('edit-six').value,
            seven: document.getElementById('edit-seven').value,
            eight: document.getElementById('edit-eight').value,
            nine: document.getElementById('edit-nine').value,
            ten: document.getElementById('edit-ten').value
        };

        try {
            const res = await fetch(`/api/rows/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            if (!res.ok) throw new Error('Error al actualizar');

            // Actualiza la fila en la tabla
            const row = table.querySelector(`tr[data-id="${id}"]`);
            if (row) {
                const cells = row.querySelectorAll('td');
                const keys = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
                keys.forEach((key, i) => {
                    cells[i].textContent = payload[key];
                });
            }

            editModal.hide();
        } catch (err) {
            console.error(err);
            alert('No se pudo actualizar el registro.');
        }
    }

    // === ELIMINAR ===
    async function deleteRow(id) {
        if (!confirm('¿Seguro que deseas eliminar este registro?')) return;

        try {
            const res = await fetch(`/api/rows/${id}`, { method: 'DELETE' });
            if (!res.ok) throw new Error('Error al eliminar');

            const row = table.querySelector(`tr[data-id="${id}"]`);
            if (row) row.remove();
        } catch (err) {
            console.error(err);
            alert('No se pudo eliminar el registro.');
        }
    }
});