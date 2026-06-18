// ===============================
// SISTEMA DE INVENTARIOS
// ===============================

// Productos
let productos = JSON.parse(localStorage.getItem("productos")) || [];

// Entradas
let entradas = JSON.parse(localStorage.getItem("entradas")) || [];

// Salidas
let salidas = JSON.parse(localStorage.getItem("salidas")) || [];


// ===============================
// GUARDAR PRODUCTO
// ===============================

function guardarProducto(){

    const codigo=document.querySelector('input[placeholder="Código"]');

    if(!codigo) return;

    const nombre=document.querySelector('input[placeholder="Nombre del Producto"]');

    const categoria=document.querySelector('input[placeholder="Categoría"]');

    const cantidad=document.querySelector('input[placeholder="Cantidad"]');

    const minimo=document.querySelector('input[placeholder="Stock Mínimo"]');

    const precio=document.querySelector('input[placeholder="Precio"]');

    const zona=document.querySelector("select");

    const producto={

        codigo:codigo.value,

        nombre:nombre.value,

        categoria:categoria.value,

        cantidad:Number(cantidad.value),

        minimo:Number(minimo.value),

        precio:Number(precio.value),

        zona:zona.value

    };

    productos.push(producto);

    localStorage.setItem("productos",JSON.stringify(productos));

    alert("Producto agregado correctamente");

}


// ===============================
// TABLA INVENTARIO
// ===============================

function mostrarProductos(){

    const tbody=document.querySelector("tbody");

    if(!tbody) return;

    tbody.innerHTML="";

    productos.forEach(producto=>{

        tbody.innerHTML+=`

        <tr>

        <td>${producto.codigo}</td>

        <td>${producto.nombre}</td>

        <td>${producto.categoria}</td>

        <td>${producto.zona}</td>

        <td>${producto.cantidad}</td>

        <td>$${producto.precio}</td>

        <td>${producto.cantidad<=producto.minimo?"Stock Bajo":"Disponible"}</td>

        <td>

        <button onclick="eliminarProducto('${producto.codigo}')">

        Eliminar

        </button>

        </td>

        </tr>

        `;

    });

}


// ===============================
// ELIMINAR
// ===============================

function eliminarProducto(codigo){

    productos=productos.filter(p=>p.codigo!==codigo);

    localStorage.setItem("productos",JSON.stringify(productos));

    mostrarProductos();

}


// ===============================
// BUSCAR
// ===============================

function buscarProducto(){

    const input=document.querySelector(".busqueda input");

    if(!input) return;

    const texto=input.value.toLowerCase();

    const filas=document.querySelectorAll("tbody tr");

    filas.forEach(fila=>{

        fila.style.display=fila.innerText.toLowerCase().includes(texto)

        ? ""

        : "none";

    });

}


// ===============================
// DASHBOARD
// ===============================

function actualizarDashboard(){

    const cards=document.querySelectorAll(".card h2");

    if(cards.length<4) return;

    cards[0].innerText=productos.length;

    let bajos=0;

    productos.forEach(p=>{

        if(p.cantidad<=p.minimo){

            bajos++;

        }

    });

    cards[1].innerText=bajos;

}


// ===============================
// EVENTOS
// ===============================

document.addEventListener("DOMContentLoaded",()=>{

    mostrarProductos();

    actualizarDashboard();

    const guardar=document.querySelector(".formulario button");

    if(guardar){

        guardar.addEventListener("click",(e)=>{

            e.preventDefault();

            guardarProducto();

            mostrarProductos();

            actualizarDashboard();

        });

    }

    const buscar=document.querySelector(".busqueda button");

    if(buscar){

        buscar.addEventListener("click",buscarProducto);

    }

});