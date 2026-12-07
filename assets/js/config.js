// ===== Configuración del blog: edita solo este archivo =====
const CONFIG = {
  autor: 'Jimmy Luis Laruta Villarreal',
  // Enlace "embed" de tu Google Form del libro de visitas.
  // En Google Forms: Enviar > pestaña < > > copia el src del iframe y pégalo aquí.
  libroVisitas: '',
  // Enlace a las respuestas (opcional, solo si quieres mostrarlo)
};

// ===== FOTOS DE CADA APARTADO =====
// 1) Sube tu foto a la carpeta assets/fotos/ (en GitHub: Add file > Upload files).
// 2) Escribe aquí su nombre EXACTO, entre comillas, igual como se subió (ej. 'IMG_2023.jpg').
// Si dejas '' (vacío), se muestra el recuadro con el texto de qué foto va ahí.
const FOTOS = {
  yo:              'yo.jpg',           // Presentación: tu foto (círculo)
  ciudad:          'ciudad.jpg',   // Presentación: vista de la ciudad
  majao:           'majao.jpg',    // Comidas 01
  locro:           'locro.jpg',    // Comidas 02 (locro carretero)
  masaco:          '',             // Comidas 03
  surubi:          'surubi.jpg',   // Comidas 04 (pescado de río)
  fiesta:          '',             // Danzas: danza o desfile
  puente:          '',             // Lugares: Puente de la Amistad
  'monumento-bahia': '',           // Lugares: Héroes de Bahía
  carreton:        '',             // Lugares: Esfuerzo de la Carretera
  plaza:           'plaza.jpg',    // Lugares: iglesia y plaza
  pinata:          '',             // Lugares: Parque Piñata
  rio:             'rio.jpg',      // Lugares: río Acre
  'lago-bay':      '',             // Lugares: lago Bay
  entrevistado:    '',             // Entrevistas: foto de la persona entrevistada
};

// Galería: pon los archivos en assets/fotos/ y agrégalos aquí con su pie de foto.
const GALERIA = [
  { archivo: 'g-dron-noche.jpg', pie: 'Cobija de noche, vista desde el dron' },
  { archivo: 'g-tucan.jpg', pie: 'Un tucán en la palmera, con la ciudad de fondo' },
  { archivo: 'g-majao-tabla.jpg', pie: 'Majao servido en tabla' },
  { archivo: 'g-pescado-frito.jpg', pie: 'Pescado frito con plátano y papas' },
  { archivo: 'g-chicharron.jpg', pie: 'Chicharrón con arroz, yuca y plátano' },
  { archivo: 'g-sopa.jpg', pie: 'Sopa casera con yuca' },
  { archivo: 'g-agua-coco.jpg', pie: 'Agua de coco bien fría' },
  { archivo: 'g-platano-asado.jpg', pie: 'Plátano y yuca asados a la brasa en la playa del río' },
  { archivo: 'g-monte.jpg', pie: 'Camino al monte amazónico' },
];
