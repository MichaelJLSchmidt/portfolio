/* Case 01: TaxMe (taxme, ember). Server-only page text. */
import type { CaseStudy } from '../../schema'

export const taxme: CaseStudy = {
  slug: 'taxme',
  number: '01',
  identity: 'ember',
  label: 'TaxMe',
  title: 'UX verankert, wo UX als Rolle neu war',
  statement: 'Entscheide mussten in den Sprint passen.',
  heroImage: 'team-of-teams-hero',
  summary:
    'Als UX Lead habe ich geregelt, wie UX, Projektteam und Steuerverwaltung zusammenarbeiten. Zu Beginn verpassten viele Entscheide den Sprint, später nur noch einzelne (Schätzung). Den Lead habe ich danach an meinen Mitarbeiter übergeben.',
  meta: {
    client: 'Steuerverwaltung des Kantons Bern',
    timeframe: 'August 2023 bis Januar 2026',
    role: 'UX Lead',
    team: '2 UX Designer (mit mir), rund 15 Personen in der Entwicklung inklusive Product Owner, Business Analyse beim Kunden',
    type: 'Steuererklärung für natürliche Personen, in Arbeit, noch nicht live',
  },
  metrics: [
    { value: '4,7', unit: 'von 5', label: 'Zufriedenheit in den Tests (CSAT, nicht repräsentativ)' },
    { value: '~20', label: 'Testpersonen, gezielt kritische Nutzende' },
    { value: '~15', label: 'Personen in der Entwicklung, dazu 2 in UX' },
  ],
  sections: {
    context: {
      label: 'Ausgangslage',
      title: 'Eine Steuererklärung für alle',
      image: 'team-of-teams-process',
      illustration: 'AudienceCards',
      caption: 'Platzhalter. Bilder aus dem Projekt folgen nach der Freigabe.',
      body: [
        'TaxMe ist für alle Steuerpflichtigen im Kanton Bern gedacht. Studierende füllen eine kleine Steuererklärung aus und haben kaum Steuerwissen. Familien deklarieren Immobilien, ältere Menschen sind digital oft weniger geübt. Treuhänder kennen das Tool in- und auswendig und wollen vor allem schnell sein.',
        'Das Ziel der Steuerverwaltung waren weniger Supportanfragen und weniger manuelle Nachbearbeitung. Dafür müssen die Angaben besser werden, damit sich mehr automatisch prüfen lässt. Eine Grenze setzte das Gesetz: Angaben müssen teilweise bewusst gemacht werden. Einfach das Vorjahr zu kopieren, reicht nicht.',
        'Schon die heutige Lösung stammt von uns. Sie ist in die Jahre gekommen, in der Bedienung wie in der Technik. Ich war ab der Ausschreibung im August 2023 im Kernteam. Ende Januar 2024 kam der Zuschlag, im Juli 2024 starteten wir mit der Konzeptphase.',
      ],
    },
    problem: {
      label: 'Problem',
      title: 'Entscheide mussten in den Sprint passen',
      body: [
        'Für die Steuerverwaltung und das Projektteam war die Zusammenarbeit mit UX neu. In den gängigen Projektmethoden wie Hermes kommt UX als Rolle nicht vor. Dazu kam ein Taktproblem: Wir arbeiteten in Sprints von zwei Wochen, die Abnahmen dauerten länger. Jede Lösung ging durch Business Analyse, UX, Kommunikation, Product Owner und Test, bevor sie in der Spezifikation landete.',
      ],
    },
    role: {
      label: 'Meine Rolle',
      title: 'Was ich verantwortet habe und was nicht',
      body: [],
      owned: [
        'Zusammenarbeit zwischen UX, Projektteam und Kunde',
        'Konzept, User Research und Usability Tests',
        'Design System in Figma',
        'Aufbau meines Mitarbeiters bis zur Übergabe',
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
      title: 'Zusammenarbeit, Sprint für Sprint verbessert',
      body: [
        'Wir haben das Konzept über mehrere Sprints ausprobiert, reflektiert und angepasst. Gemessen haben wir die Wirkung nicht. Im Projektteam war sie stark spürbar, auch in der Zufriedenheit.',
      ],
      steps: [
        {
          title: 'Klare Entscheidungswege',
          body: 'Es war definiert, welches Gremium was entscheidet. Das gab auch der Projektleitung Sicherheit, wohin der Aufwand fliesst.',
        },
        {
          title: 'Business Analyse in den Abnahmen',
          body: 'Eine Person aus der Business Analyse war direkt dabei. Die zweite Runde danach fiel weg.',
        },
        {
          title: 'Die richtigen Rollen pro Meeting',
          body: 'Wer informiert sein musste, sass im Termin, ohne dass der Overhead zu gross wurde.',
        },
        {
          title: 'UX sichtbar gemacht',
          body: 'Nach jedem Program Increment (SAFe) haben wir der ganzen Steuerverwaltung Ergebnisse gezeigt, zum Beispiel aus den Usability Tests.',
        },
      ],
    },
    decisions: {
      label: 'Entscheide',
      title: 'Vier Entscheide und ihr Preis',
      body: [],
      items: [
        {
          decision: 'Hilfetexte gehören denen, die sie pflegen',
          chose:
            'Wir haben die bestehenden Texte übernommen und auf ein Tool gesetzt, mit dem die Steuerverwaltung sie selbst überarbeitet, ohne Deploy.',
          tradeOff: 'Damit haben wir einen Teil der Kontrolle über die Usability abgegeben.',
          why: 'Die Lösung muss auch funktionieren, wenn das Projekt vorbei ist.',
        },
        {
          decision: 'Die Navigation zeigt nur, was gerade zählt',
          chose:
            'Ab der dritten Stufe sieht man nur noch das Unterformular und kommt mit einem Klick zurück. Optionales ist gekennzeichnet.',
          tradeOff:
            'Auf Mobile wurde die erste Variante in den Tests immer wieder übersehen. Wir haben sie mehrmals überarbeitet.',
          why: 'Ein Baum über vier Stufen und eine Breadcrumb allein scheiterten an den langen Seitentiteln.',
        },
        {
          decision: 'Abweichungen vom Styleguide mit Tests begründen',
          chose: 'Wir sind gezielt vom Styleguide des Kantons abgewichen, wo die Applikation etwas anderes braucht.',
          tradeOff: 'Jede Abweichung mussten wir beim Kunden mit Testergebnissen begründen.',
          why: 'Der Styleguide ist für Informationsseiten gemacht, nicht für eine komplexe Web-Applikation.',
        },
        {
          decision: 'Mit den kritischsten Nutzenden testen',
          chose:
            'Für die Tests mit rund 20 Personen haben wir gezielt Leute eingeladen, die das heutige Tool in den TaxMe-Umfragen kritisch beurteilt hatten.',
          tradeOff: 'Die Auswahl ist nicht repräsentativ. Das gilt auch für die Zufriedenheit von 4,7 von 5.',
          why: 'Die Steuerverwaltung durfte für die Teilnahme nichts bezahlen. Über die Umfragen kamen wir trotzdem an Leute, die genau wussten, was sie stört.',
        },
      ],
    },
    handover: {
      label: 'Übergabe',
      title: 'Vom Lead in die unterstützende Rolle',
      illustration: 'LeadHandover',
      body: [
        'Am Anfang hat mein Mitarbeiter mich unterstützt und meine Arbeit reviewt. Ich habe ihn an Meetings mitgenommen, ihm schrittweise mehr Aufgaben übergeben und seine Ergebnisse reviewt. Später hat er seine Themen als Owner selbst präsentiert.',
        'So bin ich immer mehr in die unterstützende Rolle gerutscht. Er konnte selbst entscheiden und Fehler machen, und wir haben gemeinsam daraus gelernt. Mir war wichtig, dass sein Selbstvertrauen Schritt für Schritt wächst.',
      ],
    },
    artefacts: {
      label: 'Artefakte',
      title: 'Drei Wege durch dasselbe Formular',
      illustration: 'NavigationCompare',
      body: [
        'Das Formular hat bis zu vier Navigationsstufen, und die meisten Unterpunkte betreffen nur wenige. Mit einem Content-Inventar haben wir die Navigation gekürzt. An den langen Seitentiteln zeigte sich, welche Lösung trägt.',
      ],
      items: [
        {
          title: 'Design System und Accessibility',
          caption:
            'Auf Basis des Styleguides haben wir in Figma ein Design System aufgebaut und die Entwicklung der Components in Storybook unterstützt. Accessibility war Pflicht. Unsere Arbeit hat dabei Lücken im heutigen kantonalen Styleguide aufgedeckt. Eigene Accessibility-Tests haben wir nicht durchgeführt. Empfohlen haben wir eine Prüfung durch Access for all.',
        },
      ],
    },
    ai: {
      label: 'KI im Projekt',
      title: 'KI war untersagt',
      body: [
        'Ein datenschutzrechtlich vertretbares Modell stand uns damals nicht zur Verfügung. Mit einem datenschutzkonformen Modell würde ich KI heute für Datenanalyse, Visualisierungen und automatisierte Analysen einsetzen.',
      ],
    },
    outcomes: {
      label: 'Ergebnis',
      title: 'Stand bei der Übergabe im Januar 2026',
      body: [],
      items: [
        'Zusammenarbeit: Zu Beginn schafften es pro Sprint nur 1 bis 2 Entscheide rechtzeitig, später blieben nur noch 1 bis 2 offen (Schätzung).',
        'Zufriedenheit in den Tests: CSAT von durchschnittlich 4,7 von 5 bei rund 20 Personen, nicht repräsentativ.',
        'Deklaration: Der Grossteil war spezifiziert.',
        'Team: Mein Mitarbeiter hat den Lead übernommen.',
      ],
      note: 'Ob die Supportanfragen sinken, zeigt sich erst nach dem Go-live. Für die spätere Messung gibt es ein Grobkonzept.',
    },
    differently: {
      label: 'Rückblick',
      title: 'Was ich anders machen würde',
      body: [
        'Auch ein agiles Projekt braucht vor dem Start eine gewisse Klarheit. Wir haben das mit einem Big Picture versucht, bei einzelnen Themen ging es zu wenig weit. Heute würde ich genauer festlegen, was stehen muss, bevor die Umsetzung beginnt.',
        'Beginnen UX und Entwicklung gleichzeitig, wartet die Entwicklung auf Spezifikationen. Dann fehlt die Zeit für guten User Research. Wie viel Konzeption es vor der agilen Umsetzung braucht, ist für mich eine der spannendsten Fragen in meiner Arbeit.',
      ],
    },
    next: { label: 'Weiter', title: 'Nächstes Projekt', card: 'shared-foundations' },
  },
}
