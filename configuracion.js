/* ============================================================
   CONFIGURACIÓN DE LA PÁGINA
   Este es el único archivo que hay que cambiar en el día a día.
   Cambia solo lo que está a la derecha de los dos puntos.
   ============================================================ */
window.CLUB = {
  // Melodía de la página. Para quitarla, dejar las comillas vacías: ""
  musica: "audio/melodia.mp3",


  // Número de WhatsApp del club, con 591 delante y sin espacios ni signos.
  // Ejemplo: "59170000000". Vacío = no aparece el botón «Seguir por WhatsApp».
  whatsapp: "59170201606",

  // Dirección que da Google al conectar la hoja «Solicitudes». Termina en /exec.
  hojaDeDatos: "https://script.google.com/macros/s/AKfycbxPfsEcnH0N1CKqEmlNNUYdgy7I82c__izhPCFs04F0nYZquNBBpPkxBtxG7uGOs20/exec",

  // "antes"   = todavía no hay licencia: la página no muestra precios.
  // "abierto" = hay licencia: muestra los precios del archivo precios.js.
  estado: "antes",

  // true = sí, false = no.
  mostrarCharlas: true,      // poner fechas solo con el visto bueno del abogado
  mostrarConsejos: true,     // consejos para quien cuida, inspirados en Maïté Issa
  mostrarTradicion: true,    // hábitos inspirados en la medicina tradicional china
  mostrarCena: false,        // solo con permiso para vender alimentos
  mostrarDomicilio: false,   // solo si la autorización permite este servicio

  // Próximas charlas. Las que ya pasaron se ocultan solas.
  // Para agregar una, quita las dos barras // y escribe la fecha como año-mes-día.
  charlas: [
    // { fecha: "2027-02-17", tema: "Cómo evitar caídas en casa" },
    // { fecha: "2027-02-19", tema: "Ejercicios sencillos para la memoria" },
  ],

  // Equipo que se muestra en la página. Solo personas que hayan aceptado por escrito.
  // La foto, vertical, va en la carpeta img/equipo. Sin foto, deja foto: "".
  equipo: [
    // { nombre: "Nombre y apellido", profesion: "Profesión y área", foto: "nombre.jpg" },
  ],

  // Redes sociales. Vacío = no se muestra.
  facebook: "",
  instagram: "",
  tiktok: ""
};
