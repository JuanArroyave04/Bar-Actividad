# Guía para elaborar el mapa mental o notas técnicas
# Actividad 10: “Caza errores”

## Objetivo

Representar de manera visual o esquemática los errores frecuentes encontrados en el proyecto web, explicando su diagnóstico, corrección y prevención.

Puedes entregar este punto de dos formas:

1. **Mapa mental**, hecho a mano, en Canva, PowerPoint, Word, XMind, Draw.io, Miro u otra herramienta.
2. **Notas técnicas organizadas**, en un documento escrito con títulos, tablas o esquemas.

---

# Opción A. Mapa mental

## Tema central

En el centro del mapa escribe:

**Errores frecuentes en HTML y CSS: diagnóstico, corrección y documentación**

---

## Ramas obligatorias del mapa mental

Tu mapa debe tener como mínimo estas seis ramas principales:

### 1. Errores en HTML

Incluye ejemplos como:

- Rutas incorrectas.
- Etiquetas mal escritas.
- Identificadores incorrectos.
- Clases mal digitadas.
- Enlaces internos que no coinciden con las secciones.
- Llamadas incorrectas a funciones de JavaScript.

### 2. Errores en CSS

Incluye ejemplos como:

- Archivo CSS mal enlazado.
- Selectores que no coinciden con el HTML.
- Variables CSS inexistentes.
- Propiedades inválidas.
- Media queries mal escritas.
- Problemas de responsive design.

### 3. Errores en JavaScript

Incluye ejemplos como:

- Archivo JS mal enlazado.
- Errores de sintaxis.
- Funciones llamadas con nombre incorrecto.
- Identificadores del DOM que no coinciden.
- Validaciones que no funcionan.

### 4. Herramientas de diagnóstico

Incluye:

- Inspeccionar elemento.
- Consola del navegador.
- Pestaña Network/Red.
- Revisión manual del código.
- Validadores HTML y CSS.
- Prueba en diferentes tamaños de pantalla.

### 5. Proceso de corrección

Organiza el proceso así:

1. Observar el problema.
2. Identificar el archivo afectado.
3. Diagnosticar la causa.
4. Corregir el código.
5. Guardar los cambios.
6. Probar nuevamente.
7. Documentar la solución.

### 6. Buenas prácticas

Incluye recomendaciones como:

- Usar nombres claros de archivos y carpetas.
- Revisar mayúsculas, minúsculas y extensiones.
- Mantener HTML, CSS y JS organizados.
- Comentar el código cuando sea necesario.
- Probar cambios uno por uno.
- Documentar errores y soluciones.

---

# Opción B. Notas técnicas

Si no haces mapa mental, puedes entregar notas técnicas con esta estructura:

## 1. Errores encontrados

Escribe una lista de los errores que encontraste en el proyecto.

## 2. Clasificación de errores

Clasifica los errores en una tabla:

| Tipo de error | Ejemplo encontrado | Archivo afectado |
|---|---|---|
| HTML | Ruta incorrecta del logo | index.html |
| CSS | Propiedad inválida | css/styles.css |
| JavaScript | Error de sintaxis | js/app.js |

## 3. Herramientas usadas

Explica qué herramientas usaste para diagnosticar los errores.

## 4. Correcciones aplicadas

Resume las correcciones más importantes.

## 5. Aprendizaje final

Escribe una reflexión de mínimo 8 líneas sobre lo que aprendiste.

---

# Criterios mínimos de entrega

El mapa mental o las notas deben cumplir con lo siguiente:

- Deben mencionar errores de HTML y CSS.
- Deben explicar cómo se diagnosticaron los errores.
- Deben incluir al menos 5 errores concretos del proyecto.
- Deben mostrar la relación entre problema, causa y solución.
- Deben tener orden visual o estructura clara.
- Deben incluir mínimo 5 buenas prácticas para evitar errores futuros.

---

# Formato de entrega sugerido

Puedes entregar el mapa mental o las notas en cualquiera de estos formatos:

- PDF.
- Imagen PNG o JPG.
- Documento Word.
- Presentación PowerPoint.
- Archivo Markdown.

Nombre sugerido del archivo:

```text
mapa_mental_caza_errores_nombre_apellido.pdf
```

SOLUCION: 

# Notas técnicas — Actividad 10: “Caza errores”

# 1. Errores encontrados

Durante la revisión del proyecto “Origen Bar de Autor” se encontraron varios errores relacionados con HTML, CSS y JavaScript. Muchos de estos problemas impedían que algunas funciones, estilos o recursos cargaran correctamente en la página.

Errores identificados:

- Ruta incorrecta de archivos CSS o imágenes.
- Clases HTML mal escritas.
- Identificadores que no coincidían con el JavaScript.
- Error de sintaxis en app.js.
- Propiedades CSS inválidas.
- Variables CSS inexistentes.
- Enlaces internos incorrectos.
- Media queries mal escritas.
- Scripts que intentaban acceder a elementos inexistentes.
- Problemas de responsive design.

---

# 2. Clasificación de errores

| Tipo de error | Ejemplo encontrado | Archivo afectado |
|---|---|---|
| HTML | Enlace interno con mayúscula incorrecta | index.html |
| HTML | Clase mal escrita `hero-contnet` | index.html |
| HTML | Ruta incorrecta de recursos | index.html |
| CSS | Propiedad inválida `display: grips` | css/styles.css |
| CSS | Variable CSS inexistente `--dorado` | css/styles.css |
| CSS | Media query mal escrita `max-wdith` | css/styles.css |
| JavaScript | Error de sintaxis al final del archivo | js/app.js |
| JavaScript | Función aplicada a elemento inexistente | js/app.js |
| JavaScript | Validaciones incompletas del formulario | js/app.js |
| Responsive | Grid roto en pantallas pequeñas | css/styles.css |

---

# 3. Herramientas usadas

## Inspeccionar elemento

Se utilizó para revisar:
- estructura HTML,
- clases aplicadas,
- estilos activos,
- comportamiento responsive.

Permitió identificar elementos sin estilos o con clases incorrectas. 

---

## Consola del navegador

La consola ayudó a detectar:
- errores de JavaScript,
- errores de sintaxis,
- elementos inexistentes,
- funciones rotas.

Fue fundamental para encontrar el error crítico en `app.js`. 

---

## Pestaña Network/Red

Se utilizó para comprobar:
- carga de imágenes,
- carga de CSS,
- carga de JavaScript,
- errores 404.

Permitió identificar rutas incorrectas. (alta)

---

## Revisión manual del código

Se revisaron manualmente:
- nombres de clases,
- ids,
- rutas,
- etiquetas HTML,
- media queries,
- variables CSS.

Esto permitió encontrar errores de escritura difíciles de detectar visualmente. 

---

# 4. Correcciones aplicadas

## Corrección de rutas

Se ajustaron rutas incorrectas de:
- imágenes,
- archivos CSS,
- scripts JavaScript.

Esto permitió que los recursos cargaran correctamente.

---

## Corrección de clases y ids

Se corrigieron nombres mal escritos para que:
- HTML,
- CSS,
- JavaScript

coincidieran correctamente entre sí. 

---

## Corrección de propiedades CSS

Se reemplazaron propiedades inválidas como:

```css
display: grips;

por:

display: grid;


Corrección de media queries

Se corrigieron errores de escritura como:

max-wdith

por:

max-width


Corrección del JavaScript

Se reparó el archivo app.js eliminando errores de sintaxis y agregando validaciones seguras para evitar que el código se rompiera cuando un elemento no existiera. 

Mejora responsive

Se ajustaron:

grids,
tamaños,
imágenes,
navegación móvil

para mejorar la visualización en celulares y tablets. 

5. Buenas prácticas
Usar nombres claros y consistentes para clases, ids y archivos. 
Revisar cuidadosamente mayúsculas, minúsculas y extensiones.
Validar HTML y CSS constantemente durante el desarrollo. 
Probar cada cambio antes de continuar modificando el proyecto. 
Mantener separada y organizada la estructura del proyecto. 
Usar comentarios solo cuando aporten claridad real. 
Verificar siempre la consola del navegador antes de entregar el proyecto. 
6. Aprendizaje final

Esta actividad permitió comprender mejor cómo trabajan juntos HTML, CSS y JavaScript dentro de un proyecto web. Se aprendió que pequeños errores de escritura pueden causar problemas grandes en el funcionamiento visual y técnico de una página. También se entendió la importancia de revisar rutas, clases, identificadores y archivos enlazados correctamente.

La consola del navegador y las herramientas de inspección fueron fundamentales para encontrar errores que no eran visibles directamente en el código. Además, se aprendió que corregir los problemas paso a paso facilita identificar la causa real de cada fallo.

Otro aprendizaje importante fue la importancia del diseño responsive y las media queries para adaptar la página a diferentes dispositivos. Finalmente, esta actividad ayudó a fortalecer habilidades de diagnóstico técnico, organización del código y buenas prácticas de desarrollo web profesional. 

