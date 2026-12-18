const STRIPE_URL = 'https://buy.stripe.com/00w14gfSQ8Je75fbuDg7e09';
const DRIVE_URL = 'https://drive.google.com/drive/folders/1W-VprcuPH0AihEVFtYR3d3zIJM50iQdz';

// Add paths to public reading screenshots here; static hosting cannot scan folders at runtime.
const readingImages = [
  './Reading full, public.png',
  './Example public reading.png',
  './Full reading example.png',
  './Full reading example 2.png',
  // './images/full-public-reading.jpg',
  // './images/reading-1.jpg',
  // './images/reading-2.jpg',
];

const translations = {
  en: {
    brandSub: 'TAROT & ENERGY', headerNote: 'A LITTLE LESS MAGIC. A LOT MORE TRUTH.', languageLabel: 'Choose language', home: 'Daisy B — home',
    orbitLabel: 'THE PRESENT IS EVERYTHING', artCaption: 'AS ABOVE, SO WITHIN', heroSide: 'CLARITY · NOT COMFORT · DAISY B', tickerTruth: 'TRUTH OVER COMFORT', tickerNow: 'THE POWER OF NOW', tickerPromises: 'NO FALSE PROMISES', tickerCome: 'COME AS YOU ARE', manifestoIndex: 'THE MANIFESTO / 01', dialogHub: '/ THE LUNAR HUB',
    heroEyebrow: 'FOR THE WILDLY SELF-AWARE', heroTitle1: 'The truth is', heroTitle2: 'your power.',
    heroDescription: 'No predictions. No sugarcoating. Just honest readings that bring you back to the one place you can change anything: right here, right now.',
    request: 'Request a reading / Donate', explore: 'Explore the lunar hub', heroSignature: 'LONG-TIME PRACTITIONER\nDIRECT. INTUITIVE. UNFILTERED.',
    hubEyebrow: 'YOUR JOURNEY STARTS HERE', hubTitle: 'Enter the', hubTitleEm: 'lunar hub.', hubDescription: 'Six doorways. One honest conversation.\nChoose what calls to you.',
    manifesto: "90% of tarot readers tell you what you want to hear. Here, I tell you what you DON'T want to hear.",
    closingEyebrow: 'YOUR NEXT CHAPTER STARTS NOW', closingTitle: 'Ready for the', closingEm: 'real thing?', closingText: "Clarity isn't always comfortable. But it changes everything.",
    footer: 'Tarot, energy & the courage to see clearly.', footerNote: 'MADE FOR THE PRESENT MOMENT', close: 'Close', zoom: 'Zoom image', zoomOut: 'Zoom out',
    chatTitle: 'The lunar assistant', chatStatus: 'A little clarity, right now.', chatToggle: 'NEED CLARITY?', chatInputLabel: 'Ask a question', chatPlaceholder: 'Ask me something...', send: 'Send message',
    portalLabel: 'Open portal', readingImage: 'Public reading', archive: 'Consult full readings archive', archiveLong: 'Consult full readings archive (Google Drive)',
    proofCta: 'Be the next one to get real clarity', donationNote: 'The available payment amounts and options are shown securely at Stripe checkout. A free contribution may not be available there.',
    guideNote: 'These resources are for reflection and relaxation, not medical treatment. Frequency claims are not established medical benefits.',
    cards: [
      { category: 'THE PHILOSOPHY', title: 'The honest truth', desc: 'A different kind of reading starts here.', icon: '✳', lead: "You don't need another beautiful lie.", paragraphs: ["Many readers tell you what you want to hear. Daisy B is a long-time practitioner who chooses honesty over reassurance, even when the truth is uncomfortable.", "Claims of predicting the future sell certainty that no one can have. A promise that you will meet a rich man is a fantasy, not a fact."], quote: 'Clarity is more useful than comfort.' },
      { category: 'THE METHODOLOGY', title: 'The way I read', desc: 'Tarot, oracle & direct energy.', icon: '☾', lead: 'Three ways in. One intention: clarity.', paragraphs: ['Every reading meets you where you are, with a direct look at the patterns and energy present now.'], methods: [['01', 'Tarot', 'A surgical tool for uncovering hidden dynamics, unspoken truths and what is blocked beneath the surface.'], ['02', 'Oracle cards', 'A way to identify alignment, find clarity and explore practical next steps.'], ['03', 'Direct energy', "Don't like cards? Choose a direct energy reading without cards: pure intuition focused on your current energetic state."]] },
      { category: 'THE PRESENT', title: 'The future isn’t written', desc: 'Your power lives in the present.', icon: '◐', lead: 'The future does not exist yet.', paragraphs: ["Readers who claim to predict the future are lying to you, selling you a certainty they cannot have. The future is built by your present actions and blocks—not by someone else's promises.", 'My approach stays strictly in the present: exposing blind spots, unspoken truths and current energetic blockages so you can act right now.'], quote: 'The only moment you can move is this one.' },
      { category: 'THE PROOF', title: 'Real readings', desc: 'See the work for yourself.', icon: '✧', lead: 'No smoke and mirrors. Just real readings.', paragraphs: ['Explore public examples of the work. Open an image to look closer, or visit the full public archive.'] },
      { category: 'THE EXCHANGE', title: 'Give what feels right', desc: 'A different approach to donation.', icon: '◇', lead: 'A gift should not come with a rigid price tag.', paragraphs: ['A true gift or donation should never be monetized with rigid prices. Because of the high volume of requests, I use a structured donation system: pay what you can, or what you feel the reading is worth, starting from €0 / any amount.', 'Your support makes it possible to continue this work. Give from a place that feels honest to you.'], quote: 'An exchange rooted in trust.' },
      { category: 'THE SANCTUARY', title: 'Care for your soul', desc: 'Free resources for your own journey.', icon: '✺', lead: 'A little space to return to yourself.', paragraphs: ['Learn about the history of the cards, or take a quiet moment with audio chosen for grounding and reflection. These resources are free to explore.'] }
    ],
    resources: [
      ['HISTORY', 'The origins of tarot', 'Explore the 15th-century Visconti-Sforza decks and tarot’s history as a card game and later a tool for psychological and energetic reflection.', 'https://www.metmuseum.org/perspectives/tarot-2'],
      ['LISTEN', '432 Hz soundscapes', 'A singing-bowl sound bath for a moment of stillness.', 'https://www.youtube.com/watch?v=TSocDw9Pwno'],
      ['LISTEN', '528 Hz soundscapes', 'Explore music for quiet reflection.', 'https://www.youtube.com/watch?v=gMKdMmpK1T8'],
      ['CHAKRAS', 'Root to crown', 'Explore music for seven-chakra reflection.', 'https://www.youtube.com/watch?v=7zPhj7gmlyc'],
      ['LISTEN', 'Positive subliminals', 'Explore positive affirmations and subliminal audio.', 'https://www.youtube.com/results?search_query=positive+subliminal+affirmations']
    ],
    chat: {
      welcome: "Hello, I'm your lunar assistant. Ask me about the readings, explore the archive, or draw a reality check.",
      how: 'How does it work?', future: 'Why no predictions?', energy: 'Energy or cards?', donate: 'How do I donate?', draw: 'Draw a reality check', stripe: 'Donate / request', proofs: 'View real readings',
      howAnswer: 'Daisy uses tarot, oracle cards or direct energy to explore what is happening now: blind spots, blocks and practical ways forward. Use the request button to visit the donation page.',
      futureAnswer: 'The future does not exist yet. Your actions and present circumstances shape what comes next; no reader can promise a fixed outcome.',
      energyAnswer: 'Tarot explores hidden dynamics; oracle cards support clarity and alignment. Direct energy readings use intuition without any cards.',
      donateAnswer: 'Give what you can or what the reading feels worth. Open the secure Stripe page to see its available payment options.',
      fallback: 'I can help with how readings work, the present-only approach, cards versus energy, or donations. Choose a question below.',
      drawIntro: 'Your one-card reality check:\n',
      reflections: ['The Mirror — What truth have you been avoiding because it asks you to change?', 'The Crossroads — Indecision is still a choice. What is one step you can take today?', 'The Boundary — Being available to everyone is not the same as being honest with yourself.', 'The Lantern — Look at the pattern, not the promise. What is actually happening now?', 'The Anchor — You cannot control their actions. Bring your energy back to yours.', 'The Key — Clarity without action is just another way to stay stuck.']
    }
  },
  fr: {
    brandSub: 'TAROT & ÉNERGIE', headerNote: 'UN PEU MOINS DE MAGIE. BEAUCOUP PLUS DE VÉRITÉ.', languageLabel: 'Choisir la langue', home: 'Daisy B — accueil',
    orbitLabel: 'LE PRÉSENT EST ESSENTIEL', artCaption: 'LE CIEL EN SOI', heroSide: 'CLARTÉ · PAS COMPLAISANCE · DAISY B', tickerTruth: 'LA VÉRITÉ AVANT LE CONFORT', tickerNow: 'LE POUVOIR DU PRÉSENT', tickerPromises: 'SANS FAUSSES PROMESSES', tickerCome: 'VENEZ COMME VOUS ÊTES', manifestoIndex: 'LE MANIFESTE / 01', dialogHub: '/ LE PORTAIL LUNAIRE',
    heroEyebrow: 'POUR LES ÂMES QUI VEULENT SE COMPRENDRE', heroTitle1: 'La vérité est', heroTitle2: 'votre pouvoir.',
    heroDescription: "Pas de prédictions. Pas de complaisance. Des lectures sincères qui vous ramènent au seul endroit où vous pouvez agir : ici et maintenant.",
    request: 'Demander une lecture / Faire un don', explore: 'Explorer le portail lunaire', heroSignature: 'PRATICIENNE DE LONGUE DATE\nDIRECTE. INTUITIVE. SANS FILTRE.',
    hubEyebrow: 'VOTRE VOYAGE COMMENCE ICI', hubTitle: 'Entrez dans le', hubTitleEm: 'portail lunaire.', hubDescription: 'Six portes. Une conversation sincère.\nChoisissez celle qui vous appelle.',
    manifesto: "90 % des tarologues vous disent ce que vous voulez entendre. Ici, je vous dis ce que vous ne voulez PAS entendre.",
    closingEyebrow: "VOTRE PROCHAIN CHAPITRE COMMENCE MAINTENANT", closingTitle: 'Prête à voir', closingEm: 'la vérité ?', closingText: "La clarté n'est pas toujours confortable. Mais elle change tout.",
    footer: 'Tarot, énergie et courage de voir clair.', footerNote: 'CRÉÉ POUR LE MOMENT PRÉSENT', close: 'Fermer', zoom: "Agrandir l’image", zoomOut: "Réduire l’image",
    chatTitle: "L'assistant lunaire", chatStatus: 'Un peu de clarté, maintenant.', chatToggle: 'BESOIN DE CLARTÉ ?', chatInputLabel: 'Poser une question', chatPlaceholder: 'Posez-moi une question...', send: 'Envoyer le message',
    portalLabel: 'Ouvrir le portail', readingImage: 'Lecture publique', archive: "Consulter les archives des lectures", archiveLong: 'Consulter toutes les archives des lectures (Google Drive)',
    proofCta: 'À votre tour de trouver une vraie clarté', donationNote: "Les montants et options disponibles sont indiqués sur la page sécurisée Stripe. Une contribution gratuite peut ne pas y être proposée.",
    guideNote: "Ces ressources invitent à la réflexion et à la détente ; elles ne sont pas un traitement médical. Les bienfaits médicaux attribués aux fréquences ne sont pas établis.",
    cards: [
      { category: 'LA PHILOSOPHIE', title: 'La vérité sans filtre', desc: 'Une autre façon de lire commence ici.', icon: '✳', lead: "Vous n'avez pas besoin d'un autre beau mensonge.", paragraphs: ["Beaucoup de tarologues vous disent ce que vous voulez entendre. Daisy B, praticienne de longue date, choisit la sincérité plutôt que les paroles rassurantes, même lorsque la vérité dérange.", "Prétendre prédire l'avenir revient à vendre une certitude que personne ne possède. Promettre que vous rencontrerez un homme riche est une fantaisie, pas un fait."], quote: 'La clarté est plus utile que le confort.' },
      { category: 'LA MÉTHODE', title: 'Ma façon de lire', desc: 'Tarot, oracle et énergie directe.', icon: '☾', lead: 'Trois approches. Une intention : la clarté.', paragraphs: ["Chaque lecture part de là où vous êtes et regarde directement les schémas et l'énergie présents."], methods: [['01', 'Tarot', 'Un outil chirurgical pour révéler les dynamiques cachées, les non-dits et les blocages sous la surface.'], ['02', 'Cartes oracle', "Pour identifier l'alignement, trouver de la clarté et explorer des pistes concrètes."], ['03', 'Énergie directe', "Vous n'aimez pas les cartes ? Choisissez une lecture énergétique directe sans cartes : une intuition pure centrée sur votre état énergétique actuel."]] },
      { category: 'LE PRÉSENT', title: "L'avenir n'est pas écrit", desc: 'Votre pouvoir est dans le présent.', icon: '◐', lead: "L'avenir n'existe pas encore.", paragraphs: ["Les personnes qui prétendent prédire l'avenir vous mentent et vous vendent une certitude qu'elles ne peuvent pas avoir. L'avenir se construit à partir de vos actions et de vos blocages présents, pas des promesses des autres.", "Mon approche se concentre uniquement sur le présent : révéler les angles morts, les vérités non dites et les blocages énergétiques actuels pour vous permettre d'agir maintenant."], quote: "Le seul moment où vous pouvez agir, c'est celui-ci." },
      { category: 'LES PREUVES', title: 'De vraies lectures', desc: 'Découvrez le travail par vous-même.', icon: '✧', lead: 'Pas de poudre aux yeux. De vraies lectures.', paragraphs: ["Découvrez des exemples publics de mon travail. Ouvrez une image pour l'agrandir ou consultez les archives publiques complètes."] },
      { category: "L'ÉCHANGE", title: 'Donnez selon votre ressenti', desc: 'Une autre approche du don.', icon: '◇', lead: "Un cadeau ne devrait pas avoir de prix imposé.", paragraphs: ["Un véritable cadeau ou don ne devrait jamais être monétisé avec des tarifs rigides. En raison du grand nombre de demandes, j'ai mis en place un système de don structuré : donnez ce que vous pouvez ou ce que la lecture vaut à vos yeux, à partir de 0 € / du montant de votre choix.", "Votre soutien permet de poursuivre ce travail. Donnez d'une manière qui vous semble juste."], quote: 'Un échange fondé sur la confiance.' },
      { category: 'LE SANCTUAIRE', title: 'Prenez soin de votre âme', desc: 'Des ressources gratuites pour votre chemin.', icon: '✺', lead: 'Un espace pour revenir à soi.', paragraphs: ["Découvrez l'histoire des cartes ou prenez un moment de calme avec des audios choisis pour l'ancrage et la réflexion. Ces ressources sont gratuites."] }
    ],
    resources: [
      ['HISTOIRE', 'Les origines du tarot', "Découvrez les jeux Visconti-Sforza du XVe siècle et l'histoire du tarot, jeu de cartes devenu outil de réflexion psychologique et énergétique.", 'https://www.metmuseum.org/perspectives/tarot-2'],
      ['ÉCOUTER', 'Ambiances à 432 Hz', 'Un bain sonore aux bols chantants pour un moment de calme.', 'https://www.youtube.com/watch?v=TSocDw9Pwno'],
      ['ÉCOUTER', 'Ambiances à 528 Hz', 'Explorez des musiques pour un moment de réflexion.', 'https://www.youtube.com/watch?v=gMKdMmpK1T8'],
      ['CHAKRAS', 'De la racine à la couronne', 'Une musique pour méditer sur les sept chakras.', 'https://www.youtube.com/watch?v=7zPhj7gmlyc'],
      ['ÉCOUTER', 'Subliminaux positifs', 'Explorez les affirmations positives et les audios subliminaux.', 'https://www.youtube.com/results?search_query=subliminaux+positifs']
    ],
    chat: {
      welcome: "Bonjour, je suis votre assistant lunaire. Posez-moi une question sur les lectures, explorez les archives ou tirez une carte de vérité.",
      how: 'Comment ça marche ?', future: 'Pourquoi pas de prédictions ?', energy: 'Énergie ou cartes ?', donate: 'Comment donner ?', draw: 'Tirer une carte de vérité', stripe: 'Donner / demander', proofs: 'Voir les lectures',
      howAnswer: "Daisy utilise le tarot, les cartes oracle ou l'énergie directe pour explorer le présent : angles morts, blocages et pistes concrètes. Le bouton de demande mène à la page de don.",
      futureAnswer: "L'avenir n'existe pas encore. Vos actions et vos circonstances présentes façonnent la suite ; personne ne peut promettre un résultat fixé.",
      energyAnswer: "Le tarot explore les dynamiques cachées ; l'oracle favorise la clarté et l'alignement. La lecture énergétique directe utilise l'intuition sans cartes.",
      donateAnswer: "Donnez ce que vous pouvez ou ce que la lecture vaut à vos yeux. Ouvrez la page Stripe sécurisée pour voir les options de paiement disponibles.",
      fallback: "Je peux vous renseigner sur les lectures, l'approche centrée sur le présent, les cartes et l'énergie ou les dons. Choisissez une question ci-dessous.",
      drawIntro: 'Votre carte de vérité :\n',
      reflections: ["Le miroir — Quelle vérité évitez-vous parce qu'elle vous demande de changer ?", "Le carrefour — Ne pas décider est aussi un choix. Quel pas pouvez-vous faire aujourd'hui ?", "La limite — Être disponible pour tout le monde ne signifie pas être honnête envers soi-même.", "La lanterne — Regardez le schéma, pas la promesse. Que se passe-t-il vraiment maintenant ?", "L'ancre — Vous ne contrôlez pas les actions des autres. Ramenez votre énergie vers les vôtres.", "La clé — La clarté sans action est une autre façon de rester bloqué."]
    }
  },
  es: {
    brandSub: 'TAROT Y ENERGÍA', headerNote: 'UN POCO MENOS DE MAGIA. MUCHA MÁS VERDAD.', languageLabel: 'Elegir idioma', home: 'Daisy B — inicio',
    orbitLabel: 'EL PRESENTE LO ES TODO', artCaption: 'COMO ARRIBA, ASÍ ADENTRO', heroSide: 'CLARIDAD · NO COMODIDAD · DAISY B', tickerTruth: 'LA VERDAD ANTES QUE LA COMODIDAD', tickerNow: 'EL PODER DEL AHORA', tickerPromises: 'SIN FALSAS PROMESAS', tickerCome: 'VEN TAL COMO ERES', manifestoIndex: 'EL MANIFIESTO / 01', dialogHub: '/ EL PORTAL LUNAR',
    heroEyebrow: 'PARA QUIENES QUIEREN CONOCERSE', heroTitle1: 'La verdad es', heroTitle2: 'tu poder.',
    heroDescription: 'Sin predicciones. Sin endulzar la realidad. Lecturas honestas que te devuelven al único lugar donde puedes cambiar algo: aquí y ahora.',
    request: 'Solicitar una lectura / Donar', explore: 'Explorar el portal lunar', heroSignature: 'PRACTICANTE DE LARGA TRAYECTORIA\nDIRECTA. INTUITIVA. SIN FILTROS.',
    hubEyebrow: 'TU VIAJE COMIENZA AQUÍ', hubTitle: 'Entra en el', hubTitleEm: 'portal lunar.', hubDescription: 'Seis puertas. Una conversación honesta.\nElige la que te llame.',
    manifesto: 'El 90 % de los lectores de tarot te dicen lo que quieres oír. Aquí te digo lo que NO quieres oír.',
    closingEyebrow: 'TU PRÓXIMO CAPÍTULO EMPIEZA AHORA', closingTitle: '¿Lista para', closingEm: 'la verdad?', closingText: 'La claridad no siempre es cómoda. Pero lo cambia todo.',
    footer: 'Tarot, energía y el valor de ver con claridad.', footerNote: 'HECHO PARA EL MOMENTO PRESENTE', close: 'Cerrar', zoom: 'Ampliar imagen', zoomOut: 'Reducir imagen',
    chatTitle: 'El asistente lunar', chatStatus: 'Un poco de claridad, ahora.', chatToggle: '¿NECESITAS CLARIDAD?', chatInputLabel: 'Haz una pregunta', chatPlaceholder: 'Pregúntame algo...', send: 'Enviar mensaje',
    portalLabel: 'Abrir portal', readingImage: 'Lectura pública', archive: 'Consultar archivo de lecturas', archiveLong: 'Consultar el archivo completo de lecturas (Google Drive)',
    proofCta: 'Sé la próxima persona en encontrar claridad real', donationNote: 'Los importes y opciones disponibles aparecen en la página segura de Stripe. Es posible que allí no se ofrezca una contribución gratuita.',
    guideNote: 'Estos recursos son para la reflexión y la relajación, no son un tratamiento médico. Los beneficios médicos atribuidos a las frecuencias no están establecidos.',
    cards: [
      { category: 'LA FILOSOFÍA', title: 'La verdad sin filtros', desc: 'Una forma diferente de leer empieza aquí.', icon: '✳', lead: 'No necesitas otra bonita mentira.', paragraphs: ['Muchos lectores te dicen lo que quieres oír. Daisy B, practicante de larga trayectoria, elige la honestidad antes que las palabras tranquilizadoras, incluso cuando la verdad incomoda.', 'Quienes dicen predecir el futuro venden una certeza que nadie puede tener. Prometer que conocerás a un hombre rico es una fantasía, no un hecho.'], quote: 'La claridad es más útil que la comodidad.' },
      { category: 'LA METODOLOGÍA', title: 'Mi forma de leer', desc: 'Tarot, oráculo y energía directa.', icon: '☾', lead: 'Tres caminos. Una intención: claridad.', paragraphs: ['Cada lectura parte de donde estás y observa directamente los patrones y la energía presentes.'], methods: [['01', 'Tarot', 'Una herramienta quirúrgica para descubrir dinámicas ocultas, verdades no dichas y bloqueos bajo la superficie.'], ['02', 'Cartas de oráculo', 'Para identificar la alineación, encontrar claridad y explorar pasos concretos.'], ['03', 'Energía directa', '¿No te gustan las cartas? Elige una lectura de energía directa sin cartas: intuición pura centrada en tu estado energético actual.']] },
      { category: 'EL PRESENTE', title: 'El futuro no está escrito', desc: 'Tu poder vive en el presente.', icon: '◐', lead: 'El futuro aún no existe.', paragraphs: ['Quienes afirman predecir el futuro te mienten y venden una certeza que no pueden tener. El futuro se construye con tus acciones y bloqueos presentes, no con las promesas de otra persona.', 'Mi enfoque se limita al presente: revelar puntos ciegos, verdades no dichas y bloqueos energéticos actuales para que puedas actuar ahora.'], quote: 'El único momento en el que puedes actuar es este.' },
      { category: 'LAS PRUEBAS', title: 'Lecturas reales', desc: 'Descubre el trabajo por ti.', icon: '✧', lead: 'Sin trucos. Solo lecturas reales.', paragraphs: ['Explora ejemplos públicos del trabajo. Abre una imagen para verla de cerca o visita el archivo público completo.'] },
      { category: 'EL INTERCAMBIO', title: 'Da lo que sientas justo', desc: 'Otra forma de entender la donación.', icon: '◇', lead: 'Un regalo no debería tener un precio rígido.', paragraphs: ['Un verdadero regalo o donación nunca debería monetizarse con precios rígidos. Debido al gran volumen de solicitudes, he creado un sistema de donación estructurado: aporta lo que puedas o lo que sientas que vale la lectura, desde 0 € / cualquier cantidad.', 'Tu apoyo permite que este trabajo continúe. Aporta desde un lugar que te resulte honesto.'], quote: 'Un intercambio basado en la confianza.' },
      { category: 'EL SANTUARIO', title: 'Cuida tu alma', desc: 'Recursos gratuitos para tu camino.', icon: '✺', lead: 'Un espacio para volver a ti.', paragraphs: ['Descubre la historia de las cartas o disfruta de un momento de calma con audios elegidos para conectar contigo y reflexionar. Estos recursos son gratuitos.'] }
    ],
    resources: [
      ['HISTORIA', 'Los orígenes del tarot', 'Descubre las barajas Visconti-Sforza del siglo XV y la historia del tarot como juego de cartas y luego como herramienta de reflexión psicológica y energética.', 'https://www.metmuseum.org/perspectives/tarot-2'],
      ['ESCUCHAR', 'Ambientes de 432 Hz', 'Un baño de sonido con cuencos para un momento de calma.', 'https://www.youtube.com/watch?v=TSocDw9Pwno'],
      ['ESCUCHAR', 'Ambientes de 528 Hz', 'Explora música para un momento de reflexión.', 'https://www.youtube.com/watch?v=gMKdMmpK1T8'],
      ['CHAKRAS', 'De la raíz a la corona', 'Explora música para reflexionar sobre los siete chakras.', 'https://www.youtube.com/watch?v=7zPhj7gmlyc'],
      ['ESCUCHAR', 'Subliminales positivos', 'Explora afirmaciones positivas y audios subliminales.', 'https://www.youtube.com/results?search_query=subliminales+positivos']
    ],
    chat: {
      welcome: 'Hola, soy tu asistente lunar. Pregúntame sobre las lecturas, explora el archivo o saca una carta de realidad.',
      how: '¿Cómo funciona?', future: '¿Por qué no predicciones?', energy: '¿Energía o cartas?', donate: '¿Cómo donar?', draw: 'Sacar una carta de realidad', stripe: 'Donar / solicitar', proofs: 'Ver lecturas reales',
      howAnswer: 'Daisy usa tarot, cartas de oráculo o energía directa para explorar lo que ocurre ahora: puntos ciegos, bloqueos y pasos prácticos. Usa el botón de solicitud para visitar la página de donación.',
      futureAnswer: 'El futuro aún no existe. Tus acciones y circunstancias actuales dan forma a lo que viene; nadie puede prometer un resultado fijo.',
      energyAnswer: 'El tarot explora dinámicas ocultas; el oráculo ayuda a encontrar claridad y alineación. La lectura de energía directa usa la intuición sin cartas.',
      donateAnswer: 'Aporta lo que puedas o lo que sientas que vale la lectura. Abre la página segura de Stripe para ver las opciones de pago disponibles.',
      fallback: 'Puedo ayudarte con las lecturas, el enfoque en el presente, las cartas y la energía o las donaciones. Elige una pregunta abajo.',
      drawIntro: 'Tu carta de realidad:\n',
      reflections: ['El espejo — ¿Qué verdad evitas porque te pide cambiar?', 'La encrucijada — No decidir también es una elección. ¿Qué paso puedes dar hoy?', 'El límite — Estar disponible para todos no es lo mismo que ser honesto contigo.', 'La linterna — Mira el patrón, no la promesa. ¿Qué está pasando realmente ahora?', 'El ancla — No puedes controlar las acciones de otros. Devuelve tu energía a las tuyas.', 'La llave — La claridad sin acción es otra forma de seguir estancado.']
    }
  }
};

const additions = {
  en: {
    navLabel: 'Main navigation', navHub: 'Lunar Hub', navPhilosophy: 'Philosophy', navMethod: 'Methodology', navProof: 'Real Readings', navPricing: 'Pricing & Donations', navSoul: 'Soul Care', navCta: 'Book / Donate',
    pageBack: '← Back to Lunar Hub / Home', pagePrevious: '← Previous', pageNext: 'Next',
    sendQuestion: 'Send Your Question', sendQuestionStep: 'Step 2: Send Your Question',
    gateEyebrow: 'ONE MOMENT BEFORE YOU CONTINUE', gateQuestion: 'Before sending your question: Did you complete your donation?',
    gateNo: 'No, not yet', gateYes: 'Yes, I donated',
    gateLocked: 'A donation (from €0 / pay what you can via Stripe) must be completed before you can submit your question.',
    gateDonate: 'Donate Now on Stripe ↗',
    questionEyebrow: 'YOUR READING · STEP 2', questionTitle: 'Send Your Question',
    questionIntro: 'Share what is happening in the present, and attach your proof of donation.',
    questionName: 'Name / Pseudo', questionEmail: 'Your Email (to receive your reading)', questionType: 'Reading Type',
    typeTarot: 'Tarot — Unspoken Blocks', typeOracle: 'Oracle — Clarity & Solutions', typeEnergy: 'Direct Energy — No Cards',
    questionProof: 'Proof of Donation (Mandatory Attachment)',
    questionProofHelp: 'Please attach your proof of donation — Stripe receipt screenshot or PDF, thank you.',
    questionMessage: 'Your Question / Current Situation',
    questionPlaceholder: 'Please focus on what is happening now; readings do not predict the future.',
    questionSubmit: 'Send Your Question', questionSending: 'Sending securely…',
    questionSuccess: 'Your question and donation proof have been sent. Thank you.',
    questionFallback: 'If needed, contact us using your email app.',
    questionError: 'We could not send your question. Please try again in a moment.',
    questionTooLarge: 'Please choose an image or PDF smaller than 3 MB.',
    questionInvalidFile: 'Please attach an image or PDF as proof of donation.',
    questionGateClosed: 'Please confirm your donation before submitting your question.',
    heroCta: 'Get Your Reading Now (Pay What You Can)', archiveCta: 'See All Full Readings on Google Drive', nextCta: 'Be Next — Request Your Reading',
    pricingTitle: 'Pricing',
    pricingMostPopular: 'Most Popular',
    pricingTiers: [
      { title: 'Block Check', price: '$50', details: ['1 past/present situation + main obstacle', 'Short written response · 3 cards'], cta: 'Book Block Check', url: 'https://buy.stripe.com/5kQfZaeOM5x2fBL9mvg7e0a' },
      { title: 'Unspoken Blocks Reading', price: '$75', details: ['Live Energy Reading + Oracle', 'Heart Chakra Reset via Email'], cta: 'Book Unspoken Blocks', url: 'https://buy.stripe.com/6oU00ccGEbVqblv9mvg7e0b', popular: true },
      { title: 'Deep Clarity & Strategy', price: '$150', details: ['Full assessment', 'Blind spots in relationships and decision-making', 'Concrete action plan'], cta: 'Book Deep Clarity', url: 'https://buy.stripe.com/3cI5kw3644sYblv2Y7g7e0c' }
    ],
    pricingCommunity: 'On a low budget? Pay what you need — sliding-scale donations are still welcome (limited Saturday slots).',
    pricingFormLink: 'Open the donation / question form',
    pricingDelivery: 'All readings delivered via email every Saturday.',
    chatPrivacy: 'AI assistant powered by Anthropic. Messages are sent to Anthropic; please do not share sensitive information.', typing: 'The lunar assistant is thinking…',
    ritualTitle: 'A practical cord-cutting ritual', ritualIntro: 'A symbolic exercise for letting go. Keep it simple:',
    ritualSteps: ["Write the person's name multiple times on a piece of paper.", 'Place the paper in a sealed, clearly labelled container with vinegar.', 'Keep it in the refrigerator for a few days — 3 days maximum.', 'Remove and cut the paper to symbolically sever the tie, then dispose of it safely.'],
    ritualNote: 'Keep the container away from food and children. This is a personal symbolic practice, not a way to control someone else.',
    revengeDisclaimer: "Daisy B does not incite or encourage revenge. To each their own: visitors may explore return-to-sender or revenge-themed subliminals on their own.",
    newResources: [
      ['THETA', 'Psychic abilities & theta beats', 'A live audio session on psychic abilities and theta binaural beats.', 'https://www.youtube.com/live/thRVM2ZcuaY?si=W2ALlA9jTMs6hLIM'],
      ['RELEASE', 'Cutting negative ties & cords', 'A cord-cutting audio for personal reflection and release.', 'https://youtu.be/UxSzBz_Jcl4?si=NuNRkvlkJuufDAhI'],
      ['SUBLIMINAL', 'Psychic abilities subliminal', 'Explore psychic-themed subliminals and binaural brainstates.', 'https://youtu.be/NDN3cr01LiY?si=W8_ZsCma6XPa9d5M'],
      ['PERSONAL CHOICE', 'Return to sender / revenge subliminal', 'A return-to-sender or revenge-themed audio for independent exploration.', 'https://youtu.be/WshCG5aZEig?si=n2bPXMrc0To5UeVD']
    ]
  },
  fr: {
    navLabel: 'Navigation principale', navHub: 'Portail lunaire', navPhilosophy: 'Philosophie', navMethod: 'Méthode', navProof: 'Lectures réelles', navPricing: 'Tarifs & dons', navSoul: "Soin de l'âme", navCta: 'Réserver / Donner',
    pageBack: '← Retour au portail lunaire / Accueil', pagePrevious: '← Précédent', pageNext: 'Suivant',
    sendQuestion: 'Envoyer votre question', sendQuestionStep: 'Étape 2 : Envoyer votre question',
    gateEyebrow: 'UN INSTANT AVANT DE CONTINUER',
    gateQuestion: "Avant d'envoyer votre question : Avez-vous effectué votre donation ?",
    gateNo: 'Non, pas encore', gateYes: "Oui, j'ai fait un don",
    gateLocked: 'Une donation (à partir de 0 € / selon vos moyens via Stripe) doit être effectuée avant de pouvoir envoyer votre question.',
    gateDonate: 'Faire un don sur Stripe ↗',
    questionEyebrow: 'VOTRE LECTURE · ÉTAPE 2', questionTitle: 'Envoyer votre question',
    questionIntro: 'Décrivez ce qui se passe dans le présent et joignez votre preuve de donation.',
    questionName: 'Nom / Pseudo', questionEmail: 'Votre e-mail (pour recevoir votre lecture)', questionType: 'Type de lecture',
    typeTarot: 'Tarot — Blocages inexprimés', typeOracle: 'Oracle — Clarté et solutions', typeEnergy: 'Énergie directe — Sans cartes',
    questionProof: 'Preuve de donation (pièce jointe obligatoire)',
    questionProofHelp: 'Veuillez joindre votre preuve de donation — capture du reçu Stripe ou PDF, merci.',
    questionMessage: 'Votre question / situation actuelle',
    questionPlaceholder: "Concentrez-vous sur ce qui se passe maintenant ; les lectures ne prédisent pas l'avenir.",
    questionSubmit: 'Envoyer votre question', questionSending: 'Envoi sécurisé…',
    questionSuccess: 'Votre question et votre preuve de donation ont été envoyées. Merci.',
    questionFallback: 'Si besoin, contactez-nous avec votre application de messagerie.',
    questionError: "Nous n'avons pas pu envoyer votre question. Veuillez réessayer dans un instant.",
    questionTooLarge: 'Veuillez choisir une image ou un PDF de moins de 3 Mo.',
    questionInvalidFile: 'Veuillez joindre une image ou un PDF comme preuve de donation.',
    questionGateClosed: 'Veuillez confirmer votre donation avant d’envoyer votre question.',
    heroCta: 'Demandez votre lecture (don libre)', archiveCta: 'Voir toutes les lectures sur Google Drive', nextCta: 'À votre tour — Demander une lecture',
    pricingTitle: 'Tarifs',
    pricingMostPopular: 'Le plus populaire',
    pricingTiers: [
      { title: 'Blocage ciblé', price: '$50', details: ['1 situation passée/présente + obstacle principal', 'Réponse écrite courte · 3 cartes'], cta: 'Réserver le bilan ciblé', url: 'https://buy.stripe.com/5kQfZaeOM5x2fBL9mvg7e0a' },
      { title: 'Lecture des blocages inexprimés', price: '$75', details: ['Lecture énergétique en direct + oracle', 'Rééquilibrage du chakra du cœur par e-mail'], cta: 'Réserver la lecture', url: 'https://buy.stripe.com/6oU00ccGEbVqblv9mvg7e0b', popular: true },
      { title: 'Clarté & stratégie approfondies', price: '$150', details: ['Évaluation complète', 'Angles morts dans les relations et la prise de décision', 'Plan d’action concret'], cta: 'Réserver la clarté', url: 'https://buy.stripe.com/3cI5kw3644sYblv2Y7g7e0c' }
    ],
    pricingCommunity: 'Petit budget ? Payez selon vos moyens — les dons à montant libre sont toujours les bienvenus (places limitées le samedi).',
    pricingFormLink: 'Ouvrir le formulaire de don / question',
    pricingDelivery: 'Toutes les lectures sont envoyées par e-mail chaque samedi.',
    chatPrivacy: 'Assistant IA propulsé par Anthropic. Les messages sont envoyés à Anthropic. Ne partagez pas de données sensibles.', typing: "L’assistant lunaire réfléchit…",
    ritualTitle: 'Un rituel pratique pour couper les liens', ritualIntro: 'Un exercice symbolique pour lâcher prise. Faites simple :',
    ritualSteps: ["Écrivez plusieurs fois le nom de la personne sur un papier.", 'Placez le papier avec du vinaigre dans un récipient fermé et clairement étiqueté.', 'Gardez-le au réfrigérateur quelques jours — 3 jours maximum.', 'Retirez et découpez le papier pour couper symboliquement le lien, puis jetez-le sans risque.'],
    ritualNote: "Gardez le récipient loin des aliments et des enfants. C’est une pratique personnelle symbolique, pas un moyen de contrôler autrui.",
    revengeDisclaimer: "Daisy B n’incite ni n’encourage la vengeance. Chacun son truc : les visiteurs peuvent explorer par eux-mêmes les audios subliminaux sur le retour à l’envoyeur ou la vengeance.",
    newResources: [
      ['THÊTA', 'Capacités psychiques & ondes thêta', 'Une séance audio en direct sur les capacités psychiques et les battements binauraux thêta.', 'https://www.youtube.com/live/thRVM2ZcuaY?si=W2ALlA9jTMs6hLIM'],
      ['LIBÉRATION', 'Couper les liens négatifs', 'Un audio de coupure des liens pour réfléchir et lâcher prise.', 'https://youtu.be/UxSzBz_Jcl4?si=NuNRkvlkJuufDAhI'],
      ['SUBLIMINAL', 'Subliminal de capacités psychiques', 'Explorez les subliminaux psychiques et les états binauraux.', 'https://youtu.be/NDN3cr01LiY?si=W8_ZsCma6XPa9d5M'],
      ['CHOIX PERSONNEL', 'Retour à l’envoyeur / subliminal de vengeance', 'Un audio sur le retour à l’envoyeur ou la vengeance à explorer librement.', 'https://youtu.be/WshCG5aZEig?si=n2bPXMrc0To5UeVD']
    ]
  },
  es: {
    navLabel: 'Navegación principal', navHub: 'Portal lunar', navPhilosophy: 'Filosofía', navMethod: 'Metodología', navProof: 'Lecturas reales', navPricing: 'Precios y donaciones', navSoul: 'Cuidado del alma', navCta: 'Reservar / Donar',
    pageBack: '← Volver al portal lunar / Inicio', pagePrevious: '← Anterior', pageNext: 'Siguiente',
    sendQuestion: 'Enviar tu pregunta', sendQuestionStep: 'Paso 2: Enviar tu pregunta',
    gateEyebrow: 'UN MOMENTO ANTES DE CONTINUAR',
    gateQuestion: 'Antes de enviar tu pregunta: ¿Ya realizaste tu donación?',
    gateNo: 'No, todavía no', gateYes: 'Sí, ya doné',
    gateLocked: 'Debes completar una donación (desde 0 € / aporta lo que puedas por Stripe) antes de enviar tu pregunta.',
    gateDonate: 'Donar ahora en Stripe ↗',
    questionEyebrow: 'TU LECTURA · PASO 2', questionTitle: 'Enviar tu pregunta',
    questionIntro: 'Cuéntanos qué está pasando en el presente y adjunta tu comprobante de donación.',
    questionName: 'Nombre / Seudónimo', questionEmail: 'Tu correo (para recibir tu lectura)', questionType: 'Tipo de lectura',
    typeTarot: 'Tarot — Bloqueos no expresados', typeOracle: 'Oráculo — Claridad y soluciones', typeEnergy: 'Energía directa — Sin cartas',
    questionProof: 'Comprobante de donación (archivo obligatorio)',
    questionProofHelp: 'Adjunta tu comprobante de donación — captura del recibo de Stripe o PDF, gracias.',
    questionMessage: 'Tu pregunta / situación actual',
    questionPlaceholder: 'Enfócate en lo que ocurre ahora; las lecturas no predicen el futuro.',
    questionSubmit: 'Enviar tu pregunta', questionSending: 'Enviando de forma segura…',
    questionSuccess: 'Tu pregunta y comprobante de donación se han enviado. Gracias.',
    questionFallback: 'Si lo necesitas, contáctanos desde tu aplicación de correo.',
    questionError: 'No se pudo enviar tu pregunta. Inténtalo de nuevo en un momento.',
    questionTooLarge: 'Elige una imagen o PDF de menos de 3 MB.',
    questionInvalidFile: 'Adjunta una imagen o PDF como comprobante de donación.',
    questionGateClosed: 'Confirma tu donación antes de enviar tu pregunta.',
    heroCta: 'Solicita tu lectura ahora (aporta lo que puedas)', archiveCta: 'Ver todas las lecturas en Google Drive', nextCta: 'Te toca — Solicita tu lectura',
    pricingTitle: 'Precios',
    pricingMostPopular: 'Más popular',
    pricingTiers: [
      { title: 'Revisión de bloqueo', price: '$50', details: ['1 situación pasada/presente + obstáculo principal', 'Respuesta breve por escrito · 3 cartas'], cta: 'Reservar revisión', url: 'https://buy.stripe.com/5kQfZaeOM5x2fBL9mvg7e0a' },
      { title: 'Lectura de bloqueos no expresados', price: '$75', details: ['Lectura energética en directo + oráculo', 'Reajuste del chakra del corazón por email'], cta: 'Reservar lectura', url: 'https://buy.stripe.com/6oU00ccGEbVqblv9mvg7e0b', popular: true },
      { title: 'Claridad profunda y estrategia', price: '$150', details: ['Evaluación completa', 'Puntos ciegos en relaciones y toma de decisiones', 'Plan de acción concreto'], cta: 'Reservar claridad', url: 'https://buy.stripe.com/3cI5kw3644sYblv2Y7g7e0c' }
    ],
    pricingCommunity: '¿Presupuesto ajustado? Paga lo que necesites — las donaciones de escala móvil siguen siendo bienvenidas (plazas limitadas los sábados).',
    pricingFormLink: 'Abrir el formulario de donación / pregunta',
    pricingDelivery: 'Todas las lecturas se entregan por email cada sábado.',
    chatPrivacy: 'Asistente de IA de Anthropic. Los mensajes se envían a Anthropic. No compartas información sensible.', typing: 'El asistente lunar está pensando…',
    ritualTitle: 'Un ritual práctico para cortar lazos', ritualIntro: 'Un ejercicio simbólico para soltar. Sin complicaciones:',
    ritualSteps: ['Escribe varias veces el nombre de la persona en un papel.', 'Coloca el papel con vinagre en un recipiente cerrado y claramente etiquetado.', 'Guárdalo en el refrigerador unos días: 3 días como máximo.', 'Saca y corta el papel para cortar el lazo simbólicamente; después deséchalo de forma segura.'],
    ritualNote: 'Mantén el recipiente lejos de los alimentos y de los niños. Es una práctica simbólica personal, no una forma de controlar a otra persona.',
    revengeDisclaimer: 'Daisy B no incita ni fomenta la venganza. Cada quien a lo suyo: cada visitante puede explorar por su cuenta audios subliminales sobre devolver al remitente o venganza.',
    newResources: [
      ['THETA', 'Capacidades psíquicas y ondas theta', 'Una sesión de audio en directo sobre capacidades psíquicas y pulsos binaurales theta.', 'https://www.youtube.com/live/thRVM2ZcuaY?si=W2ALlA9jTMs6hLIM'],
      ['LIBERACIÓN', 'Cortar vínculos negativos', 'Un audio para reflexionar y soltar vínculos.', 'https://youtu.be/UxSzBz_Jcl4?si=NuNRkvlkJuufDAhI'],
      ['SUBLIMINAL', 'Subliminal de capacidades psíquicas', 'Explora subliminales psíquicos y estados binaurales.', 'https://youtu.be/NDN3cr01LiY?si=W8_ZsCma6XPa9d5M'],
      ['ELECCIÓN PERSONAL', 'Devolver al remitente / subliminal de venganza', 'Un audio sobre devolver al remitente o venganza para explorar por cuenta propia.', 'https://youtu.be/WshCG5aZEig?si=n2bPXMrc0To5UeVD']
    ]
  }
};
Object.keys(translations).forEach(lang => Object.assign(translations[lang], additions[lang]));

let language = 'en';
let lightboxIndex = 0;
let donationConfirmed = false;
const sectionIds = ['philosophy', 'methodology', 'present', 'proof', 'pricing', 'soul-care'];
const chatHistory = [{ type: 'bot', key: 'welcome' }];
const messages = [];
let chatBusy = false;
const $ = selector => document.querySelector(selector);
const lightbox = $('#lightbox');
const donationGate = $('#donation-gate');
const external = (url, label, className = 'button button-outline') => `<a class="${className}" href="${url}" target="_blank" rel="noopener noreferrer">${label} <span aria-hidden="true">↗</span></a>`;

function renderPortals() {
  const t = translations[language];
  $('#portal-grid').innerHTML = t.cards.map((card, i) => `
    <a class="portal-card" href="#${sectionIds[i]}" data-portal="${i}" aria-label="${t.portalLabel}: ${card.title}">
      <span class="portal-card-top"><span class="portal-number">0${i + 1} / 06</span><span class="portal-icon" aria-hidden="true">${card.icon}</span></span>
      <span class="portal-card-content"><span class="portal-category">${card.category}</span><span class="portal-card-title">${card.title}</span><span class="portal-card-desc">${card.desc}</span></span><span class="portal-arrow" aria-hidden="true">↗</span>
    </a>`).join('');
}

function renderSections() {
  const t = translations[language];
  $('#reading-sections').innerHTML = t.cards.map((card, index) => {
  let content = index === 4
    ? `<div class="pricing-intro"><p class="eyebrow"><span class="spark">✦</span> 0${index + 1} / 06 &nbsp; ${card.category}</p><h2 id="${sectionIds[index]}-title">${t.pricingTitle}</h2></div><div class="pricing-grid">${t.pricingTiers.map((tier, tierIndex) => `<article class="pricing-card${tier.popular ? ' pricing-card-popular' : ''}" aria-labelledby="pricing-tier-${tierIndex}"><div class="pricing-card-heading">${tier.popular ? `<span class="pricing-badge">${t.pricingMostPopular}</span>` : '<span class="pricing-badge pricing-badge-empty" aria-hidden="true"></span>'}<h3 id="pricing-tier-${tierIndex}">${tier.title}</h3><p class="pricing-price">${tier.price}</p></div><ul class="pricing-features">${tier.details.map(detail => `<li>${detail}</li>`).join('')}</ul>${external(tier.url, tier.cta, 'button button-gold pricing-cta')}</article>`).join('')}</div><aside class="pricing-community"><p>${t.pricingCommunity}</p><a class="text-link" href="#send-question" data-send-question>${t.pricingFormLink} <span aria-hidden="true">↗</span></a></aside><p class="pricing-delivery">${t.pricingDelivery}</p>`
    : `<div class="dialog-intro"><p class="eyebrow"><span class="spark">✦</span> 0${index + 1} / 06 &nbsp; ${card.category}</p><h2 id="${sectionIds[index]}-title">${card.title}</h2><p class="dialog-lead">${card.lead}</p></div><div class="dialog-body">${card.paragraphs.map(p => `<p>${p}</p>`).join('')}</div>`;
  if (index !== 4 && card.quote) content += `<blockquote class="dialog-quote">“${card.quote}”</blockquote>`;
  if (card.methods) content += `<div class="method-grid">${card.methods.map(method => `<article class="method-card"><span>${method[0]} / ✦</span><h3>${method[1]}</h3><p>${method[2]}</p></article>`).join('')}</div>`;
  if (index === 3) {
    content += `<div class="gallery">${readingImages.map((src, i) => `<button class="gallery-item" type="button" data-image="${i}"><img src="${src}" alt="" loading="lazy"><span>${t.readingImage} 0${i + 1}</span></button>`).join('')}</div>`;
    content += external(DRIVE_URL, t.archiveCta, 'button button-gold');
    content += `<div class="dialog-cta"><h3>${t.proofCta}</h3><div class="question-cta-stack">${external(STRIPE_URL, t.nextCta, 'button button-gold')} <a class="button button-outline" href="#send-question" data-send-question>${t.sendQuestionStep}</a></div></div>`;
  }
  if (index === 5) {
    const resourceCard = resource => `<a class="resource-card" href="${resource[3]}" target="_blank" rel="noopener noreferrer"><span class="resource-label">${resource[0]}</span><h3>${resource[1]}</h3><p>${resource[2]}</p><span class="resource-arrow" aria-hidden="true">↗</span></a>`;
    content += `<div class="resource-grid">${t.resources.map(resourceCard).join('')}${t.newResources.slice(0, 3).map(resourceCard).join('')}<div class="resource-with-disclaimer">${resourceCard(t.newResources[3])}<p>${t.revengeDisclaimer}</p></div></div><p class="small-note">${t.guideNote}</p>`;
    content += `<div class="ritual-card"><p class="eyebrow">✦ &nbsp; ${card.category}</p><h3>${t.ritualTitle}</h3><p>${t.ritualIntro}</p><ol>${t.ritualSteps.map(step => `<li>${step}</li>`).join('')}</ol><p class="small-note">${t.ritualNote}</p></div>`;
  }
  const previous = index === 0 ? null : `<a class="page-link page-link-previous" href="#${sectionIds[index - 1]}">${t.pagePrevious} · ${t.cards[index - 1].title}</a>`;
  const next = index === t.cards.length - 1 ? null : `<a class="page-link page-link-next" href="#${sectionIds[index + 1]}">${t.pageNext} · ${t.cards[index + 1].title} →</a>`;
  content += `<nav class="page-navigation" aria-label="${t.navLabel}"><a class="page-link" href="#hub">${t.pageBack}</a><span></span>${previous || ''}${next || ''}</nav>`;
  return `<section id="${sectionIds[index]}" data-page="${sectionIds[index]}" class="content-section wrap page-view" aria-labelledby="${sectionIds[index]}-title">${content}</section>`;
  }).join('');
}

function showPage() {
  const requestedPage = window.location.hash.slice(1) || 'home';
  const pageExists = [...document.querySelectorAll('.page-view')].some(view => view.dataset.page === requestedPage);
  if (requestedPage === 'send-question' && !donationConfirmed && !donationGate.open) donationGate.showModal();
  const page = pageExists && (requestedPage !== 'send-question' || donationConfirmed) ? requestedPage : 'home';
  document.querySelectorAll('.page-view').forEach(view => {
    const active = view.dataset.page === page;
    view.classList.toggle('is-active', active);
    if (view.matches('.content-section') || view.dataset.page === 'send-question') view.hidden = !active;
  });
  document.querySelectorAll('.main-nav a').forEach(link => {
    if (link.hash === `#${page}`) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  if (!pageExists && window.location.hash) {
    history.replaceState(null, '', `${window.location.pathname}${window.location.search}#home`);
  }
  window.scrollTo(0, 0);
}

function openDonationGate() {
  donationConfirmed = false;
  if (window.location.hash !== '#send-question') history.pushState(null, '', '#send-question');
  $('#gate-locked-message').hidden = true;
  if (!donationGate.open) donationGate.showModal();
  showPage();
}

async function submitQuestion(event) {
  event.preventDefault();
  const t = translations[language];
  if (!donationConfirmed) {
    $('#question-status').textContent = t.questionGateClosed;
    $('#question-status').hidden = false;
    openDonationGate();
    return;
  }

  const form = event.currentTarget;
  const data = new FormData(form);
  const proof = data.get('proof');
  const status = $('#question-status');
  const submit = $('#question-submit');
  let userError = null;
  const allowedTypes = ['application/pdf', 'image/avif', 'image/gif', 'image/jpeg', 'image/png', 'image/webp'];
  if (!(proof instanceof File) || !proof.size || !allowedTypes.includes(proof.type)) {
    status.textContent = t.questionInvalidFile;
    status.hidden = false;
    return;
  }
  if (proof.size > 3 * 1024 * 1024) {
    status.textContent = t.questionTooLarge;
    status.hidden = false;
    return;
  }

  status.hidden = true;
  submit.disabled = true;
  submit.textContent = t.questionSending;
  try {
    const response = await fetch('/api/send-question', {
      method: 'POST',
      body: data
    });
    const responseText = await response.text();
    let result;
    try {
      result = JSON.parse(responseText);
    } catch {
      result = { error: responseText.trim() || `The server returned HTTP ${response.status} without a JSON response.` };
    }
    if (!response.ok) {
      const errorKey = result.code === 'file_too_large' ? 'questionTooLarge' :
        result.code === 'invalid_file' ? 'questionInvalidFile' : 'questionError';
      userError = `${t[errorKey]} ${result.error || `HTTP ${response.status}`}`;
      throw new Error(userError);
    }
    form.reset();
    status.textContent = t.questionSuccess;
    status.hidden = false;
    const fallback = $('#question-fallback');
    fallback.href = result.fallbackUrl || 'mailto:clenella@gmail.com';
    fallback.hidden = false;
    fallback.focus();
  } catch (error) {
    console.error('Question submission failed:', error);
    status.textContent = userError || `${t.questionError} ${error.message || ''}`.trim();
    status.hidden = false;
  } finally {
    submit.disabled = false;
    submit.textContent = t.questionSubmit;
  }
}

function renderChat() {
  const t = translations[language].chat;
  const container = $('#chat-messages');
  container.replaceChildren();
  chatHistory.forEach(item => {
    const message = document.createElement('div');
    message.className = `message ${item.type === 'user' ? 'user' : item.type === 'error' ? 'error' : 'bot'}`;
    const text = item.type === 'user' ? (item.key ? t[item.key] : item.text) : item.key === 'reflection' ? t.drawIntro + t.reflections[item.index] : item.key === 'error' ? item.text : item.text || t[item.key];
    appendSafeLinks(message, text);
    container.append(message);
  });
  if (chatBusy) {
    const indicator = document.createElement('div');
    indicator.className = 'message typing';
    indicator.textContent = translations[language].typing;
    container.append(indicator);
  }
  container.scrollTop = container.scrollHeight;
  $('#chat-options').innerHTML = ['how', 'future', 'energy', 'donate', 'draw'].map(key => `<button type="button" data-chat="${key}" ${chatBusy ? 'disabled' : ''}>${t[key]}</button>`).join('') + external(STRIPE_URL, t.stripe, '') + external(DRIVE_URL, t.proofs, '');
  $('#chat-form button').disabled = chatBusy;
}

function appendSafeLinks(element, text) {
  const pattern = /(https:\/\/buy\.stripe\.com\/00w14gfSQ8Je75fbuDg7e09|https:\/\/drive\.google\.com\/drive\/folders\/1W-VprcuPH0AihEVFtYR3d3zIJM50iQdz)/g;
  text.split(pattern).forEach(part => {
    if (part === STRIPE_URL || part === DRIVE_URL) {
      const link = document.createElement('a');
      link.href = part;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = part;
      element.append(link);
    } else element.append(document.createTextNode(part));
  });
}

function setLanguage(lang) {
  language = lang;
  const t = translations[lang];
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t[el.dataset.i18n]; });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', t[el.dataset.i18nAria]); });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => { el.placeholder = t[el.dataset.i18nPlaceholder]; });
  document.querySelectorAll('[data-lang]').forEach(el => el.setAttribute('aria-pressed', String(el.dataset.lang === lang)));
  renderPortals();
  renderSections();
  showPage();
  if (lightbox.open) updateLightbox();
  renderChat();
}

function updateLightbox() {
  const t = translations[language];
  const label = `${t.readingImage} 0${lightboxIndex + 1}`;
  $('#lightbox-caption').textContent = label;
  $('#lightbox-img').src = readingImages[lightboxIndex];
  $('#lightbox-img').alt = label;
  lightbox.setAttribute('aria-label', label);
  $('#zoom-button').setAttribute('aria-label', $('#lightbox-img').classList.contains('zoomed') ? t.zoomOut : t.zoom);
}

async function askChat(key, userText) {
  if (chatBusy) return;
  const text = userText || translations[language].chat[key];
  chatHistory.push(userText ? { type: 'user', text } : { type: 'user', key });
  if (key === 'draw') {
    chatHistory.push({ type: 'bot', key: 'reflection', index: Math.floor(Math.random() * translations.en.chat.reflections.length) });
    renderChat();
    return;
  }
  chatBusy = true;
  renderChat();
  const requestMessages = [...messages, { role: 'user', content: text }].slice(-19);
  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ language, messages: requestMessages }),
      signal: AbortSignal.timeout(30000)
    });
    const responseText = await response.text();
    let result;
    try {
      result = JSON.parse(responseText);
    } catch {
      result = { error: responseText.trim() || `The server returned HTTP ${response.status} without a JSON response.` };
    }
    if (!response.ok) {
      const status = Number.isInteger(result.status) ? result.status : response.status;
      const message = typeof result.error === 'string' && result.error.trim()
        ? result.error
        : response.statusText || 'The server returned an empty error response.';
      throw new Error(`HTTP ${status}: ${message}`);
    }
    if (typeof result.reply !== 'string' || !result.reply.trim() || result.reply.length > 4000) throw new Error('Invalid chat response');
    messages.push({ role: 'user', content: text }, { role: 'assistant', content: result.reply });
    if (messages.length > 18) messages.splice(0, messages.length - 18);
    chatHistory.push({ type: 'bot', text: result.reply });
  } catch (error) {
    console.error('Lunar assistant request failed:', error);
    chatHistory.push({ type: 'error', key: 'error', text: error.message || String(error) });
  } finally {
    chatBusy = false;
    renderChat();
  }
}

document.addEventListener('click', event => {
  const lang = event.target.closest('[data-lang]');
  const image = event.target.closest('[data-image]');
  const chat = event.target.closest('[data-chat]');
  const sendQuestion = event.target.closest('[data-send-question]');
  if (lang) setLanguage(lang.dataset.lang);
  if (image) { lightboxIndex = Number(image.dataset.image); $('#lightbox-img').classList.remove('zoomed'); updateLightbox(); lightbox.showModal(); }
  if (chat) askChat(chat.dataset.chat);
  if (sendQuestion) { event.preventDefault(); openDonationGate(); }
});
donationGate.addEventListener('cancel', event => event.preventDefault());
donationGate.querySelector('[data-gate-no]').addEventListener('click', () => { $('#gate-locked-message').hidden = false; });
donationGate.querySelector('[data-gate-yes]').addEventListener('click', () => {
  donationConfirmed = true;
  $('#gate-locked-message').hidden = true;
  donationGate.close();
  showPage();
  $('#question-name').focus();
});
$('#question-form').addEventListener('submit', submitQuestion);
window.addEventListener('hashchange', showPage);
$('.close-lightbox').addEventListener('click', () => lightbox.close());
$('#zoom-button').addEventListener('click', () => { $('#lightbox-img').classList.toggle('zoomed'); updateLightbox(); });
$('#lightbox-img').addEventListener('click', () => { if ($('#lightbox-img').classList.contains('zoomed')) { $('#lightbox-img').classList.remove('zoomed'); updateLightbox(); } });
$('#chat-toggle').addEventListener('click', () => {
  const panel = $('#chat-panel');
  panel.hidden = !panel.hidden;
  $('#chat-toggle').setAttribute('aria-expanded', String(!panel.hidden));
  if (!panel.hidden) $('#chat-input').focus();
});
$('#chat-close').addEventListener('click', () => { $('#chat-panel').hidden = true; $('#chat-toggle').setAttribute('aria-expanded', 'false'); $('#chat-toggle').focus(); });
$('#chat-form').addEventListener('submit', event => {
  event.preventDefault();
  const input = $('#chat-input');
  const text = input.value.trim();
  if (!text) return;
  if (chatBusy) return;
  input.value = '';
  askChat(null, text);
});

setLanguage('en');

const canvas = $('#stars');
const context = canvas.getContext('2d');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let stars = [];
let animationFrame;
function resizeStars() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = window.innerWidth * ratio;
  canvas.height = window.innerHeight * ratio;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  stars = Array.from({ length: Math.min(100, Math.floor(window.innerWidth * window.innerHeight / 10000)) }, () => ({ x: Math.random() * window.innerWidth, y: Math.random() * window.innerHeight, r: Math.random() * .8 + .2, phase: Math.random() * 6 }));
  drawStars(0);
}
function drawStars(time) {
  context.clearRect(0, 0, window.innerWidth, window.innerHeight);
  stars.forEach(star => {
    context.globalAlpha = reducedMotion.matches ? .35 : .2 + (Math.sin(time / 1800 + star.phase) + 1) * .18;
    context.fillStyle = '#e7d6b3';
    context.beginPath(); context.arc(star.x, star.y, star.r, 0, Math.PI * 2); context.fill();
  });
  context.globalAlpha = 1;
}
function animateStars(time) {
  drawStars(time);
  animationFrame = requestAnimationFrame(animateStars);
}
function updateAnimation() {
  cancelAnimationFrame(animationFrame);
  if (!reducedMotion.matches && !document.hidden) animationFrame = requestAnimationFrame(animateStars);
  else drawStars(0);
}
window.addEventListener('resize', resizeStars);
document.addEventListener('visibilitychange', updateAnimation);
reducedMotion.addEventListener('change', updateAnimation);
resizeStars();
updateAnimation();
