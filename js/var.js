// Array de objetos - Catálogo de productos
const catalogoProductos = [
    {
        id: 1,
        nombre: "Laptop Dell Inspiron",
        categoria: "Tecnología",
        precio: 850000,
        precioOriginal: 999000,
        oferta: true,
        stock: 15
    },
    {
        id: 2,
        nombre: "Mouse Inalámbrico Logitech",
        categoria: "Accesorios",
        precio: 45000,
        precioOriginal: null,
        oferta: false,
        stock: 50
    },
    {
        id: 3,
        nombre: "Teclado Mecánico RGB",
        categoria: "Accesorios",
        precio: 120000,
        precioOriginal: 150000,
        oferta: true,
        stock: 20
    },
    {
        id: 4,
        nombre: "Monitor 24 pulgadas",
        categoria: "Tecnología",
        precio: 320000,
        precioOriginal: null,
        oferta: false,
        stock: 8
    },
    {
        id: 5,
        nombre: "Audífonos Bluetooth Sony",
        categoria: "Audio",
        precio: 180000,
        precioOriginal: 220000,
        oferta: true,
        stock: 12
    },
    {
        id: 6,
        nombre: "Webcam HD 1080p",
        categoria: "Accesorios",
        precio: 89000,
        precioOriginal: null,
        oferta: false,
        stock: 30
    },
    {
        id: 7,
        nombre: "Disco Duro Externo 1TB",
        categoria: "Almacenamiento",
        precio: 145000,
        precioOriginal: 175000,
        oferta: true,
        stock: 25
    },
    {
        id: 8,
        nombre: "Memoria USB 64GB",
        categoria: "Almacenamiento",
        precio: 25000,
        precioOriginal: null,
        oferta: false,
        stock: 100
    }
];


let productosFiltrados = [...catalogoProductos];


function formatearPrecio(precio) {
    return new Intl.NumberFormat('es-CO', {
        style: 'currency',
        currency: 'COP',
        minimumFractionDigits: 0
    }).format(precio);
}


function renderizarProductos(productos) {
    const grid = document.getElementById('grid-productos');
    const totalElement = document.getElementById('total-productos');
    const mostrandoElement = document.getElementById('mostrando-productos');
    
   
    totalElement.textContent = catalogoProductos.length;
    mostrandoElement.textContent = productos.length;
    
 
    grid.innerHTML = '';
    
   
    if (productos.length === 0) {
        grid.innerHTML = '<div class="sin-resultados">No se encontraron productos </div>';
        return;
    }
    
   
    productos.forEach(producto => {
        const card = document.createElement('div');
        card.className = `producto-card ${producto.oferta ? 'oferta' : ''}`;
        
        const precioHTML = producto.oferta && producto.precioOriginal 
            ? `<span class="producto-precio">${formatearPrecio(producto.precio)}</span>
               <span class="producto-precio-original">${formatearPrecio(producto.precioOriginal)}</span>`
            : `<span class="producto-precio">${formatearPrecio(producto.precio)}</span>`;
        
        card.innerHTML = `
            <div class="producto-nombre">${producto.nombre}</div>
            <span class="producto-categoria">${producto.categoria}</span>
            <div>${precioHTML}</div>
            <div class="producto-stock"> Stock: ${producto.stock} unidades</div>
        `;
        
        grid.appendChild(card);
    });
    
   
    console.log(` Renderizados ${productos.length} productos de ${catalogoProductos.length} totales`);
    console.log(' Productos mostrados:', productos.map(p => p.nombre));
}


function filtrarProductos(termino) {
    const terminoLower = termino.toLowerCase().trim();
    
    if (terminoLower === '') {
        productosFiltrados = [...catalogoProductos];
    } else {
        productosFiltrados = catalogoProductos.filter(producto => 
            producto.nombre.toLowerCase().includes(terminoLower) ||
            producto.categoria.toLowerCase().includes(terminoLower)
        );
    }
    
    renderizarProductos(productosFiltrados);
    
    
    console.log(` Búsqueda: "${termino}" - ${productosFiltrados.length} resultados encontrados`);
}


function filtrarOfertas() {
    productosFiltrados = catalogoProductos.filter(producto => producto.oferta);
    renderizarProductos(productosFiltrados);
    document.getElementById('buscador').value = '';
    console.log(' Filtro: Solo ofertas aplicado');
}


function mostrarTodos() {
    productosFiltrados = [...catalogoProductos];
    renderizarProductos(productosFiltrados);
    document.getElementById('buscador').value = '';
    console.log(' Filtro: Todos los productos');
}


document.addEventListener('DOMContentLoaded', () => {
    console.log(' Catálogo de Productos cargado');
    console.log(' Total en inventario:', catalogoProductos.length);
    
  
    renderizarProductos(catalogoProductos);
    
    
    const buscador = document.getElementById('buscador');
    buscador.addEventListener('input', (e) => {
        filtrarProductos(e.target.value);
    });
    
   
    document.getElementById('btn-todos').addEventListener('click', mostrarTodos);
    
    
    document.getElementById('btn-ofertas').addEventListener('click', filtrarOfertas);
});