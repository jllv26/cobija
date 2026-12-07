# Cómo cambiar fotos y textos de tu blog

## Forma fácil: panel visual (desde el celular o la PC)

Tu blog tiene un panel de edición con formularios: ves cada foto y cada texto, y los cambias tocando.

### La primera vez (solo una vez)

1. Entra a **https://app.pagescms.org**
2. Toca **Sign in with GitHub** (Entrar con GitHub) y entra con tu cuenta **jllv26**.
3. Si te pide **instalar la app de Pages CMS** en GitHub, acepta y elige **Only select repositories** > **cobija**.
4. En la lista de repositorios, elige **jllv26/cobija** y la rama **main**.

### Cada vez que quieras cambiar algo

1. Entra a **https://app.pagescms.org** y abre **cobija**.
2. Toca **"Mi blog: fotos y textos"**. Verás todo ordenado por apartado:
   - **Fotos de cada apartado:** toca una foto para **reemplazarla** (puedes subir una nueva desde el celular), o la **X** para **quitarla**.
   - **Galería de fotos:** **Add an entry** para agregar una foto con su texto; el ícono de papelera para **eliminarla**; arrastra para **cambiar el orden**.
   - **Textos:** tu frase de presentación, las frases de cada lugar, la receta de tu casa, la leyenda, el personaje actual y la **entrevista**.
3. Toca **Save** (Guardar) arriba a la derecha.
4. En 1 o 2 minutos el cambio aparece en **https://jllv26.github.io/cobija/**

Notas:
- Si un texto queda **vacío**, no se muestra en el blog (no aparecen corchetes).
- La sección **Entrevistas** aparece sola cuando llenas al menos una respuesta.
- Si una foto queda vacía, el blog muestra un recuadro que dice qué foto va ahí.
- Fotos pesadas (más de 1 MB): achícalas antes en **https://squoosh.app** (MozJPEG, calidad 75, ancho 1600) para que el blog cargue rápido.

## Forma manual (si el panel no funciona)

Todo el contenido está en el archivo **contenido.json** del repositorio https://github.com/jllv26/cobija

1. Sube tus fotos a **assets/fotos** con **Add file > Upload files** y **Commit changes**.
2. Abre **contenido.json**, toca el **lápiz** y cambia el texto entre comillas. Para una foto escribe `"assets/fotos/nombre-de-tu-foto.jpg"`.
3. Cuida las comillas y las comas. Guarda con **Commit changes**.

## Si algo se rompe

En la pestaña **Commits** del repositorio está cada cambio y se puede volver atrás. O avísale a Claude qué cambiaste y lo arregla.
