import { i as __toESM } from "../_runtime.mjs";
import { S as require_jsx_runtime, Y as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { f as Check, u as Copy } from "../_libs/lucide-react.mjs";
import { t as create } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/store-K1CvXpBd.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Mark({ className = "h-9 w-9" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 32 32",
		className,
		"aria-hidden": true,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				width: "32",
				height: "32",
				rx: "8",
				fill: "currentColor"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M8 21c2.4-5.2 5.2-7.6 8-7.6s5.6 2.4 8 7.6",
				fill: "none",
				stroke: "var(--color-lime)",
				strokeWidth: "2.2",
				strokeLinecap: "round"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "16",
				cy: "13.2",
				r: "1.7",
				fill: "var(--color-lime)"
			})
		]
	});
}
function Wordmark({ light = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: `inline-flex items-center gap-2 ${light ? "text-paper" : "text-navy"}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, { className: "h-8 w-8" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-display text-xl leading-none",
				children: "Confía360"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: `text-xs font-medium tracking-widest uppercase ${light ? "text-paper/70" : "text-navy/55"}`,
				children: "Visibility"
			})
		]
	});
}
function ScoreRing({ score, large = false, dense = false }) {
	const r = 58;
	const c = 2 * Math.PI * r;
	const offset = c * (1 - Math.max(0, Math.min(100, score)) / 100);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: large ? "relative h-40 w-40 shrink-0" : dense ? "relative h-14 w-14 shrink-0" : "relative h-24 w-24 shrink-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 140 140",
			className: "h-full w-full -rotate-90",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "70",
				cy: "70",
				r,
				fill: "none",
				stroke: "var(--color-paper-2)",
				strokeWidth: "10"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "70",
				cy: "70",
				r,
				fill: "none",
				stroke: "var(--color-forest)",
				strokeWidth: "10",
				strokeLinecap: "round",
				strokeDasharray: c,
				strokeDashoffset: offset
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "absolute inset-0 flex flex-col items-center justify-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: `font-display tabular-nums text-navy ${large ? "text-5xl" : dense ? "text-lg" : "text-3xl"}`,
				children: score
			}), dense ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-xs text-navy/55",
				children: "de 100"
			})]
		})]
	});
}
function CopyButton({ text, label = "Copiar" }) {
	const [done, setDone] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		className: "inline-flex min-h-11 items-center gap-2 rounded-full bg-paper-2 px-4 text-sm font-medium text-navy",
		onClick: async () => {
			try {
				await navigator.clipboard.writeText(text);
				setDone(true);
				window.setTimeout(() => setDone(false), 1600);
			} catch {
				setDone(false);
			}
		},
		children: [done ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-4 w-4" }), done ? "Copiado" : label]
	});
}
function openWhatsApp(text) {
	window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
}
var AREAS = [
	{
		id: "google",
		label: "Google y mapas",
		question: "¿La ficha convence en diez segundos?",
		short: "Ficha"
	},
	{
		id: "reputacion",
		label: "Reputación",
		question: "¿Las reseñas trabajan a tu favor?",
		short: "Reseñas"
	},
	{
		id: "web",
		label: "Web",
		question: "¿La página pide el contacto a tiempo?",
		short: "Web"
	},
	{
		id: "redes",
		label: "Redes",
		question: "¿Se nota que el negocio sigue vivo?",
		short: "Redes"
	},
	{
		id: "competencia",
		label: "Zona",
		question: "¿Te eligen frente a los de al lado?",
		short: "Zona"
	},
	{
		id: "captacion",
		label: "Captación",
		question: "¿Es fácil escribirte ahora?",
		short: "Contacto"
	},
	{
		id: "ia",
		label: "Búsquedas con IA",
		question: "¿Tus datos se pueden repetir bien?",
		short: "IA"
	}
];
var SECTORS = [
	{
		id: "restaurante",
		label: "Restaurante o bar"
	},
	{
		id: "peluqueria",
		label: "Peluquería o estética"
	},
	{
		id: "clinica",
		label: "Clínica o salud"
	},
	{
		id: "taller",
		label: "Taller o servicio técnico"
	},
	{
		id: "comercio",
		label: "Comercio de barrio"
	},
	{
		id: "reformas",
		label: "Reformas u oficios"
	},
	{
		id: "otro",
		label: "Otro negocio local"
	}
];
var SIZES = [
	{
		id: "autonomo",
		label: "Autónomo",
		hint: "Lo llevas tú"
	},
	{
		id: "micro",
		label: "Microempresa",
		hint: "Sois dos o tres"
	},
	{
		id: "pyme",
		label: "Pyme",
		hint: "Hay equipo"
	}
];
var LEAD_STATUS = [
	{
		id: "nuevo",
		label: "Nuevo"
	},
	{
		id: "presupuesto",
		label: "Presupuesto"
	},
	{
		id: "reserva",
		label: "Reserva"
	},
	{
		id: "recurrente",
		label: "Recurrente"
	},
	{
		id: "perdido",
		label: "Perdida"
	}
];
var LEAD_CHANNELS = [
	{
		id: "whatsapp",
		label: "WhatsApp"
	},
	{
		id: "formulario",
		label: "Formulario"
	},
	{
		id: "instagram",
		label: "Instagram"
	},
	{
		id: "llamada",
		label: "Llamada"
	},
	{
		id: "reserva",
		label: "Reserva"
	}
];
var VOICE = {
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
			"Confirma reserva de mediodía"
		]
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
			"Reserva confirmada para el jueves"
		]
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
			"Cita confirmada"
		]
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
			"Cita de recogida confirmada"
		]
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
			"Encargo confirmado"
		]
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
			"Visita concertada el martes"
		]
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
			"Cita confirmada"
		]
	}
};
var EXAMPLE = {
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
	competitorsStrong: 3
};
var BLANK = {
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
	competitorsStrong: 2
};
var IMPACT = {
	captacion: 1.25,
	reputacion: 1.15,
	google: 1.12,
	web: 1,
	redes: .92,
	competencia: .86,
	ia: .72
};
function clamp(n) {
	return Math.max(0, Math.min(100, Math.round(n)));
}
function sectorLabel(id) {
	return SECTORS.find((s) => s.id === id)?.label ?? "Negocio local";
}
function effectiveProfile(profile, extraReviews) {
	return {
		...profile,
		reviews: profile.reviews + Math.max(0, extraReviews)
	};
}
function bandOf(score) {
	if (score >= 80) return {
		label: "Te eligen",
		line: "La presencia ya acompaña al oficio. Toca sostenerla y medir qué contacto se convierte."
	};
	if (score >= 60) return {
		label: "En camino",
		line: "Ya se te puede encontrar. Faltan dos o tres gestos para que te elijan con más facilidad."
	};
	if (score >= 40) return {
		label: "A medias",
		line: "El negocio funciona, pero internet todavía no cuenta la historia completa."
	};
	return {
		label: "Frágil",
		line: "Quien no te conoce depende de la suerte para llegar. Conviene ordenar la ficha esta semana."
	};
}
function sizeLine(size) {
	if (size === "autonomo") return "El plan está pensado para hacerlo tú, en ratos cortos. La ayuda existe, sin ser obligatoria.";
	if (size === "micro") return "Está repartido para que no recaiga todo en la misma persona.";
	return "Hay tareas que el equipo puede turnar. Conviene nombrar a quien aprueba antes de publicar.";
}
function scoreGoogle(p) {
	const photo = p.photos >= 15 ? 100 : p.photos >= 10 ? 86 : p.photos >= 6 ? 66 : p.photos >= 3 ? 42 : p.photos >= 1 ? 22 : 8;
	const hours = p.hoursComplete ? 100 : 22;
	const services = p.servicesListed ? 100 : 24;
	return clamp(photo * .42 + hours * .28 + services * .2 + 78 * .1);
}
function scoreRep(p) {
	const rating = p.rating >= 4.8 ? 100 : p.rating >= 4.5 ? 86 : p.rating >= 4.2 ? 72 : p.rating >= 3.8 ? 52 : p.rating >= 3.2 ? 34 : 18;
	const vol = p.reviews >= 150 ? 100 : p.reviews >= 80 ? 88 : p.reviews >= 40 ? 70 : p.reviews >= 20 ? 50 : p.reviews >= 8 ? 32 : 14;
	return clamp(rating * .42 + vol * .28 + p.replyRate * .3);
}
function scoreWeb(p) {
	if (!p.hasWebsite) return 34;
	const speed = p.mobileSeconds <= 2.2 ? 100 : p.mobileSeconds <= 3 ? 84 : p.mobileSeconds <= 4 ? 68 : p.mobileSeconds <= 5.5 ? 46 : p.mobileSeconds <= 8 ? 28 : 14;
	const secure = p.https ? 100 : 28;
	const cta = p.hasWhatsapp ? 100 : 36;
	return clamp(speed * .5 + secure * .2 + cta * .3);
}
function scoreSocial(p) {
	if (!p.socialActive) return 22;
	if (p.daysSincePost <= 2) return 96;
	if (p.daysSincePost <= 7) return 80;
	if (p.daysSincePost <= 14) return 58;
	if (p.daysSincePost <= 21) return 40;
	if (p.daysSincePost <= 35) return 24;
	return 12;
}
function scoreComp(p) {
	return [
		88,
		74,
		60,
		46,
		32,
		18
	][Math.max(0, Math.min(5, p.competitorsStrong))] ?? 46;
}
function scoreCap(p) {
	let s = 18;
	if (p.hasWhatsapp) s += 40;
	if (p.hasBooking) s += 24;
	if (p.hasWebsite) s += 12;
	if (p.replyRate >= 70) s += 8;
	return clamp(s);
}
function scoreAi(p) {
	let s = 22;
	if (p.hoursComplete) s += 16;
	if (p.servicesListed) s += 16;
	if (p.photos >= 8) s += 12;
	if (p.reviews >= 30) s += 14;
	if (p.hasWebsite && p.https) s += 12;
	if (p.rating >= 4.3) s += 8;
	return clamp(s);
}
function findingGoogle(p, score) {
	const gaps = [];
	if (p.photos < 10) gaps.push(`hay ${p.photos} fotos y conviene llegar a 10, reales y recientes`);
	if (!p.hoursComplete) gaps.push("el horario no está cerrado, sábado incluido");
	if (!p.servicesListed) gaps.push("los servicios no tienen el nombre que usaría un cliente");
	return {
		area: "google",
		score,
		headline: gaps.length ? `La ficha de ${p.city} todavía no cuenta el negocio entero.` : `La ficha de ${p.city} ya se puede leer con tranquilidad.`,
		detail: gaps.length ? `Quien te busca en el mapa decide en segundos. Ahora mismo ${gaps.join("; ")}.` : "Fotos, horario y servicios están en su sitio. El trabajo pasa a ser mantenerlo, no reconstruirlo."
	};
}
function findingRep(p, score) {
	const unanswered = clamp(100 - p.replyRate);
	return {
		area: "reputacion",
		score,
		headline: p.replyRate < 60 ? `Tienes ${p.rating.toFixed(1)} y ${p.reviews} reseñas, pero se responde poco.` : `La valoración es ${p.rating.toFixed(1)} con ${p.reviews} reseñas.`,
		detail: p.reviews < 40 ? `En ${p.city} el volumen aún es corto. Un circuito respetuoso, después de cada servicio, suma más que una campaña puntual. Sin responder queda cerca del ${unanswered}%.` : `Hay base. Responder, también las buenas, es lo que sostiene la confianza. La respuesta cubre el ${p.replyRate}%.`
	};
}
function findingWeb(p, score) {
	if (!p.hasWebsite) return {
		area: "web",
		score,
		headline: "No hay web, y no siempre hace falta una grande.",
		detail: `Para un negocio en ${p.city} suele bastar una página corta: qué hacéis, dónde estáis, un precio orientativo y un botón de WhatsApp. Sin eso, la ficha carga con todo el peso.`
	};
	const slow = p.mobileSeconds > 4;
	return {
		area: "web",
		score,
		headline: slow ? `La web tarda ${p.mobileSeconds.toFixed(1)} s en el móvil.` : `La web responde en ${p.mobileSeconds.toFixed(1)} s.`,
		detail: [
			slow ? "Esa espera se lleva contactos que ya habían decidido mirarte." : "La velocidad no es el problema principal.",
			p.https ? "La conexión es segura." : "Sin HTTPS el navegador avisa, y eso resta confianza.",
			p.hasWhatsapp ? "El WhatsApp ya está a mano." : "Falta un WhatsApp visible en la primera pantalla."
		].join(" ")
	};
}
function findingSocial(p, score) {
	if (!p.socialActive) return {
		area: "redes",
		score,
		headline: "Las redes no están activas, y puede ser una decisión.",
		detail: "No hace falta publicar cada día. Sí hace falta que, si el perfil existe, no parezca un local cerrado. Un canal vivo vale más que tres abandonados."
	};
	if (p.daysSincePost > 14) return {
		area: "redes",
		score,
		headline: `Llevas ${p.daysSincePost} días sin publicar.`,
		detail: "Ese silencio se lee como ausencia. Dos piezas a la semana, con una forma clara de escribir o llamar, suelen bastar en un negocio de barrio."
	};
	return {
		area: "redes",
		score,
		headline: "Las redes tienen pulso reciente.",
		detail: "El siguiente salto no es publicar más: es que cada pieza pida algo concreto, una reserva, una llamada o una pregunta."
	};
}
function findingComp(p, score) {
	return {
		area: "competencia",
		score,
		headline: p.competitorsStrong >= 3 ? `${p.competitorsStrong} negocios parecidos de ${p.city} se ven más fuertes en reseñas.` : p.competitorsStrong === 0 ? "En la zona no partes por detrás." : "La zona se puede trabajar. No estás fuera de la comparación.",
		detail: "No se trata de imitar. Se trata de no regalar la comparación: fotos, respuesta y una forma clara de contactar."
	};
}
function findingCap(p, score) {
	const missing = [];
	if (!p.hasWhatsapp) missing.push("no hay WhatsApp visible");
	if (!p.hasBooking) missing.push("no hay una forma clara de reservar o pedir hora");
	if (!p.hasWebsite) missing.push("no hay una página donde dejar el contexto");
	return {
		area: "captacion",
		score,
		headline: missing.length ? "El contacto depende de que la persona insista." : "Ya es razonablemente fácil dar el paso.",
		detail: missing.length ? `Ahora mismo ${missing.join(" y ")}. Cada hueco es un cliente que lo intenta y se va.` : "El trabajo deja de ser abrir la puerta y pasa a ser no dejar el mensaje sin respuesta."
	};
}
function findingAi(p, score) {
	return {
		area: "ia",
		score,
		headline: score < 55 ? "En una búsqueda con IA, tus datos todavía no se repiten con seguridad." : "Hay datos suficientes para que una respuesta automática no te invente.",
		detail: `Esas búsquedas copian lo que está repetido y es coherente: nombre, ${p.city}, horario, servicios y reseñas. Si eso no cuadra, el hueco lo rellena otro.`
	};
}
var FINDERS = {
	google: findingGoogle,
	reputacion: findingRep,
	web: findingWeb,
	redes: findingSocial,
	competencia: findingComp,
	captacion: findingCap,
	ia: findingAi
};
function priorityFor(area, p) {
	const v = VOICE[p.sector];
	return {
		google: {
			area,
			title: "Cerrar la ficha esta semana",
			why: "Es la puerta que más gente de la zona abre antes de llamar.",
			today: p.photos < 10 ? "Sube fotos reales hasta llegar a 10 y revisa el horario." : "Revisa horario, servicios y el botón de contacto.",
			expect: "En unas semanas la ficha deja de parecer a medias. No promete más ventas por sí sola: evita que te descarten."
		},
		reputacion: {
			area,
			title: "Pedir reseña sin forzar, y responder",
			why: `Con ${p.reviews} reseñas y un ${p.replyRate}% de respuesta, la confianza se queda a medias.`,
			today: "Elige el momento de después del servicio y prepara un mensaje corto, sin premio a cambio.",
			expect: "Lo habitual es ver más reseñas recientes y menos silencio. La nota sube despacio; la confianza, antes."
		},
		web: {
			area,
			title: p.hasWebsite ? "Hacer que la web pida el contacto pronto" : "Una página corta, no una web eterna",
			why: p.hasWebsite ? `Tarda ${p.mobileSeconds.toFixed(1)} s en el móvil. Quien ya te buscaba no espera.` : "Sin una página mínima, la ficha tiene que explicarlo todo.",
			today: p.hasWebsite ? "Mide la carga en el móvil y sube el WhatsApp a la primera pantalla." : "Escribe en una página: qué hacéis, dónde, un precio orientativo y el WhatsApp.",
			expect: "Menos gente se pierde entre que os encuentra y que escribe."
		},
		redes: {
			area,
			title: "Dos piezas a la semana, con una petición clara",
			why: p.socialActive ? `Llevas ${p.daysSincePost} días en silencio. Se lee como un local apagado.` : "Si el perfil existe y no se mueve, resta. Si no existe, no hace falta abrirlo por compromiso.",
			today: `Prepara una pieza sobre ${v.offer} en ${p.city} y cierra con cómo escribir o reservar.`,
			expect: "No buscamos viralidad. Buscamos que quien entre vea un negocio abierto."
		},
		competencia: {
			area,
			title: "No regalar la comparación de la zona",
			why: "Quien compara tres fichas se queda con la que responde, enseña y se deja contactar.",
			today: "Mira tres fichas vecinas y anota solo qué tienen ellas y tú no: fotos, reseñas o botón.",
			expect: "La distancia se acorta por lo concreto, no por un eslogan."
		},
		captacion: {
			area,
			title: "Que escribirte sea el gesto más fácil",
			why: "De nada sirve que te encuentren si el siguiente paso está escondido.",
			today: p.hasWhatsapp ? "Comprueba que el WhatsApp se ve sin hacer scroll, en la ficha y en la web." : "Pon el WhatsApp en la ficha y, si hay web, en la primera pantalla.",
			expect: "Deberían llegar más conversaciones. El panel sirve para no dejarlas enfriar."
		},
		ia: {
			area,
			title: "Repetir los mismos datos en todos los sitios",
			why: "Las búsquedas con IA no adivinan: copian lo que está escrito igual en varios sitios.",
			today: `Unifica nombre, ${p.city}, horario y servicios en la ficha, la web y la firma del WhatsApp.`,
			expect: "Menos respuestas raras cuando alguien pregunta a una IA por un negocio como el tuyo."
		}
	}[area];
}
function diagnose(profile) {
	const scores = {
		google: scoreGoogle(profile),
		reputacion: scoreRep(profile),
		web: scoreWeb(profile),
		redes: scoreSocial(profile),
		competencia: scoreComp(profile),
		captacion: scoreCap(profile),
		ia: scoreAi(profile)
	};
	const total = clamp(scores.google * .22 + scores.reputacion * .2 + scores.web * .14 + scores.redes * .12 + scores.competencia * .1 + scores.captacion * .14 + scores.ia * .08);
	const findings = Object.keys(scores).map((area) => FINDERS[area](profile, scores[area]));
	return {
		scores,
		total,
		findings,
		priorities: [...findings].sort((a, b) => (100 - b.score) * IMPACT[b.area] - (100 - a.score) * IMPACT[a.area]).slice(0, 3).map((f) => priorityFor(f.area, profile)),
		band: bandOf(total)
	};
}
function buildTasks(p) {
	const v = VOICE[p.sector];
	const city = p.city.trim() || "tu zona";
	return [
		{
			id: "ficha-30",
			horizon: "30",
			weekLabel: "Semana 1",
			area: "google",
			title: p.photos >= 10 && p.hoursComplete && p.servicesListed ? "Mantener la ficha al día" : "Dejar la ficha de Google en condiciones",
			why: `En ${city} la ficha es la primera puerta. Decide el clic antes que cualquier anuncio.`,
			steps: [
				"Entra en el perfil de empresa de Google con la cuenta del negocio.",
				p.hoursComplete ? "Revisa festivos y el horario de verano o de invierno." : "Completa el horario, incluido el sábado y los días que cerráis.",
				p.photos < 10 ? `Sube fotos reales del local y del oficio hasta llegar a 10. Ahora hay ${p.photos}.` : "Cambia dos fotos por otras de este mes.",
				p.servicesListed ? "Comprueba que cada servicio se llama como lo pediría un cliente." : `Añade los servicios de ${v.offer} con nombres claros.`,
				"Deja un botón principal: llamar o WhatsApp. Uno, visible."
			],
			help: "Sesión de 25 minutos compartiendo pantalla. La ficha queda publicada en la misma sesión.",
			service: "El equipo revisa la ficha, redacta servicios y te dice qué fotos faltan."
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
				`Meta modesta: pasar de ${p.reviews} reseñas sin obsesionarte con el número.`
			],
			help: "Revisamos juntos el mensaje y el momento, para que no suene a campaña.",
			service: "Dejamos el circuito escrito, las respuestas tipo y un recordatorio semanal."
		},
		{
			id: "whatsapp-30",
			horizon: "30",
			weekLabel: "Semana 3",
			area: "captacion",
			title: p.hasWhatsapp ? "Que el WhatsApp no se esconda" : "Poner WhatsApp en la primera pantalla",
			why: "El contacto que no se ve no existe. Da igual cuánta gente llegue a la ficha.",
			steps: [
				p.hasWhatsapp ? "Abre la ficha y la web en el móvil. ¿El botón aparece sin hacer scroll?" : "Crea o recupera WhatsApp Business y pon el número en la ficha.",
				"Escribe un mensaje de bienvenida de dos líneas: qué hacéis y en qué horario respondéis.",
				"Quita formularios largos si el negocio se mueve por conversación.",
				p.hasBooking ? "Deja claro qué va por reserva y qué va por WhatsApp." : "Si tomáis citas, di cómo se piden. Si no, dilo también."
			],
			help: "Lo configuramos contigo y probamos el recorrido como si fuéramos un cliente.",
			service: "Dejamos ficha, web y mensaje de bienvenida alineados."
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
				"Si una semana no da, se salta. No se rellena con frases vacías."
			],
			help: "Una sesión para fijar tono, fotos que sí y fotos que no.",
			service: "Preparamos el mes y tú solo apruebas."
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
				"Si se repite el mismo fallo, es operación, no marketing."
			],
			help: "Reescribimos juntas las respuestas delicadas antes de publicarlas.",
			service: "Vigilamos las nuevas y te dejamos la respuesta propuesta. Tú publicas."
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
				"Ajusta la oferta si la gente pregunta siempre lo mismo."
			],
			help: "Montamos la hoja de los viernes en quince minutos.",
			service: "Te entregamos un cierre mensual en lenguaje llano."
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
				"Repite la búsqueda dentro de un mes y mira si tu ficha se entiende más rápido."
			],
			help: "Hacemos la comparativa contigo y salimos con una sola decisión.",
			service: "Entregamos la comparativa y la decisión ya priorizada."
		}
	].map((task) => ({
		...task,
		done: false
	}));
}
function ago(hours) {
	return (/* @__PURE__ */ new Date(Date.now() - hours * 36e5)).toISOString();
}
function replyFor(stars, author, p) {
	const name = author.startsWith("Cliente") ? "" : `, ${author.split(" ")[0]}`;
	if (stars <= 3) return `Gracias por decirlo${name}. En ${p.name} queremos entender qué falló. Si te parece, seguimos la conversación por mensaje y lo vemos con calma. Sentimos que la experiencia no estuviera a la altura.`;
	return `Gracias${name}. Nos alegra que te sintieras bien en ${p.name}. Si vuelves por ${p.city}, aquí seguimos.`;
}
function buildReviews(p) {
	const v = VOICE[p.sector];
	const items = [
		{
			author: "Elena V.",
			stars: 5,
			text: v.praise,
			replied: p.replyRate > 70,
			daysAgo: 4
		},
		{
			author: "Javier P.",
			stars: 5,
			text: `Repetiré. Se nota el oficio y en ${p.city} no sobran sitios así.`,
			replied: false,
			daysAgo: 16
		},
		{
			author: "Nuria S.",
			stars: p.rating >= 4.2 ? 4 : 3,
			text: "Correcto en general. Me habría gustado un poco más de claridad al principio.",
			replied: false,
			daysAgo: 29
		}
	];
	if (p.replyRate < 75) items.push({
		author: "Cliente reciente",
		stars: 2,
		text: v.complaint,
		replied: false,
		daysAgo: 6
	});
	return items.map((item, index) => ({
		...item,
		id: `rev-${index + 1}`,
		suggestedReply: replyFor(item.stars, item.author, p)
	}));
}
function buildLeads(p) {
	const notes = VOICE[p.sector].leadNotes;
	const rows = [
		{
			name: "Lucía M.",
			channel: "whatsapp",
			note: notes[0] ?? "Pregunta por disponibilidad",
			status: "nuevo"
		},
		{
			name: "Andrés R.",
			channel: "llamada",
			note: notes[2] ?? "Llamada perdida",
			status: "nuevo"
		},
		{
			name: "Marta G.",
			channel: "instagram",
			note: notes[1] ?? "Pide precio orientativo",
			status: "presupuesto"
		},
		{
			name: "Familia Soto",
			channel: "reserva",
			note: notes[3] ?? "Quedó confirmado",
			status: "reserva"
		}
	];
	const hours = [
		30,
		6,
		52,
		12
	];
	return rows.map((row, index) => ({
		...row,
		id: `lead-${index + 1}`,
		createdAt: ago(hours[index] ?? 8)
	}));
}
function buildPosts(p) {
	const v = VOICE[p.sector];
	const city = p.city.trim() || "la zona";
	return [
		{
			when: "Semana 1 · lunes",
			channel: "Google",
			format: "Novedad",
			title: `Esta semana en ${p.name}`,
			copy: `${p.name}, ${v.keyword} en ${city}. Esta semana seguimos con ${v.offer}. Si quieres venir, escríbenos o llama: respondemos en el horario de la ficha.`,
			photoHint: "Fachada con luz de día, sin filtros y sin gente de paso reconocible."
		},
		{
			when: "Semana 1 · jueves",
			channel: "Instagram",
			format: "Pregunta",
			title: v.faq,
			copy: `${v.faq} Te lo contamos en corto: mejor por WhatsApp, con el día y la hora que te vienen bien. Estamos en ${city}.`,
			photoHint: "Un detalle del oficio, de cerca. Manos o material, no un retrato."
		},
		{
			when: "Semana 2 · martes",
			channel: "Instagram",
			format: "Reel",
			title: "Quince segundos de oficio",
			copy: `Idea de pieza: ${v.reel}. Texto en pantalla, una frase, y al final: ${p.name} · ${city}.`,
			photoHint: "Grabado en vertical, estable, con luz natural."
		},
		{
			when: "Semana 2 · viernes",
			channel: "Facebook",
			format: "Servicio",
			title: "Qué incluye y qué no",
			copy: `Para que no haya sorpresas: en ${p.name} trabajamos ${v.offer}. Si necesitas algo distinto, pregúntalo antes de venir. Mejor una respuesta clara que un malentendido.`,
			photoHint: "Lista escrita a mano o en una pizarra del local, legible."
		},
		{
			when: "Semana 3 · lunes",
			channel: "Google",
			format: "Cómo llegar",
			title: `Si buscas ${v.keyword} en ${city}`,
			copy: `Estamos en ${city}. En la ficha tienes horario y cómo llegar. Si vienes en coche o andando, el WhatsApp evita la vuelta en balde.`,
			photoHint: "La esquina o la calle, para que se reconozca el sitio."
		},
		{
			when: "Semana 3 · jueves",
			channel: "Instagram",
			format: "Confianza",
			title: "Una reseña, con permiso",
			copy: `Cuando alguien deja una reseña, se agradece en público y se cuenta qué cuidamos. No hace falta foto de la persona. Basta el texto y vuestra respuesta.`,
			photoHint: "Captura recortada de la reseña, sin datos de más."
		},
		{
			when: "Semana 4 · martes",
			channel: "Facebook",
			format: "Temporada",
			title: "Lo que más están pidiendo",
			copy: `En ${city}, estas semanas nos preguntan sobre todo por ${v.offer}. Si es tu caso, escríbenos y te decimos hueco real, no un «luego te digo».`,
			photoHint: "El trabajo en curso, honesto, sin montaje."
		},
		{
			when: "Semana 4 · viernes",
			channel: "Google",
			format: "Cierre",
			title: "Horario y forma de contacto",
			copy: `Recordatorio simple: ${p.name} en ${city}. Horario en la ficha. La forma más rápida de hablar con nosotros es el WhatsApp. Si no respondemos al momento, es porque estamos en el servicio.`,
			photoHint: "Ninguna foto nueva si no hay. Mejor no publicar que inventar."
		}
	].map((row, index) => ({
		...row,
		id: `post-${index + 1}`,
		approved: false
	}));
}
function zoneBenchmark(p) {
	const yours = p.reviews;
	return {
		yours,
		zone: Math.round(Math.max(yours + 12, 36) + p.competitorsStrong * 28)
	};
}
function reviewRequest(p, link) {
	const url = link.trim() || "(pega aquí el enlace de tu ficha de Google)";
	return `Hola, soy de ${p.name}. Si el servicio te ha ido bien, una reseña de un minuto en Google ayuda a que nos encuentren en ${p.city}. No hace falta que sea larga, y por supuesto no hay nada a cambio. El enlace: ${url}. Gracias por la confianza.`;
}
function hoursSince(iso) {
	const t = new Date(iso).getTime();
	if (Number.isNaN(t)) return 0;
	return (Date.now() - t) / 36e5;
}
function isStale(lead) {
	return lead.status === "nuevo" && hoursSince(lead.createdAt) >= 24;
}
function leadStats(leads) {
	return {
		received: leads.length,
		attended: leads.filter((l) => l.status !== "nuevo").length,
		quoted: leads.filter((l) => l.status === "presupuesto" || l.status === "reserva" || l.status === "recurrente").length,
		closed: leads.filter((l) => l.status === "reserva" || l.status === "recurrente").length,
		stale: leads.filter(isStale).length
	};
}
function sameBusiness(a, b) {
	return a.name.trim().toLowerCase() === b.name.trim().toLowerCase() && a.city.trim().toLowerCase() === b.city.trim().toLowerCase();
}
var PLANS = [
	{
		id: "diag",
		name: "Diagnóstico",
		price: "0 €",
		who: "Cualquier negocio",
		items: [
			"Escaneo guiado, sin entrar en tu cuenta",
			"Informe en lenguaje llano",
			"Tres acciones, no una lista"
		]
	},
	{
		id: "esencial",
		name: "Esencial",
		price: "29 €",
		period: "/mes",
		who: "Autónomos y microempresas",
		featured: true,
		items: [
			"Ficha de Google al día",
			"Circuito de reseñas",
			"WhatsApp y plantillas",
			"Panel básico"
		]
	},
	{
		id: "pro",
		name: "Pro",
		price: "79 €",
		period: "/mes",
		who: "Pymes con equipo",
		items: [
			"Todo lo de Esencial",
			"Contenido local",
			"Bandeja de contactos",
			"Comparativa de zona"
		]
	},
	{
		id: "plus",
		name: "Confía360+",
		price: "A medida",
		who: "Quien quiere que lo hagamos",
		items: [
			"La herramienta",
			"Acompañamiento humano",
			"Ejecución parcial",
			"Revisión cada mes"
		]
	}
];
var NEXT_MODULES = [
	{
		id: "formacion",
		title: "Formación digital",
		text: "Microclases para quien lleva el negocio, sin jerga y sin convertir el oficio en un curso."
	},
	{
		id: "web",
		title: "Web sencilla",
		text: "Una página que pide WhatsApp, enseña servicios y carga rápido en el móvil."
	},
	{
		id: "auto",
		title: "Automatizaciones",
		text: "La petición de reseña y el recordatorio salen solos. Tú apruebas el texto."
	},
	{
		id: "comercial",
		title: "Gestión comercial",
		text: "Del primer mensaje al presupuesto, sin perder el hilo en el móvil personal."
	}
];
function areaById(id) {
	return AREAS.find((a) => a.id === id);
}
function narrativeKey(profile, total) {
	return [
		profile.name.trim(),
		profile.city.trim(),
		profile.sector,
		String(total),
		String(profile.reviews),
		String(profile.replyRate)
	].join("|");
}
var KEY = "confia360-visibility-v1";
var empty = {
	profile: null,
	tasks: [],
	leads: [],
	reviews: [],
	posts: [],
	extraReviews: 0,
	checkins: [],
	interests: [],
	reviewLink: "",
	narrative: null
};
function snapshot(state) {
	return {
		profile: state.profile,
		tasks: state.tasks,
		leads: state.leads,
		reviews: state.reviews,
		posts: state.posts,
		extraReviews: state.extraReviews,
		checkins: state.checkins,
		interests: state.interests,
		reviewLink: state.reviewLink,
		narrative: state.narrative
	};
}
function save(state) {
	if (typeof localStorage === "undefined") return;
	localStorage.setItem(KEY, JSON.stringify(snapshot(state)));
}
var useVis = create((set, get) => ({
	...empty,
	hydrate: (data) => set({
		...empty,
		...data
	}),
	applyProfile: (profile) => {
		const prev = get();
		const same = prev.profile ? sameBusiness(prev.profile, profile) : false;
		const fresh = buildTasks(profile);
		const done = new Set((same ? prev.tasks : []).filter((t) => t.done).map((t) => t.id));
		const next = {
			profile,
			tasks: fresh.map((task) => ({
				...task,
				done: done.has(task.id)
			})),
			leads: same && prev.leads.length ? prev.leads : buildLeads(profile),
			reviews: same && prev.reviews.length ? prev.reviews : buildReviews(profile),
			posts: same && prev.posts.length ? prev.posts : buildPosts(profile),
			extraReviews: same ? prev.extraReviews : 0,
			checkins: same ? prev.checkins : [],
			interests: same ? prev.interests : [],
			reviewLink: same ? prev.reviewLink : "",
			narrative: same ? prev.narrative : null
		};
		set(next);
		save(next);
	},
	toggleTask: (id) => {
		const next = {
			...snapshot(get()),
			tasks: get().tasks.map((t) => t.id === id ? {
				...t,
				done: !t.done
			} : t)
		};
		set(next);
		save(next);
	},
	setLeadStatus: (id, status) => {
		const next = {
			...snapshot(get()),
			leads: get().leads.map((l) => l.id === id ? {
				...l,
				status
			} : l)
		};
		set(next);
		save(next);
	},
	addLead: (input) => {
		const lead = {
			id: `lead-${Date.now()}`,
			name: input.name.trim(),
			channel: input.channel,
			note: input.note.trim(),
			status: "nuevo",
			createdAt: (/* @__PURE__ */ new Date()).toISOString()
		};
		if (!lead.name) return;
		const next = {
			...snapshot(get()),
			leads: [lead, ...get().leads]
		};
		set(next);
		save(next);
	},
	removeLead: (id) => {
		const next = {
			...snapshot(get()),
			leads: get().leads.filter((l) => l.id !== id)
		};
		set(next);
		save(next);
	},
	setReply: (id, text) => {
		const next = {
			...snapshot(get()),
			reviews: get().reviews.map((r) => r.id === id ? {
				...r,
				suggestedReply: text
			} : r)
		};
		set(next);
		save(next);
	},
	markReplied: (id) => {
		const next = {
			...snapshot(get()),
			reviews: get().reviews.map((r) => r.id === id ? {
				...r,
				replied: !r.replied
			} : r)
		};
		set(next);
		save(next);
	},
	togglePost: (id) => {
		const next = {
			...snapshot(get()),
			posts: get().posts.map((p) => p.id === id ? {
				...p,
				approved: !p.approved
			} : p)
		};
		set(next);
		save(next);
	},
	setReviewLink: (link) => {
		const next = {
			...snapshot(get()),
			reviewLink: link
		};
		set(next);
		save(next);
	},
	addCheckin: (note) => {
		const clean = note.trim();
		if (!clean) return;
		const next = {
			...snapshot(get()),
			checkins: [{
				id: `c-${Date.now()}`,
				at: (/* @__PURE__ */ new Date()).toISOString(),
				note: clean
			}, ...get().checkins].slice(0, 12)
		};
		set(next);
		save(next);
	},
	addReviewLogged: () => {
		const next = {
			...snapshot(get()),
			extraReviews: get().extraReviews + 1
		};
		set(next);
		save(next);
	},
	toggleInterest: (id) => {
		const has = get().interests.includes(id);
		const next = {
			...snapshot(get()),
			interests: has ? get().interests.filter((x) => x !== id) : [...get().interests, id]
		};
		set(next);
		save(next);
	},
	setNarrative: (narrative) => {
		const next = {
			...snapshot(get()),
			narrative
		};
		set(next);
		save(next);
	},
	reset: () => {
		set(empty);
		save(empty);
	}
}));
var hydrated = false;
function readStored() {
	if (typeof localStorage === "undefined") return null;
	const raw = localStorage.getItem(KEY);
	if (!raw) return null;
	try {
		const data = JSON.parse(raw);
		if (!data || typeof data !== "object") return null;
		return {
			...empty,
			...data
		};
	} catch {
		return null;
	}
}
function useVisibilityReady() {
	const hydrate = useVis((s) => s.hydrate);
	const [ready, setReady] = (0, import_react.useState)(hydrated);
	(0, import_react.useEffect)(() => {
		if (!hydrated) {
			const stored = readStored();
			if (stored) hydrate(stored);
			hydrated = true;
		}
		setReady(true);
	}, [hydrate]);
	return ready;
}
//#endregion
export { sizeLine as C, zoneBenchmark as E, sectorLabel as S, useVisibilityReady as T, isStale as _, LEAD_CHANNELS as a, openWhatsApp as b, PLANS as c, ScoreRing as d, Wordmark as f, hoursSince as g, effectiveProfile as h, EXAMPLE as i, SECTORS as l, diagnose as m, BLANK as n, LEAD_STATUS as o, areaById as p, CopyButton as r, NEXT_MODULES as s, AREAS as t, SIZES as u, leadStats as v, useVis as w, reviewRequest as x, narrativeKey as y };
