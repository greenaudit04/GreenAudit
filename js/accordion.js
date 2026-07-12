/* =========================================================
                    ACCORDION.JS
    ============================================================
    
    Proyecto: GreenAudit
    Descripción: Controlador para el acordeón de metodología
    Responsabilidades:
    ✔ Gestionar el estado activo de las tarjetas
    ✔ Sincronizar con Bootstrap
    ✔ Agregar clase 'active' a la tarjeta cuando está abierta
    ✔ Cerrar otros items al abrir uno
    ========================================================= */

'use strict';

class AccordionMetodologia {
    constructor(selector = '#accordion-metodologia') {
        this.container = document.querySelector(selector);
        if (!this.container) return;
        
        this.items = this.container.querySelectorAll('.card');
        this.collapses = this.container.querySelectorAll('.collapse');
        this.buttons = this.container.querySelectorAll('.btn-link');
        
        this._init();
    }

    _init() {
        // Inicializar estado
        this.items.forEach((card, index) => {
            const collapse = this.collapses[index];
            if (collapse && collapse.classList.contains('show')) {
                card.classList.add('active');
            }
        });

        // Escuchar eventos de Bootstrap
        this.collapses.forEach((collapse, index) => {
            collapse.addEventListener('show.bs.collapse', () => {
                this._onShow(index);
            });
            
            collapse.addEventListener('hide.bs.collapse', () => {
                this._onHide(index);
            });
            
            collapse.addEventListener('shown.bs.collapse', () => {
                this._onShown(index);
            });
            
            collapse.addEventListener('hidden.bs.collapse', () => {
                this._onHidden(index);
            });
        });
    }

    _onShow(index) {
        // Cerrar otros items
        this.collapses.forEach((otherCollapse, i) => {
            if (i !== index && otherCollapse.classList.contains('show')) {
                const bsCollapse = bootstrap.Collapse.getInstance(otherCollapse);
                if (bsCollapse) {
                    bsCollapse.hide();
                }
            }
        });
        
        // Activar la tarjeta
        this.items.forEach((card, i) => {
            if (i === index) {
                card.classList.add('active');
            } else {
                card.classList.remove('active');
            }
        });
    }

    _onHide(index) {
        // La tarjeta se desactivará si no hay otra abriéndose
        // Se maneja en _onShow para evitar parpadeos
    }

    _onShown(index) {
        // Asegurar que solo esta tarjeta esté activa
        this.items.forEach((card, i) => {
            if (i === index) {
                card.classList.add('active');
            } else {
                card.classList.remove('active');
            }
        });
    }

    _onHidden(index) {
        // Si la tarjeta se cierra y no hay otra abierta
        const anyOpen = Array.from(this.collapses).some(c => c.classList.contains('show'));
        if (!anyOpen) {
            this.items.forEach(card => card.classList.remove('active'));
        }
    }

    /**
     * Abre un item específico por índice
     */
    openItem(index) {
        const collapse = this.collapses[index];
        if (collapse) {
            const bsCollapse = bootstrap.Collapse.getInstance(collapse);
            if (bsCollapse) {
                bsCollapse.show();
            } else {
                new bootstrap.Collapse(collapse, { toggle: true });
            }
        }
    }

    /**
     * Cierra todos los items
     */
    closeAll() {
        this.collapses.forEach(collapse => {
            const bsCollapse = bootstrap.Collapse.getInstance(collapse);
            if (bsCollapse) {
                bsCollapse.hide();
            }
        });
    }
}

// ============================================================
//                    INICIALIZACIÓN
// ============================================================

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    window.accordionMetodologia = new AccordionMetodologia();
});

// Exportar para módulos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AccordionMetodologia;
}