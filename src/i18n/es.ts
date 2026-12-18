// Textos en español (idioma por defecto). Mantén la misma estructura que en.ts.
export default {
  lang: 'es',
  meta: {
    title: 'Firmo — Firma documentos PDF en tu móvil, 100 % privado',
    description:
      'Firmo es una app gratuita y de código abierto para firmar documentos PDF dibujando con el dedo. Todo ocurre en tu dispositivo: sin cuentas, sin servidores y sin rastreadores.',
    privacyTitle: 'Política de privacidad — Firmo',
    privacyDescription:
      'Firmo procesa y guarda tus PDF y firmas solo en tu dispositivo. No recopila ni comparte ningún dato y no incluye SDKs de terceros.',
    contactTitle: 'Contacto — Firmo',
    contactDescription: 'Contacta con Firmo para soporte, sugerencias o dudas de privacidad.',
    notFoundTitle: 'Página no encontrada — Firmo',
  },
  nav: {
    label: 'Navegación principal',
    features: 'Características',
    howItWorks: 'Cómo funciona',
    screenshots: 'Capturas',
    privacy: 'Privacidad',
    home: 'Inicio de Firmo',
    themeToggle: 'Cambiar entre modo claro y oscuro',
    langSelector: 'Selector de idioma',
  },
  hero: {
    badge: 'Gratis · Código abierto · 100 % offline',
    title: 'Firma cualquier PDF con el dedo. Sin subir nada.',
    subtitle:
      'Firmo es una app móvil minimalista y de código abierto para dibujar tu firma, colocarla sobre cualquier documento PDF y guardar la copia firmada directamente en tu teléfono.',
    playCta: 'Disponible en Google Play',
    githubCta: 'Ver en GitHub',
    imageAlt: 'Firmo colocando una firma sobre un documento PDF',
  },
  features: {
    title: 'Todo lo necesario para firmar. Nada más.',
    subtitle:
      'Sin cuentas, sin suscripciones ni menús interminables. Solo las herramientas esenciales para firmar documentos en segundos.',
    items: [
      {
        icon: 'draw',
        title: 'Firma dibujando',
        text: 'Traza tu rúbrica con el dedo en un lienzo limpio, elige el color de tinta y ajústala sobre el PDF.',
      },
      {
        icon: 'lock',
        title: '100 % privado y en local',
        text: 'Todo el procesado del PDF ocurre dentro de tu dispositivo, incluso sin conexión a internet.',
      },
      {
        icon: 'bookmark_added',
        title: 'Guarda tus firmas',
        text: 'Almacena tus firmas habituales en el móvil para reutilizarlas al instante en futuros documentos.',
      },
      {
        icon: 'terminal',
        title: 'Gratis y open source',
        text: 'Sin anuncios ni pagos ocultos. Código fuente abierto y auditable públicamente en GitHub.',
      },
    ],
  },
  howItWorks: {
    title: 'Cómo funciona',
    subtitle: 'Tres pasos directos desde que recibes el PDF hasta que guardas la copia firmada.',
    stepLabel: 'Paso',
    steps: [
      {
        icon: 'picture_as_pdf',
        title: 'Abre un PDF',
        text: 'Selecciona cualquier archivo PDF de tu teléfono o ábrelo directamente desde tu gestor de archivos o correo.',
      },
      {
        icon: 'ink_pen',
        title: 'Dibuja tu firma',
        text: 'Traza tu firma con el dedo o elige una guardada, y muévela, rótala o redimensiónala sobre la página.',
      },
      {
        icon: 'check_circle',
        title: 'Guarda la copia firmada',
        text: 'Genera un nuevo PDF con la firma incrustada sin alterar el original, listo para guardar o compartir.',
      },
    ],
  },
  screenshots: {
    title: 'Así se ve Firmo',
    subtitle: 'Desliza para recorrer las pantallas principales de la aplicación.',
    regionLabel: 'Galería de capturas de pantalla',
    captions: [
      'Firma cualquier PDF en segundos',
      'Dibuja tu firma con precisión',
      'Guarda y reutiliza tus firmas',
      'Sencillo, rápido y 100 % sin conexión',
    ],
    altPrefix: 'Captura',
  },
  privacyBlock: {
    eyebrow: 'Privacidad por diseño',
    title: 'Tus documentos nunca salen de tu móvil',
    text: 'Sin servidores propios, sin cuentas de usuario y sin rastreadores. Todo el procesamiento del PDF ocurre en local para que tus contratos y archivos personales sigan siendo solo tuyos.',
    cta: 'Política de privacidad',
  },
  footer: {
    tagline: 'App móvil gratuita y de código abierto para firmar documentos PDF directamente en tu dispositivo.',
    privacy: 'Política de privacidad',
    contact: 'Contacto',
    copyright: '© 2026 Firmo · Software libre y de código abierto.',
    local: '100 % local',
  },
  privacy: {
    back: 'Volver al inicio',
    title: 'Política de privacidad',
    updated: 'Última actualización: 18 de diciembre de 2026',
    summaryTitle: 'Tus documentos nunca salen de tu móvil',
    summary:
      'En resumen: Firmo no recopila, almacena en servidores ni comparte ningún dato personal, firma o documento PDF. Todo se queda en tu dispositivo.',
    sections: [
      {
        title: '1. Procesamiento 100 % local',
        body: [
          'Todas las operaciones que realizas en Firmo (abrir archivos PDF, dibujar firmas, guardarlas en tu biblioteca personal y generar la copia firmada) se ejecutan exclusivamente en la memoria y el almacenamiento de tu dispositivo.',
          'Firmo no tiene servidores propios: ningún documento ni firma se envía a internet.',
        ],
      },
      {
        title: '2. Datos que se guardan en tu dispositivo',
        body: [
          'Las firmas que decides guardar y los documentos firmados que exportas se almacenan solo en tu dispositivo: las firmas en el almacenamiento privado de la app y los PDF firmados en la ubicación que tú elijas.',
          'Puedes borrar cualquier firma guardada desde la propia app. Al desinstalar Firmo se elimina todo su almacenamiento privado.',
        ],
      },
      {
        title: '3. Sin recopilación ni cesión de datos',
        body: [
          'Firmo no recopila datos personales ni de uso, no requiere registro ni cuentas de usuario y no comparte ninguna información con terceros.',
          'La app no incluye SDKs de terceros: ni publicidad, ni analítica, ni telemetría, ni informes automáticos de errores.',
        ],
      },
      {
        title: '4. Acceso a archivos',
        body: [
          'Firmo solo accede a los documentos PDF que tú seleccionas de forma explícita mediante el selector de archivos del sistema, o que abres con Firmo desde otra app.',
        ],
      },
      {
        title: '5. Google Play',
        body: [
          'Firmo se distribuye a través de Google Play. Google puede tratar datos relacionados con la descarga e instalación de apps según su propia política de privacidad, ajena a Firmo.',
        ],
      },
      {
        title: '6. Código abierto y transparencia',
        body: [
          'El código fuente completo de Firmo es público y está disponible en GitHub para que cualquier persona pueda revisar cómo trata los archivos.',
        ],
      },
      {
        title: '7. Cambios en esta política',
        body: [
          'Si esta política cambia, publicaremos la nueva versión en esta página y actualizaremos la fecha de última actualización.',
        ],
      },
      {
        title: '8. Contacto',
        body: [
          'Si tienes dudas sobre esta política o sobre el funcionamiento de la app, puedes abrir un issue en el repositorio de GitHub{email}.',
        ],
      },
    ],
    emailJoiner: ' o escribir a ',
  },
  contact: {
    back: 'Volver al inicio',
    title: 'Contacto',
    intro:
      '¿Has detectado algún problema, quieres sugerir una mejora o necesitas ayuda con la app? Escríbenos por el canal que prefieras.',
    emailTitle: 'Correo electrónico',
    emailText: 'Para consultas generales, soporte o cuestiones de privacidad.',
    copy: 'Copiar',
    copied: 'Copiado',
    copyLabel: 'Copiar correo electrónico',
    githubTitle: 'GitHub Issues',
    githubText: 'El mejor sitio para reportar errores, proponer mejoras o contribuir con traducciones.',
    formTitle: 'Enviar un mensaje',
    formText: 'Este formulario abre tu app de correo con el mensaje preparado. No se guarda ningún dato en servidores.',
    name: 'Nombre',
    namePlaceholder: 'Tu nombre',
    email: 'Correo electrónico',
    emailPlaceholder: 'tu@correo.com',
    topic: 'Asunto',
    topics: ['Consulta general', 'Reportar un error', 'Sugerencia o mejora', 'Privacidad'],
    message: 'Mensaje',
    messagePlaceholder: 'Cuéntanos en qué podemos ayudarte...',
    submit: 'Enviar mensaje',
    success: 'Mensaje preparado. Si no se ha abierto tu app de correo, escríbenos directamente a',
    fromLabel: 'De',
  },
  notFound: {
    title: 'Página no encontrada',
    text: 'La página que buscas no existe o se ha movido.',
    cta: 'Volver al inicio',
  },
} as const;
