export type SectorId =
  | "restaurante"
  | "peluqueria"
  | "clinica"
  | "taller"
  | "comercio"
  | "reformas"
  | "otro";

export type SizeId = "autonomo" | "micro" | "pyme";

export type AreaId =
  | "google"
  | "reputacion"
  | "web"
  | "redes"
  | "competencia"
  | "captacion"
  | "ia";

export type Horizon = "30" | "60" | "90";
export type TaskLevel = "tu" | "ayuda" | "confia";
export type LeadStatus = "nuevo" | "presupuesto" | "reserva" | "recurrente" | "perdido";
export type LeadChannel = "whatsapp" | "formulario" | "instagram" | "llamada" | "reserva";

export type Profile = {
  name: string;
  city: string;
  sector: SectorId;
  size: SizeId;
  rating: number;
  reviews: number;
  replyRate: number;
  photos: number;
  hoursComplete: boolean;
  servicesListed: boolean;
  hasWebsite: boolean;
  mobileSeconds: number;
  https: boolean;
  hasWhatsapp: boolean;
  hasBooking: boolean;
  daysSincePost: number;
  socialActive: boolean;
  competitorsStrong: number;
};

export type Finding = {
  area: AreaId;
  score: number;
  headline: string;
  detail: string;
};

export type Priority = {
  area: AreaId;
  title: string;
  why: string;
  today: string;
  expect: string;
};

export type PlanTask = {
  id: string;
  horizon: Horizon;
  weekLabel: string;
  title: string;
  why: string;
  steps: string[];
  help: string;
  service: string;
  area: AreaId;
  done: boolean;
};

export type Lead = {
  id: string;
  name: string;
  channel: LeadChannel;
  note: string;
  contact: string;
  reply: string;
  status: LeadStatus;
  createdAt: string;
};

export type ReviewItem = {
  id: string;
  author: string;
  stars: number;
  text: string;
  replied: boolean;
  suggestedReply: string;
  daysAgo: number;
};

export type PostMedia = { id: string; kind: "image" | "video"; name: string };

export type PostComment = {
  id: string;
  postId: string;
  author: string;
  kind: "comentario" | "resena";
  text: string;
  reply: string;
  replied: boolean;
};

export function commentReply(
  comment: { author: string; kind: PostComment["kind"]; text: string },
  business: { name: string; city: string },
) {
  const person = comment.author.split(" ")[0];
  if (comment.kind === "resena") {
    return `Gracias, ${person}. Nos alegra leerlo. En ${business.name} seguimos en ${business.city}, y si vuelves aquí estamos.`;
  }
  return `Hola ${person}. Gracias por escribir bajo la publicación. Soy de ${business.name}, en ${business.city}. ${comment.text.trim()} Te respondemos por aquí.`;
}

export type CalendarKind = "contenido" | "resena" | "seguimiento";

export type CalendarEvent = {
  id: string;
  date: string;
  title: string;
  kind: CalendarKind;
  note: string;
  postId: string | null;
};

export type PostIdea = {
  id: string;
  when: string;
  channel: string;
  format: string;
  title: string;
  copy: string;
  photoHint: string;
  approved: boolean;
  media: PostMedia[];
};

export const NETWORKS = ["Instagram", "Facebook", "Google", "TikTok", "LinkedIn", "WhatsApp", "YouTube"] as const;

export type NetworkId = (typeof NETWORKS)[number];

export const NETWORK_COLOR: Record<NetworkId, string> = {
  Instagram: "#C13584",
  Facebook: "#1877F2",
  Google: "#E37400",
  TikTok: "#111111",
  LinkedIn: "#0A66C2",
  WhatsApp: "#128C7E",
  YouTube: "#CC0000",
};

export function publishHref(network: NetworkId, text: string) {
  const encoded = encodeURIComponent(text);
  if (network === "WhatsApp") return { href: `https://wa.me/?text=${encoded}`, label: "Abrir WhatsApp para publicar" };
  if (network === "Facebook") return { href: "https://www.facebook.com/", label: "Abrir Facebook para publicar" };
  if (network === "Instagram") return { href: "https://www.instagram.com/", label: "Abrir Instagram para publicar" };
  if (network === "Google") return { href: "https://business.google.com/", label: "Abrir Google para publicar" };
  if (network === "TikTok") return { href: "https://www.tiktok.com/upload", label: "Abrir TikTok para publicar" };
  if (network === "LinkedIn") return { href: "https://www.linkedin.com/", label: "Abrir LinkedIn para publicar" };
  return { href: "https://studio.youtube.com/", label: "Abrir YouTube para publicar" };
}

export function networkId(channel: string): NetworkId | null {
  const value = channel.trim().toLowerCase();
  if (value.includes("insta")) return "Instagram";
  if (value.includes("face") || value.includes("meta")) return "Facebook";
  if (value.includes("tik")) return "TikTok";
  if (value.includes("link")) return "LinkedIn";
  if (value.includes("you")) return "YouTube";
  if (value.includes("whats")) return "WhatsApp";
  if (value.includes("google")) return "Google";
  return null;
}

export function adaptCopy(
  post: { title: string; copy: string },
  target: NetworkId,
  business: { name: string; city: string },
) {
  const text = post.copy.replace(/[ \t]+\n/g, "\n").trim();
  const flat = text.replace(/\s+/g, " ");
  const short = flat.length > 220 ? `${flat.slice(0, 217).trim()}…` : flat;
  const place = `${business.name}, ${business.city}`;
  if (target === "Instagram") return { format: "Pie de foto", title: post.title, copy: `${text}\n\n${business.name} · ${business.city}` };
  if (target === "Facebook") return { format: "Publicación", title: post.title, copy: `${text}\n\nSi te encaja, escríbenos. Estamos en ${business.city}.` };
  if (target === "Google") return { format: "Novedad en la ficha", title: post.title, copy: `${short}\n\n${place}.` };
  if (target === "TikTok") return { format: "Guion de 15 s", title: post.title, copy: `Se ve: ${post.title}.\n\nSe dice: ${short}\n\nCierre: ${place}.` };
  if (target === "LinkedIn") return { format: "Nota breve", title: post.title, copy: `${place}.\n\n${text}` };
  if (target === "WhatsApp") return { format: "Mensaje", title: post.title, copy: `Hola, soy de ${business.name}. ${short}` };
  return { format: "Descripción corta", title: post.title, copy: `${post.title}\n\n${text}\n\n${place}` };
}

export type WebSource = { title: string; url: string; note: string };

export type WebEvidence = { field: string; label: string; url: string };

export type GoogleReview = { author: string; stars: number | null; text: string; url: string };

export type SocialHit = { network: string; url: string; note: string };

export type AiHit = { name: string; status: "visto" | "no-consta" | "no-probado"; detail: string; url: string | null };

export type WebDossier = {
  key: string;
  found: boolean;
  summary: string;
  sources: WebSource[];
  evidence: WebEvidence[];
  reviewsUrl: string | null;
  googleReviews: GoogleReview[];
  socials: SocialHit[];
  ai: AiHit[];
  searchedAt: string;
};

export function dossierKey(name: string, city: string) {
  return `${name.trim().toLowerCase()}|${city.trim().toLowerCase()}`;
}

export function sourceLabel(source: WebSource) {
  if (!/^https?:\/\//i.test(source.title)) return source.title;
  try {
    return new URL(source.url).hostname.replace(/^www\./, "");
  } catch {
    return source.title;
  }
}

export type LookupSignals = {
  sector: SectorId | null;
  rating: number | null;
  reviews: number | null;
  replyRate: number | null;
  photos: number | null;
  hoursComplete: boolean | null;
  servicesListed: boolean | null;
  hasWebsite: boolean | null;
  https: boolean | null;
  hasWhatsapp: boolean | null;
  hasBooking: boolean | null;
  socialActive: boolean | null;
  daysSincePost: number | null;
  competitorsStrong: number | null;
};

export function applySignals(profile: Profile, signals: LookupSignals): Profile {
  const next = { ...profile };
  if (signals.sector) next.sector = signals.sector;
  if (signals.rating !== null) next.rating = Math.round(signals.rating * 10) / 10;
  if (signals.reviews !== null) next.reviews = signals.reviews;
  if (signals.replyRate !== null) next.replyRate = signals.replyRate;
  if (signals.photos !== null) next.photos = signals.photos;
  if (signals.hoursComplete !== null) next.hoursComplete = signals.hoursComplete;
  if (signals.servicesListed !== null) next.servicesListed = signals.servicesListed;
  if (signals.hasWebsite !== null) next.hasWebsite = signals.hasWebsite;
  if (signals.https !== null) next.https = signals.https;
  if (signals.hasWhatsapp !== null) next.hasWhatsapp = signals.hasWhatsapp;
  if (signals.hasBooking !== null) next.hasBooking = signals.hasBooking;
  if (signals.socialActive !== null) next.socialActive = signals.socialActive;
  if (signals.daysSincePost !== null) next.daysSincePost = signals.daysSincePost;
  if (signals.competitorsStrong !== null) next.competitorsStrong = signals.competitorsStrong;
  return next;
}

export type Report = {
  scores: Record<AreaId, number>;
  total: number;
  findings: Finding[];
  priorities: Priority[];
  band: { label: string; line: string };
};

export const AREAS: { id: AreaId; label: string; question: string; short: string }[] = [
  { id: "google", label: "Google y mapas", question: "¿La ficha convence en diez segundos?", short: "Ficha" },
  { id: "reputacion", label: "Reputación", question: "¿Las reseñas trabajan a tu favor?", short: "Reseñas" },
  { id: "web", label: "Web", question: "¿La página pide el contacto a tiempo?", short: "Web" },
  { id: "redes", label: "Redes", question: "¿Se nota que el negocio sigue vivo?", short: "Redes" },
  { id: "competencia", label: "Zona", question: "¿Te eligen frente a los de al lado?", short: "Zona" },
  { id: "captacion", label: "Captación", question: "¿Es fácil escribirte ahora?", short: "Contacto" },
  { id: "ia", label: "Búsquedas con IA", question: "¿Tus datos se pueden repetir bien?", short: "IA" },
];

export const SECTORS: { id: SectorId; label: string }[] = [
  { id: "restaurante", label: "Restaurante o bar" },
  { id: "peluqueria", label: "Peluquería o estética" },
  { id: "clinica", label: "Clínica o salud" },
  { id: "taller", label: "Taller o servicio técnico" },
  { id: "comercio", label: "Comercio de barrio" },
  { id: "reformas", label: "Reformas u oficios" },
  { id: "otro", label: "Otro negocio local" },
];

export const SIZES: { id: SizeId; label: string; hint: string }[] = [
  { id: "autonomo", label: "Autónomo", hint: "Lo llevas tú" },
  { id: "micro", label: "Microempresa", hint: "Sois dos o tres" },
  { id: "pyme", label: "Pyme", hint: "Hay equipo" },
];

export const LEAD_STATUS: { id: LeadStatus; label: string }[] = [
  { id: "nuevo", label: "Nuevo" },
  { id: "presupuesto", label: "Presupuesto" },
  { id: "reserva", label: "Reserva" },
  { id: "recurrente", label: "Recurrente" },
  { id: "perdido", label: "Perdida" },
];

export const LEAD_CHANNELS: { id: LeadChannel; label: string }[] = [
  { id: "whatsapp", label: "WhatsApp" },
  { id: "formulario", label: "Formulario" },
  { id: "instagram", label: "Instagram" },
  { id: "llamada", label: "Llamada" },
  { id: "reserva", label: "Reserva" },
];

type Voice = {
  keyword: string;
  praise: string;
  complaint: string;
  offer: string;
  reel: string;
  faq: string;
  leadNotes: string[];
};

const VOICE: Record<SectorId, Voice> = {
  restaurante: {
    keyword: "restaurante",
    praise: "Comimos bien y nos trataron con calma, sin darnos prisa.",
    complaint: "Tardaron en tomar nota y nadie avisó de la espera.",
    offer: "la carta y el ambiente",
    reel: "el pase del plato, de la cocina a la mesa, en quince segundos",
    faq: "¿Hace falta reservar el viernes?",
    leadNotes: [
      "Quiere mesa para cuatro el viernes",
      "Pregunta por menú para un cumpleaños",
      "Llamada perdida a la hora de comer",
      "Confirma reserva de mediodía",
    ],
  },
  peluqueria: {
    keyword: "peluquería",
    praise: "Salí con el corte que había pedido y me explicaron cómo cuidarlo.",
    complaint: "Esperé veinte minutos y no avisaron.",
    offer: "el corte, el color y el trato",
    reel: "un antes y después del oficio, sin mostrar la cara si la persona no quiere",
    faq: "¿Hay hueco entre semana a última hora?",
    leadNotes: [
      "Pregunta si hay hueco el sábado por la mañana",
      "Pide precio orientativo de color",
      "Llamada perdida sin devolver",
      "Reserva confirmada para el jueves",
    ],
  },
  clinica: {
    keyword: "clínica",
    praise: "Me explicaron el tratamiento con calma y sin empujarme a decidir.",
    complaint: "La sala de espera iba con retraso y no hubo aviso.",
    offer: "el criterio del equipo y los tratamientos",
    reel: "cómo es la primera visita, en voz del equipo, sin pacientes reconocibles",
    faq: "¿La primera visita tiene coste?",
    leadNotes: [
      "Pregunta por primera visita esta semana",
      "Pide orientación antes de pedir cita",
      "Llamada perdida de la mañana",
      "Cita confirmada",
    ],
  },
  taller: {
    keyword: "taller",
    praise: "Me dijeron el plazo de verdad y el coche salió cuando tocaba.",
    complaint: "El presupuesto tardó dos días y tuve que insistir.",
    offer: "el plazo y la claridad del presupuesto",
    reel: "una reparación contada en tres pasos, con las manos y la pieza",
    faq: "¿Da tiempo a dejarlo por la mañana y recogerlo el mismo día?",
    leadNotes: [
      "Pregunta si revisan frenos esta semana",
      "Pide presupuesto de una avería",
      "Llamada perdida",
      "Cita de recogida confirmada",
    ],
  },
  comercio: {
    keyword: "tienda",
    praise: "Encontré lo que buscaba y me aconsejaron sin presionar.",
    complaint: "Fui por un producto anunciado y no quedaba, ni lo decían.",
    offer: "el producto y el consejo",
    reel: "cómo llega un pedido y cómo lo preparáis en el mostrador",
    faq: "¿Puedo encargarlo y recogerlo mañana?",
    leadNotes: [
      "Pregunta si queda talla",
      "Pide que le aparten un pedido",
      "Llamada perdida",
      "Encargo confirmado",
    ],
  },
  reformas: {
    keyword: "reformas",
    praise: "Cumplieron el plazo y dejaron la casa limpia al terminar.",
    complaint: "Pedí presupuesto y tardaron más de una semana en contestar.",
    offer: "el antes, el después y el plazo",
    reel: "un detalle de obra de veinte segundos, sin prometer milagros",
    faq: "¿Hacéis visita sin compromiso en la zona?",
    leadNotes: [
      "Pide visita para un baño",
      "Pregunta por plazo de una cocina",
      "Llamada perdida",
      "Visita concertada el martes",
    ],
  },
  otro: {
    keyword: "negocio local",
    praise: "Me atendieron con claridad y supe qué esperar.",
    complaint: "Tuve que buscar demasiado para saber cómo contactar.",
    offer: "lo que mejor hacéis",
    reel: "el oficio en un gesto concreto, sin texto genérico encima",
    faq: "¿Cómo se reserva o se pide cita?",
    leadNotes: [
      "Pregunta por disponibilidad",
      "Pide un precio orientativo",
      "Llamada perdida",
      "Cita confirmada",
    ],
  },
};

export const EXAMPLE: Profile = {
  name: "Peluquería Luna",
  city: "Getafe",
  sector: "peluqueria",
  size: "micro",
  rating: 4.6,
  reviews: 27,
  replyRate: 30,
  photos: 4,
  hoursComplete: false,
  servicesListed: false,
  hasWebsite: true,
  mobileSeconds: 5.2,
  https: true,
  hasWhatsapp: false,
  hasBooking: false,
  daysSincePost: 23,
  socialActive: true,
  competitorsStrong: 3,
};

export const BLANK: Profile = {
  name: "",
  city: "",
  sector: "peluqueria",
  size: "autonomo",
  rating: 4.4,
  reviews: 18,
  replyRate: 40,
  photos: 4,
  hoursComplete: false,
  servicesListed: false,
  hasWebsite: false,
  mobileSeconds: 4.5,
  https: true,
  hasWhatsapp: false,
  hasBooking: false,
  daysSincePost: 18,
  socialActive: true,
  competitorsStrong: 2,
};

const IMPACT: Record<AreaId, number> = {
  captacion: 1.25,
  reputacion: 1.15,
  google: 1.12,
  web: 1,
  redes: 0.92,
  competencia: 0.86,
  ia: 0.72,
};

function clamp(n: number) {
  return Math.max(0, Math.min(100, Math.round(n)));
}

export function sectorLabel(id: SectorId) {
  return SECTORS.find((s) => s.id === id)?.label ?? "Negocio local";
}

export function voiceOf(id: SectorId) {
  return VOICE[id];
}

export function effectiveProfile(profile: Profile, extraReviews: number): Profile {
  return { ...profile, reviews: profile.reviews + Math.max(0, extraReviews) };
}

export function bandOf(score: number) {
  if (score >= 80) {
    return {
      label: "Te eligen",
      line: "La presencia ya acompaña al oficio. Toca sostenerla y medir qué contacto se convierte.",
    };
  }
  if (score >= 60) {
    return {
      label: "En camino",
      line: "Ya se te puede encontrar. Faltan dos o tres gestos para que te elijan con más facilidad.",
    };
  }
  if (score >= 40) {
    return {
      label: "A medias",
      line: "El negocio funciona, pero internet todavía no cuenta la historia completa.",
    };
  }
  return {
    label: "Frágil",
    line: "Quien no te conoce depende de la suerte para llegar. Conviene ordenar la ficha esta semana.",
  };
}

export function sizeLine(size: SizeId) {
  if (size === "autonomo") {
    return "El plan está pensado para hacerlo tú, en ratos cortos. La ayuda existe, sin ser obligatoria.";
  }
  if (size === "micro") {
    return "Está repartido para que no recaiga todo en la misma persona.";
  }
  return "Hay tareas que el equipo puede turnar. Conviene nombrar a quien aprueba antes de publicar.";
}

function scoreGoogle(p: Profile) {
  const photo = p.photos >= 15 ? 100 : p.photos >= 10 ? 86 : p.photos >= 6 ? 66 : p.photos >= 3 ? 42 : p.photos >= 1 ? 22 : 8;
  const hours = p.hoursComplete ? 100 : 22;
  const services = p.servicesListed ? 100 : 24;
  return clamp(photo * 0.42 + hours * 0.28 + services * 0.2 + 78 * 0.1);
}

function scoreRep(p: Profile) {
  const rating =
    p.rating >= 4.8 ? 100 : p.rating >= 4.5 ? 86 : p.rating >= 4.2 ? 72 : p.rating >= 3.8 ? 52 : p.rating >= 3.2 ? 34 : 18;
  const vol = p.reviews >= 150 ? 100 : p.reviews >= 80 ? 88 : p.reviews >= 40 ? 70 : p.reviews >= 20 ? 50 : p.reviews >= 8 ? 32 : 14;
  return clamp(rating * 0.42 + vol * 0.28 + p.replyRate * 0.3);
}

function scoreWeb(p: Profile) {
  if (!p.hasWebsite) return 35;
  const speed =
    p.mobileSeconds <= 2.2 ? 100 : p.mobileSeconds <= 3 ? 84 : p.mobileSeconds <= 4 ? 68 : p.mobileSeconds <= 5.5 ? 46 : p.mobileSeconds <= 8 ? 28 : 14;
  const secure = p.https ? 100 : 28;
  const cta = p.hasWhatsapp ? 100 : 36;
  return clamp(speed * 0.5 + secure * 0.2 + cta * 0.3);
}

function scoreSocial(p: Profile) {
  if (!p.socialActive) return 22;
  if (p.daysSincePost <= 2) return 96;
  if (p.daysSincePost <= 7) return 80;
  if (p.daysSincePost <= 14) return 58;
  if (p.daysSincePost <= 21) return 40;
  if (p.daysSincePost <= 35) return 24;
  return 12;
}

function scoreComp(p: Profile) {
  return [88, 74, 60, 46, 32, 18][Math.max(0, Math.min(5, p.competitorsStrong))] ?? 46;
}

function scoreCap(p: Profile) {
  let s = 18;
  if (p.hasWhatsapp) s += 40;
  if (p.hasBooking) s += 24;
  if (p.hasWebsite) s += 12;
  if (p.replyRate >= 70) s += 8;
  return clamp(s);
}

function scoreAi(p: Profile) {
  let s = 22;
  if (p.hoursComplete) s += 16;
  if (p.servicesListed) s += 16;
  if (p.photos >= 8) s += 12;
  if (p.reviews >= 30) s += 14;
  if (p.hasWebsite && p.https) s += 12;
  if (p.rating >= 4.3) s += 8;
  return clamp(s);
}

function findingGoogle(p: Profile, score: number): Finding {
  const gaps: string[] = [];
  if (p.photos < 10) gaps.push(`hay ${p.photos} fotos y conviene llegar a 10, reales y recientes`);
  if (!p.hoursComplete) gaps.push("el horario no está cerrado, sábado incluido");
  if (!p.servicesListed) gaps.push("los servicios no tienen el nombre que usaría un cliente");
  return {
    area: "google",
    score,
    headline: gaps.length
      ? `La ficha de ${p.city} todavía no cuenta el negocio entero.`
      : `La ficha de ${p.city} ya se puede leer con tranquilidad.`,
    detail: gaps.length
      ? `Quien te busca en el mapa decide en segundos. Ahora mismo ${gaps.join("; ")}.`
      : "Fotos, horario y servicios están en su sitio. El trabajo pasa a ser mantenerlo, no reconstruirlo.",
  };
}

function findingRep(p: Profile, score: number): Finding {
  const unanswered = clamp(100 - p.replyRate);
  return {
    area: "reputacion",
    score,
    headline:
      p.replyRate < 60
        ? `Tienes ${p.rating.toFixed(1)} y ${p.reviews} reseñas, pero se responde poco.`
        : `La valoración es ${p.rating.toFixed(1)} con ${p.reviews} reseñas.`,
    detail:
      p.reviews < 40
        ? `En ${p.city} el volumen aún es corto. Un circuito respetuoso, después de cada servicio, suma más que una campaña puntual. Sin responder queda cerca del ${unanswered}%.`
        : `Hay base. Responder, también las buenas, es lo que sostiene la confianza. La respuesta cubre el ${p.replyRate}%.`,
  };
}

function findingWeb(p: Profile, score: number): Finding {
  if (!p.hasWebsite) {
    return {
      area: "web",
      score,
      headline: "No hay web.",
      detail: `No siempre hace falta una grande. En ${p.city} suele bastar una página corta: qué hacéis, dónde estáis, un precio orientativo y un botón de WhatsApp. Si la hay, tiene que pedir el contacto en la primera pantalla. Sin página, la ficha carga con todo el peso.`,
    };
  }
  const slow = p.mobileSeconds > 4;
  return {
    area: "web",
    score,
    headline: slow
      ? `La web tarda ${p.mobileSeconds.toFixed(1)} s en el móvil.`
      : `La web responde en ${p.mobileSeconds.toFixed(1)} s.`,
    detail: [
      slow ? "Esa espera se lleva contactos que ya habían decidido mirarte." : "La velocidad no es el problema principal.",
      p.https ? "La conexión es segura." : "Sin HTTPS el navegador avisa, y eso resta confianza.",
      p.hasWhatsapp ? "El WhatsApp ya está a mano." : "Falta un WhatsApp visible en la primera pantalla.",
    ].join(" "),
  };
}

function findingSocial(p: Profile, score: number): Finding {
  if (!p.socialActive) {
    return {
      area: "redes",
      score,
      headline: "Las redes no están activas, y puede ser una decisión.",
      detail: "No hace falta publicar cada día. Sí hace falta que, si el perfil existe, no parezca un local cerrado. Un canal vivo vale más que tres abandonados.",
    };
  }
  if (p.daysSincePost > 14) {
    return {
      area: "redes",
      score,
      headline: `Llevas ${p.daysSincePost} días sin publicar.`,
      detail: "Ese silencio se lee como ausencia. Dos piezas a la semana, con una forma clara de escribir o llamar, suelen bastar en un negocio de barrio.",
    };
  }
  return {
    area: "redes",
    score,
    headline: "Las redes tienen pulso reciente.",
    detail: "El siguiente salto no es publicar más: es que cada pieza pida algo concreto, una reserva, una llamada o una pregunta.",
  };
}

function findingComp(p: Profile, score: number): Finding {
  return {
    area: "competencia",
    score,
    headline:
      p.competitorsStrong >= 3
        ? `${p.competitorsStrong} negocios parecidos de ${p.city} se ven más fuertes en reseñas.`
        : p.competitorsStrong === 0
          ? "En la zona no partes por detrás."
          : "La zona se puede trabajar. No estás fuera de la comparación.",
    detail: "No se trata de imitar. Se trata de no regalar la comparación: fotos, respuesta y una forma clara de contactar.",
  };
}

function findingCap(p: Profile, score: number): Finding {
  const missing: string[] = [];
  if (!p.hasWhatsapp) missing.push("no hay WhatsApp visible");
  if (!p.hasBooking) missing.push("no hay una forma clara de reservar o pedir hora");
  if (!p.hasWebsite) missing.push("no hay una página donde dejar el contexto");
  return {
    area: "captacion",
    score,
    headline: missing.length ? "El contacto depende de que la persona insista." : "Ya es razonablemente fácil dar el paso.",
    detail: missing.length
      ? `Ahora mismo ${missing.join(" y ")}. Cada hueco es un cliente que lo intenta y se va.`
      : "El trabajo deja de ser abrir la puerta y pasa a ser no dejar el mensaje sin respuesta.",
  };
}

function findingAi(p: Profile, score: number): Finding {
  return {
    area: "ia",
    score,
    headline:
      score < 55
        ? "En una búsqueda con IA, tus datos todavía no se repiten con seguridad."
        : "Hay datos suficientes para que una respuesta automática no te invente.",
    detail: `Esas búsquedas copian lo que está repetido y es coherente: nombre, ${p.city}, horario, servicios y reseñas. Si eso no cuadra, el hueco lo rellena otro.`,
  };
}

const FINDERS: Record<AreaId, (p: Profile, score: number) => Finding> = {
  google: findingGoogle,
  reputacion: findingRep,
  web: findingWeb,
  redes: findingSocial,
  competencia: findingComp,
  captacion: findingCap,
  ia: findingAi,
};

function priorityFor(area: AreaId, p: Profile): Priority {
  const v = VOICE[p.sector];
  const map: Record<AreaId, Priority> = {
    google: {
      area,
      title: "Cerrar la ficha esta semana",
      why: "Es la puerta que más gente de la zona abre antes de llamar.",
      today: p.photos < 10 ? "Sube fotos reales hasta llegar a 10 y revisa el horario." : "Revisa horario, servicios y el botón de contacto.",
      expect: "En unas semanas la ficha deja de parecer a medias. No promete más ventas por sí sola: evita que te descarten.",
    },
    reputacion: {
      area,
      title: "Pedir reseña sin forzar, y responder",
      why: `Con ${p.reviews} reseñas y un ${p.replyRate}% de respuesta, la confianza se queda a medias.`,
      today: "Elige el momento de después del servicio y prepara un mensaje corto, sin premio a cambio.",
      expect: "Lo habitual es ver más reseñas recientes y menos silencio. La nota sube despacio; la confianza, antes.",
    },
    web: {
      area,
      title: p.hasWebsite ? "Hacer que la web pida el contacto pronto" : "Una página corta, no una web eterna",
      why: p.hasWebsite
        ? `Tarda ${p.mobileSeconds.toFixed(1)} s en el móvil. Quien ya te buscaba no espera.`
        : "Sin una página mínima, la ficha tiene que explicarlo todo.",
      today: p.hasWebsite
        ? "Mide la carga en el móvil y sube el WhatsApp a la primera pantalla."
        : "Escribe en una página: qué hacéis, dónde, un precio orientativo y el WhatsApp.",
      expect: "Menos gente se pierde entre que os encuentra y que escribe.",
    },
    redes: {
      area,
      title: "Dos piezas a la semana, con una petición clara",
      why: p.socialActive
        ? `Llevas ${p.daysSincePost} días en silencio. Se lee como un local apagado.`
        : "Si el perfil existe y no se mueve, resta. Si no existe, no hace falta abrirlo por compromiso.",
      today: `Prepara una pieza sobre ${v.offer} en ${p.city} y cierra con cómo escribir o reservar.`,
      expect: "No buscamos viralidad. Buscamos que quien entre vea un negocio abierto.",
    },
    competencia: {
      area,
      title: "No regalar la comparación de la zona",
      why: "Quien compara tres fichas se queda con la que responde, enseña y se deja contactar.",
      today: "Mira tres fichas vecinas y anota solo qué tienen ellas y tú no: fotos, reseñas o botón.",
      expect: "La distancia se acorta por lo concreto, no por un eslogan.",
    },
    captacion: {
      area,
      title: "Que escribirte sea el gesto más fácil",
      why: "De nada sirve que te encuentren si el siguiente paso está escondido.",
      today: p.hasWhatsapp
        ? "Comprueba que el WhatsApp se ve sin hacer scroll, en la ficha y en la web."
        : "Pon el WhatsApp en la ficha y, si hay web, en la primera pantalla.",
      expect: "Deberían llegar más conversaciones. El panel sirve para no dejarlas enfriar.",
    },
    ia: {
      area,
      title: "Repetir los mismos datos en todos los sitios",
      why: "Las búsquedas con IA no adivinan: copian lo que está escrito igual en varios sitios.",
      today: `Unifica nombre, ${p.city}, horario y servicios en la ficha, la web y la firma del WhatsApp.`,
      expect: "Menos respuestas raras cuando alguien pregunta a una IA por un negocio como el tuyo.",
    },
  };
  return map[area];
}

export function diagnose(profile: Profile): Report {
  const scores: Record<AreaId, number> = {
    google: scoreGoogle(profile),
    reputacion: scoreRep(profile),
    web: scoreWeb(profile),
    redes: scoreSocial(profile),
    competencia: scoreComp(profile),
    captacion: scoreCap(profile),
    ia: scoreAi(profile),
  };
  const total = clamp(
    scores.google * 0.22 +
      scores.reputacion * 0.2 +
      scores.web * 0.14 +
      scores.redes * 0.12 +
      scores.competencia * 0.1 +
      scores.captacion * 0.14 +
      scores.ia * 0.08,
  );
  const findings = (Object.keys(scores) as AreaId[]).map((area) => FINDERS[area](profile, scores[area]));
  const priorities = [...findings]
    .sort((a, b) => (100 - b.score) * IMPACT[b.area] - (100 - a.score) * IMPACT[a.area])
    .slice(0, 3)
    .map((f) => priorityFor(f.area, profile));
  return { scores, total, findings, priorities, band: bandOf(total) };
}

export function buildTasks(p: Profile): PlanTask[] {
  const v = VOICE[p.sector];
  const city = p.city.trim() || "tu zona";
  const tasks: Omit<PlanTask, "done">[] = [
    {
      id: "ficha-30",
      horizon: "30",
      weekLabel: "Semana 1",
      area: "google",
      title: p.photos >= 10 && p.hoursComplete && p.servicesListed ? "Mantener la ficha al día" : "Dejar la ficha de Google en condiciones",
      why: `En ${city} la ficha es la primera puerta. Decide el clic antes que cualquier anuncio.`,
      steps: [
        "Entra en el perfil de empresa de Google con la cuenta del negocio.",
        p.hoursComplete
          ? "Revisa festivos y el horario de verano o de invierno."
          : "Completa el horario, incluido el sábado y los días que cerráis.",
        p.photos < 10
          ? `Sube fotos reales del local y del oficio hasta llegar a 10. Ahora hay ${p.photos}.`
          : "Cambia dos fotos por otras de este mes.",
        p.servicesListed
          ? "Comprueba que cada servicio se llama como lo pediría un cliente."
          : `Añade los servicios de ${v.offer} con nombres claros.`,
        "Deja un botón principal: llamar o WhatsApp. Uno, visible.",
      ],
      help: "Sesión de 25 minutos compartiendo pantalla. La ficha queda publicada en la misma sesión.",
      service: "El equipo revisa la ficha, redacta servicios y te dice qué fotos faltan.",
    },
    {
      id: "resenas-30",
      horizon: "30",
      weekLabel: "Semana 2",
      area: "reputacion",
      title: "Activar el circuito de reseñas",
      why: "Es la palanca más rápida si se hace con respeto y todas las semanas, no un día y se olvida.",
      steps: [
        "Elige el momento: al terminar el servicio, cuando la persona está contenta. Nunca a cambio de un descuento.",
        "Usa un mensaje corto. Está en Reseñas, listo para copiar.",
        "Pide solo a quien ha tenido una buena experiencia. No persigas a todo el mundo.",
        "Responde en menos de 48 horas, también a las de cinco estrellas.",
        `Meta modesta: pasar de ${p.reviews} reseñas sin obsesionarte con el número.`,
      ],
      help: "Revisamos juntos el mensaje y el momento, para que no suene a campaña.",
      service: "Dejamos el circuito escrito, las respuestas tipo y un recordatorio semanal.",
    },
    {
      id: "whatsapp-30",
      horizon: "30",
      weekLabel: "Semana 3",
      area: "captacion",
      title: p.hasWhatsapp ? "Que el WhatsApp no se esconda" : "Poner WhatsApp en la primera pantalla",
      why: "El contacto que no se ve no existe. Da igual cuánta gente llegue a la ficha.",
      steps: [
        p.hasWhatsapp
          ? "Abre la ficha y la web en el móvil. ¿El botón aparece sin hacer scroll?"
          : "Crea o recupera WhatsApp Business y pon el número en la ficha.",
        "Escribe un mensaje de bienvenida de dos líneas: qué hacéis y en qué horario respondéis.",
        "Quita formularios largos si el negocio se mueve por conversación.",
        p.hasBooking
          ? "Deja claro qué va por reserva y qué va por WhatsApp."
          : "Si tomáis citas, di cómo se piden. Si no, dilo también.",
      ],
      help: "Lo configuramos contigo y probamos el recorrido como si fuéramos un cliente.",
      service: "Dejamos ficha, web y mensaje de bienvenida alineados.",
    },
    {
      id: "contenido-60",
      horizon: "60",
      weekLabel: "Mes 2",
      area: "redes",
      title: "Calendario corto, no un community manager imaginario",
      why: `Dos piezas por semana sobre ${v.offer} bastan si cada una pide un gesto.`,
      steps: [
        "Aprueba el borrador de Contenido. Nada se publica solo.",
        `Una pieza responde a: ${v.faq}`,
        `Otra enseña el oficio: ${v.reel}.`,
        "Cierra siempre con ciudad y forma de contacto.",
        "Si una semana no da, se salta. No se rellena con frases vacías.",
      ],
      help: "Una sesión para fijar tono, fotos que sí y fotos que no.",
      service: "Preparamos el mes y tú solo apruebas.",
    },
    {
      id: "protocolo-60",
      horizon: "60",
      weekLabel: "Mes 2",
      area: "reputacion",
      title: "Protocolo para la reseña que duele",
      why: "Una mala reseña sin respuesta pesa más que diez buenas sin aprovechar.",
      steps: [
        "Lee la reseña entera antes de contestar. Nada de plantilla a ciegas.",
        "Responde en público con calma: gracias, qué ha pasado, cómo seguir en privado.",
        "No discutas ni pidas que la borren.",
        "Por dentro, anota si fue un fallo real o un malentendido.",
        "Si se repite el mismo fallo, es operación, no marketing.",
      ],
      help: "Reescribimos juntas las respuestas delicadas antes de publicarlas.",
      service: "Vigilamos las nuevas y te dejamos la respuesta propuesta. Tú publicas.",
    },
    {
      id: "medir-90",
      horizon: "90",
      weekLabel: "Mes 3",
      area: "captacion",
      title: "Medir oportunidades, no vanidad",
      why: "La pregunta es una: ¿están llegando más conversaciones y se atienden?",
      steps: [
        "Cada viernes, anota llamadas, WhatsApp y reservas de la semana.",
        "En la bandeja, pasa cada contacto de nuevo a atendido, presupuesto o perdido.",
        "Mira cuántos superan las 24 horas sin respuesta. Ese número importa más que los seguidores.",
        "Ajusta la oferta si la gente pregunta siempre lo mismo.",
      ],
      help: "Montamos la hoja de los viernes en quince minutos.",
      service: "Te entregamos un cierre mensual en lenguaje llano.",
    },
    {
      id: "zona-90",
      horizon: "90",
      weekLabel: "Mes 3",
      area: "competencia",
      title: `Compararte con tres de ${city}, no con internet entero`,
      why: "El cliente no elige entre todos los negocios del país. Elige entre los que le salen al lado.",
      steps: [
        `Busca «${v.keyword} en ${city}» en el móvil, sin sesión iniciada si puedes.`,
        "Anota de tres vecinos: reseñas, fotos, si responden y si tienen WhatsApp.",
        "Elige una sola diferencia que puedas cerrar en el mes.",
        "Repite la búsqueda dentro de un mes y mira si tu ficha se entiende más rápido.",
      ],
      help: "Hacemos la comparativa contigo y salimos con una sola decisión.",
      service: "Entregamos la comparativa y la decisión ya priorizada.",
    },
  ];
  return tasks.map((task) => ({ ...task, done: false }));
}

function ago(hours: number) {
  return new Date(Date.now() - hours * 3600_000).toISOString();
}

function replyFor(stars: number, author: string, p: Profile) {
  const name = author.startsWith("Cliente") ? "" : `, ${author.split(" ")[0]}`;
  if (stars <= 3) {
    return `Gracias por decirlo${name}. En ${p.name} queremos entender qué falló. Si te parece, seguimos la conversación por mensaje y lo vemos con calma. Sentimos que la experiencia no estuviera a la altura.`;
  }
  return `Gracias${name}. Nos alegra que te sintieras bien en ${p.name}. Si vuelves por ${p.city}, aquí seguimos.`;
}

export function replyDraft(stars: number | null, author: string, p: Profile) {
  return replyFor(stars ?? 5, author, p);
}

export function buildReviews(p: Profile): ReviewItem[] {
  const v = VOICE[p.sector];
  const items: Omit<ReviewItem, "id" | "suggestedReply">[] = [
    { author: "Elena V.", stars: 5, text: v.praise, replied: p.replyRate > 70, daysAgo: 4 },
    { author: "Javier P.", stars: 5, text: `Repetiré. Se nota el oficio y en ${p.city} no sobran sitios así.`, replied: false, daysAgo: 16 },
    {
      author: "Nuria S.",
      stars: p.rating >= 4.2 ? 4 : 3,
      text: "Correcto en general. Me habría gustado un poco más de claridad al principio.",
      replied: false,
      daysAgo: 29,
    },
  ];
  if (p.replyRate < 75) {
    items.push({
      author: "Cliente reciente",
      stars: 2,
      text: v.complaint,
      replied: false,
      daysAgo: 6,
    });
  }
  return items.map((item, index) => ({
    ...item,
    id: `rev-${index + 1}`,
    suggestedReply: replyFor(item.stars, item.author, p),
  }));
}

export function buildLeads(p: Profile): Lead[] {
  const notes = VOICE[p.sector].leadNotes;
  const rows: Omit<Lead, "id" | "createdAt" | "contact" | "reply">[] = [
    { name: "Lucía M.", channel: "whatsapp", note: notes[0] ?? "Pregunta por disponibilidad", status: "nuevo" },
    { name: "Andrés R.", channel: "llamada", note: notes[2] ?? "Llamada perdida", status: "nuevo" },
    { name: "Marta G.", channel: "instagram", note: notes[1] ?? "Pide precio orientativo", status: "presupuesto" },
    { name: "Familia Soto", channel: "reserva", note: notes[3] ?? "Quedó confirmado", status: "reserva" },
  ];
  const hours = [30, 6, 52, 12];
  return rows.map((row, index) => ({
    ...row,
    id: `lead-${index + 1}`,
    contact: "",
    reply: leadReply({ name: p.name, city: p.city }, { name: row.name, note: row.note, channel: row.channel }),
    createdAt: ago(hours[index] ?? 8),
  }));
}

export function buildPosts(p: Profile): PostIdea[] {
  const v = VOICE[p.sector];
  const city = p.city.trim() || "la zona";
  const rows: Omit<PostIdea, "id" | "approved" | "media">[] = [
    {
      when: "Semana 1 · lunes",
      channel: "Google",
      format: "Novedad",
      title: `Esta semana en ${p.name}`,
      copy: `${p.name}, ${v.keyword} en ${city}. Esta semana seguimos con ${v.offer}. Si quieres venir, escríbenos o llama: respondemos en el horario de la ficha.`,
      photoHint: "Fachada con luz de día, sin filtros y sin gente de paso reconocible.",
    },
    {
      when: "Semana 1 · jueves",
      channel: "Instagram",
      format: "Pregunta",
      title: v.faq,
      copy: `${v.faq} Te lo contamos en corto: mejor por WhatsApp, con el día y la hora que te vienen bien. Estamos en ${city}.`,
      photoHint: "Un detalle del oficio, de cerca. Manos o material, no un retrato.",
    },
    {
      when: "Semana 2 · martes",
      channel: "Instagram",
      format: "Reel",
      title: "Quince segundos de oficio",
      copy: `Idea de pieza: ${v.reel}. Texto en pantalla, una frase, y al final: ${p.name} · ${city}.`,
      photoHint: "Grabado en vertical, estable, con luz natural.",
    },
    {
      when: "Semana 2 · viernes",
      channel: "Facebook",
      format: "Servicio",
      title: "Qué incluye y qué no",
      copy: `Para que no haya sorpresas: en ${p.name} trabajamos ${v.offer}. Si necesitas algo distinto, pregúntalo antes de venir. Mejor una respuesta clara que un malentendido.`,
      photoHint: "Lista escrita a mano o en una pizarra del local, legible.",
    },
    {
      when: "Semana 3 · lunes",
      channel: "Google",
      format: "Cómo llegar",
      title: `Si buscas ${v.keyword} en ${city}`,
      copy: `Estamos en ${city}. En la ficha tienes horario y cómo llegar. Si vienes en coche o andando, el WhatsApp evita la vuelta en balde.`,
      photoHint: "La esquina o la calle, para que se reconozca el sitio.",
    },
    {
      when: "Semana 3 · jueves",
      channel: "Instagram",
      format: "Confianza",
      title: "Una reseña, con permiso",
      copy: `Cuando alguien deja una reseña, se agradece en público y se cuenta qué cuidamos. No hace falta foto de la persona. Basta el texto y vuestra respuesta.`,
      photoHint: "Captura recortada de la reseña, sin datos de más.",
    },
    {
      when: "Semana 4 · martes",
      channel: "Facebook",
      format: "Temporada",
      title: "Lo que más están pidiendo",
      copy: `En ${city}, estas semanas nos preguntan sobre todo por ${v.offer}. Si es tu caso, escríbenos y te decimos hueco real, no un «luego te digo».`,
      photoHint: "El trabajo en curso, honesto, sin montaje.",
    },
    {
      when: "Semana 4 · viernes",
      channel: "Google",
      format: "Cierre",
      title: "Horario y forma de contacto",
      copy: `Recordatorio simple: ${p.name} en ${city}. Horario en la ficha. La forma más rápida de hablar con nosotros es el WhatsApp. Si no respondemos al momento, es porque estamos en el servicio.`,
      photoHint: "Ninguna foto nueva si no hay. Mejor no publicar que inventar.",
    },
  ];
  return rows.map((row, index) => ({ ...row, id: `post-${index + 1}`, approved: false, media: [] }));
}

const WEEKDAY: Record<string, number> = {
  lunes: 0,
  martes: 1,
  miércoles: 2,
  miercoles: 2,
  jueves: 3,
  viernes: 4,
  sábado: 5,
  sabado: 5,
  domingo: 6,
};

function localIso(date: Date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function seedCalendar(posts: PostIdea[], today = new Date()): CalendarEvent[] {
  const monday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
  return posts.map((post) => {
    const week = Number(post.when.match(/Semana\s+(\d)/)?.[1] ?? 1);
    const name = (post.when.split("·")[1] ?? "lunes").trim().toLowerCase();
    const date = new Date(monday);
    date.setDate(monday.getDate() + (week - 1) * 7 + (WEEKDAY[name] ?? 0));
    return {
      id: `cal-${post.id}`,
      date: localIso(date),
      title: post.title,
      kind: "contenido" as const,
      note: post.when,
      postId: post.id,
    };
  });
}

export function buildComments(posts: PostIdea[], business: { name: string; city: string }): PostComment[] {
  const [first, second] = posts;
  const rows: Omit<PostComment, "id" | "reply">[] = [];
  if (first) {
    rows.push({
      postId: first.id,
      author: "Laura G.",
      kind: "comentario",
      text: "¿Tenéis hueco esta semana por la tarde?",
      replied: false,
    });
  }
  if (second) {
    rows.push({
      postId: second.id,
      author: "Miguel A.",
      kind: "resena",
      text: "Entré por lo que publicasteis y me atendieron con calma. Volveré.",
      replied: false,
    });
  }
  return rows.map((row, index) => ({
    ...row,
    id: `com-${index + 1}`,
    reply: commentReply(row, business),
  }));
}

export function zoneBenchmark(p: Profile) {
  const yours = p.reviews;
  const zone = Math.round(Math.max(yours + 12, 36) + p.competitorsStrong * 28);
  return { yours, zone };
}

export function reviewRequest(p: Profile, link: string) {
  const url = link.trim() || "(pega aquí el enlace de tu ficha de Google)";
  return `Hola, soy de ${p.name}. Si el servicio te ha ido bien, una reseña de un minuto en Google ayuda a que nos encuentren en ${p.city}. No hace falta que sea larga, y por supuesto no hay nada a cambio. El enlace: ${url}. Gracias por la confianza.`;
}

export function leadReply(
  business: { name: string; city: string },
  lead: { name: string; note: string; channel: LeadChannel },
) {
  const person = lead.name.trim().split(/\s+/)[0];
  const hello = person ? `Hola ${person}.` : "Hola.";
  const about = lead.note.trim() ? ` He visto lo que nos has dicho: ${lead.note.trim()}.` : "";
  if (lead.channel === "llamada") {
    return `${hello} Te llamamos de ${business.name}, en ${business.city}.${about} Si ahora no puedes, dinos una hora.`;
  }
  return `${hello} Soy de ${business.name}, en ${business.city}.${about} Te respondo por aquí.`;
}

export function channelTarget(
  lead: { channel: LeadChannel; contact: string; reply: string },
  links: { instagram: string | null; website: string | null },
): { href: string; label: string } | null {
  const contact = lead.contact.trim();
  const digits = contact.replace(/\D/g, "");
  const phone = digits ? (digits.startsWith("34") || digits.length > 9 ? digits : `34${digits}`) : "";
  if (lead.channel === "whatsapp") {
    const base = phone ? `https://wa.me/${phone}` : "https://wa.me/";
    return { href: `${base}?text=${encodeURIComponent(lead.reply)}`, label: "Abrir WhatsApp" };
  }
  if (lead.channel === "instagram") {
    if (/^https?:\/\//i.test(contact)) return { href: contact, label: "Abrir Instagram" };
    const handle = contact.replace(/^@/, "").replace(/\s/g, "");
    if (handle) return { href: `https://instagram.com/${encodeURIComponent(handle)}`, label: "Abrir Instagram" };
    if (links.instagram) return { href: links.instagram, label: "Abrir Instagram" };
    return { href: "https://www.instagram.com/direct/inbox/", label: "Abrir Instagram" };
  }
  if (lead.channel === "llamada") {
    if (!phone) return null;
    return { href: `tel:+${phone}`, label: "Llamar" };
  }
  const url = /^https?:\/\//i.test(contact) ? contact : links.website;
  if (!url) return null;
  return { href: url, label: lead.channel === "reserva" ? "Abrir la reserva" : "Abrir el formulario" };
}

export function hoursSince(iso: string) {
  const t = new Date(iso).getTime();
  if (Number.isNaN(t)) return 0;
  return (Date.now() - t) / 36e5;
}

export function isStale(lead: Lead) {
  return lead.status === "nuevo" && hoursSince(lead.createdAt) >= 24;
}

export function leadStats(leads: Lead[]) {
  const received = leads.length;
  const attended = leads.filter((l) => l.status !== "nuevo").length;
  const quoted = leads.filter((l) => l.status === "presupuesto" || l.status === "reserva" || l.status === "recurrente").length;
  const closed = leads.filter((l) => l.status === "reserva" || l.status === "recurrente").length;
  const stale = leads.filter(isStale).length;
  return { received, attended, quoted, closed, stale };
}

export function sameBusiness(a: Profile, b: Profile) {
  return a.name.trim().toLowerCase() === b.name.trim().toLowerCase() && a.city.trim().toLowerCase() === b.city.trim().toLowerCase();
}

export const PLANS: { id: string; name: string; price: string; period?: string; who: string; items: string[]; featured?: boolean }[] = [
  {
    id: "diag",
    name: "Diagnóstico",
    price: "0 €",
    who: "Cualquier negocio",
    items: ["Escaneo guiado, sin entrar en tu cuenta", "Informe en lenguaje llano", "Tres acciones, no una lista"],
  },
  {
    id: "esencial",
    name: "Esencial",
    price: "29 €",
    period: "/mes",
    who: "Autónomos y microempresas",
    featured: true,
    items: ["Ficha de Google al día", "Circuito de reseñas", "WhatsApp y plantillas", "Panel básico"],
  },
  {
    id: "pro",
    name: "Pro",
    price: "79 €",
    period: "/mes",
    who: "Pymes con equipo",
    items: ["Todo lo de Esencial", "Contenido local", "Bandeja de contactos", "Comparativa de zona"],
  },
  {
    id: "plus",
    name: "Confía360+",
    price: "A medida",
    who: "Quien quiere que lo hagamos",
    items: ["La herramienta", "Acompañamiento humano", "Ejecución parcial", "Revisión cada mes"],
  },
];

export const NEXT_MODULES = [
  { id: "formacion", title: "Formación digital", text: "Microclases para quien lleva el negocio, sin jerga y sin convertir el oficio en un curso." },
  { id: "web", title: "Web sencilla", text: "Una página que pide WhatsApp, enseña servicios y carga rápido en el móvil." },
  { id: "auto", title: "Automatizaciones", text: "La petición de reseña y el recordatorio salen solos. Tú apruebas el texto." },
  { id: "comercial", title: "Gestión comercial", text: "Del primer mensaje al presupuesto, sin perder el hilo en el móvil personal." },
];

export function areaById(id: AreaId) {
  return AREAS.find((a) => a.id === id)!;
}

export function narrativeKey(profile: Profile, total: number) {
  return [profile.name.trim(), profile.city.trim(), profile.sector, String(total), String(profile.reviews), String(profile.replyRate)].join("|");
}
