document.addEventListener("DOMContentLoaded", () => {

  
  // Variables DOM
  
  const carritoDiv = document.getElementById("carrito");
  const totalDiv = document.getElementById("total");
  const btnVaciar = document.getElementById("vaciarCarrito");
  const contador = document.getElementById("contador");

  const carritoHeader = document.getElementById("carritoHeader");
  const seccionCarrito = document.getElementById("seccionCarrito");

  // Variables del formulario
  let seccionFormulario = null;
  let seccionConfirmacion = null;
  let datosCliente = JSON.parse(localStorage.getItem("datosCliente")) || {};

  // Crear elementos del buscador
  const contenedorBuscador = document.getElementById("contenedorBuscador");
  const h2Buscador = document.createElement("h2");
  h2Buscador.textContent = "Buscador de Productos";
  contenedorBuscador.appendChild(h2Buscador);

  // Crear sección de productos destacados
  const contenedorDestacados = document.getElementById("contenedorDestacados");
  const seccionDestacados = document.createElement("div");
  seccionDestacados.className = "titulo-seccion";
  seccionDestacados.innerHTML = `
    <h2>✨ Productos Destacados</h2>
    <p>Los favoritos de nuestros clientes</p>
  `;
  contenedorDestacados.appendChild(seccionDestacados);

  // Crear sección de productos en oferta
  const contenedorOfertas = document.getElementById("contenedorOfertas");
  const seccionOfertas = document.createElement("div");
  seccionOfertas.className = "titulo-seccion oferta";
  seccionOfertas.innerHTML = `
    <h2>🔥 Productos en Oferta</h2>
    <p>¡Descuentos exclusivos limitados!</p>
  `;
  contenedorOfertas.appendChild(seccionOfertas);

  
  //Estado
  
  let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  const IVA = 0.12;

  
  //Clase

  class Producto {
    constructor(nombre, precio, cantidad) {
      this.nombre = nombre;
      this.precio = precio;
      this.cantidad = cantidad;
    }

    subtotal() {
      return this.precio * this.cantidad;
    }
  }

  
  //Datos
  
  const ropa = [
    { nombre: " Pack Leggins Seamless", precio: 900, imagen: "img/leggins.jpg" },
    { nombre: "Joggers Fitness", precio: 700, imagen: "img/joggerss.jpg" },
    { nombre: "Playera Oversize", precio: 450, imagen: "img/oversize.jpg" },
    { nombre: "Top Deportivo", precio: 350, imagen: "img/top.jpg" },
    { nombre: "Short Deportivo", precio: 270, imagen: "img/shorts.jpg" },
    { nombre: "Sudadera", precio: 800, imagen: "img/sudadera.jpg" },
    { nombre: "Chaqueta Slimfit", precio: 500, imagen: "img/chaqueta.jpg" },
    { nombre: "Pack 8 blusas deportivas", precio: 900, imagen: "img/blusa.png" },
    
    
  ];

  const suplementos = [
    { nombre: "Iso Proteina", precio: 1900, imagen: "img/iso.jpg" },
    { nombre: "Whey Proteina", precio: 1000, imagen: "img/whey.jpg" },
    { nombre: "CBum Proteina", precio: 1500, imagen: "img/bum.jpg" },
    { nombre: "GAT Creatina", precio: 700, imagen: "img/gat.jpg" },
    { nombre: "Birdman Creatina", precio: 600, imagen: "img/bird.jpg" },
    { nombre: "Omega 3", precio: 450, imagen: "img/ome.jpg" },
    { nombre: "Pack Preentreno + Bcaa&Glutamina", precio: 1500, imagen: "img/pree.png" },
    { nombre: "Colageno Hidrolizado + Vitamina C", precio: 1200, imagen: "img/colage.png" },
    { nombre: "Duo Magnesio + Vitaminas D3,K2", precio: 900, imagen: "img/duo.png" },
    { nombre: "Pack Proteina + creatina MuscleTech", precio: 1200, imagen: "img/suples.png" }


  ];

  const accesorios = [
    { nombre: "Guantes", precio: 300, imagen: "img/guantes.jpg" },
    { nombre: "Straps", precio: 200, imagen: "img/straps.jpg" },
    { nombre: "Termo", precio: 400, imagen: "img/botella.jpg" },
    { nombre: "Maleta deportiva", precio: 580, imagen: "img/bag.jpg" },
    { nombre: "Cinturon de levantanmiento", precio: 340, imagen: "img/cin.jpg" },
    { nombre: "Pad para barra", precio: 250, imagen: "img/pas.jpg" },
  ];

  const todosLosProductos = [...ropa, ...suplementos, ...accesorios];

  
  //Funciones

  

  function renderProductos(lista, contenedorId) {
    const contenedor = document.getElementById(contenedorId);
    contenedor.innerHTML = "";

    lista.forEach(prod => {
      const card = document.createElement("div");
      card.classList.add("card");

      card.innerHTML = `
        <img src="${prod.imagen}" alt="${prod.nombre}">
        <button class="btnAgregar" 
                data-nombre="${prod.nombre}" 
                data-precio="${prod.precio}">
          🛒
        </button>
        <h3>${prod.nombre}</h3>
        <p class="precio">$${prod.precio}</p>
      `;

      contenedor.appendChild(card);
    });
  }

  // Event delegation para agregar productos al carrito
  document.addEventListener("click", (e) => {
    if (e.target.classList.contains("btnAgregar")) {
      const btn = e.target;
      const nombre = btn.dataset.nombre;
      const precio = Number(btn.dataset.precio);

      if (isNaN(precio)) return;

      const productoExistente = carrito.find(p => p.nombre === nombre);

      if (productoExistente) {
        productoExistente.cantidad += 1;
      } else {
        carrito.push(new Producto(nombre, precio, 1));
      }

      guardarYActualizar();

      Swal.fire({
        icon: "success",
        title: "Producto agregado",
        timer: 800,
        showConfirmButton: false
      });
    }
  });

function renderCarrito() {
  carritoDiv.innerHTML = "";

  let subtotal = 0;
  let totalProductos = 0;

  carrito.forEach((prod, index) => {
    const sub = prod.precio * prod.cantidad;
    subtotal += sub;
    totalProductos += prod.cantidad;

    const div = document.createElement("div");
    div.innerHTML = `
      <p>${prod.nombre} - $${prod.precio} x ${prod.cantidad} = $${sub.toFixed(2)}</p>
      <button class="btnEliminar" data-index="${index}">Eliminar</button>
    `;
    carritoDiv.appendChild(div);
  });

  const iva = subtotal * IVA;
  const total = subtotal + iva;

  totalDiv.innerHTML = `
    <p>Subtotal: $${subtotal.toFixed(2)}</p>
    <p>IVA (16%): $${iva.toFixed(2)}</p>
    <strong>Total: $${total.toFixed(2)}</strong>
  `;

  contador.textContent = totalProductos;

  document.querySelectorAll(".btnEliminar").forEach(btn => {
    btn.addEventListener("click", e => {
      e.stopPropagation();
      carrito.splice(e.target.dataset.index, 1);
      guardarYActualizar();
    });
  });
}

document.getElementById("buscador").addEventListener("keyup", (e) => {
  const texto = e.target.value.toLowerCase();

  document.querySelectorAll(".card").forEach(card => {
    const nombre = card.querySelector("h3").textContent.toLowerCase();
    card.style.display = nombre.includes(texto) ? "block" : "none";
  });
});

document.querySelectorAll("#btnComprar").forEach(btn => {
  btn.addEventListener("click", () => {
    if (carrito.length === 0) {
      Swal.fire("Carrito vacío", "Agrega productos primero", "warning");
      return;
    }

    crearFormularioCliente();
  });
});





function guardarYActualizar() {
  localStorage.setItem("carrito", JSON.stringify(carrito));
  renderCarrito();
}

// ==================== FUNCIONES DEL FORMULARIO CON JAVASCRIPT PURO ====================

const crearFormularioCliente = () => {
  // Crear contenedor del formulario
  seccionFormulario = document.createElement("section");
  seccionFormulario.id = "seccionFormulario";
  seccionFormulario.style.cssText = `
    position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%);
    background: white; padding: 40px; border-radius: 12px;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
    width: 90%; max-width: 500px; max-height: 90vh; overflow-y: auto; z-index: 1000;
  `;

  // Crear formulario con plantilla literal
  const formularioHTML = `
    <button id="cerrarFormulario" style="position: absolute; top: 15px; right: 15px; background: none; border: none; font-size: 28px; cursor: pointer; color: #999;">✕</button>
    <h2 style="color: #667eea; margin-bottom: 30px;">Datos del cliente</h2>
    <form id="formularioCliente">
      ${crearCamposFormulario()}
      <button type="button" id="btnContinuar" style="width: 100%; padding: 14px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border: none; border-radius: 6px; font-size: 16px; font-weight: 600; cursor: pointer; margin-top: 10px;">Continuar al resumen</button>
    </form>
  `;

  seccionFormulario.innerHTML = formularioHTML;
  document.body.appendChild(seccionFormulario);

  // Eventos del formulario
  document.getElementById("cerrarFormulario").addEventListener("click", () => {
    seccionFormulario.remove();
    seccionFormulario = null;
  });

  document.getElementById("btnContinuar").addEventListener("click", validarYMostrarConfirmacion);

  // Precargar datos si existen
  if (Object.keys(datosCliente).length > 0) {
    precargarFormulario();
  }
};

const crearCamposFormulario = () => {
  const campos = [
    { id: "nombre", label: "Nombre completo", tipo: "text" },
    { id: "email", label: "Email", tipo: "email" },
    { id: "telefono", label: "Teléfono", tipo: "tel" },
    { id: "direccion", label: "Dirección de envío", tipo: "textarea" },
    { id: "ciudad", label: "Ciudad", tipo: "text" },
    { id: "codigoPostal", label: "Código postal", tipo: "text" },
    { id: "metodo", label: "Método de pago", tipo: "select" }
  ];

  return campos.map(campo => {
    if (campo.tipo === "textarea") {
      return `
        <div style="margin-bottom: 20px;">
          <label for="${campo.id}" style="display: block; margin-bottom: 8px; font-weight: 600; color: #333;">${campo.label} *</label>
          <textarea id="${campo.id}" name="${campo.id}" required style="width: 100%; padding: 12px; border: 2px solid #e0e0e0; border-radius: 6px; font-size: 14px; font-family: inherit; min-height: 80px;"></textarea>
        </div>
      `;
    } else if (campo.tipo === "select") {
      return `
        <div style="margin-bottom: 20px;">
          <label for="${campo.id}" style="display: block; margin-bottom: 8px; font-weight: 600; color: #333;">${campo.label} *</label>
          <select id="${campo.id}" name="${campo.id}" required style="width: 100%; padding: 12px; border: 2px solid #e0e0e0; border-radius: 6px; font-size: 14px; font-family: inherit;">
            <option value="">Selecciona un método</option>
            <option value="tarjeta">Tarjeta de crédito/débito</option>
            <option value="transferencia">Transferencia bancaria</option>
            <option value="efectivo">Efectivo</option>
          </select>
        </div>
      `;
    } else {
      return `
        <div style="margin-bottom: 20px;">
          <label for="${campo.id}" style="display: block; margin-bottom: 8px; font-weight: 600; color: #333;">${campo.label} *</label>
          <input type="${campo.tipo}" id="${campo.id}" name="${campo.id}" required style="width: 100%; padding: 12px; border: 2px solid #e0e0e0; border-radius: 6px; font-size: 14px; font-family: inherit;">
        </div>
      `;
    }
  }).join("");
};

const precargarFormulario = () => {
  Object.entries(datosCliente).forEach(([key, valor]) => {
    const elemento = document.getElementById(key);
    if (elemento) elemento.value = valor;
  });
};

const obtenerDatosFormulario = () => {
  const campos = ['nombre', 'email', 'telefono', 'direccion', 'ciudad', 'codigoPostal', 'metodo'];
  const datos = {};

  const validos = campos.every(campo => {
    const valor = document.getElementById(campo).value.trim();
    datos[campo] = valor;
    return valor.length > 0;
  });

  return { datos, validos };
};

const validarYMostrarConfirmacion = () => {
  const { datos, validos } = obtenerDatosFormulario();

  if (!validos) {
    Swal.fire("Error", "Por favor completa todos los campos", "error");
    return;
  }

  datosCliente = datos;
  localStorage.setItem("datosCliente", JSON.stringify(datosCliente));
  seccionFormulario.remove();
  seccionFormulario = null;
  
  crearConfirmacion();
};

const crearConfirmacion = () => {
  seccionConfirmacion = document.createElement("section");
  seccionConfirmacion.id = "seccionConfirmacion";
  seccionConfirmacion.style.cssText = `
    position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%);
    background: white; padding: 40px; border-radius: 12px;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
    width: 90%; max-width: 600px; max-height: 90vh; overflow-y: auto; z-index: 1000;
  `;

  seccionConfirmacion.innerHTML = `
    <button id="cerrarConfirmacion" style="position: absolute; top: 15px; right: 15px; background: none; border: none; font-size: 28px; cursor: pointer; color: #999;">✕</button>
    <h2 style="color: #667eea; margin-bottom: 30px;">Resumen de compra</h2>
    <div id="resumenCompra"></div>
    <button id="btnConfirmarCompra" style="width: 100%; padding: 14px; background: linear-gradient(135deg, #4CAF50 0%, #45a049 100%); color: white; border: none; border-radius: 6px; font-size: 16px; font-weight: 600; cursor: pointer; margin-bottom: 10px;">Confirmar compra</button>
    <button id="btnVolverFormulario" style="width: 100%; padding: 12px; background: #f0f0f0; color: #333; border: 2px solid #ddd; border-radius: 6px; font-size: 14px; font-weight: 600; cursor: pointer;">Volver</button>
  `;

  document.body.appendChild(seccionConfirmacion);

  renderResumenCompra();

  document.getElementById("cerrarConfirmacion").addEventListener("click", () => {
    seccionConfirmacion.remove();
    seccionConfirmacion = null;
  });

  document.getElementById("btnVolverFormulario").addEventListener("click", () => {
    seccionConfirmacion.remove();
    seccionConfirmacion = null;
    crearFormularioCliente();
  });

  document.getElementById("btnConfirmarCompra").addEventListener("click", confirmarCompra);
};

const renderResumenCompra = () => {
  const resumenDiv = document.getElementById("resumenCompra");
  
  // Calcular totales con reduce
  const subtotal = carrito.reduce((sum, prod) => sum + (prod.precio * prod.cantidad), 0);
  const iva = subtotal * IVA;
  const total = subtotal + iva;

  // Datos del cliente con Object.entries, filter y map
  const datosClienteHTML = Object.entries(datosCliente)
    .filter(([key]) => key !== 'metodo')
    .map(([key, valor]) => `<p><strong>${key.charAt(0).toUpperCase() + key.slice(1)}:</strong> ${valor}</p>`)
    .join("");

  // Productos con map
  const productosHTML = carrito
    .map(prod => {
      const sub = prod.precio * prod.cantidad;
      return `<p>${prod.nombre} - $${prod.precio} x ${prod.cantidad} = $${sub.toFixed(2)}</p>`;
    })
    .join("");

  resumenDiv.innerHTML = `
    <div style="background: #f9f9f9; padding: 20px; border-radius: 8px; margin-bottom: 25px; border-left: 4px solid #4CAF50;">
      <h3 style="color: #333; margin: 0 0 15px 0;">Datos de envío</h3>
      ${datosClienteHTML}
      <p><strong>Método de pago:</strong> ${datosCliente.metodo}</p>
      <hr style="margin: 20px 0; border: none; border-top: 1px solid #ddd;">
      <h3 style="color: #333; margin: 20px 0 15px 0;">Productos</h3>
      ${productosHTML}
      <hr style="margin: 20px 0; border: none; border-top: 1px solid #ddd;">
      <p>Subtotal: $${subtotal.toFixed(2)}</p>
      <p>IVA (12%): $${iva.toFixed(2)}</p>
      <h3 style="color: #4CAF50;">Total: $${total.toFixed(2)}</h3>
    </div>
  `;
};

const confirmarCompra = () => {
  Swal.fire({
    title: "¡Compra confirmada!",
    html: `
      <p>Gracias <strong>${datosCliente.nombre}</strong>, tu pedido ha sido registrado.</p>
      <p>Se enviará una confirmación a <strong>${datosCliente.email}</strong></p>
    `,
    icon: "success",
    confirmButtonText: "Aceptar"
  }).then(() => {
    carrito = [];
    datosCliente = {};
    localStorage.clear();
    seccionConfirmacion.remove();
    seccionConfirmacion = null;
    renderCarrito();
  });
};


  
 //EVENTOS
  
  btnVaciar.addEventListener("click", () => {
    carrito = [];
    guardarYActualizar();
  });

  carritoHeader.addEventListener("click", () => {
    seccionCarrito.style.display =
      seccionCarrito.style.display === "none" ? "block" : "none";
  });

  // Botón para cerrar el carrito
  const btnCerrar = document.getElementById("cerrarCarrito");
  btnCerrar.addEventListener("click", () => {
    seccionCarrito.style.display = "none";
  });

  // Cerrar carrito al hacer clic fuera de él
  document.addEventListener("click", (e) => {
    if (seccionCarrito.style.display === "block" && 
        !seccionCarrito.contains(e.target) && 
        !carritoHeader.contains(e.target)) {
      seccionCarrito.style.display = "none";
    }
  });




  
  //INICIALIZACIÓN
  

  renderProductos(ropa, "ropa");
  renderProductos(suplementos, "suplementos");
  renderProductos(accesorios, "accesorios");

  renderCarrito();

  cargarProductosJSON();


 async function cargarProductosJSON() {
  try {
    const response = await fetch("data/productos.json");

    if (!response.ok) {
      throw new Error("No se pudieron cargar los productos");
    }

    const productos = await response.json();
    generarProductosDesdeJSON(productos);

  } catch (error) {
    Swal.fire("Error", error.message, "error");
  }
}

function generarProductosDesdeJSON(productos) {
  const contenedor = document.getElementById("productosJSON");
  contenedor.innerHTML = "";

  productos.forEach(prod => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <img src="${prod.imagen}">
      <button class="btnAgregar"
        data-nombre="${prod.nombre}"
        data-precio="${prod.precioOferta}">
        🛒
      </button>
      <h3>${prod.nombre}</h3>
      <p class="precio">
        <span class="precio-original">$${prod.precioOriginal}</span>
        <span class="precio-oferta">$${prod.precioOferta}</span>
      </p>
    `;

    card.addEventListener("mouseover", () => {
      card.style.transform = "scale(1.05)";
    });

    card.addEventListener("mouseout", () => {
      card.style.transform = "scale(1)";
    });

    contenedor.appendChild(card);
  });
}

});
