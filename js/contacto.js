/*=========================================================
                CONTACTO
=========================================================*/

'use strict';

function initContacto(){

    const boton = document.getElementById('btnEnviar');

    if(!boton) return;

    boton.addEventListener('click',()=>{

        const mensaje =
            document.getElementById('mensaje').value.trim();

        const asunto =
            encodeURIComponent('Consulta GreenAudit');

        const cuerpo =
            encodeURIComponent(mensaje);

        window.location.href =
        `mailto:greenaudit04@gmail.com?subject=${asunto}&body=${cuerpo}`;

    });

}