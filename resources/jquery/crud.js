$(function () {
    const BASE_URL = '/api'; // Ajusta según tu backend
    const $table = $('#table');
    const $form = $('#crud_form');

    // ============================================
    // READ  →  GET /api/read
    // ============================================
    function loadRecords() {
        $.ajax({
            url: `${BASE_URL}/read`,
            method: 'GET',
            dataType: 'json',
            success: function (records) {
                $table.empty();
                records.forEach(record => {
                    $table.append(buildRow(record));
                });
            },
            error: function () {
                alert('No se pudieron cargar los registros.');
            }
        });
    }

    function buildRow(r) {
        return `
            <tr data-id="${r.id}">
                <td>${r.id}</td>
                <td>${r.one}</td>
                <td>${r.two}</td>
                <td>${r.three}</td>
                <td>${r.four}</td>
                <td>${r.five}</td>
                <td>${r.six}</td>
                <td>${r.seven}</td>
                <td>${r.eight}</td>
                <td>${r.nine}</td>
                <td>${r.ten}</td>
                <td>
                    <button class="btn btn-sm btn-warning btn-edit" data-id="${r.id}">Edit</button>
                    <button class="btn btn-sm btn-danger btn-delete" data-id="${r.id}">Delete</button>
                </td>
            </tr>
        `;
    }

    // ============================================
    // CREATE  →  POST /api/create
    // ============================================
    function createRecord(payload) {
        $.ajax({
            url: `${BASE_URL}/create`,
            method: 'POST',
            contentType: 'application/json',
            data: JSON.stringify(payload),
            success: function (response) {
                modal.hide();
                loadRecords();
            },
            error: function () {
                alert('No se pudo crear el registro.');
            }
        });
    }

    // ============================================
    // UPDATE  →  PUT /api/update/{id}
    // ============================================
    function updateRecord(id, payload) {
        $.ajax({
            url: `${BASE_URL}/update/${id}`,
            method: 'PUT',
            contentType: 'application/json',
            data: JSON.stringify(payload),
            success: function () {
                modal.hide();
                loadRecords();
            },
            error: function () {
                alert('No se pudo actualizar el registro.');
            }
        });
    }

    // ============================================
    // DELETE  →  DELETE /api/delete/{id}
    // ============================================
    function deleteRecord(id) {
        if (!confirm('¿Seguro que deseas eliminar este registro?')) return;

        $.ajax({
            url: `${BASE_URL}/delete/${id}`,
            method: 'DELETE',
            success: function () {
                $(`tr[data-id="${id}"]`).remove();
            },
            error: function () {
                alert('No se pudo eliminar el registro.');
            }
        });
    }

    // ============================================
    // Helpers del formulario
    // ============================================
    const FIELDS = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];

    function getFormPayload() {
        const payload = {};
        FIELDS.forEach(f => payload[f] = $(`#${f}`).val());
        return payload;
    }

    function fillForm(record) {
        $('#recordId').val(record.id);
        FIELDS.forEach(f => $(`#${f}`).val(record[f] ?? ''));
    }

    function resetForm() {
        $form[0].reset();
        $('#recordId').val('');
    }

    // ============================================
    // Eventos
    // ============================================
    $('#btnNew').on('click', function () {
        resetForm();
        $('#modalTitle').text('Nuevo registro');
        modal.show();
    });

    $table.on('click', '.btn-edit', function () {
        const id = $(this).data('id');

        // Opción A: pedir el registro al backend (GET /api/read/{id})
        // Opción B: leer los datos directamente de la fila
        const $row = $(this).closest('tr');
        const record = { id: id };
        FIELDS.forEach((f, i) => {
            record[f] = $row.find('td').eq(i + 1).text();
        });

        fillForm(record);
        $('#modalTitle').text('Editar registro');
        modal.show();
    });

    $table.on('click', '.btn-delete', function () {
        deleteRecord($(this).data('id'));
    });

    $('#btnSave').on('click', function () {
        if (!$form[0].checkValidity()) {
            $form[0].reportValidity();
            return;
        }

        const id = $('#recordId').val();
        const payload = getFormPayload();

        if (id) {
            updateRecord(id, payload);
        } else {
            createRecord(payload);
        }
    });

    // Carga inicial
    loadRecords();
});