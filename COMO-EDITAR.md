# Cómo cambiar fotos y textos de tu blog (desde el celular o la PC)

Todo se hace en la página de tu repositorio: **https://github.com/jllv26/cobija**
Cada cambio que guardes aparece en el blog (https://jllv26.github.io/cobija/) en 1 o 2 minutos.

---

## 1. Subir una foto nueva

1. Entra a tu repositorio y abre la carpeta **assets** y luego **fotos**.
2. Toca **Add file** (Agregar archivo) y luego **Upload files** (Subir archivos).
3. Arrastra tu foto o toca **choose your files** para elegirla.
4. Abajo, en **Commit changes**, toca el botón verde **Commit changes**.

Consejos:
- Usa fotos **horizontales o verticales bien iluminadas**, no movidas.
- Si la foto pesa más de 1 MB, achícala antes en **https://squoosh.app** (gratis): elige "MozJPEG", calidad 75, ancho 1600. Así el blog carga rápido.
- Evita espacios y tildes en el nombre: mejor `puente-amistad.jpg` que `Puente de la Amistad.jpg`.

## 2. Decir en qué apartado va la foto

1. Abre **assets** > **js** > **config.js**.
2. Toca el **lápiz** (Edit this file).
3. Busca la lista `FOTOS`. Cada línea es un lugar del blog. Escribe el nombre exacto de tu foto entre comillas. Ejemplo:

   ```js
   puente:          'puente-amistad.jpg',   // Lugares: Puente de la Amistad
   ```

4. Toca **Commit changes...** y otra vez **Commit changes**.

Si dejas `''` (vacío), el blog muestra un recuadro que dice qué foto va ahí.

## 3. Agregar fotos a la Galería

En el mismo **config.js**, en la lista `GALERIA`, copia una línea y cambia el nombre y el texto:

```js
  { archivo: 'puente-amistad.jpg', pie: 'El Puente de la Amistad al atardecer' },
```

Cuida que cada línea termine con coma y que las comillas estén completas.

## 4. Tu nombre

En **config.js**, cambia `autor: '[Tu nombre]'` por tu nombre, por ejemplo `autor: 'Jimmy ...'`.

## 5. Cambiar textos

1. Abre **index.html** y toca el **lápiz**.
2. Busca (Ctrl + F en la PC) el texto que quieres cambiar. Lo que falta completar está marcado como **[tu frase]**, **[Nombre]**, **[edad]**, etc.
3. Cambia **solo el texto**, sin borrar lo que está entre `<` y `>`.
4. Guarda con **Commit changes**.

## Si algo se rompe

Entra a la pestaña **Commits** del repositorio: ahí está cada cambio y se puede volver atrás. O pásale a Claude el mensaje de qué cambiaste y lo arregla.
