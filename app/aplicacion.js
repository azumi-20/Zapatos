
const lista = document.querySelector('.producto-list')
const detalle = document.querySelector('.producto-detalle')
const carrito_P = document.querySelector('.card_carrito');

if (lista) {
    displayProductoPrincipal()
}else if(detalle){
    displayDetalles();
}else if(carrito_P){
    displayCarrito();
}

function displayProductoPrincipal() {
    //recorro el objeto
    products.forEach(producto => {
        //creamos un clase para el conetnido
        const card = document.createElement('div')
        card.classList.add('product-card')
        //mostramos los datos
        card.innerHTML =
            `
         <div class="imagBox">
          <img src=${producto.colors[0].imagenMain} />
          </div>
          <div class="contenido">
          <h2 class="title">${producto.title}</h2>
         <p class="price">${producto.price}</p>
         </div>`;

        //Agrego los datos
        lista.appendChild(card);
        //contiene la clase de la imagen
        const eventoImagen = card.querySelector('.imagBox')
        //hacemos el evento de la imagen
        eventoImagen.addEventListener('click', () => {
            // Convertimos el objeto 'product' a formato JSON (texto) 
            // y lo guardamos en el sessionStorage con la clave 'selectedProduct'.
            // Esto permite guardar los datos temporalmente mientras la pestaña esté abierta.
            sessionStorage.setItem('selectedProduct', JSON.stringify(producto));
            //agregamos el url para la pagina detalle
            window.location.href = 'detalles.html'
        });
    });
}

function displayDetalles(){
    const productoSelectd = JSON.parse(sessionStorage.getItem('selectedProduct'))

    //Pasamos los elementos de l objetos
    const titulo = document.querySelector('.title')
    const precio = document.querySelector('.price')
    const descripcion = document.querySelector('.description')
    const imagen_Grande = document.querySelector('.imagen-grande')
    const miniaturasImg = document.querySelector('.miniatura-lista')
    const opciontesColores = document.querySelector('.color-option')
    const opcionesTamano = document.querySelector('.size-option ')
    const agregarCarro = document.querySelector('#add-cart-btn')

    let selectorColor = productoSelectd.colors[0];
    let selectorTama = selectorColor.size[0];

    //cambiamos de color y de imagenes
    function actualiacionProducto(colorImg){
        if(!colorImg.size.includes(selectorTama)){
            selectorTama = colorImg.size[0]
        }

        //seleccion Imgane
        imagen_Grande.innerHTML = `<img src = "${colorImg.imagenMain}">`
        miniaturasImg.innerHTML = ""
        const imagenes_peque = [colorImg.imagenMain].concat(
            colorImg.miniatura.slice(0,3))
            imagenes_peque.forEach(img =>{
                const imagenS = document.createElement('img')
                imagenS.src = img

                miniaturasImg.appendChild(imagenS)
                imagenS.addEventListener('click', ()=>{
                    imagen_Grande.innerHTML = `<img src = "${img}">`
                })
            });

        //selection por color
        opciontesColores.innerHTML = ""
        productoSelectd.colors.forEach(color=>{
            const img = document.createElement('img')
            img.src = color.imagenMain;
            if(color.name === colorImg.name) img.classList.add('selected')
             opciontesColores.appendChild(img)

            img.addEventListener('click', ()=>{
                selectorColor = color
                actualiacionProducto(color)
            })
        });

        //Tamano
        opcionesTamano.innerHTML = ""
        colorImg.size.forEach(size =>{
            const opcion = document.createElement('button')
            opcion.textContent = size;
            if(size === selectorTama) opcion.classList.add('selected')
                opcionesTamano.appendChild(opcion)

            opcion.addEventListener('click', ()=>{
                document.querySelectorAll('.size-option button').forEach(el=>
                    el.classList.remove('selected'))
                    opcion.classList.add('selected')
                    selectorTama = size
                   
            })
        })
    }

    titulo.textContent = productoSelectd.title
    precio.textContent = productoSelectd.price
    descripcion.textContent = productoSelectd.description

    actualiacionProducto(selectorColor)
    agregarCarro.addEventListener('click', ()=>{
         agregados(productoSelectd, selectorColor, selectorTama)
    })
}

function agregados(producto, color, size){
    let card = JSON.parse(sessionStorage.getItem('card')) || [];

    const existenItem = card.find(item => item.id === producto.id &&
        item.color === color.name && item.size === size)

        if(existenItem){
            existenItem.quantify +=1
        }else{
            card.push({
                id: producto.id,
                title: producto.title,
                price: producto.price,
                image: color.imagenMain,
                color: color.name,
                size: size,
                quantify: 1
            })
        }

        sessionStorage.setItem('card', JSON.stringify(card))

}

function displayCarrito(){
     let card = JSON.parse(sessionStorage.getItem('card')) || [];

     const card_carrito = document.querySelector('.card_carrito')
     const subtotal = document.querySelector('.subtotal')
     const total = document.querySelector('.total')

     card_carrito.innerHTML = ""

     if(card.length === 0){
        card_carrito.innerHTML = '<p>Carro vacio</p>'
        subtotal.textContent = '$0'
        total.textContent = '$0'
        return
     }

     let subtotal_mostrar = 0;

     card.forEach((item, index)=>{
        const item_total = parseFloat(item.price.replace('$', ''))*item.quantify
        subtotal_mostrar += item_total

        const img = document.createElement('div')
        img.classList.add('display_carrito')
        img.innerHTML = `
               <div class="imagen_card">
                        <img src="${item.image}" alt="">
                        <div class="item_detail">
                            <p>${item.title}</p>
                            <div class="size-coloe-box">
                                <span class="size">${item.size}</span>
                                <span class="color">${item.color}</span>
                            </div>
                        </div>
                    </div>
                    <div class="price">
                        <p>${item.price}</p>
                    </div>
                    <div class="total">
                        <p>${item_total}</p>
                    </div>
                    <div class="quantity"><input type="number" value="${item.quantify}" min="1" data-index="${index}"></div>
                   <button class="remove" data-index= ${index}><i class="ri-close-line"></i></button>
        
        `;

        card_carrito.appendChild(img)  

        const botonEliminar = img.querySelector('.remove');
        botonEliminar.addEventListener('click', () => {
            eliminarProducto(index)
        });

     })
        subtotal.textContent = `$${subtotal_mostrar.toFixed(2)}`
        total.textContent = `$${subtotal_mostrar.toFixed(2)}`


}

function  eliminarProducto(index){
    let card = JSON.parse(sessionStorage.getItem('card')) || [];
    
    card.splice(index, 1)
    sessionStorage.setItem('card', JSON.stringify(card)); // guardamos el cambio
    displayCarrito(); // actualizamos la vista del carrito 
}