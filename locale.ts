import journeys from "./journeys.txt?raw";
import additions from "./guide-strings.txt?raw";
export const languages = ["en", "fr", "ru", "it", "es"];
export const labels = ["English", "Français", "Русский", "Italiano", "Español"];
const rows = `
nav|Tours;Destination;Travel Guide;About Us|Circuits;Destination;Guide de voyage;À propos|Туры;Направление;Путеводитель;О нас|Tour;Destinazione;Guida di viaggio;Chi siamo|Circuitos;Destino;Guía de viaje;Quiénes somos
plan|Plan the Trip|Planifier le voyage|План поездки|Pianifica il viaggio|Planifica tu viaje
language|Language|Langue|Язык|Lingua|Idioma
dark|Dark mode|Mode sombre|Тёмная тема|Tema scuro|Modo oscuro
menu|Menu|Menu|Меню|Menu|Menú
close|Close|Fermer|Закрыть|Chiudi|Cerrar
headline|your way.|à votre façon.|по-вашему.|a modo tuo.|a tu manera.
tag|Tailor-made island tours|Circuits sur mesure|Индивидуальные туры|Tour su misura|Viajes a medida
intro|From misty tea trails to palm-fringed beaches, explore Sri Lanka on a private tour crafted by locals.|Des plantations de thé aux plages bordées de palmiers, découvrez le Sri Lanka en circuit privé avec notre équipe locale.|От туманных чайных плантаций до пляжей с пальмами — откройте Шри-Ланку в частном туре с местной командой.|Dalle piantagioni di tè alle spiagge di palme, scopri lo Sri Lanka con un tour privato ideato da chi vive qui.|Desde los senderos del té hasta las playas de palmeras, descubre Sri Lanka en un viaje privado diseñado por nuestro equipo local.
explore|Explore tours|Voir les circuits|Все туры|Esplora i tour|Ver circuitos
trust|Local team;Flexible trips;Personal support|Équipe locale;Flexibilité;Suivi personnalisé|Местная команда;Гибкие туры;Поддержка|Team locale;Flessibilità;Assistenza|Equipo local;Flexibilidad;Atención personal
places|Sigiriya Rock Fortress;Nine Arches Bridge, Ella;Mirissa Beach;Galle Lighthouse|Rocher de Sigiriya;Pont aux neuf arches, Ella;Plage de Mirissa;Phare de Galle|Скала Сигирия;Девятиарочный мост, Элла;Пляж Мириссы;Маяк Галле|Rocca di Sigiriya;Ponte dei nove archi, Ella;Spiaggia di Mirissa;Faro di Galle|Fortaleza de Sigiriya;Puente de los Nueve Arcos;Playa de Mirissa;Faro de Galle
photos|Previous photo;Next photo|Photo précédente;Photo suivante|Предыдущее фото;Следующее фото|Foto precedente;Foto successiva|Foto anterior;Foto siguiente
vibes|Beaches;Safaris;Families;Culture;Honeymoon;Wellness;Adventure|Plages;Safaris;Famille;Culture;Lune de miel;Bien-être;Aventure|Пляжи;Сафари;Семья;Культура;Медовый месяц;Отдых;Приключения|Spiagge;Safari;Famiglia;Cultura;Luna di miele;Benessere;Avventura|Playas;Safaris;Familia;Cultura;Luna de miel;Bienestar;Aventura
vibeTitle|What’s your;vibe?|Quelle est votre;envie ?|Что вам;по душе?|Cosa ti;ispira?|¿Qué te;apetece?
ideas|Swim in Mirissa and watch the sunset from Coconut Tree Hill.;Look for leopards among the rocky outcrops of Yala.;Ride a tuk-tuk through Galle and spot turtles on the coast.;Climb Sigiriya and explore the cave temples of Dambulla.;Share a sunset sail and a quiet dinner in Tangalle.;Slow down with sunrise yoga and tea in the hills of Kandy.;Hike Little Adam’s Peak for views across Ella Gap.|Baignade à Mirissa et coucher du soleil à Coconut Tree Hill.;Cherchez les léopards parmi les rochers de Yala.;Parcourez Galle en tuk-tuk et observez les tortues sur la côte.;Gravissez Sigiriya et explorez les grottes de Dambulla.;Voile au crépuscule et dîner en tête-à-tête à Tangalle.;Yoga au lever du soleil et thé sur les hauteurs de Kandy.;Montez au Little Adam’s Peak pour admirer la vallée d’Ella.|Искупайтесь в Мириссе и встретьте закат на Кокосовом холме.;Ищите леопардов среди скал Ялы.;Прокатитесь по Галле на тук-туке и понаблюдайте за черепахами.;Поднимитесь на Сигирию и посетите пещерные храмы Дамбуллы.;Встречайте закат под парусом и ужинайте вдвоём в Тангалле.;Начните утро с йоги и чая в холмах Канди.;Полюбуйтесь долиной Эллы с Малого пика Адама.|Nuota a Mirissa e ammira il tramonto da Coconut Tree Hill.;Cerca i leopardi fra le rocce di Yala.;Esplora Galle in tuk-tuk e osserva le tartarughe sulla costa.;Sali a Sigiriya ed esplora le grotte di Dambulla.;Vela al tramonto e cena a due a Tangalle.;Yoga all’alba e tè sulle colline di Kandy.;Sali sul Little Adam’s Peak per ammirare la valle di Ella.|Nada en Mirissa y disfruta del atardecer desde Coconut Tree Hill.;Busca leopardos entre las rocas de Yala.;Recorre Galle en tuk-tuk y observa tortugas en la costa.;Sube a Sigiriya y explora los templos de Dambulla.;Navega al atardecer y cena en pareja en Tangalle.;Yoga al amanecer y té en las colinas de Kandy.;Sube al Little Adam’s Peak para contemplar el valle de Ella.
build|Build this trip|Créer ce voyage|Выбрать тур|Crea il viaggio|Crear viaje
builder|Trip builder|Votre itinéraire|Планировщик|Crea il tuo tour|Diseña tu viaje
steps|Who’s travelling?;When would you like to go?;Choose your vibe;Group size|Qui voyage ?;Quand souhaitez-vous partir ?;Votre envie;Nombre de voyageurs|Кто едет?;Когда хотите поехать?;Стиль отдыха;Размер группы|Chi parte?;Quando vuoi partire?;Scegli lo stile;Numero di persone|¿Quién viaja?;¿Cuándo quieres viajar?;Elige tu estilo;Tamaño del grupo
types|Solo;Couple;Family;Friends|Solo;Couple;Famille;Amis|Один;Пара;Семья;Друзья|Solo;Coppia;Famiglia;Amici|Solo;Pareja;Familia;Amigos
flex|Flexible dates|Dates flexibles|Гибкие даты|Date flessibili|Fechas flexibles
reset|Reset / Show all|Réinitialiser / Tout voir|Сбросить / Показать всё|Ripristina / Mostra tutto|Reiniciar / Ver todo
private|12 days • Private tour|12 jours • Circuit privé|12 дней • Частный тур|12 giorni • Tour privato|12 días • Viaje privado
per|per person|par personne|на человека|a persona|por persona
includes|Double Rooms · Breakfast + Dinner;Transport · Taxes|Chambres doubles · Petit déjeuner + dîner;Transport · Taxes|Двухместные номера · Завтрак + ужин;Транспорт · Налоги|Camere doppie · Colazione + cena;Trasporto · Tasse|Habitaciones dobles · Desayuno + cena;Transporte · Impuestos
valid|Valid through 31 December 2027|Valable jusqu’au 31 décembre 2027|Действует до 31 декабря 2027 г.|Valido fino al 31 dicembre 2027|Válido hasta el 31 de diciembre de 2027
guide|The island;by month|L’île;au fil des mois|Остров;по месяцам|L’isola;mese per mese|La isla;mes a mes
guideHint|Choose a month, then tap a pin to explore.|Choisissez le mois puis touchez un repère.|Выберите месяц и нажмите на метку.|Scegli il mese e tocca un punto sulla mappa.|Elige un mes y toca un punto en el mapa.
use|Add to postcard|Ajouter à la carte|Добавить в открытку|Aggiungi alla cartolina|Añadir a la postal
activities|Walk the fort ramparts at sunset.;Watch for whales on a guided boat trip.;Climb the rock fortress before the heat.;Follow a guide through the tea gardens.;Try a surf lesson on the east coast.;Snorkel around the reefs of Pigeon Island.;Look for elephants on a park safari.;Visit the painted cave temples.;Explore the old town and its colourful markets.;Walk around the lake and visit the temple.;Look for leopards with a wildlife guide.;Visit the museum and explore the food stalls.|Parcourez les remparts au coucher du soleil.;Observez les baleines en bateau avec un guide.;Gravissez le rocher avant la chaleur.;Visitez les plantations de thé avec un guide.;Essayez le surf sur la côte est.;Explorez les récifs de Pigeon Island avec masque et tuba.;Partez en safari à la recherche des éléphants.;Visitez les grottes ornées de fresques.;Explorez la vieille ville et ses marchés colorés.;Faites le tour du lac et visitez le temple.;Cherchez des léopards avec un guide.;Visitez le musée et goûtez les spécialités de rue.|Прогуляйтесь по стенам форта на закате.;Отправьтесь на лодке с гидом наблюдать за китами.;Поднимитесь на скалу до наступления жары.;Погуляйте с гидом по чайным плантациям.;Возьмите урок сёрфинга на восточном побережье.;Поплавайте с маской у рифов острова Пиджен.;Понаблюдайте за слонами на сафари.;Посетите расписные пещерные храмы.;Изучите старый город и яркие рынки.;Обойдите озеро и посетите храм.;Ищите леопардов с опытным гидом.;Посетите музей и попробуйте уличную еду.|Passeggia sui bastioni al tramonto.;Osserva le balene in barca con una guida.;Sali sulla rocca prima che faccia caldo.;Visita le piantagioni di tè con una guida.;Prova il surf sulla costa orientale.;Fai snorkeling tra le barriere di Pigeon Island.;Cerca gli elefanti con un safari nel parco.;Visita i templi rupestri dipinti.;Esplora la città vecchia e i mercati colorati.;Passeggia intorno al lago e visita il tempio.;Cerca i leopardi con una guida.;Visita il museo e assaggia il cibo di strada.|Pasea por las murallas al atardecer.;Observa ballenas en barco con un guía.;Sube a la fortaleza antes de que apriete el calor.;Recorre los jardines de té con un guía.;Prueba el surf en la costa este.;Haz esnórquel en los arrecifes de Pigeon Island.;Busca elefantes en un safari por el parque.;Visita los templos rupestres pintados.;Explora el casco antiguo y sus mercados.;Rodea el lago y visita el templo.;Busca leopardos con un guía de fauna.;Visita el museo y prueba la comida callejera.
about|We’re Trip Sri Lanka|Nous sommes Trip Sri Lanka|Мы — Trip Sri Lanka|Siamo Trip Sri Lanka|Somos Trip Sri Lanka
bio|Our local team plans private journeys around your interests. Tell us what you’d love to see, and we’ll help you choose the stops, stays and pace.|Notre équipe locale conçoit des voyages privés selon vos envies. Racontez-nous vos rêves et nous vous aiderons à choisir les étapes, les hébergements et le rythme.|Наша местная команда создаёт частные туры по вашим интересам. Расскажите о своих планах, и мы поможем выбрать маршрут, отели и темп поездки.|Il nostro team locale crea viaggi privati su misura. Raccontaci cosa vorresti vedere e ti aiuteremo a scegliere tappe, alloggi e ritmo.|Nuestro equipo local organiza viajes privados a medida. Cuéntanos qué quieres conocer y te ayudaremos a elegir las paradas, el alojamiento y el ritmo.
fairs|Global Travel Fairs|Salons internationaux du tourisme|Международные выставки туризма|Fiere internazionali del turismo|Ferias internacionales de turismo
reviews|Guest words|Paroles de voyageurs|Отзывы гостей|Voci dei viaggiatori|Nuestros viajeros
sitemap|Sitemap|Plan du site|Карта сайта|Mappa del sito|Mapa del sitio
hotels|Hotels|Hôtels|Отели|Hotel|Hoteles
stays|Beach resort;Hill Country bungalow;Boutique hotel|Hôtel de plage;Bungalow en montagne;Hôtel de charme|Пляжный курорт;Бунгало в горах;Бутик-отель|Resort sul mare;Bungalow in collina;Boutique hotel|Resort de playa;Bungaló de montaña;Hotel boutique
stayHint|Choose a stay for your enquiry.|Choisissez un hébergement pour votre demande.|Выберите проживание для запроса.|Scegli un alloggio per la richiesta.|Elige alojamiento para tu consulta.
concierge|Island concierge|Conciergerie|Консьерж|Concierge|Conserjería
ask|Ask us about routes, stays or your travel dates.|Parlons itinéraires, hébergements et dates.|Спросите нас о маршрутах, отелях или датах.|Chiedici informazioni su itinerari, alloggi o date.|Pregúntanos por rutas, alojamiento o fechas.
time|Daytime;Nighttime|Jour;Nuit|День;Ночь|Giorno;Notte|Día;Noche
card|Send a postcard|Envoyer une carte|Отправить открытку|Invia una cartolina|Envía una postal
hint|Tap the highlighted words and pick 2–3 stickers.|Touchez les mots surlignés et choisissez 2 à 3 autocollants.|Нажмите на выделенные слова и выберите 2–3 наклейки.|Tocca le parole evidenziate e scegli 2–3 adesivi.|Toca las palabras resaltadas y elige 2 o 3 pegatinas.
letter|Dear Trip Sri Lanka,;I’m planning a trip.;From;to|Bonjour Trip Sri Lanka,;Je prépare un voyage.;Du;au|Здравствуйте, Trip Sri Lanka!;Планирую поездку.;С;по|Ciao Trip Sri Lanka,;Vorrei organizzare un viaggio.;Dal;al|Hola, Trip Sri Lanka:;Quiero organizar un viaje.;Del;al
any|Any size|Taille libre|Любой размер|Qualsiasi numero|Cualquier tamaño
send|Email;Copy;Copied!;Select and copy|E-mail;Copier;Copié !;Sélectionner et copier|Почта;Копировать;Скопировано!;Выберите и скопируйте|Email;Copia;Copiato!;Seleziona e copia|Correo;Copiar;¡Copiado!;Seleccionar y copiar
error|Choose at least two stickers.;Choose both dates with departure after arrival.|Choisissez au moins deux autocollants.;Sélectionnez les deux dates dans l’ordre.|Выберите хотя бы две наклейки.;Укажите обе даты в правильном порядке.|Scegli almeno due adesivi.;Scegli entrambe le date in ordine.|Elige al menos dos pegatinas.;Elige ambas fechas en orden.
stickers|Tuk-tuk;Train;Elephant;Sigiriya;Whale;Lighthouse;Tea;Lotus;Peacock;Bird;Sun;Palm;Boat|Tuk-tuk;Train;Éléphant;Sigiriya;Baleine;Phare;Thé;Lotus;Paon;Oiseau;Soleil;Palmier;Bateau|Тук-тук;Поезд;Слон;Сигирия;Кит;Маяк;Чай;Лотос;Павлин;Птица;Солнце;Пальма;Лодка|Tuk-tuk;Treno;Elefante;Sigiriya;Balena;Faro;Tè;Loto;Pavone;Uccello;Sole;Palma;Barca|Tuk-tuk;Tren;Elefante;Sigiriya;Ballena;Faro;Té;Loto;Pavo real;Ave;Sol;Palmera;Barco
`
  .trim()
  .split("\n");
rows.push(...journeys.trim().split(/\r?\n/));
rows.push(...additions.trim().split(/\r?\n/));
const dictionary = new Map(
  rows.map((row) => {
    const [key, ...values] = row.split("|");
    if (
      values.length !== languages.length ||
      values.some(
        (v) => !v || v.split(";").length !== values[0].split(";").length,
      )
    )
      throw Error(key);
    return [key, values] as const;
  }),
);
export function translate(lang: string, key: string) {
  const value = dictionary.get(key)?.[languages.indexOf(lang)];
  if (!value) throw Error("Missing translation " + key);
  return value;
}
