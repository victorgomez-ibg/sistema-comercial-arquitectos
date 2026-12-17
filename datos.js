/* Cuestionario, opciones y bancos de ideas. Todo en español de México. */
window.SC = window.SC || {};

SC.ESPECIALIDADES = [
  'Casa habitación (diseño)', 'Construcción llave en mano', 'Remodelación y ampliación',
  'Interiorismo', 'Locales y comercios', 'Naves industriales', 'Proyecto ejecutivo',
  'Trámites y licencias', 'Supervisión / dirección de obra', 'Paisajismo'
];

SC.DOLORES = [
  'Miedo a que el presupuesto se dispare', 'Constructores que no cumplen o desaparecen',
  'No sabe por dónde empezar', 'Trámites y licencias complicados', 'No visualiza cómo va a quedar',
  'Tiempos de obra que nunca terminan', 'No sabe cuánto le va a costar', 'Miedo a que le roben',
  'Quiere aprovechar bien su terreno', 'Ya tuvo una mala experiencia con otro arquitecto'
];

SC.DESEOS = [
  'Una casa que sea suya, a su gusto', 'Saber el costo real antes de empezar', 'Que alguien se encargue de todo',
  'Terminar a tiempo', 'Que su propiedad valga más', 'Espacios con luz y ventilación',
  'Un negocio que atraiga clientes', 'Construir por etapas según su dinero'
];

/* Objeción → respuesta sugerida (se personaliza con los datos del despacho). */
SC.OBJECIONES = {
  'Está muy caro': 'Comparar alcances, no solo precio: muestra qué incluye cada concepto y cuánto cuesta equivocarse sin proyecto (demoler, rehacer, multas). Ofrece hacerlo por etapas antes que bajar el precio.',
  'Lo voy a pensar': 'Pregunta con calma qué parte le genera duda (precio, tiempos, confianza). Acuerda una fecha concreta para volver a hablar y manda un resumen escrito de la propuesta.',
  'Mi albañil lo hace más barato': 'No compites con el albañil: lo complementas. Explica qué pasa sin planos, cálculo y licencia (cambios en obra, sobrecostos, problemas para escriturar o vender). Puedes supervisar su trabajo.',
  'No tengo el dinero completo': 'Propón construir por etapas o separar proyecto y obra. Explica el esquema de pagos contra avance y menciona que el proyecto le sirve para tramitar crédito.',
  'Estoy cotizando con otros': 'Bien que compare. Dale una lista de 5 puntos para comparar alcances (qué incluye, entregables, visitas, licencia, garantía) para que compare manzanas con manzanas.',
  'No confío / ya me fue mal': 'Contrato claro, pagos contra avance, reporte semanal con fotos y un solo responsable. Ofrece hablar con un cliente anterior (si tienes su permiso).',
  'Lo tengo que consultar con mi pareja': 'Propón una llamada o visita corta con ambos. Prepara un resumen de una página que pueda enseñar.',
  'Ahorita no es buen momento': 'Respeta el tiempo. Pide permiso para mandarle algo útil cada mes y agenda un recordatorio con fecha.'
};

SC.PILARES = {
  educar: 'Educar (costos, trámites, errores)',
  obra: 'Mostrar obra (antes/después, recorridos)',
  proceso: 'Tu proceso (cómo trabajas)',
  confianza: 'Confianza (testimonios, preguntas)',
  personal: 'Tú y tu equipo (detrás de cámaras)',
  oferta: 'Oferta (invitación directa)'
};

SC.IDEAS = {
  educar: [
    'Cuánto cuesta construir por m² en {ciudad} este año (rangos reales y de qué depende)',
    '3 errores que encarecen tu casa antes de poner el primer block',
    'Qué trámites necesitas para construir en {ciudad}, en orden',
    'Uso de suelo y coeficientes: qué puedes construir en tu terreno',
    'Proyecto ejecutivo vs. «nomás unos planos»: la diferencia en tu bolsillo',
    'Cómo leer un presupuesto de obra sin que te vean la cara',
    'Orientación: cómo tener una casa fresca sin gastar en clima',
    '¿Remodelar o construir de nuevo? Cómo decidir',
    'Por etapas: cómo construir según tu dinero sin rehacer nada',
    'Qué preguntarle a un arquitecto antes de contratarlo'
  ],
  obra: [
    'Antes y después de {proyecto}',
    'Recorrido de 30 segundos por una obra terminada',
    'Un detalle constructivo que nadie ve pero que importa',
    'Del boceto al render a la obra: el mismo espacio en 3 etapas',
    'La decisión de diseño que cambió todo en este proyecto',
    'Materiales de la zona: por qué los usamos',
    'Obra en proceso: lo que se ve en la semana {n}',
    'El espacio favorito del cliente y por qué'
  ],
  proceso: [
    'Así trabajamos: los pasos desde la primera visita hasta la entrega',
    'Qué incluye la visita de diagnóstico',
    'Cómo controlamos el presupuesto semana a semana',
    'Qué recibes en el proyecto ejecutivo (enseñando los planos)',
    'Cómo es el reporte semanal que recibe el cliente',
    'Por qué pedimos anticipo y en qué se usa'
  ],
  confianza: [
    'Lo que nos dijo un cliente al recibir su casa (con su permiso)',
    'Las 5 preguntas que nos hacen siempre (y las respuestas)',
    'Un error que cometimos y lo que aprendimos',
    'Qué pasa si algo sale mal en obra: nuestra garantía',
    'Mito o realidad: «con arquitecto sale más caro»'
  ],
  personal: [
    'Por qué me hice arquitecto',
    'Un día normal entre despacho y obra',
    'Mi proyecto favorito y lo que me enseñó',
    'Presento a mi equipo',
    'Lo que más disfruto de entregar una casa'
  ],
  oferta: [
    'Agenda tu {entrada}: te digo si tu proyecto es viable antes de gastar',
    'Descarga gratis: {iman}',
    'Este mes abrimos lugares para {nucleo}: así funciona',
    '¿Tienes terreno y no sabes qué hacer? Escríbeme «TERRENO» por WhatsApp'
  ]
};

SC.FORMATOS = ['Reel', 'Carrusel', 'Historia', 'Foto + texto'];

/* Escalera de valor sugerida (el usuario la edita). */
SC.ESCALERA = [
  { clave: 'iman', titulo: 'Imán gratis', ayuda: 'Algo útil y gratis que te da el contacto.', nombre: 'Guía «Cuánto cuesta construir tu casa en {ciudad}»', precio: 'Gratis', incluye: 'PDF o calculadora con rangos por m², trámites en orden y checklist antes de empezar.' },
  { clave: 'entrada', titulo: 'Entrada', ayuda: 'Primer pago pequeño, fácil de decir que sí.', nombre: 'Visita y diagnóstico', precio: '$1,500 MXN (se descuenta si contrata)', incluye: 'Visita al terreno u obra, revisión de uso de suelo y un reporte de una página con viabilidad, rango de costo y siguientes pasos.' },
  { clave: 'nucleo', titulo: 'Oferta principal', ayuda: 'Lo que más vendes. Tu negocio.', nombre: 'Proyecto arquitectónico y ejecutivo', precio: 'Desde $___ MXN por m²', incluye: 'Anteproyecto con 2 rondas de cambios, renders, planos ejecutivos, cálculo estructural, presupuesto por partidas y gestión de licencia.' },
  { clave: 'premium', titulo: 'Premium', ayuda: 'Más valor, más precio. Para quien quiere que te encargues de todo.', nombre: 'Construcción llave en mano', precio: 'Según presupuesto', incluye: 'Construcción completa con un solo responsable, pagos contra avance, reporte semanal con fotos y entrega con garantía por escrito.' },
  { clave: 'continuidad', titulo: 'Continuidad', ayuda: 'Lo que sigue después: que vuelva o te recomiende.', nombre: 'Mantenimiento y ampliaciones', precio: 'Por servicio', incluye: 'Revisión anual, ampliaciones futuras y beneficio por cada cliente que recomiende.' }
];

/* Definición del cuestionario. tipo: texto | area | numero | chips (una) | multi (varias) | escalera */
SC.PASOS = [
  {
    id: 'despacho', titulo: 'Tu despacho', intro: 'Lo básico. Si algo no aplica, déjalo en blanco.',
    campos: [
      { id: 'despacho', tipo: 'texto', label: 'Nombre del despacho o tu nombre profesional', ph: 'Ej. Estudio Ramírez Arquitectos', req: true },
      { id: 'persona', tipo: 'texto', label: 'Tu nombre (como firmas)', ph: 'Ej. Arq. Ana Ramírez' },
      { id: 'ciudad', tipo: 'texto', label: 'Ciudad o región donde trabajas', ph: 'Ej. Querétaro y alrededores', req: true },
      { id: 'especialidad', tipo: 'multi', label: 'Especialidad', ayuda: 'Marca todas las que haces.', opciones: SC.ESPECIALIDADES, otro: true },
      { id: 'anios', tipo: 'texto', label: 'Años de experiencia y obras hechas', ayuda: 'Solo lo real. Lo que no pongas, Claude no lo inventa.', ph: 'Ej. 8 años, 35 casas entregadas', opc: true },
      { id: 'diferenciador', tipo: 'area', label: '¿Qué te hace diferente?', ayuda: '¿Por qué te escogen a ti y no a otro? Piensa en lo que te dicen tus clientes.', ph: 'Ej. Entrego presupuesto por partidas antes de empezar y reporte semanal con fotos. Nunca nos hemos pasado más de 5 % del presupuesto.' },
      { id: 'whatsapp', tipo: 'texto', label: 'WhatsApp del despacho', ayuda: 'Con lada de país, solo números. Se usa para los botones de tu landing.', ph: 'Ej. 524421234567', opc: true },
      { id: 'redes', tipo: 'texto', label: 'Instagram / Facebook / web', ph: 'Ej. @estudioramirez · estudioramirez.mx', opc: true },
      { id: 'tono', tipo: 'chips', label: 'Tono de tu marca', opciones: ['Cercano y claro', 'Premium y sobrio', 'Técnico y preciso', 'Cálido y familiar', 'Moderno y directo'] }
    ]
  },
  {
    id: 'cliente', titulo: 'Tu cliente ideal', intro: 'A quién le quieres vender. Mientras más concreto, mejor te sale todo lo demás.',
    campos: [
      { id: 'cliente', tipo: 'area', label: 'Describe a tu cliente ideal', ayuda: 'Quién es, edad aproximada, a qué se dedica, qué tiene (terreno, casa vieja, local).', ph: 'Ej. Parejas de 30 a 45 años, profesionistas, que ya tienen terreno en fraccionamiento y quieren construir su primera casa propia.', req: true },
      { id: 'ticket', tipo: 'texto', label: 'Presupuesto típico de tu cliente', ph: 'Ej. Obra de 2.5 a 5 millones MXN', opc: true },
      { id: 'dolores', tipo: 'multi', label: '¿Qué le preocupa o le duele?', opciones: SC.DOLORES, otro: true },
      { id: 'deseos', tipo: 'multi', label: '¿Qué quiere lograr?', opciones: SC.DESEOS, otro: true },
      { id: 'objeciones', tipo: 'multi', label: 'Objeciones que más escuchas', ayuda: 'Te preparo la respuesta de cada una.', opciones: Object.keys(SC.OBJECIONES), otro: true },
      { id: 'donde', tipo: 'multi', label: '¿Dónde está tu cliente?', opciones: ['Facebook', 'Instagram', 'TikTok', 'Google (busca «arquitecto en…»)', 'Recomendaciones', 'Inmobiliarias y fraccionamientos', 'Grupos de WhatsApp / colonias', 'LinkedIn'], otro: true }
    ]
  },
  {
    id: 'escalera', titulo: 'Tu escalera de valor', intro: 'Tus servicios de menor a mayor. Cada escalón lleva al siguiente. Ya te dejé una propuesta: cámbiala a tu medida.',
    campos: [ { id: 'escalera', tipo: 'escalera' } ]
  },
  {
    id: 'venta', titulo: 'Tu proceso de venta', intro: 'Cómo pasa alguien de «me interesa» a «firmo». Con esto armo tus etapas y guiones de WhatsApp.',
    campos: [
      { id: 'entrada_leads', tipo: 'multi', label: '¿Por dónde te llegan los prospectos?', opciones: ['WhatsApp', 'Mensajes de Facebook / Instagram', 'Llamadas', 'Formulario de la web', 'Recomendación', 'Visita al despacho'], otro: true },
      { id: 'respuesta', tipo: 'chips', label: '¿En cuánto tiempo contestas hoy?', opciones: ['Menos de 5 minutos', 'Menos de 1 hora', 'El mismo día', 'Al día siguiente o más'] },
      { id: 'calificar', tipo: 'area', label: 'Preguntas que haces para saber si es buen cliente', ayuda: 'Si no tienes, deja en blanco y te propongo.', ph: 'Ej. ¿Ya tienes terreno? ¿Dónde? ¿Cuántos m²? ¿Qué presupuesto tienes pensado? ¿Para cuándo quieres empezar?', opc: true },
      { id: 'cita', tipo: 'chips', label: 'Primera reunión', opciones: ['Visita al terreno / obra', 'Reunión en el despacho', 'Videollamada', 'Llamada'] },
      { id: 'anticipo', tipo: 'texto', label: 'Anticipo y forma de pago', ph: 'Ej. 50 % de anticipo del proyecto, 50 % a la entrega; obra contra avance', opc: true },
      { id: 'garantia', tipo: 'area', label: 'Garantía o compromiso que das', ayuda: 'Solo lo que de verdad cumples.', ph: 'Ej. Si el presupuesto final se pasa más de 5 % por causas nuestras, lo absorbemos.', opc: true },
      { id: 'meta', tipo: 'numero', label: 'Meta de ingresos al mes (MXN)', ph: 'Ej. 150000', opc: true },
      { id: 'ticket_nucleo', tipo: 'numero', label: 'Cuánto te deja en promedio un proyecto de tu oferta principal (MXN)', ph: 'Ej. 60000', opc: true },
      { id: 'cierre', tipo: 'numero', label: '¿De cada 10 propuestas, cuántas cierras?', ph: 'Ej. 3', opc: true }
    ]
  },
  {
    id: 'contenido', titulo: 'Tu contenido', intro: 'Qué vas a publicar y con qué frecuencia. Te armo 30 días.',
    campos: [
      { id: 'pilares', tipo: 'multi', label: 'Temas que quieres tocar', opciones: Object.values(SC.PILARES) },
      { id: 'frecuencia', tipo: 'chips', label: 'Publicaciones por semana', opciones: ['3', '5', '7'] },
      { id: 'formatos', tipo: 'multi', label: 'Formatos que puedes hacer', opciones: SC.FORMATOS },
      { id: 'proyectos', tipo: 'area', label: 'Proyectos que puedes mostrar', ayuda: 'Nombres cortos. Solo los que tengas permiso de enseñar.', ph: 'Ej. Casa Los Encinos, remodelación cocina Juriquilla, local café Centro', opc: true },
      { id: 'testimonios', tipo: 'chips', label: '¿Tienes testimonios de clientes?', opciones: ['Sí, en video', 'Sí, por escrito o capturas', 'Todavía no'] },
      { id: 'cara', tipo: 'chips', label: '¿Te animas a salir a cámara?', opciones: ['Sí', 'Solo voz', 'Prefiero no'] }
    ]
  },
  {
    id: 'landing', titulo: 'Tu landing y tus anuncios', intro: 'La página donde llegan tus prospectos y los anuncios que los llevan ahí.',
    campos: [
      { id: 'objetivo_landing', tipo: 'chips', label: '¿Qué quieres que haga la persona en tu landing?', opciones: ['Escribirme por WhatsApp', 'Agendar la visita de diagnóstico', 'Descargar mi imán gratis', 'Llenar un formulario'] },
      { id: 'promesa', tipo: 'area', label: 'Tu promesa principal en una frase', ayuda: 'Si no la tienes, deja en blanco y te propongo una.', ph: 'Ej. Tu casa terminada con el presupuesto que acordamos, sin sorpresas.', opc: true },
      { id: 'pixel', tipo: 'texto', label: 'ID de tu píxel de Meta', ayuda: 'Es un número público (no es contraseña). Si no lo tienes, déjalo vacío.', ph: 'Ej. 1234567890123456', opc: true },
      { id: 'presupuesto_ads', tipo: 'numero', label: 'Presupuesto para anuncios al mes (MXN)', ph: 'Ej. 3000', opc: true },
      { id: 'zona_ads', tipo: 'texto', label: 'Zona para tus anuncios', ph: 'Ej. Querétaro + 25 km, Corregidora, El Marqués', opc: true }
    ]
  },
  {
    id: 'imagen', titulo: 'Tu estilo visual', intro: 'Para tus prompts de imagen y para que todo se vea de tu marca.',
    campos: [
      { id: 'estilo', tipo: 'multi', label: 'Estilo arquitectónico', opciones: ['Contemporáneo mexicano', 'Minimalista', 'Industrial', 'Colonial / tradicional', 'Mediterráneo', 'Moderno tropical', 'Brutalista', 'Rústico contemporáneo'], otro: true },
      { id: 'materiales', tipo: 'multi', label: 'Materiales que te representan', opciones: ['Concreto aparente', 'Piedra de la región', 'Madera', 'Tabique aparente', 'Cantera', 'Acero', 'Vidrio', 'Barro / terracota', 'Chukum / estuco'], otro: true },
      { id: 'colores', tipo: 'texto', label: 'Colores de tu marca', ph: 'Ej. #1F3A2E verde bosque y #D9C7A7 arena', opc: true },
      { id: 'tipografia', tipo: 'chips', label: 'Tipo de letra que te gusta', opciones: ['Elegante (serif)', 'Moderna (sin serif)', 'Técnica (mono)', 'Me da igual'] }
    ]
  }
];

/* Ejemplo ficticio para ver cómo queda. */
SC.EJEMPLO = {
  despacho: 'Estudio Ejemplo Arquitectos', persona: 'Arq. Laura Ejemplo', ciudad: 'Querétaro y zona metropolitana',
  especialidad: ['Casa habitación (diseño)', 'Construcción llave en mano', 'Remodelación y ampliación'],
  anios: '9 años, 28 casas entregadas',
  diferenciador: 'Presupuesto por partidas antes de empezar y reporte semanal con fotos. Diseñamos con orientación y materiales de la región para casas frescas.',
  whatsapp: '524420000000', redes: '@estudioejemplo', tono: 'Cercano y claro',
  cliente: 'Parejas de 30 a 45 años, profesionistas, con terreno en fraccionamiento, que quieren construir su primera casa propia.',
  ticket: 'Obra de 2.5 a 5 millones MXN',
  dolores: ['Miedo a que el presupuesto se dispare', 'Constructores que no cumplen o desaparecen', 'No sabe por dónde empezar'],
  deseos: ['Saber el costo real antes de empezar', 'Que alguien se encargue de todo', 'Construir por etapas según su dinero'],
  objeciones: ['Está muy caro', 'Mi albañil lo hace más barato', 'No confío / ya me fue mal', 'Lo voy a pensar'],
  donde: ['Facebook', 'Instagram', 'Recomendaciones'],
  escalera: null,
  entrada_leads: ['WhatsApp', 'Mensajes de Facebook / Instagram', 'Recomendación'],
  respuesta: 'El mismo día', calificar: '', cita: 'Visita al terreno / obra',
  anticipo: '50 % de anticipo del proyecto y 50 % a la entrega; obra con pagos contra avance',
  garantia: 'Si el presupuesto final se pasa más de 5 % por causas nuestras, lo absorbemos.',
  meta: '150000', ticket_nucleo: '60000', cierre: '3',
  pilares: [SC.PILARES.educar, SC.PILARES.obra, SC.PILARES.proceso, SC.PILARES.confianza, SC.PILARES.oferta],
  frecuencia: '5', formatos: ['Reel', 'Carrusel', 'Historia'],
  proyectos: 'Casa Encinos, Casa Mirador, remodelación cocina Centro', testimonios: 'Sí, por escrito o capturas', cara: 'Sí',
  objetivo_landing: 'Agendar la visita de diagnóstico', promesa: '', pixel: '', presupuesto_ads: '3000', zona_ads: 'Querétaro + 25 km',
  estilo: ['Contemporáneo mexicano', 'Minimalista'], materiales: ['Concreto aparente', 'Piedra de la región', 'Madera'],
  colores: '#1F3A2E verde bosque y #D9C7A7 arena', tipografia: 'Elegante (serif)'
};
