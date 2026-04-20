// 1. DATOS INICIALES (Si el inventario está vacío, cargamos los de tus capturas)
if (!localStorage.getItem('inventario')) {
    const datosSemilla = [
        { id: 1, nombre: "Tarjeta Madre ASUS", precio: 120000, stock: 3 },
        { id: 2, nombre: "Procesador Intel i5", precio: 180000, stock: 3 },
        { id: 3, nombre: "Memoria RAM 16GB", precio: 45000, stock: 6 },
        { id: 4, nombre: "SSD 1TB", precio: 65000, stock: 1 },
        { id: 5, nombre: "SSD 500 GB", precio: 38000, stock: 3 },
        { id: 6, nombre: "Procesador AMD Ryzen 5 5600G", precio: 135000, stock: 4 },
        { id: 7, nombre: "Memoria RAM 8 GB", precio: 22000, stock: 7 }
    ];
    localStorage.setItem('inventario', JSON.stringify(datosSemilla));
}

// 2. FUNCIÓN PARA RENDERIZAR LA TABLA (index.html)
function renderTable(filtro = "") {
    const cuerpo = document.getElementById('cuerpo-tabla');
    if (!cuerpo) return; // Si no estamos en index.html, salimos

    const datos = JSON.parse(localStorage.getItem('inventario')) || [];
    cuerpo.innerHTML = '';

    // Filtrar por nombre si hay texto en el buscador
    const datosFiltrados = datos.filter(p => 
        p.nombre.toLowerCase().includes(filtro.toLowerCase())
    );

    datosFiltrados.forEach(p => {
        cuerpo.innerHTML += `
            <tr>
                <td>${p.nombre}</td>
                <td>₡${p.precio.toLocaleString('es-CR')}</td>
                <td>${p.stock}</td>
                <td>
                    <button class="btn btn-edit" onclick="irAEditar(${p.id})">Editar</button>
                    <button class="btn btn-delete" onclick="eliminarProducto(${p.id})">Eliminar</button>
                </td>
            </tr>
        `;
    });
}

// 3. FUNCIONES DE NAVEGACIÓN Y BUSQUEDA
function irAEditar(id) {
    window.location.href = `editar.html?id=${id}`;
}

function buscarProducto() {
    const input = document.getElementById('searchInput');
    renderTable(input.value);
}

function eliminarProducto(id) {
    if (confirm('¿Estás seguro de que deseas eliminar este producto?')) {
        let datos = JSON.parse(localStorage.getItem('inventario')) || [];
        datos = datos.filter(p => p.id !== id);
        localStorage.setItem('inventario', JSON.stringify(datos));
        renderTable();
    }
}

// 4. LÓGICA PARA ESTADÍSTICAS (estadisticas.html)
function cargarEstadisticas() {
    const datos = JSON.parse(localStorage.getItem('inventario')) || [];
    if (datos.length === 0) return;

    // Productos del más caro al más barato
    const listaCaros = document.getElementById('lista-caros');
    const ordenados = [...datos].sort((a, b) => b.precio - a.precio);
    listaCaros.innerHTML = ordenados
        .map(p => `<li>${p.nombre} – ₡${p.precio.toLocaleString('es-CR')}</li>`)
        .join('');

    // Precio Promedio
    const sumaPrecios = datos.reduce((acc, p) => acc + p.precio, 0);
    const promedio = sumaPrecios / datos.length;
    document.getElementById('promedio').innerText = `₡${promedio.toLocaleString('es-CR', { minimumFractionDigits: 14 })}`;

    // Valor Total del Inventario (Precio * Stock)
    const valorTotal = datos.reduce((acc, p) => acc + (p.precio * p.stock), 0);
    document.getElementById('valor-total').innerText = `₡${valorTotal.toLocaleString('es-CR')},00`;

    // Stock Crítico (Menos de 5 unidades)
    const listaCritico = document.getElementById('lista-critico');
    const criticos = datos.filter(p => p.stock < 5);
    listaCritico.innerHTML = criticos
        .map(p => `<li>${p.nombre} – ${p.stock} unidades</li>`)
        .join('');
}

// Ejecutar automáticamente según la página en la que estemos
document.addEventListener('DOMContentLoaded', () => {
    // Si existe la tabla, la llenamos
    if (document.getElementById('cuerpo-tabla')) {
        renderTable();
    }
    // Si estamos en la página de estadísticas, calculamos
    if (document.getElementById('lista-caros')) {
        cargarEstadisticas();
    }
});