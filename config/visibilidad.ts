/*
 * QUÉ SE MUESTRA EN EL SITIO
 *
 * Para esconder algo, cambia  visible: true  por  visible: false.
 * Para volver a mostrarlo, regresa a  visible: true.
 * No borres líneas ni cambies los nombres de la izquierda.
 */

export const visibilidad = {
  // Antes de publicar pon esto en false: desaparecen todos los avisos "Pendiente".
  pendientes: { visible: true },

  // Antes de publicar, esconde los idiomas que todavía no estén traducidos.
  idiomas: {
    es: { visible: true },
    en: { visible: true },
    ko: { visible: true },
  },

  // Una página escondida también desaparece del menú y de los botones.
  paginas: {
    inicio: { visible: true },
    quienesSomos: { visible: true },
    ministerios: { visible: false },
    actividades: { visible: true },
    recursos: { visible: true },
    preguntas: { visible: true },
  },

  secciones: {
    inicio: {
      puente: { visible: true },
      logoGrande: { visible: true },
      barco: { visible: true },             // barco que navega al bajar (necesita amanecer)
      olas: { visible: true },              // olas del mar que brillan al tocarlas
      amanecer: { visible: true },          // cielo, mar y cruz detrás del logo
      versiculoPortada: { visible: false },
      portada: { visible: true },
      estudiantes: { visible: true },
      fotoPortada: { visible: true },
      versiculo: { visible: true },
      pestanas: { visible: false },
      video: { visible: false },
      ministerios: { visible: false },
      proximas: { visible: false },
      instagram: { visible: true },
    },
    quienesSomos: {
      navigators: { visible: true },
      queEs: { visible: true },
      historia: { visible: false },
      pastores: { visible: false },
      instalaciones: { visible: false },
      contacto: { visible: true },
    },
    ministerios: {
      estudioBiblico: { visible: true },
      universidades: { visible: true },
      trabajo: { visible: true },
      ejercito: { visible: true },
      misiones: { visible: true },
      recursos: { visible: true },
    },
    actividades: {
      lista: { visible: true },
      comunidad: { visible: true },
      instagram: { visible: true },
    },
    preguntas: {
      lista: { visible: true },
      instagram: { visible: true },
    },
  },

  // Pestañas de la página de inicio.
  pestanas: {
    estudioBiblico: { visible: true },
    palabraOracion: { visible: true },
    discipulado: { visible: true },
  },

  // Recursos (página Recursos). "devocional" solo sale en la página de ministerios.
  recursos: {
    puente: { visible: true },
    estudios: { visible: true },
    mano: { visible: true },
    devocional: { visible: true },
    memorizacion: { visible: true },
    rueda: { visible: true },
  },

  actividades: {
    dominical: { visible: true },
    enLinea: { visible: false },
    unoAUno: { visible: false },
    juan: { visible: true },
    evangelismo: { visible: true },
    parejas: { visible: false },
    veranoSTP: { visible: true },
    inviernoWTP: { visible: true },
    memorizacion: { visible: true },
    campamento: { visible: false },
    navidad: { visible: false },
    deportes: { visible: false },
    convivencia: { visible: false },
  },

  // Preguntas frecuentes, una por una.
  preguntas: {
    biblia: { visible: true },
    primeraVez: { visible: true },
    universitario: { visible: true },
    horario: { visible: true },
    unoAUno: { visible: false },
    costo: { visible: true },
    idiomas: { visible: true },
    ninos: { visible: true },
  },
};
