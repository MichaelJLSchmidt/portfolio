/* Case 01: TaxMe (taxme, ember). Server-only page text. */
import type { CaseStudy } from '../../schema'

export const taxme: CaseStudy = {
  slug: 'taxme',
  number: '01',
  identity: 'ember',
  label: 'TaxMe',
  title: 'TaxMe Redesign',
  statement: 'Viele Entscheide kamen zu spät für den Sprint.',
  heroImage: 'team-of-teams-hero',
  summary:
    'UX Lead für die neue Steuererklärung des Kantons Bern. Verantwortlich für Konzept, User Research, Design System und die Zusammenarbeit mit dem Kunden.',
  meta: {
    client: 'Steuerverwaltung des Kantons Bern',
    timeframe: 'August 2023 bis Januar 2026',
    role: 'UX Lead',
    team: '2 UX Designer, rund 15 Personen in der Entwicklung',
    type: 'Web-Applikation, Projekt läuft, noch nicht live',
  },
  metrics: [
    { value: '3,9', unit: 'von 5', label: 'Zufriedenheit in den Tests (CSAT, 18 Bewertungen, nicht repräsentativ)' },
    { value: '19', label: 'Testpersonen in drei Usability Tests, April bis August 2025' },
    { value: '1–2', label: 'offene Entscheide pro Sprint, zu Beginn deutlich mehr (Schätzung)' },
  ],
  sections: {
    context: {
      label: 'Ausgangslage',
      title: 'Eine Steuererklärung für alle',
      image: 'team-of-teams-process',
      illustration: 'AudienceCards',
      caption: 'Platzhalter. Bilder aus dem Projekt folgen nach der Freigabe.',
      body: [
        'TaxMe ist die Steuererklärung des Kantons Bern. Die heutige Version ist in Bedienung und Technik in die Jahre gekommen und wird neu gebaut. Sie muss für Studierende ohne Steuerwissen genauso funktionieren wie für Treuhänder, die vor allem schnell sein wollen.',
        'Die Steuerverwaltung will weniger Supportanfragen und weniger manuelle Nachbearbeitung. Dafür braucht es bessere Angaben, die sich automatisch prüfen lassen. Das Vorjahr einfach zu kopieren, reicht nicht: Das Gesetz verlangt, dass gewisse Angaben bewusst gemacht werden.',
      ],
    },
    problem: {
      label: 'Problem',
      title: 'Viele Entscheide kamen zu spät für den Sprint',
      body: [
        'Für Steuerverwaltung und Projektteam war UX neu. Projektmethoden wie Hermes kennen die Rolle nicht. Jede Lösung ging durch Business Analyse, UX, Kommunikation, Product Owner und Test. Für Sprints von zwei Wochen dauerte das teilweise zu lange.',
      ],
    },
    role: {
      label: 'Meine Rolle',
      title: 'UX Lead im Kernteam',
      body: [],
      owned: [
        'Zusammenarbeit zwischen UX, Projektteam und Kunde',
        'Konzept, User Research und Usability Tests',
        'Design System in Figma',
        'Aufbau meines Mitarbeiters zum Lead',
      ],
      notOwned: [
        'Steuerbegriffe und Hilfetexte (Steuerverwaltung)',
        'Styleguide des Kantons (Staatskanzlei)',
        'Technische Umsetzung (Entwicklung)',
      ],
    },
    approach: {
      label: 'Zusammenarbeit',
      illustration: 'SignoffPath',
      title: 'Kürzere Wege für Entscheide',
      body: [
        'Ich habe ein Konzept für die Zusammenarbeit erstellt. Wir haben es über mehrere Sprints ausprobiert und angepasst.',
      ],
      steps: [
        {
          title: 'Klare Entscheidungswege',
          body: 'Es war definiert, welches Gremium was entscheidet.',
        },
        {
          title: 'Business Analyse in den Abnahmen',
          body: 'Eine Person aus der Business Analyse war direkt dabei. Die zweite Runde fiel weg.',
        },
        {
          title: 'Die richtigen Rollen pro Meeting',
          body: 'Für jedes Meeting war geklärt, wer dabei sein muss.',
        },
        {
          title: 'Ergebnisse für alle',
          body: 'Nach jedem Program Increment (SAFe) haben wir der ganzen Steuerverwaltung Ergebnisse gezeigt, etwa aus den Usability Tests.',
        },
      ],
    },
    decisions: {
      label: 'Entscheide',
      title: 'Vier Entscheide und ihr Preis',
      body: [],
      items: [
        {
          decision: 'Die Steuerverwaltung pflegt die Hilfetexte selbst',
          chose:
            'Wir haben die bestehenden Texte übernommen und auf ein Tool gesetzt, mit dem die Steuerverwaltung sie ohne Deploy anpasst.',
          tradeOff: 'Weniger Kontrolle über die Usability der Texte.',
          why: 'Die Lösung muss auch nach dem Projekt funktionieren.',
        },
        {
          decision: 'Die Navigation zeigt nur den aktuellen Teil',
          chose: 'Ab der dritten Stufe ist nur noch das Unterformular sichtbar. Ein Klick führt zurück.',
          tradeOff:
            'Im letzten Test haben 5 von 7 Personen die Navigation nicht sofort erkannt. Danach kamen 6 von 7 damit zurecht.',
          why: 'Baum und Breadcrumb scheiterten an den langen Seitentiteln.',
        },
        {
          decision: 'Vom Styleguide abweichen, wo es nötig ist',
          chose: 'Wir sind gezielt vom Styleguide des Kantons abgewichen.',
          tradeOff: 'Jede Abweichung mussten wir beim Kunden mit Testergebnissen begründen.',
          why: 'Der Styleguide ist für Informationsseiten gemacht, nicht für eine komplexe Web-Applikation.',
        },
        {
          decision: 'Testpersonen ohne Budget finden',
          chose: 'Wir haben zufällig Leute aus der TaxMe-Umfrage kontaktiert, die damit einverstanden waren.',
          tradeOff:
            'Auf der Liste waren vor allem ältere, erfahrene Nutzende. Jüngere und Frauen haben wir teils im Bekanntenkreis gesucht.',
          why: 'Die Steuerverwaltung darf Testpersonen nicht bezahlen. Eine Rekrutierung über Anbieter ging darum nicht.',
        },
      ],
    },
    handover: {
      label: 'Übergabe',
      title: 'Den Lead schrittweise übergeben',
      illustration: 'LeadHandover',
      body: [
        'Ich habe meinem Mitarbeiter nach und nach mehr Aufgaben übergeben und seine Ergebnisse reviewt. Er konnte selbst entscheiden und Fehler machen, daraus haben wir gemeinsam gelernt. Im Januar 2026 hat er den Lead übernommen.',
      ],
    },
    artefacts: {
      label: 'Artefakte',
      title: 'Drei Varianten der Navigation',
      illustration: 'NavigationCompare',
      body: ['Das Formular hat bis zu vier Navigationsstufen. Die meisten Unterpunkte betreffen nur wenige Personen.'],
      items: [
        {
          title: 'Design System und Accessibility',
          caption:
            'Das Design System in Figma basiert auf dem Styleguide des Kantons. Die Entwicklung der Components in Storybook haben wir unterstützt. Accessibility war Pflicht, und unsere Arbeit hat Lücken im Styleguide aufgedeckt. Eigene Accessibility-Tests haben wir nicht durchgeführt, sondern eine Prüfung durch Access for all empfohlen.',
        },
      ],
    },
    ai: {
      label: 'KI im Projekt',
      title: 'KI war untersagt',
      body: [
        'Ein datenschutzkonformes Modell stand nicht zur Verfügung. Mit einem solchen Modell würde ich KI heute für Datenanalysen und Visualisierungen einsetzen.',
      ],
    },
    outcomes: {
      label: 'Ergebnis',
      title: 'Stand bei der Übergabe im Januar 2026',
      body: [],
      items: [
        'Pro Sprint blieben noch 1 bis 2 Entscheide offen. Zu Beginn waren nur 1 bis 2 rechtzeitig (Schätzung).',
        '12 von 14 Testpersonen haben die Aufgaben zu Navigation und Grundstücken abgeschlossen.',
        'Der Grossteil der Deklaration war spezifiziert.',
        'Mein Mitarbeiter hat den Lead übernommen.',
      ],
      note: 'Das Projekt läuft weiter. Ob die Supportanfragen sinken, zeigt sich nach dem Go-live.',
    },
    differently: {
      label: 'Rückblick',
      title: 'Was ich anders machen würde',
      body: [
        'Ich würde genauer festlegen, was stehen muss, bevor die Umsetzung beginnt. Unser Big Picture ging bei einzelnen Themen zu wenig weit. Starten UX und Entwicklung gleichzeitig, wartet die Entwicklung auf Spezifikationen, und für User Research fehlt die Zeit.',
      ],
    },
    next: { label: 'Weiter', title: 'Nächstes Projekt', card: 'shared-foundations' },
  },
}
