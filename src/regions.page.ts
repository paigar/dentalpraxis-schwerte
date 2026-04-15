export const layout = "layouts/landing.vto";

interface Region {
  slug: string;
  city: string;
  kicker: string;
  h1: string;
  title: string;
  description: string;
  lead: string;
  primaryCta: string;
  introHeading: string;
  intro: string[];
  reasons: { title: string; body: string }[];
  services?: { index: string; title: string; body: string }[];
  faqs: { q: string; a: string }[];
  internalLinks: { text: string; url: string }[];
  seed: string;
}

const em = (t: string) =>
  `<em style='font-style: italic; color: var(--color-accent); font-variation-settings: "opsz" 144, "SOFT" 100;'>${t}</em>`;

const baseReasons = (city: string) => [
  {
    title: "Persönliche Betreuung",
    body: "Kein anonymes System. Wir kennen Ihre Geschichte, Ihre Fragen und Ihre Wünsche.",
  },
  {
    title: "Klare Beratung",
    body: "Wir erklären Befunde, Alternativen und nächste Schritte verständlich und ohne unnötig komplizierte Fachsprache.",
  },
  {
    title: "Schwerpunkte",
    body: "Implantate, Zahnersatz und ästhetische Zahnmedizin gehören zu unseren zentralen Schwerpunkten.",
  },
  {
    title: "Für Patienten aus " + city,
    body: "Die kurze Distanz macht einen Termin in Schwerte auch für Sie gut planbar.",
  },
];

const baseServices = () => [
  {
    index: "i.",
    title: "Allgemeine Zahnmedizin",
    body: "Von der Kontrolle bis zur gezielten Behandlung — wir begleiten Sie mit Blick auf Zahnerhalt und langfristige Mundgesundheit.",
  },
  {
    index: "ii.",
    title: "Implantate und Zahnersatz",
    body: "Wenn Zähne fehlen, beraten wir Sie zu funktionellen und ästhetisch passenden Lösungen.",
  },
  {
    index: "iii.",
    title: "Ästhetische Zahnmedizin",
    body: "Bleaching, Veneers und Aligner können das Erscheinungsbild Ihrer Zähne gezielt verbessern.",
  },
  {
    index: "iv.",
    title: "Behandlung von Angstpatienten",
    body: "Wir gehen ruhig, verständlich und Schritt für Schritt vor — ohne Druck.",
  },
];

const implantatReasons = () => [
  {
    title: "Individuelle Planung",
    body: "Wir analysieren Ihre Ausgangssituation sorgfältig und erklären verständlich, welche Wege möglich sind.",
  },
  {
    title: "Ehrliche Einschätzung",
    body: "Implantate sind nicht immer die beste Lösung. Wir besprechen offen Alternativen und Grenzen.",
  },
  {
    title: "Fokus auf Funktion",
    body: "Eine Versorgung muss sich beim Kauen, Sprechen und im Alltag bewähren — nicht nur optisch überzeugen.",
  },
  {
    title: "Persönliche Begleitung",
    body: "Von der ersten Beratung bis zur Nachsorge sind wir für Sie da — ruhig und verlässlich.",
  },
];

const implantatServices = () => [
  {
    index: "i.",
    title: "Einzelzahnimplantate",
    body: "Wenn ein einzelner Zahn fehlt, beraten wir Sie zu einer implantatgetragenen Krone oder alternativen Versorgungsformen.",
  },
  {
    index: "ii.",
    title: "Mehrere Implantate",
    body: "Auch bei größeren Lücken prüfen wir, ob und wie eine implantatgetragene Lösung sinnvoll ist.",
  },
  {
    index: "iii.",
    title: "Stabilisierung von Zahnersatz",
    body: "Implantate können vorhandenen Zahnersatz stabiler verankern — für mehr Sicherheit im Alltag.",
  },
  {
    index: "iv.",
    title: "Alternative Versorgungen",
    body: "Wir besprechen offen auch Alternativen wie Brücken oder herausnehmbare Versorgungen.",
  },
];

const cities: Region[] = [
  // --- Hagen (Zahnarzt) ---
  {
    slug: "zahnarzt-hagen",
    city: "Hagen",
    kicker: "Für Patienten aus Hagen",
    title: "Zahnarzt Hagen — Moderne Zahnmedizin in Schwerte",
    description:
      "Zahnarzt für Patienten aus Hagen: persönliche Betreuung, moderne Zahnmedizin und hochwertige Versorgung in unserer Praxis in Schwerte.",
    h1: `Zahnarzt für Patienten<br>aus ${em("Hagen.")}`,
    lead:
      "Moderne Zahnmedizin mit persönlicher Betreuung und hochwertiger Versorgung — in unserer Praxis in Schwerte, gut erreichbar aus Hagen.",
    primaryCta: "Termin in Schwerte anfragen",
    introHeading: `Ihre Zahnarztpraxis in Schwerte<br>— auch für Patienten aus ${em("Hagen.")}`,
    intro: [
      "Viele Menschen aus Hagen suchen eine Zahnarztpraxis, in der fachliche Qualität, Ruhe und verständliche Beratung zusammenkommen. In unserer Praxis in Schwerte betreuen wir auch Patientinnen und Patienten aus Hagen, die sich eine individuell geplante Behandlung wünschen.",
      "Wir möchten, dass Sie Ihre zahnmedizinische Situation nachvollziehen können. Deshalb erklären wir Befunde verständlich, zeigen Möglichkeiten auf und beraten nicht schematisch, sondern orientiert an Ihren Bedürfnissen.",
    ],
    reasons: baseReasons("Hagen"),
    services: baseServices(),
    faqs: [
      { q: "Behandeln Sie auch Neupatienten aus Hagen?", a: "Ja, selbstverständlich." },
      { q: "Ist auch eine Zweitmeinung möglich?", a: "Ja, wir beraten Sie gerne zu Ihrer Situation." },
      { q: "Gibt es bei Ihnen auch Behandlungen für Angstpatienten?", a: "Ja, wir begleiten Angstpatienten besonders einfühlsam." },
    ],
    internalLinks: [
      { text: "Implantate Hagen", url: "/implantate-hagen/" },
      { text: "Zahnersatz Hagen", url: "/zahnersatz-hagen/" },
      { text: "Implantate Schwerte", url: "/implantate-schwerte/" },
      { text: "Kontakt", url: "/kontakt-termin/" },
    ],
    seed: "dps-hagen",
  },
  // --- Implantate Dortmund ---
  {
    slug: "implantate-dortmund",
    city: "Dortmund",
    kicker: "Implantate — für Patienten aus Dortmund",
    title: "Implantate Dortmund — Zahnimplantate in Schwerte",
    description:
      "Implantate für Patienten aus Dortmund: individuelle Beratung, moderne Implantologie und hochwertiger Zahnersatz in unserer Praxis in Schwerte.",
    h1: `Implantate für Patienten<br>aus ${em("Dortmund.")}`,
    lead:
      "Fester Zahnersatz mit individueller Planung — wir beraten auch Patienten aus Dortmund ausführlich zu Zahnimplantaten und implantatgetragenem Zahnersatz.",
    primaryCta: "Implantatberatung in Schwerte vereinbaren",
    introHeading: `Implantatberatung in Schwerte<br>— für Patienten aus ${em("Dortmund.")}`,
    intro: [
      "Wenn ein Zahn oder mehrere Zähne fehlen, wünschen sich viele Patientinnen und Patienten aus Dortmund eine Versorgung, die sich funktionell sicher und ästhetisch natürlich anfühlt. In unserer Praxis in Schwerte beraten wir Sie umfassend zu Implantaten und implantatgetragenem Zahnersatz.",
      "Implantate können eine sinnvolle Lösung sein, wenn fehlende Zähne ersetzt oder vorhandener Zahnersatz stabilisiert werden soll. Ob diese Form der Versorgung in Ihrer Situation sinnvoll ist, hängt immer von den individuellen Voraussetzungen ab.",
    ],
    reasons: implantatReasons(),
    services: implantatServices(),
    faqs: [
      { q: "Sind Implantate immer die beste Lösung?", a: "Nein, das muss individuell geprüft werden." },
      { q: "Kann ich mich zunächst nur beraten lassen?", a: "Ja, eine reine Implantatberatung ist selbstverständlich möglich." },
      { q: "Behandeln Sie auch Patienten aus Dortmund?", a: "Ja, regelmäßig." },
    ],
    internalLinks: [
      { text: "Zahnarzt Dortmund", url: "/zahnarzt-dortmund/" },
      { text: "Zahnersatz Schwerte", url: "/zahnersatz-schwerte/" },
      { text: "Angstpatienten Dortmund", url: "/angstpatienten-dortmund/" },
      { text: "Kontakt", url: "/kontakt-termin/" },
    ],
    seed: "dps-dortmund-impl",
  },
  // --- Implantate Hagen ---
  {
    slug: "implantate-hagen",
    city: "Hagen",
    kicker: "Implantate — für Patienten aus Hagen",
    title: "Implantate Hagen — Zahnimplantate in Schwerte",
    description:
      "Implantate für Patienten aus Hagen: moderne Implantologie, persönliche Beratung und hochwertige Versorgung in unserer Praxis in Schwerte.",
    h1: `Implantate für Patienten<br>aus ${em("Hagen.")}`,
    lead:
      "Moderne Implantologie, individuelle Planung und hochwertige Versorgung — für Patienten aus Hagen in unserer Praxis in Schwerte.",
    primaryCta: "Implantatberatung vereinbaren",
    introHeading: `Implantatberatung in Schwerte<br>für Patienten aus ${em("Hagen.")}`,
    intro: [
      "Wenn Zähne fehlen, kann eine implantatgetragene Versorgung eine sinnvolle Möglichkeit sein, Funktion und Ästhetik wiederherzustellen. In unserer Praxis in Schwerte beraten wir auch Patienten aus Hagen ausführlich zu Implantaten und den möglichen Versorgungs&shy;wegen.",
      "Gerade bei Implantaten ist eine sorgfältige Planung entscheidend. Deshalb betrachten wir nicht nur die Zahnlücke selbst, sondern die gesamte Ausgangssituation, Ihre Wünsche und die langfristige Perspektive der Versorgung.",
    ],
    reasons: implantatReasons(),
    services: implantatServices(),
    faqs: [
      { q: "Kann ich zuerst nur beraten werden?", a: "Ja, jederzeit." },
      { q: "Gibt es auch andere Möglichkeiten als Implantate?", a: "Ja, je nach Situation besprechen wir Alternativen." },
      { q: "Behandeln Sie regelmäßig Patienten aus Hagen?", a: "Ja, selbstverständlich." },
    ],
    internalLinks: [
      { text: "Zahnarzt Hagen", url: "/zahnarzt-hagen/" },
      { text: "Zahnersatz Hagen", url: "/zahnersatz-hagen/" },
      { text: "Implantate Schwerte", url: "/implantate-schwerte/" },
      { text: "Kontakt", url: "/kontakt-termin/" },
    ],
    seed: "dps-hagen-impl",
  },
  // --- Zahnersatz Hagen ---
  {
    slug: "zahnersatz-hagen",
    city: "Hagen",
    kicker: "Zahnersatz — für Patienten aus Hagen",
    title: "Zahnersatz Hagen — Kronen, Brücken & Lösungen in Schwerte",
    description:
      "Zahnersatz für Patienten aus Hagen: individuelle Beratung zu Kronen, Brücken und weiteren Versorgungen in unserer Praxis in Schwerte.",
    h1: `Zahnersatz für Patienten<br>aus ${em("Hagen.")}`,
    lead:
      "Wenn beschädigte oder fehlende Zähne versorgt werden müssen — wir beraten Sie zu modernem Zahnersatz in unserer Praxis in Schwerte.",
    primaryCta: "Beratung zu Zahnersatz anfragen",
    introHeading: `Zahnersatz in Schwerte<br>— für Patienten aus ${em("Hagen.")}`,
    intro: [
      "Wenn beschädigte oder fehlende Zähne versorgt werden müssen, wünschen sich viele Patientinnen und Patienten aus Hagen eine Lösung, die funktionell zuverlässig, ästhetisch stimmig und langfristig sinnvoll ist. In unserer Praxis in Schwerte beraten wir Sie zu modernem Zahnersatz und entwickeln gemeinsam mit Ihnen ein passendes Versorgungskonzept.",
      "Je nach Ausgangssituation können unterschiedliche Formen des Zahnersatzes infrage kommen. Wichtig ist uns, dass Sie die jeweiligen Vor- und Nachteile nachvollziehen können und eine klare Entscheidungsgrundlage erhalten.",
    ],
    reasons: [
      { title: "Funktionell zuverlässig", body: "Eine gute Versorgung muss sich im Alltag bewähren — beim Kauen, Sprechen und im Komfort." },
      { title: "Ästhetisch stimmig", body: "Zahnersatz sollte sich harmonisch in das Gesamtbild einfügen." },
      { title: "Individuell geplant", body: "Wir entwickeln Ihre Versorgung nach Ihren persönlichen Anforderungen." },
      { title: "Nachvollziehbare Beratung", body: "Sie erhalten eine klare Entscheidungsgrundlage — ohne Druck." },
    ],
    services: [
      { index: "i.", title: "Kronen", body: "Für einzelne stark geschädigte Zähne — die Krone umhüllt und schützt." },
      { index: "ii.", title: "Brücken", body: "Zum Überbrücken von Lücken — belastbar und ästhetisch." },
      { index: "iii.", title: "Implantatgetragene Lösungen", body: "Fester Zahnersatz auf Implantaten — sicher im Alltag." },
      { index: "iv.", title: "Individuelle Versorgungen", body: "Weitere passende Formen je nach Ausgangssituation." },
    ],
    faqs: [
      { q: "Gibt es immer nur eine mögliche Lösung?", a: "Nein, häufig gibt es mehrere sinnvolle Optionen." },
      { q: "Beraten Sie auch zu implantatgetragenem Zahnersatz?", a: "Ja." },
      { q: "Kann ich zuerst eine Zweitmeinung einholen?", a: "Ja, gerne." },
    ],
    internalLinks: [
      { text: "Implantate Hagen", url: "/implantate-hagen/" },
      { text: "Zahnarzt Hagen", url: "/zahnarzt-hagen/" },
      { text: "Zahnersatz Schwerte", url: "/zahnersatz-schwerte/" },
      { text: "Kontakt", url: "/kontakt-termin/" },
    ],
    seed: "dps-hagen-zahnersatz",
  },
  // --- Zahnarzt Iserlohn ---
  {
    slug: "zahnarzt-iserlohn",
    city: "Iserlohn",
    kicker: "Für Patienten aus Iserlohn",
    title: "Zahnarzt Iserlohn — Moderne Zahnmedizin in Schwerte",
    description:
      "Zahnarzt für Patienten aus Iserlohn: moderne Zahnmedizin, persönliche Betreuung und individuelle Behandlungsplanung in unserer Praxis in Schwerte.",
    h1: `Zahnarzt für Patienten<br>aus ${em("Iserlohn.")}`,
    lead:
      "Moderne Zahnmedizin mit persönlicher Beratung und ruhiger Betreuung — in unserer Praxis in Schwerte, gut erreichbar aus Iserlohn.",
    primaryCta: "Termin in Schwerte vereinbaren",
    introHeading: `Moderne Zahnmedizin in Schwerte<br>für Patienten aus ${em("Iserlohn.")}`,
    intro: [
      "Patientinnen und Patienten aus Iserlohn, die eine moderne und persönlich geführte Zahnarztpraxis suchen, finden in unserer Praxis in Schwerte eine ruhige und strukturierte Betreuung. Wir begleiten Sie von der Vorsorge bis zu komplexeren Versorgungen mit einem klaren Anspruch an Qualität und Verständlichkeit.",
      "Wir möchten, dass Sie Ihre Behandlung nicht nur medizinisch, sondern auch organisatorisch gut überblicken können. Deshalb erklären wir Befunde klar, besprechen Alternativen offen und entwickeln gemeinsam mit Ihnen ein passendes Behandlungskonzept.",
    ],
    reasons: baseReasons("Iserlohn"),
    services: baseServices(),
    faqs: [
      { q: "Behandeln Sie auch Neupatienten aus Iserlohn?", a: "Ja, regelmäßig." },
      { q: "Kann ich als Angstpatient zuerst nur sprechen?", a: "Ja, das ist möglich." },
      { q: "Beraten Sie auch zu Zahnersatz und Implantaten?", a: "Ja." },
    ],
    internalLinks: [
      { text: "Implantate Iserlohn", url: "/implantate-iserlohn/" },
      { text: "Implantate Schwerte", url: "/implantate-schwerte/" },
      { text: "Kontakt", url: "/kontakt-termin/" },
    ],
    seed: "dps-iserlohn",
  },
  // --- Implantate Iserlohn ---
  {
    slug: "implantate-iserlohn",
    city: "Iserlohn",
    kicker: "Implantate — für Patienten aus Iserlohn",
    title: "Implantate Iserlohn — Zahnimplantate in Schwerte",
    description:
      "Implantate für Patienten aus Iserlohn: persönliche Beratung, moderne Implantologie und individueller Zahnersatz in unserer Praxis in Schwerte.",
    h1: `Implantate für Patienten<br>aus ${em("Iserlohn.")}`,
    lead:
      "Persönliche Beratung, moderne Implantologie und individueller Zahnersatz — in unserer Praxis in Schwerte, gut erreichbar aus Iserlohn.",
    primaryCta: "Implantatberatung anfragen",
    introHeading: `Implantate in Schwerte<br>— Beratung für Patienten aus ${em("Iserlohn.")}`,
    intro: [
      "Wenn Sie aus Iserlohn kommen und sich zu Implantaten beraten lassen möchten, begleiten wir Sie in unserer Praxis in Schwerte mit einer klaren und individuellen Planung. Implantate können eine gute Lösung sein, um fehlende Zähne funktionell und ästhetisch zu ersetzen.",
      "Ob eine implantatgetragene Versorgung infrage kommt, hängt von mehreren Faktoren ab. Deshalb betrachten wir nicht nur die Zahnlücke, sondern die gesamte Ausgangssituation und Ihre langfristigen Ziele.",
    ],
    reasons: implantatReasons(),
    services: implantatServices(),
    faqs: [
      { q: "Muss ich mich sofort für ein Implantat entscheiden?", a: "Nein." },
      { q: "Gibt es auch andere Formen des Zahnersatzes?", a: "Ja." },
      { q: "Kann ich zuerst nur beraten werden?", a: "Ja, selbstverständlich." },
    ],
    internalLinks: [
      { text: "Zahnarzt Iserlohn", url: "/zahnarzt-iserlohn/" },
      { text: "Zahnersatz Schwerte", url: "/zahnersatz-schwerte/" },
      { text: "Kontakt", url: "/kontakt-termin/" },
    ],
    seed: "dps-iserlohn-impl",
  },
  // --- Zahnarzt Unna ---
  {
    slug: "zahnarzt-unna",
    city: "Unna",
    kicker: "Für Patienten aus Unna",
    title: "Zahnarzt Unna — Moderne Zahnarztpraxis in Schwerte",
    description:
      "Zahnarzt für Patienten aus Unna: individuelle Zahnmedizin, Zahnersatz, Prophylaxe und persönliche Betreuung in unserer Praxis in Schwerte.",
    h1: `Zahnarzt für Patienten<br>aus ${em("Unna.")}`,
    lead:
      "Individuelle Zahnmedizin mit persönlicher Betreuung — in unserer Praxis in Schwerte, gut erreichbar aus Unna.",
    primaryCta: "Termin in Schwerte anfragen",
    introHeading: `Ihre Zahnarztpraxis in Schwerte<br>für Patienten aus ${em("Unna.")}`,
    intro: [
      "Viele Patientinnen und Patienten aus Unna wünschen sich eine Zahnarztpraxis, die sich Zeit nimmt, verständlich berät und Behandlungen nicht schematisch, sondern individuell plant. Genau darauf legen wir in unserer Praxis in Schwerte Wert.",
      "Wir begleiten Sie von der Vorsorge bis zu umfangreicheren Versorgungen mit einem klaren Anspruch an Qualität, Transparenz und persönliche Betreuung.",
    ],
    reasons: baseReasons("Unna"),
    services: baseServices(),
    faqs: [
      { q: "Sind Neupatienten aus Unna willkommen?", a: "Ja." },
      { q: "Gibt es bei Ihnen auch Prophylaxe?", a: "Ja." },
      { q: "Kann ich mich auch zu Zahnersatz beraten lassen?", a: "Ja, selbstverständlich." },
    ],
    internalLinks: [
      { text: "Implantate Unna", url: "/implantate-unna/" },
      { text: "Implantate Schwerte", url: "/implantate-schwerte/" },
      { text: "Kontakt", url: "/kontakt-termin/" },
    ],
    seed: "dps-unna",
  },
  // --- Implantate Unna ---
  {
    slug: "implantate-unna",
    city: "Unna",
    kicker: "Implantate — für Patienten aus Unna",
    title: "Implantate Unna — Zahnimplantate in Schwerte",
    description:
      "Implantate für Patienten aus Unna: moderne Implantologie, verständliche Beratung und hochwertige Versorgung in unserer Praxis in Schwerte.",
    h1: `Implantate für Patienten<br>aus ${em("Unna.")}`,
    lead:
      "Moderne Implantologie mit verständlicher Beratung und hochwertiger Versorgung — in unserer Praxis in Schwerte.",
    primaryCta: "Implantatberatung vereinbaren",
    introHeading: `Implantatberatung in Schwerte<br>für Patienten aus ${em("Unna.")}`,
    intro: [
      "Wenn Sie aus Unna kommen und sich über Zahnimplantate informieren möchten, bieten wir Ihnen in unserer Praxis in Schwerte eine persönliche und strukturierte Beratung. Ziel ist immer eine Lösung, die medizinisch sinnvoll, funktionell überzeugend und langfristig tragfähig ist.",
      "Implantate können eine gute Möglichkeit sein, einzelne oder mehrere fehlende Zähne zu ersetzen. Ob das in Ihrer Situation sinnvoll ist, besprechen wir auf Basis einer individuellen Untersuchung.",
    ],
    reasons: implantatReasons(),
    services: implantatServices(),
    faqs: [
      { q: "Sind Implantate auch bei länger bestehenden Zahnlücken möglich?", a: "Das hängt vom Einzelfall ab." },
      { q: "Kann ich eine zweite Meinung einholen?", a: "Ja." },
      { q: "Werden auch Alternativen besprochen?", a: "Ja, selbstverständlich." },
    ],
    internalLinks: [
      { text: "Zahnarzt Unna", url: "/zahnarzt-unna/" },
      { text: "Zahnersatz Schwerte", url: "/zahnersatz-schwerte/" },
      { text: "Kontakt", url: "/kontakt-termin/" },
    ],
    seed: "dps-unna-impl",
  },
  // --- Zahnarzt Holzwickede ---
  {
    slug: "zahnarzt-holzwickede",
    city: "Holzwickede",
    kicker: "Für Patienten aus Holzwickede",
    title: "Zahnarzt Holzwickede — Moderne Zahnmedizin in Schwerte",
    description:
      "Zahnarzt für Patienten aus Holzwickede: persönliche Zahnmedizin, Vorsorge, Zahnersatz und Implantate in unserer Praxis in Schwerte.",
    h1: `Zahnarzt für Patienten<br>aus ${em("Holzwickede.")}`,
    lead:
      "Persönliche Zahnmedizin in direkter Nachbarschaft — in unserer Praxis in Schwerte, gut erreichbar aus Holzwickede.",
    primaryCta: "Termin in Schwerte vereinbaren",
    introHeading: `Moderne Zahnmedizin in Schwerte<br>für Patienten aus ${em("Holzwickede.")}`,
    intro: [
      "Für Patientinnen und Patienten aus Holzwickede ist Schwerte gut erreichbar. In unserer Zahnarztpraxis betreuen wir auch Menschen aus dem näheren Umland, die sich eine moderne Zahnmedizin mit persönlicher Beratung wünschen.",
      "Wir legen Wert auf eine ruhige Betreuung, eine verständliche Kommunikation und ein Behandlungskonzept, das sich an Ihren Bedürfnissen orientiert.",
    ],
    reasons: baseReasons("Holzwickede"),
    services: baseServices(),
    faqs: [
      { q: "Behandeln Sie auch Neupatienten aus Holzwickede?", a: "Ja." },
      { q: "Ist Schwerte von Holzwickede gut erreichbar?", a: "Ja, die regionale Nähe ist günstig." },
      { q: "Kann ich auch wegen Implantaten zu Ihnen kommen?", a: "Ja." },
    ],
    internalLinks: [
      { text: "Implantate Holzwickede", url: "/implantate-holzwickede/" },
      { text: "Implantate Schwerte", url: "/implantate-schwerte/" },
      { text: "Kontakt", url: "/kontakt-termin/" },
    ],
    seed: "dps-holzwickede",
  },
  // --- Implantate Holzwickede ---
  {
    slug: "implantate-holzwickede",
    city: "Holzwickede",
    kicker: "Implantate — für Patienten aus Holzwickede",
    title: "Implantate Holzwickede — Zahnimplantate in Schwerte",
    description:
      "Implantate für Patienten aus Holzwickede: persönliche Beratung, moderne Implantologie und hochwertige Versorgung in Schwerte.",
    h1: `Implantate für Patienten<br>aus ${em("Holzwickede.")}`,
    lead:
      "Persönliche Beratung und moderne Implantologie — in unserer Praxis in Schwerte, ganz in der Nähe von Holzwickede.",
    primaryCta: "Implantatberatung anfragen",
    introHeading: `Implantate in Schwerte<br>— auch für Patienten aus ${em("Holzwickede.")}`,
    intro: [
      "Wenn Sie aus Holzwickede kommen und sich für Implantate interessieren, beraten wir Sie in unserer Praxis in Schwerte umfassend zu den Möglichkeiten einer implantatgetragenen Versorgung. Durch die Nähe zwischen Holzwickede und Schwerte ist eine Behandlung organisatorisch gut planbar.",
      "Implantate können eine sinnvolle Lösung sein, um fehlende Zähne funktionell und ästhetisch zu ersetzen. Welche Versorgung in Ihrem Fall sinnvoll ist, klären wir im persönlichen Gespräch.",
    ],
    reasons: implantatReasons(),
    services: implantatServices(),
    faqs: [
      { q: "Eignen sich Implantate für jeden?", a: "Nein, das hängt von der individuellen Situation ab." },
      { q: "Kann ich mich erst einmal nur informieren?", a: "Ja, selbstverständlich." },
      { q: "Ist die Behandlung für Patienten aus Holzwickede gut planbar?", a: "Ja, die regionale Nähe ist ein Vorteil." },
    ],
    internalLinks: [
      { text: "Zahnarzt Holzwickede", url: "/zahnarzt-holzwickede/" },
      { text: "Zahnersatz Schwerte", url: "/zahnersatz-schwerte/" },
      { text: "Kontakt", url: "/kontakt-termin/" },
    ],
    seed: "dps-holzwickede-impl",
  },
  // --- Zahnarzt Menden ---
  {
    slug: "zahnarzt-menden",
    city: "Menden",
    kicker: "Für Patienten aus Menden",
    title: "Zahnarzt Menden — Moderne Zahnmedizin in Schwerte",
    description:
      "Zahnarzt für Patienten aus Menden: moderne Zahnmedizin, Zahnersatz, Implantate und persönliche Betreuung in unserer Praxis in Schwerte.",
    h1: `Zahnarzt für Patienten<br>aus ${em("Menden.")}`,
    lead:
      "Moderne Zahnmedizin mit persönlicher Betreuung — in unserer Praxis in Schwerte, gut erreichbar aus Menden.",
    primaryCta: "Termin in Schwerte anfragen",
    introHeading: `Ihre Zahnarztpraxis in Schwerte<br>für Patienten aus ${em("Menden.")}`,
    intro: [
      "Viele Patientinnen und Patienten aus Menden suchen eine Zahnarztpraxis, die fachliche Qualität, verständliche Beratung und eine persönliche Betreuung miteinander verbindet. In unserer Praxis in Schwerte behandeln wir auch Patienten aus dem regionalen Umfeld.",
      "Unser Ziel ist eine Zahnmedizin, die langfristig denkt und sich an Ihrer individuellen Situation orientiert. Deshalb nehmen wir uns Zeit, Befunde und mögliche Behandlungswege nachvollziehbar zu erklären.",
    ],
    reasons: baseReasons("Menden"),
    services: baseServices(),
    faqs: [
      { q: "Behandeln Sie auch Neupatienten aus Menden?", a: "Ja, selbstverständlich." },
      { q: "Kann ich zunächst nur zur Beratung kommen?", a: "Ja." },
      { q: "Gibt es bei Ihnen auch Implantatberatung?", a: "Ja." },
    ],
    internalLinks: [
      { text: "Implantate Menden", url: "/implantate-menden/" },
      { text: "Implantate Schwerte", url: "/implantate-schwerte/" },
      { text: "Kontakt", url: "/kontakt-termin/" },
    ],
    seed: "dps-menden",
  },
  // --- Implantate Menden ---
  {
    slug: "implantate-menden",
    city: "Menden",
    kicker: "Implantate — für Patienten aus Menden",
    title: "Implantate Menden — Zahnimplantate in Schwerte",
    description:
      "Implantate für Patienten aus Menden: persönliche Beratung, moderne Implantologie und hochwertiger Zahnersatz in Schwerte.",
    h1: `Implantate für Patienten<br>aus ${em("Menden.")}`,
    lead:
      "Persönliche Implantatberatung mit moderner Implantologie und hochwertigem Zahnersatz — in unserer Praxis in Schwerte.",
    primaryCta: "Implantatberatung vereinbaren",
    introHeading: `Implantatberatung in Schwerte<br>für Patienten aus ${em("Menden.")}`,
    intro: [
      "Wenn ein Zahn oder mehrere Zähne fehlen, wünschen sich viele Patientinnen und Patienten eine Versorgung, die sich sicher anfühlt und ästhetisch natürlich wirkt. In unserer Praxis in Schwerte beraten wir auch Patienten aus Menden zu Implantaten.",
      "Implantate können eine sinnvolle Möglichkeit sein, fehlende Zähne zu ersetzen oder vorhandenen Zahnersatz stabiler zu verankern. Welche Lösung im Einzelfall geeignet ist, hängt von Ihren persönlichen Voraussetzungen ab.",
    ],
    reasons: implantatReasons(),
    services: implantatServices(),
    faqs: [
      { q: "Muss ich mich direkt für ein Implantat entscheiden?", a: "Nein, zunächst geht es um eine fundierte Beratung." },
      { q: "Gibt es auch Alternativen zu Implantaten?", a: "Ja." },
      { q: "Kann ich als Patient aus Menden einen Beratungstermin vereinbaren?", a: "Ja, selbstverständlich." },
    ],
    internalLinks: [
      { text: "Zahnarzt Menden", url: "/zahnarzt-menden/" },
      { text: "Zahnersatz Schwerte", url: "/zahnersatz-schwerte/" },
      { text: "Kontakt", url: "/kontakt-termin/" },
    ],
    seed: "dps-menden-impl",
  },
  // --- Zahnarzt Fröndenberg/Ruhr ---
  {
    slug: "zahnarzt-froendenberg-ruhr",
    city: "Fröndenberg/Ruhr",
    kicker: "Für Patienten aus Fröndenberg/Ruhr",
    title: "Zahnarzt Fröndenberg/Ruhr — Moderne Zahnmedizin in Schwerte",
    description:
      "Zahnarzt für Patienten aus Fröndenberg/Ruhr: persönliche Zahnmedizin, Zahnersatz, Implantate und einfühlsame Betreuung in Schwerte.",
    h1: `Zahnarzt für Patienten<br>aus ${em("Fröndenberg.")}`,
    lead:
      "Persönliche Zahnmedizin mit Zahnersatz, Implantaten und einfühlsamer Betreuung — in unserer Praxis in Schwerte.",
    primaryCta: "Termin in Schwerte anfragen",
    introHeading: `Moderne Zahnmedizin in Schwerte<br>für Patienten aus ${em("Fröndenberg/Ruhr.")}`,
    intro: [
      "Patientinnen und Patienten aus Fröndenberg/Ruhr, die eine moderne Zahnarztpraxis mit persönlicher Begleitung suchen, sind in unserer Praxis in Schwerte willkommen. Wir verbinden allgemeine Zahnmedizin mit individueller Beratung und einer strukturierten Behandlungsplanung.",
      "Gerade bei Zahnersatz, Implantaten oder umfangreicheren Versorgungen wünschen sich viele Menschen nachvollziehbare Empfehlungen und einen festen Ansprechpartner. Deshalb legen wir Wert auf Transparenz, Ruhe und eine Behandlung, die zu Ihrer persönlichen Situation passt.",
    ],
    reasons: baseReasons("Fröndenberg/Ruhr"),
    services: baseServices(),
    faqs: [
      { q: "Sind auch Neupatienten aus Fröndenberg/Ruhr willkommen?", a: "Ja, selbstverständlich." },
      { q: "Kann ich zuerst nur zur Beratung kommen?", a: "Ja." },
      { q: "Gibt es in Ihrer Praxis auch Hilfe für Angstpatienten?", a: "Ja, wir begleiten Angstpatienten besonders einfühlsam." },
    ],
    internalLinks: [
      { text: "Implantate Fröndenberg", url: "/implantate-froendenberg-ruhr/" },
      { text: "Angstpatienten Schwerte", url: "/angstpatienten-schwerte/" },
      { text: "Kontakt", url: "/kontakt-termin/" },
    ],
    seed: "dps-froendenberg",
  },
  // --- Implantate Fröndenberg/Ruhr ---
  {
    slug: "implantate-froendenberg-ruhr",
    city: "Fröndenberg/Ruhr",
    kicker: "Implantate — für Patienten aus Fröndenberg",
    title: "Implantate Fröndenberg/Ruhr — Zahnimplantate in Schwerte",
    description:
      "Implantate für Patienten aus Fröndenberg/Ruhr: moderne Implantologie, individuelle Beratung und hochwertige Versorgung in Schwerte.",
    h1: `Implantate für Patienten<br>aus ${em("Fröndenberg.")}`,
    lead:
      "Moderne Implantologie, individuelle Beratung und hochwertige Versorgung — in unserer Praxis in Schwerte.",
    primaryCta: "Implantatberatung anfragen",
    introHeading: `Implantate in Schwerte<br>— für Patienten aus ${em("Fröndenberg/Ruhr.")}`,
    intro: [
      "Wenn ein Zahn fehlt oder mehrere Zähne ersetzt werden müssen, kann eine implantatgetragene Versorgung eine sinnvolle Möglichkeit sein. In unserer Praxis in Schwerte beraten wir auch Patienten aus Fröndenberg/Ruhr umfassend zu Implantaten.",
      "Dabei ist uns wichtig, nicht vorschnell Empfehlungen auszusprechen, sondern Ihre Situation sorgfältig zu prüfen. Implantate müssen immer individuell geplant werden — mit Blick auf Funktion, Ästhetik und langfristige Stabilität.",
    ],
    reasons: implantatReasons(),
    services: implantatServices(),
    faqs: [
      { q: "Kann ich mich erst einmal nur informieren?", a: "Ja, natürlich." },
      { q: "Werden auch Alternativen zu Implantaten besprochen?", a: "Ja, immer." },
      { q: "Ist eine Implantatberatung für Patienten aus Fröndenberg/Ruhr möglich?", a: "Ja." },
    ],
    internalLinks: [
      { text: "Zahnarzt Fröndenberg", url: "/zahnarzt-froendenberg-ruhr/" },
      { text: "Zahnersatz Schwerte", url: "/zahnersatz-schwerte/" },
      { text: "Kontakt", url: "/kontakt-termin/" },
    ],
    seed: "dps-froendenberg-impl",
  },
  // --- Zahnarzt Hemer ---
  {
    slug: "zahnarzt-hemer",
    city: "Hemer",
    kicker: "Für Patienten aus Hemer",
    title: "Zahnarzt Hemer — Moderne Zahnarztpraxis in Schwerte",
    description:
      "Zahnarzt für Patienten aus Hemer: moderne Zahnmedizin, Zahnersatz, Implantate und persönliche Betreuung in Schwerte.",
    h1: `Zahnarzt für Patienten<br>aus ${em("Hemer.")}`,
    lead:
      "Moderne Zahnmedizin mit persönlicher Betreuung und hochwertiger Versorgung — in unserer Praxis in Schwerte.",
    primaryCta: "Termin in Schwerte vereinbaren",
    introHeading: `Ihre Zahnarztpraxis in Schwerte<br>für Patienten aus ${em("Hemer.")}`,
    intro: [
      "Viele Patientinnen und Patienten aus Hemer wünschen sich eine Zahnarztpraxis, die moderne Behandlungsmöglichkeiten mit persönlicher Beratung verbindet. In unserer Praxis in Schwerte begleiten wir auch Patienten aus Hemer, die Wert auf klare Empfehlungen, ruhige Betreuung und hochwertige Versorgung legen.",
      "Unser Behandlungskonzept orientiert sich an Ihrer individuellen Situation. Wir erklären Befunde verständlich und entwickeln gemeinsam mit Ihnen ein passendes Konzept.",
    ],
    reasons: baseReasons("Hemer"),
    services: baseServices(),
    faqs: [
      { q: "Behandeln Sie auch Patienten aus Hemer?", a: "Ja, selbstverständlich." },
      { q: "Kann ich als Neupatient direkt einen Termin vereinbaren?", a: "Ja." },
      { q: "Gibt es bei Ihnen auch Beratung zu Zahnersatz und Implantaten?", a: "Ja, beides gehört zu unseren Schwerpunkten." },
    ],
    internalLinks: [
      { text: "Implantate Hemer", url: "/implantate-hemer/" },
      { text: "Implantate Schwerte", url: "/implantate-schwerte/" },
      { text: "Kontakt", url: "/kontakt-termin/" },
    ],
    seed: "dps-hemer",
  },
  // --- Implantate Hemer ---
  {
    slug: "implantate-hemer",
    city: "Hemer",
    kicker: "Implantate — für Patienten aus Hemer",
    title: "Implantate Hemer — Zahnimplantate in Schwerte",
    description:
      "Implantate für Patienten aus Hemer: individuelle Beratung, moderne Implantologie und hochwertige Versorgung in unserer Praxis in Schwerte.",
    h1: `Implantate für Patienten<br>aus ${em("Hemer.")}`,
    lead:
      "Individuelle Implantatberatung mit moderner Implantologie und hochwertiger Versorgung — in unserer Praxis in Schwerte.",
    primaryCta: "Implantatberatung vereinbaren",
    introHeading: `Implantatberatung in Schwerte<br>für Patienten aus ${em("Hemer.")}`,
    intro: [
      "Wenn Sie aus Hemer kommen und sich über Implantate informieren möchten, beraten wir Sie in unserer Praxis in Schwerte persönlich und strukturiert zu den Möglichkeiten einer implantatgetragenen Versorgung. Ziel ist immer eine Lösung, die medizinisch sinnvoll und langfristig gut planbar ist.",
      "Ob ein Implantat infrage kommt, hängt von mehreren Faktoren ab. Deshalb prüfen wir Ihre Ausgangssituation sorgfältig und erklären Ihnen verständlich, welche Wege der Versorgung möglich sind.",
    ],
    reasons: implantatReasons(),
    services: implantatServices(),
    faqs: [
      { q: "Muss ich mich direkt für ein Implantat entscheiden?", a: "Nein." },
      { q: "Gibt es auch andere Formen des Zahnersatzes?", a: "Ja." },
      { q: "Behandeln Sie auch Patienten aus Hemer regelmäßig?", a: "Ja." },
    ],
    internalLinks: [
      { text: "Zahnarzt Hemer", url: "/zahnarzt-hemer/" },
      { text: "Zahnersatz Schwerte", url: "/zahnersatz-schwerte/" },
      { text: "Kontakt", url: "/kontakt-termin/" },
    ],
    seed: "dps-hemer-impl",
  },
  // --- Zahnarzt Herdecke ---
  {
    slug: "zahnarzt-herdecke",
    city: "Herdecke",
    kicker: "Für Patienten aus Herdecke",
    title: "Zahnarzt Herdecke — Moderne Zahnmedizin in Schwerte",
    description:
      "Zahnarzt für Patienten aus Herdecke: persönliche Zahnmedizin, Implantate, Zahnersatz und einfühlsame Betreuung in unserer Praxis in Schwerte.",
    h1: `Zahnarzt für Patienten<br>aus ${em("Herdecke.")}`,
    lead:
      "Persönliche Zahnmedizin mit Implantaten, Zahnersatz und einfühlsamer Betreuung — in unserer Praxis in Schwerte.",
    primaryCta: "Termin in Schwerte anfragen",
    introHeading: `Moderne Zahnmedizin in Schwerte<br>für Patienten aus ${em("Herdecke.")}`,
    intro: [
      "Patientinnen und Patienten aus Herdecke, die eine moderne Zahnarztpraxis mit persönlicher Atmosphäre suchen, finden in unserer Praxis in Schwerte eine strukturierte und verständliche Betreuung. Wir verbinden moderne Zahnmedizin mit einem klaren Anspruch an Qualität, Beratung und individuelle Planung.",
      "Dabei begleiten wir Sie von der Vorsorge über Zahnersatz bis hin zu Implantaten oder ästhetischen Behandlungen.",
    ],
    reasons: baseReasons("Herdecke"),
    services: baseServices(),
    faqs: [
      { q: "Behandeln Sie auch Neupatienten aus Herdecke?", a: "Ja." },
      { q: "Kann ich mich auch nur beraten lassen?", a: "Ja, selbstverständlich." },
      { q: "Gibt es in Ihrer Praxis auch Implantatberatung?", a: "Ja." },
    ],
    internalLinks: [
      { text: "Implantate Herdecke", url: "/implantate-herdecke/" },
      { text: "Angstpatienten Schwerte", url: "/angstpatienten-schwerte/" },
      { text: "Kontakt", url: "/kontakt-termin/" },
    ],
    seed: "dps-herdecke",
  },
  // --- Implantate Herdecke ---
  {
    slug: "implantate-herdecke",
    city: "Herdecke",
    kicker: "Implantate — für Patienten aus Herdecke",
    title: "Implantate Herdecke — Zahnimplantate in Schwerte",
    description:
      "Implantate für Patienten aus Herdecke: moderne Implantologie, persönliche Beratung und hochwertige Versorgung in unserer Praxis in Schwerte.",
    h1: `Implantate für Patienten<br>aus ${em("Herdecke.")}`,
    lead:
      "Moderne Implantologie, persönliche Beratung und hochwertige Versorgung — in unserer Praxis in Schwerte.",
    primaryCta: "Implantatberatung anfragen",
    introHeading: `Implantate in Schwerte<br>— für Patienten aus ${em("Herdecke.")}`,
    intro: [
      "Wenn Zähne fehlen, wünschen sich viele Patientinnen und Patienten eine Versorgung, die dauerhaft, funktionell und ästhetisch überzeugt. In unserer Praxis in Schwerte beraten wir auch Patienten aus Herdecke zu Implantaten und implantatgetragenem Zahnersatz.",
      "Implantate können eine sinnvolle Option sein, wenn einzelne oder mehrere Zähne ersetzt werden sollen. Welche Lösung für Sie infrage kommt, hängt von Ihrer Ausgangssituation, Ihren Wünschen und der zahnmedizinischen Planung ab.",
    ],
    reasons: implantatReasons(),
    services: implantatServices(),
    faqs: [
      { q: "Sind Implantate immer die beste Lösung?", a: "Nein, das muss individuell geprüft werden." },
      { q: "Kann ich mich zuerst nur informieren?", a: "Ja." },
      { q: "Behandeln Sie auch Patienten aus Herdecke?", a: "Ja, selbstverständlich." },
    ],
    internalLinks: [
      { text: "Zahnarzt Herdecke", url: "/zahnarzt-herdecke/" },
      { text: "Zahnersatz Schwerte", url: "/zahnersatz-schwerte/" },
      { text: "Kontakt", url: "/kontakt-termin/" },
    ],
    seed: "dps-herdecke-impl",
  },
  // --- Angstpatienten Dortmund ---
  {
    slug: "angstpatienten-dortmund",
    city: "Dortmund",
    kicker: "Angstpatienten — für Patienten aus Dortmund",
    title: "Angstpatienten Dortmund — Einfühlsame Zahnbehandlung in Schwerte",
    description:
      "Einfühlsamer Zahnarzt für Angstpatienten aus Dortmund: ruhige Begleitung, verständliche Beratung und individuelle Behandlung in Schwerte.",
    h1: `Einfühlsame Zahn&shy;behandlung<br>für Patienten aus ${em("Dortmund.")}`,
    lead:
      "Ruhig. Respektvoll. In Ihrem Tempo. Wir begleiten Angstpatienten aus Dortmund mit Klarheit und einem strukturierten Vorgehen.",
    primaryCta: "Geschützten Beratungstermin anfragen",
    introHeading: `Einfühlsame Zahnbehandlung in Schwerte<br>für Angstpatienten aus ${em("Dortmund.")}`,
    intro: [
      "Viele Menschen aus Dortmund schieben den Zahnarztbesuch über lange Zeit auf, weil Unsicherheit, Scham oder konkrete Angst eine große Rolle spielen. In unserer Praxis in Schwerte begleiten wir Angstpatienten mit Ruhe, Klarheit und einem strukturierten Vorgehen.",
      "Wichtig ist uns, dass Sie sich nicht unter Druck gesetzt fühlen. Oft ist der erste Termin vor allem dazu da, die Situation kennenzulernen, Fragen zu klären und die nächsten Schritte behutsam zu planen.",
    ],
    reasons: [
      { title: "Ruhige Gesprächsatmosphäre", body: "Sie kommen in eine Praxis, die auf Ihre Ängste eingestellt ist — ohne Hektik und ohne Zeitdruck." },
      { title: "Verständliche Erklärung", body: "Wir sagen Ihnen klar und nachvollziehbar, was medizinisch notwendig ist und welche Optionen bestehen." },
      { title: "Individuelles Tempo", body: "Nicht jede Behandlung muss sofort vollständig erfolgen. Sie bestimmen das Tempo." },
      { title: "Respektvoller Umgang", body: "Auch wenn Sie schon länger nicht beim Zahnarzt waren, sind Sie bei uns willkommen — ohne Vorwurf." },
    ],
    faqs: [
      { q: "Ich war lange nicht beim Zahnarzt. Kann ich trotzdem kommen?", a: "Ja, selbstverständlich." },
      { q: "Muss beim ersten Termin schon behandelt werden?", a: "Nein. Der erste Termin kann ausschließlich dem Kennenlernen dienen." },
      { q: "Behandeln Sie auch Angstpatienten aus Dortmund?", a: "Ja, regelmäßig." },
    ],
    internalLinks: [
      { text: "Angstpatienten Schwerte", url: "/angstpatienten-schwerte/" },
      { text: "Zahnarzt Dortmund", url: "/zahnarzt-dortmund/" },
      { text: "Für Neupatienten", url: "/neupatienten/" },
      { text: "Kontakt", url: "/kontakt-termin/" },
    ],
    seed: "dps-angst-dortmund",
  },
];

export default function* () {
  for (const c of cities) {
    yield {
      url: `/${c.slug}/`,
      title: c.title,
      description: c.description,
      kicker: c.kicker,
      city: c.city,
      h1: c.h1,
      lead: c.lead,
      primaryCta: c.primaryCta,
      introHeading: c.introHeading,
      intro: c.intro,
      reasons: c.reasons,
      services: c.services,
      faqs: c.faqs,
      internalLinks: c.internalLinks,
      seed: c.seed,
    };
  }
}
