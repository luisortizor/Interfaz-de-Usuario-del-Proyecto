
window.onload = function() {
    let contador = 0;
    
    function crearContadorCarrito() {
        const carritoIcon = document.querySelector('.fa-cart-shopping');
        if (carritoIcon) {
            // Crear span para el contador
            const contadorSpan = document.createElement('span');
            contadorSpan.id = 'carrito-contador';
            contadorSpan.style.cssText = `
                position: absolute;
                top: -5px;
                right: -5px;
                background-color: #ed7bb4;
                color: white;
                border-radius: 50%;
                width: 18px;
                height: 18px;
                font-size: 12px;
                display: none;
                align-items: center;
                justify-content: center;
                font-weight: bold;
            `;
            carritoIcon.parentElement.style.position = 'relative';
            carritoIcon.parentElement.appendChild(contadorSpan);
        }
    }
    
    function actualizarContador() {
        const contadorSpan = document.getElementById('carrito-contador');
        if (contadorSpan) {
            contadorSpan.textContent = contador;
            contadorSpan.style.display = contador > 0 ? 'flex' : 'none';
            contadorSpan.style.transform = 'scale(1.5)';
            setTimeout(() => {
                contadorSpan.style.transform = 'scale(1)';
                contadorSpan.style.transition = 'transform 0.3s';
            }, 300);
        }
    }
    
    crearContadorCarrito();
    actualizarContador();
    
    const botones = document.querySelectorAll('.add-to-cart-btn');
    
    botones.forEach(boton => {
        boton.addEventListener('click', function() {
            contador++;
            actualizarContador();
            const originalHTML = boton.innerHTML;
            boton.innerHTML = '<i class="fa-solid fa-check"></i> ¡Agregado!';
            boton.style.backgroundColor = '#4CAF50';
            
            setTimeout(() => {
                boton.innerHTML = originalHTML;
                boton.style.backgroundColor = '';
            }, 1000);
        });
    });
};