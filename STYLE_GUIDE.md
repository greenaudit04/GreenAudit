# GreenAudit - Style Guide

## Objetivo

Este documento define los estándares de desarrollo utilizados durante la construcción del proyecto GreenAudit.

Su propósito es garantizar un código limpio, organizado, reutilizable y fácil de mantener.

---

# Estructura del proyecto

```
TESIS_PAGINA_WEB/

assets/

css/

js/

pages/
```

---

# Convenciones HTML

## HTML Semántico

Siempre utilizar etiquetas semánticas cuando existan.

Ejemplos:

- header
- nav
- main
- section
- article
- footer

Evitar utilizar div cuando exista una etiqueta con significado.

---

# Convenciones CSS

## Organización

Cada archivo CSS tendrá una única responsabilidad.

Ejemplo:

navbar.css

↓

Solo contiene estilos del navbar.

Nunca estilos del footer.

---

## Variables

Todos los colores deberán obtenerse desde variables.css.

Incorrecto

color: #2E7D32;

Correcto

color: var(--primary);

---

## Clases

Todas las clases se escribirán utilizando kebab-case.

Correcto

hero

marco-conceptual

footer-links

Incorrecto

Hero

HeroPrincipal

Footer_Links

---

## Comentarios

Todos los archivos deberán estar divididos mediante comentarios.

Ejemplo

HEADER

MAIN

FOOTER

---

## Orden de propiedades

Siempre escribir las propiedades CSS en el siguiente orden.

1. Display

2. Posicionamiento

3. Tamaño

4. Espaciado

5. Tipografía

6. Colores

7. Bordes

8. Sombras

9. Animaciones

---

# Bootstrap

Bootstrap será utilizado únicamente para:

- Grid

- Container

- Responsive

- Utilidades

No se utilizarán estilos predeterminados de botones o tarjetas.

---

# JavaScript

Cada archivo JavaScript tendrá una única responsabilidad.

Ejemplos:

navbar.js

↓

Solo controla el navbar.

---

# Objetivo del proyecto

Construir un sitio web institucional profesional siguiendo buenas prácticas de desarrollo Frontend.





# GreenAudit Design System

## Botones

btn-audit

Botón principal del proyecto.

Uso:

Hero

Contacto

Call To Action

---

## Cards

audit-card

Tarjeta general.

---

audit-card-featured

Tarjeta principal.

---

audit-card-mini

Conceptos.

---

## Section Header

section-header

Encabezado reutilizable.