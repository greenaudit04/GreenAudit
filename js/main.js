/* =========================================================
                        MAIN.JS
    ============================================================
    
    Proyecto: GreenAudit
    Punto de entrada principal del JavaScript
    ========================================================= */

'use strict';

// ============================================================
//                    INICIALIZAR ACORDEÓN
// ============================================================

// El acordeón se inicializa automáticamente desde accordion.js
// Pero puedes acceder a él desde la consola con:
// window.accordionMetodologia.openItem(2);

// ============================================================
//                      AOS (Animaciones)
// ============================================================

document.addEventListener('DOMContentLoaded', function() {
    if (typeof AOS !== 'undefined') {
        AOS.init({

            duration:700,

            easing:'ease-out-cubic',

            once:false,

            offset:120,

            delay:50

        });
    }
});




initContacto();