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
    intro:
      'Esta política explica cómo trata la información la aplicación **Firmo - Firmar PDF** ("Firmo", "la app"), desarrollada por **Marco Sanz Pérez** ("nosotros").',
    sections: [
      {
        title: '1. Resumen',
        blocks: [
          {
            p: 'Firmo funciona completamente sin conexión. **No recopilamos, no almacenamos en servidores, no vendemos ni compartimos ningún dato personal.** La app no tiene cuentas de usuario, no usa publicidad, no incluye herramientas de analítica ni de seguimiento y no se conecta a Internet.',
          },
        ],
      },
      {
        title: '2. Información que maneja la app',
        blocks: [
          { p: 'La app solo trata la siguiente información, y siempre **dentro de tu dispositivo**:' },
          {
            list: [
              '**Firmas manuscritas:** los trazos que dibujas, su color, su nombre opcional, si son favoritas y las fechas de creación y último uso. Se guardan en una base de datos local dentro del almacenamiento privado de la app.',
              '**Documentos PDF:** solo se abren los archivos que tú eliges con el selector de archivos del sistema. Firmo lee el documento para mostrarlo y añadir tus firmas, pero no conserva copias en ningún servidor. El PDF firmado se guarda donde tú decidas o se comparte con la aplicación que elijas.',
            ],
          },
          { p: 'Ninguna de esta información se envía a nosotros ni a terceros.' },
        ],
      },
      {
        title: '3. Permisos',
        blocks: [
          { p: 'Firmo no solicita permisos especiales. En concreto:' },
          {
            list: [
              '**No** solicita acceso a Internet.',
              '**No** solicita acceso general al almacenamiento: usa el selector de archivos del sistema, que solo da acceso al documento que tú eliges.',
              '**No** accede a la cámara, el micrófono, la ubicación, los contactos ni ningún otro dato del dispositivo.',
            ],
          },
        ],
      },
      {
        title: '4. Compartir documentos',
        blocks: [
          {
            p: 'Si usas la opción de compartir, el PDF firmado se envía a la aplicación que tú elijas (correo, mensajería, almacenamiento en la nube, etc.) mediante el menú de compartir de Android. A partir de ese momento, el tratamiento del archivo depende de esa aplicación y de su propia política de privacidad.',
          },
        ],
      },
      {
        title: '5. Copias de seguridad',
        blocks: [
          {
            p: 'Si tienes activada la copia de seguridad de Android en tu dispositivo, el sistema puede incluir los datos de la app (por ejemplo, tus firmas guardadas) en la copia de seguridad de tu cuenta de Google. Esta copia la gestiona Google según tu configuración y su política de privacidad; nosotros no tenemos acceso a ella. Puedes desactivarla en los ajustes de tu dispositivo.',
          },
        ],
      },
      {
        title: '6. Conservación y eliminación de datos',
        blocks: [
          {
            p: 'Tus firmas permanecen en el dispositivo hasta que las eliminas desde la app. También puedes borrar todos los datos de Firmo desde los ajustes de Android (Aplicaciones > Firmo > Almacenamiento > Borrar datos) o desinstalando la app.',
          },
        ],
      },
      {
        title: '7. Validez de la firma',
        blocks: [
          {
            p: 'Firmo añade al PDF la representación gráfica de tu firma manuscrita. No es una firma electrónica cualificada ni avanzada y no incluye certificados digitales. Comprueba si este tipo de firma es válido para el uso que quieras darle.',
          },
        ],
      },
      {
        title: '8. Menores',
        blocks: [
          { p: 'Firmo no está dirigida a menores de 13 años y no recopila datos de ningún usuario, incluidos los menores.' },
        ],
      },
      {
        title: '9. Cambios en esta política',
        blocks: [
          {
            p: 'Si cambia la forma en que la app trata la información, actualizaremos esta política y la fecha de "Última actualización".',
          },
        ],
      },
      {
        title: '10. Contacto',
        blocks: [{ p: 'Si tienes preguntas sobre esta política, escríbenos a: {email}' }],
      },
    ],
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
