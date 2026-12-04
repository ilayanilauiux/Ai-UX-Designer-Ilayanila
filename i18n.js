/**
 * UI copy for the home page and shared header chrome.
 * English in the markup and in content.js is the source key.
 * Case-study essays are not in this dictionary, so they stay English.
 */
(function () {
  const de = {
    "skills": "Skills",
    "disciplines": "Disziplinen",
    "tools in daily use": "Tools im täglichen Einsatz",
    "WCAG baseline": "WCAG-Grundlage",
    "Skill disciplines": "Kompetenzbereiche",
    "Explore a discipline": "Bereich erkunden",
    "Voice mode": "Sprachmodus",
    "Turn on voice mode": "Sprachmodus einschalten",
    "Turn off voice mode": "Sprachmodus ausschalten",
    "Stop": "Stopp",
    "Speak a command": "Befehl sprechen",
    "Pause": "Pause",
    "Listen to this page": "Seite anhören",
    "Reading": "Liest vor",
    "Paused": "Pausiert",
    "Done": "Fertig",
    "Ready": "Bereit",
    "Listening": "Hört zu",
    "Speaking": "Spricht",
    "That’s the whole page. Say or tap the mic to ask for a section.": "Das war die ganze Seite. Tippe aufs Mikrofon, um nach einem Bereich zu fragen.",
    "Tap play to listen, or the mic to ask.": "Tippe auf Play zum Anhören oder aufs Mikrofon, um zu fragen.",
    "Here’s a little about her.": "Hier ein wenig über sie.",
    "Here’s her selected work.": "Hier ist ihre ausgewählte Arbeit.",
    "Here are her skills.": "Hier sind ihre Fähigkeiten.",
    "Here’s where she has worked.": "Hier hat sie gearbeitet.",
    "Here’s how to get in touch.": "So erreichst du sie.",
    "You can say: work, skills, experience, about, contact, download CV, read the page, or the name of a case study like CRIF Connect.": "Du kannst sagen: Arbeit, Fähigkeiten, Erfahrung, über, Kontakt, Lebenslauf, vorlesen oder den Namen einer Fallstudie wie CRIF Connect.",
    "Opening": "Öffne",
    "Downloading her CV.": "Ihr Lebenslauf wird heruntergeladen.",
    "Switched to light.": "Helles Design aktiv.",
    "Switched to dark.": "Dunkles Design aktiv.",
    "Sorry, I didn’t catch that. Try “work”, “skills” or “download CV”.": "Das habe ich nicht verstanden. Versuche „Arbeit“, „Fähigkeiten“ oder „Lebenslauf“.",
    "Microphone access was blocked. You can still listen.": "Der Mikrofonzugriff wurde blockiert. Anhören geht trotzdem.",
    "I didn’t hear anything. Tap the mic and try again.": "Ich habe nichts gehört. Tippe aufs Mikrofon und versuche es noch einmal.",
    "Try “show work”, “read about” or “download CV”.": "Versuche „Arbeit zeigen“, „über vorlesen“ oder „Lebenslauf“.",
    "Voice mode is on. Tap play to hear her portfolio, or tap the mic and say “show work”.": "Der Sprachmodus ist an. Tippe auf Play, um ihr Portfolio zu hören, oder aufs Mikrofon und sag „Arbeit zeigen“.",
    "Design": "Design", "Systems": "Systeme", "AI": "KI", "Wireframe": "Wireframe", "Shipped": "Live",
    "Drag to compare the wireframe with the shipped screen": "Ziehen, um Wireframe und fertigen Screen zu vergleichen",
    "Demo mode": "Demo-Modus", "Wireframe → Shipped": "Wireframe → Live", "Spacing · tokens · grid": "Abstände · Tokens · Raster", "Explainable AI": "Erklärbare KI",
    "Previous": "Zurück",
    "Next": "Weiter",
    "Structure first: information architecture and flows, then responsive, high-fidelity interfaces.": "Zuerst die Struktur: Informationsarchitektur und Abläufe, dann responsive, detailgetreue Oberflächen.",
    "Research, audits and testing that decide what gets built, and why.": "Forschung, Audits und Tests, die entscheiden, was gebaut wird und warum.",
    "Scalable design systems with accessibility (WCAG 2.1) built in from the start.": "Skalierbare Designsysteme mit Barrierefreiheit (WCAG 2.1) von Anfang an.",
    "Leading designers, mentoring, and running reviews with product and engineering.": "Designer führen, mentoren und Reviews mit Produkt und Engineering leiten.",
    "Prototyping with Claude and Cursor, and designing AI that people can trust.": "Prototyping mit Claude und Cursor und KI-Design, dem Menschen vertrauen können.",
    "The everyday toolkit, from Figma to motion and delivery.": "Das tägliche Werkzeug, von Figma bis Motion und Übergabe.",
    Language: "Sprache",
    "Open menu": "Menü öffnen",
    "Close menu": "Menü schließen",
    "Switch to light theme": "Zum hellen Design wechseln",
    "Switch to dark theme": "Zum dunklen Design wechseln",
    Primary: "Hauptnavigation",
    "Case study": "Fallstudie",
    "Case study sections": "Abschnitte der Fallstudie",
    About: "Über mich",
    Work: "Arbeiten",
    Skills: "Fähigkeiten",
    Experience: "Erfahrung",
    Contact: "Kontakt",
    "Let’s Connect": "Lass uns sprechen",
    "Skip to selected work": "Zu den ausgewählten Arbeiten",
    "Senior UX Designer": "Senior UX Designer:in",
    "Ilayanila M — Senior UX Designer": "Ilayanila M — Senior UX Designer:in",
    "View selected work": "Ausgewählte Arbeiten ansehen",
    "Let’s talk": "Lass uns reden",
    "Primary UX skills": "Zentrale UX-Fähigkeiten",
    "Design-Driven Business Outcomes": "Was Design im Geschäft bewegt",
    "01 — About": "01 — Über mich",
    "About me": "Über mich",
    "Download CV": "Lebenslauf laden",
    "02 — Selected work": "02 — Ausgewählte Arbeiten",
    "Selected work": "Ausgewählte Arbeiten",
    "Shipped product case studies.": "Fallstudien zu Produkten, die live sind.",
    "03 — Skills": "03 — Fähigkeiten",
    "Skills & tools, as listed on the résumé.": "Fähigkeiten und Werkzeuge, wie im Lebenslauf.",
    "The craft, the method and the tools behind it.": "Das Handwerk, die Methode und die Werkzeuge dahinter.",
    "04 — Experience": "04 — Erfahrung",
    "Where I’ve designed.": "Wo ich gestaltet habe.",
    "9+ years · product-based and service-based teams. Expand a role for résumé bullets.":
      "9+ Jahre · Produktteams und Dienstleister. Eine Rolle öffnen für die Punkte aus dem Lebenslauf.",
    "05 — Contact": "05 — Kontakt",
    "Let’s talk about the next product.": "Lass uns über das nächste Produkt sprechen.",
    "Let’s connect": "Lass uns verbinden",
    Close: "Schließen",
    Name: "Name",
    "Work email": "Dienstliche E-Mail",
    "What should we build?": "Was sollen wir bauen?",
    "Role, product, timeline…": "Rolle, Produkt, Zeitplan …",
    "Send intro": "Nachricht senden",
    All: "Alle",
    "View case": "Fall ansehen",
    "View case study →": "Fallstudie ansehen →",
    Responsibilities: "Aufgaben",
    Education: "Ausbildung",
    Certifications: "Zertifikate",
    Tools: "Werkzeuge",
    "UX craft": "UX-Handwerk",
    "Figma, advanced": "Figma, fortgeschritten",
    "Email Ilayanila": "E-Mail an Ilayanila",
    "Open contact modal": "Kontaktformular öffnen",
    "This opens your mail client to {email}.": "Damit öffnet sich das E-Mail-Programm an {email}.",
    "Intro — Senior UX opportunity": "Kurzvorstellung — Senior-UX-Rolle",
    "Hi Ilayanila,": "Hallo Ilayanila,",
    "All work": "Alle Arbeiten",
    "Skip to case study": "Zur Fallstudie",
    "Case study": "Fallstudie",
    "Next case, or a role.": "Die nächste Fallstudie, oder eine Rolle.",
    "Skip to the studies": "Zu den Studien",
    "Skip to context": "Zum Kontext",
    Overview: "Überblick",
    "Hiring decision": "Einstellungsentscheidung",
    "Operating views": "Operative Sichten",
    Assignment: "Einsatz",
    Problems: "Probleme",
    Process: "Prozess",
    "Deep dive": "Vertiefung",
    Evidence: "Belege",
    "Trade-offs": "Abwägungen",
    "Edge states": "Grenzfälle",
    Outcomes: "Ergebnisse",
    "Looking back": "Rückblick",
    Problem: "Problem",
    Solution: "Lösung",
    Screens: "Oberflächen",
    Decisions: "Entscheidungen",
    "Back to selected work": "Zurück zu den Arbeiten",
    "01 — Overview & role": "01 — Überblick und Rolle",
    Scope: "Rahmen",
    Role: "Rolle",
    Team: "Team",
    Timeline: "Zeitraum",
    Company: "Unternehmen",
    "Problem statement": "Problem",
    "Cover · replace with Figma export": "Cover · durch Figma-Export ersetzen",
    Preview: "Vorschau",
    "02 — The challenge": "02 — Die Herausforderung",
    "Users and business": "Nutzer und Geschäft",
    "User pain / context": "Nutzersituation",
    "Business goals": "Geschäftsziele",
    "03 — Research & discovery": "03 — Recherche",
    "What we learned": "Was sich gezeigt hat",
    "04 — Solution & process": "04 — Lösung und Prozess",
    "How it was designed": "Wie es gestaltet wurde",
    "IA, wireframes, iteration, and high-fidelity UI live in Figma. Link screens below when you export them.":
      "Informationsarchitektur, Wireframes, Iterationen und High-Fidelity-UI liegen in Figma. Screens hier verlinken, sobald sie exportiert sind.",
    "05 — Results & impact": "05 — Ergebnis und Wirkung",
    "What the résumé supports": "Was der Lebenslauf hergibt",
    "Senior Product Designer & AI Experience Engineer": "Senior Product Designer:in & AI Experience Engineer",
    "Ilayanila M — Senior Product Designer & AI Experience Engineer": "Ilayanila M — Senior Product Designer:in & AI Experience Engineer",
    "I design enterprise software and AI features people can actually trust.": "Ich gestalte Enterprise-Software und KI-Funktionen, denen Menschen wirklich vertrauen können.",
    "Currently at Simplify VMS · Product AI UX Engineer": "Zurzeit bei Simplify VMS · Product AI UX Engineer",
    "9+ years across enterprise SaaS, fintech and logistics. I lead design from research to shipped UI, build design systems that hold up at scale, mentor designers and keep every screen accessible to WCAG 2.1.": "Über 9 Jahre in Enterprise SaaS, Fintech und Logistik. Ich führe Design von der Recherche bis zur ausgelieferten Oberfläche, baue Designsysteme, die im großen Maßstab tragen, begleite Designer:innen und halte jeden Screen barrierefrei nach WCAG 2.1.",
    "Senior Product and UX designer shaping complex enterprise SaaS, fintech and logistics products. At Simplify VMS I lead end-to-end design for a workforce platform named a Leader and Star Performer in the 2026 Everest Group PEAK Matrix, and I work on its AI transformation as a Product AI UX Engineer: designing explainable, human-in-the-loop AI and prototyping it in code with Claude and Cursor.": "Senior Product- und UX-Designer:in für komplexe Enterprise-SaaS-, Fintech- und Logistikprodukte. Bei Simplify VMS verantworte ich das Design einer Workforce-Plattform durchgängig, die im Everest Group PEAK Matrix 2026 als Leader und Star Performer geführt wird, und arbeite als Product AI UX Engineer an ihrer KI-Transformation: erklärbare KI mit Mensch im Entscheidungsprozess, im Code mit Claude und Cursor prototypisiert.",
    "Product · UX · AI UX Engineering": "Produkt · UX · AI-UX-Engineering",
    "Hey, I’m Ilayanila": "Hallo, ich bin Ilayanila",
    "Currently at Simplify VMS": "Zurzeit bei Simplify VMS",
    "Chennai, Tamil Nadu, India": "Chennai, Tamil Nadu, Indien",
    "I design scalable, user-centered enterprise SaaS and fintech products.":
      "Ich gestalte skalierbare, nutzerzentrierte Enterprise-SaaS- und Fintech-Produkte.",
    "Based in Chennai · Open to Senior UX conversations (product-based SaaS & fintech)":
      "In Chennai · Offen für Gespräche über Senior-UX-Rollen in produktbasiertem SaaS und Fintech",
    "Strategic Senior UI/UX Designer with over 9 years of experience designing scalable, user-centered digital products across global product-based and service-based environments. Currently serving as Senior UX Designer at Simplify VMS, leading end-to-end design strategy for complex enterprise-level SaaS solutions.":
      "Strategische Senior UI/UX Designer:in mit über acht Jahren Erfahrung. Ich gestalte skalierbare, nutzerzentrierte Produkte in produkt- und dienstleistungsbasierten Teams weltweit. Derzeit bei Simplify VMS verantworte ich die Designstrategie für komplexe Enterprise-SaaS-Lösungen, vom ersten Verständnis bis zur Übergabe.",
    "Mentoring cross-functional design teams, establishing robust design systems, and delivering high-impact, accessible digital solutions that bridge user behavior metrics with business value.":
      "Ich begleite Designteams über Fachgrenzen hinweg, baue belastbare Designsysteme und liefere zugängliche Produkte, in denen Nutzungsverhalten und Geschäftswert zusammenkommen.",
    "9+ Years Experience": "9+ Jahre Erfahrung",
    "Enterprise SaaS · Fintech · Logistics": "Enterprise SaaS · Fintech · Logistik",
    "WCAG 2.1 · Design Systems": "WCAG 2.1 · Designsysteme",
    "UI/UX Design": "UI/UX-Design",
    "Product Design": "Produktdesign",
    "User Research": "Nutzerforschung",
    "Usability Testing": "Usability-Tests",
    "Information Architecture": "Informationsarchitektur",
    Wireframing: "Wireframes",
    "High-Fidelity Prototyping": "High-Fidelity-Prototyping",
    "Interaction Design": "Interaktionsdesign",
    "User Flows": "User Flows",
    "Journey Mapping": "Journey Maps",
    "UX Strategy": "UX-Strategie",
    "Design Systems": "Designsysteme",
    "Accessibility (WCAG 2.1)": "Barrierefreiheit (WCAG 2.1)",
    "Responsive Design": "Responsives Design",
    "UX Audit": "UX-Audit",
    "Persona Development": "Personas entwickeln",
    "A/B Testing": "A/B-Tests",
    "Design & architecture": "Gestaltung und Architektur",
    "Research & strategy": "Recherche und Strategie",
    "Systems & compliance": "Systeme und Compliance",
    "Leadership & workflow": "Führung und Arbeitsweise",
    "Scalable Design Systems": "Skalierbare Designsysteme",
    "Atomic Design Principles": "Atomic-Design-Prinzipien",
    "Style Guides & Branding": "Styleguides und Branding",
    "Team Leadership": "Teamführung",
    Mentoring: "Mentoring",
    "Stakeholder Collaboration": "Zusammenarbeit mit Stakeholdern",
    "Agile Workflow": "Agile Arbeitsweise",
    "Cross-functional Design Reviews": "Fachübergreifende Design-Reviews",
    "Figma (Advanced)": "Figma (fortgeschritten)",
    "Senior UI/UX Designer": "Senior UI/UX Designer:in",
    "UI/UX Designer": "UI/UX Designer:in",
    "UI Designer": "UI Designer:in",
    "Nov 2024 — Present": "Nov. 2024 — heute",
    "Dec 2021 — Oct 2024": "Dez. 2021 — Okt. 2024",
    "Mar 2021 — Aug 2021": "März 2021 — Aug. 2021",
    "Sep 2019 — Feb 2021": "Sept. 2019 — Feb. 2021",
    "Jul 2017 — Sep 2019": "Juli 2017 — Sept. 2019",
    "Within Dec 2021 — Oct 2024": "Innerhalb Dez. 2021 — Okt. 2024",
    "Product-based enterprise SaaS": "Produktbasiertes Enterprise-SaaS",
    "Vendor Management System": "Vendor-Management-System",
    "Web application": "Webanwendung",
    "Bachelor of Engineering (Mechanical)": "Bachelor of Engineering (Maschinenbau)",
    "Lead end-to-end UX design strategy for core product features within a complex, enterprise-level SaaS product environment.":
      "Ich verantworte die UX-Strategie für zentrale Produktfunktionen in einem komplexen Enterprise-SaaS.",
    "Manage and mentor an internal team of UX designers, conducting rigorous design reviews to ensure consistent quality, cohesion, and brand standards.":
      "Ich führe ein internes UX-Team, gebe gründliche Design-Reviews und halte Qualität, Zusammenhalt und Markenstandards zusammen.",
    "Architect and scale centralized design systems and reusable component libraries in Figma to dramatically optimize design-to-development handoffs.":
      "Ich baue zentrale Designsysteme und wiederverwendbare Komponentenbibliotheken in Figma so aus, dass die Übergabe an die Entwicklung deutlich leichter wird.",
    "Ensure all designs strictly comply with accessibility best practices (WCAG 2.1) for global compliance and inclusivity.":
      "Jeder Entwurf hält die Barrierefreiheit nach WCAG 2.1 ein, als Vorgabe für Compliance und Teilhabe.",
    "Crafted and delivered user-centric design solutions for high-impact, industry-leading Fintech and Logistics products.":
      "Nutzerzentrierte Lösungen für Fintech- und Logistikprodukte geliefert, die im Markt Gewicht haben.",
    "Key project portfolio: TransUnion CIBIL, Axis Bank, Equifax, CRIF Connect, Leadspeed, and Portfolio BI.":
      "Wichtige Projekte: TransUnion CIBIL, Axis Bank, Equifax, CRIF Connect, Leadspeed und Portfolio BI.",
    "Led corporate client calls to gather requirements, translating complex stakeholder visions into intuitive, user-centric interface layouts.":
      "Kundengespräche geführt, Anforderungen aufgenommen und komplexe Vorstellungen in Layouts übersetzt, die sich bedienen lassen.",
    "Analyzed qualitative and quantitative research data to identify precise user personas, ecosystem maps, and key user flows that actively guided product roadmaps.":
      "Qualitative und quantitative Recherche ausgewertet: Personas, Ecosystem Maps und User Flows, die die Produktroadmap mitgetragen haben.",
    "Mentored junior designers and fostered a high-performing, collaborative design environment.":
      "Junior-Designer:innen begleitet und ein Umfeld geschaffen, in dem Zusammenarbeit trägt.",
    "Conducted user research, including targeted interviews and structured usability testing sessions, to isolate and resolve critical user friction points.":
      "Nutzerforschung mit gezielten Interviews und strukturierten Usability-Tests, um die Stellen zu finden und zu lösen, an denen es hakt.",
    "Designed highly accessible, visually polished interfaces precisely engineered to align with established corporate brand identities.":
      "Zugängliche, sorgfältig ausgearbeitete Oberflächen gestaltet, die zur bestehenden Unternehmensmarke passen.",
    "Iterated continuously on product layouts based on real-world user behavior data and product usage metrics to ensure sustained UX optimization.":
      "Layouts anhand echter Verhaltens- und Nutzungsdaten nachgeschärft, damit die UX nicht beim ersten Entwurf stehen bleibt.",
    "Partnered closely with agile cross-functional engineering and product teams spanning the EdTech, E-commerce, and SaaS sectors.":
      "Eng mit agilen Produkt- und Engineering-Teams in EdTech, E-Commerce und SaaS zusammengearbeitet.",
    "Utilized systematic design thinking methodologies to translate fundamental user needs into elegant, practical design concepts.":
      "Mit Design Thinking grundlegende Nutzerbedürfnisse in klare, brauchbare Konzepte übersetzt.",
    "Created comprehensive wireframes, detailed interactive user flows, and pixel-perfect high-fidelity mockups for web, mobile, and digital products.":
      "Wireframes, interaktive User Flows und pixelgenaue High-Fidelity-Mockups für Web, Mobile und digitale Produkte erstellt.",
    "Successfully translated client functional briefs into clean low-fidelity wireframes and structured visual concepts.":
      "Funktionale Briefings in klare Low-Fidelity-Wireframes und visuelle Konzepte übersetzt.",
    "Developed premium high-fidelity mockups incorporating fine visual design elements, precise typography principles, and brand imagery layouts.":
      "High-Fidelity-Mockups mit Typografie, Bildwelt und Markenlayout ausgearbeitet.",
    "Contingent workforce at enterprise scale: AI-assisted hiring, operational dashboards, and the assignment and procurement modules that run the day-to-day.":
      "Flexible Belegschaften im Enterprise-Maßstab: KI-gestütztes Einstellen, operative Dashboards und die Einsatz- und Beschaffungsmodule, mit denen der Alltag läuft.",
    "How I designed clarity into an industry-leading vendor management system. The case study covers AI hiring, dashboards and reports, and the assignment, vendor, and configuration system underneath.":
      "Wie ich Klarheit in ein führendes Vendor-Management-System gebracht habe. Die Fallstudie umfasst KI-gestütztes Einstellen, Dashboards und Berichte sowie das System darunter für Einsätze, Lieferanten und Konfiguration.",
    "CRIF Connect — fintech product UX from client requirements to layouts.":
      "CRIF Connect — Fintech-UX vom Kundenbriefing bis zum Layout.",
    "Fintech product UX for CRIF Connect — requirements from client calls, research-backed flows, and user-centric layouts.":
      "Produkt-UX für CRIF Connect: Anforderungen aus Kundengesprächen, Flows aus der Recherche und Layouts, die sich am Menschen orientieren.",
    "A worker app for the shift in front of you: clock in, hours, and credentials.":
      "Eine App für die Schicht, die vor einem liegt: einstempeln, Stunden, Nachweise.",
    "The Simplify worker app puts today’s shift, clock-in, timesheet status, and credential requests on one phone, so a clinician can see what is assigned, what is open, and what still needs a decision.":
      "Die Simplify-App für Mitarbeitende legt die heutige Schicht, das Einstempeln, den Status der Zeiterfassung und offene Nachweise auf ein Handy. Man sieht, was zugewiesen ist, was offen ist und wo noch eine Entscheidung fehlt.",
    "Designing an Award-Winning Contingent Workforce Management Platform":
      "Eine preisgekrönte Plattform für flexible Belegschaften",
    "How role-based dashboards, explainable AI and a configurable-but-calm design system turned a dense vendor management product into a platform recognised as an industry leader.":
      "Wie rollenbasierte Dashboards, erklärbare KI und ein ruhiges, konfigurierbares Designsystem aus einem dichten Vendor-Management-Produkt eine Plattform gemacht haben, die in der Branche als führend gilt.",
    "V4 of a contingent workforce platform: role-based dashboards, a guided assistant that recommends the engagement type before anything is created, a match a reviewer can question, and the dense work of time, offers, and vendor evaluation.":
      "V4 einer Plattform für flexible Belegschaften: Dashboards je Rolle, ein Assistent, der die Einsatzart vorschlägt, bevor etwas angelegt wird, ein Match, das man hinterfragen kann, und die dichte Arbeit an Zeit, Angeboten und Lieferantenbewertung.",
    "Designing trust into AI-driven hiring": "Vertrauen in KI-gestütztes Einstellen gestalten",
    "How a contingent-workforce platform used AI to speed up screening and standardise evaluation, while keeping every automated judgment visible, editable and in a recruiter's hands.":
      "Wie eine Plattform für flexible Belegschaften mit KI das Screening beschleunigt und die Bewertung vereinheitlicht hat. Das automatische Urteil bleibt sichtbar, bearbeitbar und in der Hand der Recruiter:innen.",
    "End-to-end flow design for AI interview scheduling and assessment: format as a choice, an editable rubric, a reviewable transcript, a fit score with evidence, and a comparison a recruiter can override.":
      "Der ganze Flow für KI-Interviews: das Format als Wahl, eine Rubrik zum Bearbeiten, ein Transkript zum Nachlesen, ein Fit-Score mit Belegen und ein Vergleich, den man überschreiben kann.",
    SaaS: "SaaS",
    Enterprise: "Enterprise",
    Accessibility: "Barrierefreiheit",
    Fintech: "Fintech",
    Mobile: "Mobile",
    Healthcare: "Gesundheit",
    Workforce: "Belegschaft",
    AI: "KI",
    Hiring: "Einstellen",
    Logistics: "Logistik",
    BI: "BI",
  };

  const ar = {
    "skills": "مهارة",
    "disciplines": "مجالات",
    "tools in daily use": "أدوات للاستخدام اليومي",
    "WCAG baseline": "أساس WCAG",
    "Skill disciplines": "مجالات المهارات",
    "Explore a discipline": "استكشف مجالًا",
    "Voice mode": "الوضع الصوتي",
    "Turn on voice mode": "تشغيل الوضع الصوتي",
    "Turn off voice mode": "إيقاف الوضع الصوتي",
    "Stop": "إيقاف",
    "Speak a command": "قل أمرًا",
    "Pause": "إيقاف مؤقت",
    "Listen to this page": "استمع إلى هذه الصفحة",
    "Reading": "يقرأ",
    "Paused": "متوقف مؤقتًا",
    "Done": "انتهى",
    "Ready": "جاهز",
    "Listening": "يستمع",
    "Speaking": "يتحدث",
    "That’s the whole page. Say or tap the mic to ask for a section.": "هذه الصفحة كاملة. اضغط على الميكروفون لطلب قسم معيّن.",
    "Tap play to listen, or the mic to ask.": "اضغط تشغيل للاستماع، أو الميكروفون للسؤال.",
    "Here’s a little about her.": "إليك نبذة عنها.",
    "Here’s her selected work.": "إليك أعمالها المختارة.",
    "Here are her skills.": "إليك مهاراتها.",
    "Here’s where she has worked.": "إليك الأماكن التي عملت فيها.",
    "Here’s how to get in touch.": "إليك طريقة التواصل معها.",
    "You can say: work, skills, experience, about, contact, download CV, read the page, or the name of a case study like CRIF Connect.": "يمكنك قول: الأعمال، المهارات، الخبرة، نبذة، تواصل، السيرة الذاتية، اقرأ الصفحة، أو اسم دراسة حالة مثل CRIF Connect.",
    "Opening": "جارٍ فتح",
    "Downloading her CV.": "جارٍ تنزيل سيرتها الذاتية.",
    "Switched to light.": "تم التبديل إلى الوضع الفاتح.",
    "Switched to dark.": "تم التبديل إلى الوضع الداكن.",
    "Sorry, I didn’t catch that. Try “work”, “skills” or “download CV”.": "عذرًا، لم أفهم ذلك. جرّب «الأعمال» أو «المهارات» أو «السيرة الذاتية».",
    "Microphone access was blocked. You can still listen.": "تم حظر الوصول إلى الميكروفون. لا يزال بإمكانك الاستماع.",
    "I didn’t hear anything. Tap the mic and try again.": "لم أسمع شيئًا. اضغط على الميكروفون وحاول مرة أخرى.",
    "Try “show work”, “read about” or “download CV”.": "جرّب «اعرض الأعمال» أو «اقرأ النبذة» أو «السيرة الذاتية».",
    "Voice mode is on. Tap play to hear her portfolio, or tap the mic and say “show work”.": "الوضع الصوتي مفعّل. اضغط تشغيل لسماع ملفها، أو اضغط الميكروفون وقل «اعرض الأعمال».",
    "Design": "التصميم", "Systems": "الأنظمة", "AI": "الذكاء الاصطناعي", "Wireframe": "مخطط أولي", "Shipped": "المنتج النهائي",
    "Drag to compare the wireframe with the shipped screen": "اسحب للمقارنة بين المخطط الأولي والشاشة النهائية",
    "Demo mode": "وضع العرض", "Wireframe → Shipped": "مخطط ← منتج نهائي", "Spacing · tokens · grid": "المسافات · الرموز · الشبكة", "Explainable AI": "ذكاء اصطناعي قابل للتفسير",
    "Previous": "السابق",
    "Next": "التالي",
    "Structure first: information architecture and flows, then responsive, high-fidelity interfaces.": "البنية أولًا: هندسة المعلومات والتدفقات، ثم واجهات متجاوبة عالية الدقة.",
    "Research, audits and testing that decide what gets built, and why.": "أبحاث ومراجعات واختبارات تحدد ما يُبنى ولماذا.",
    "Scalable design systems with accessibility (WCAG 2.1) built in from the start.": "أنظمة تصميم قابلة للتوسع مع إمكانية الوصول (WCAG 2.1) منذ البداية.",
    "Leading designers, mentoring, and running reviews with product and engineering.": "قيادة المصممين وتوجيههم وإدارة المراجعات مع فرق المنتج والهندسة.",
    "Prototyping with Claude and Cursor, and designing AI that people can trust.": "النمذجة الأولية باستخدام Claude وCursor، وتصميم ذكاء اصطناعي يثق به الناس.",
    "The everyday toolkit, from Figma to motion and delivery.": "أدوات العمل اليومية، من Figma إلى الحركة والتسليم.",
    Language: "اللغة",
    "Open menu": "فتح القائمة",
    "Close menu": "إغلاق القائمة",
    "Switch to light theme": "التبديل إلى المظهر الفاتح",
    "Switch to dark theme": "التبديل إلى المظهر الداكن",
    Primary: "التنقل الرئيسي",
    "Case study": "دراسة حالة",
    "Case study sections": "أقسام دراسة الحالة",
    About: "نبذة",
    Work: "الأعمال",
    Skills: "المهارات",
    Experience: "الخبرة",
    Contact: "تواصل",
    "Let’s Connect": "لنتواصل",
    "Skip to selected work": "الانتقال إلى الأعمال المختارة",
    "Senior UX Designer": "مصممة تجربة مستخدم أولى",
    "Ilayanila M — Senior UX Designer": "Ilayanila M — مصممة تجربة مستخدم أولى",
    "View selected work": "عرض الأعمال المختارة",
    "Let’s talk": "لنتحدث",
    "Primary UX skills": "مهارات تجربة المستخدم الأساسية",
    "Design-Driven Business Outcomes": "نتائج أعمال يصنعها التصميم",
    "01 — About": "01 — نبذة",
    "About me": "نبذة عني",
    "Download CV": "تنزيل السيرة",
    "02 — Selected work": "02 — أعمال مختارة",
    "Selected work": "أعمال مختارة",
    "Shipped product case studies.": "دراسات حالة لمنتجات وصلت إلى المستخدمين.",
    "03 — Skills": "03 — المهارات",
    "Skills & tools, as listed on the résumé.": "المهارات والأدوات كما وردت في السيرة.",
    "The craft, the method and the tools behind it.": "الحرفة والمنهج والأدوات التي تقف خلفهما.",
    "04 — Experience": "04 — الخبرة",
    "Where I’ve designed.": "أين صمّمت.",
    "9+ years · product-based and service-based teams. Expand a role for résumé bullets.":
      "أكثر من 9 سنوات · فرق منتجات وفرق خدمات. افتح الدور لقراءة نقاط السيرة.",
    "05 — Contact": "05 — تواصل",
    "Let’s talk about the next product.": "لنتحدث عن المنتج التالي.",
    "Let’s connect": "لنتواصل",
    Close: "إغلاق",
    Name: "الاسم",
    "Work email": "البريد المهني",
    "What should we build?": "ماذا نبني؟",
    "Role, product, timeline…": "الدور، المنتج، الجدول…",
    "Send intro": "إرسال المقدمة",
    All: "الكل",
    "View case": "عرض العمل",
    "View case study →": "عرض دراسة الحالة ←",
    Responsibilities: "المسؤوليات",
    Education: "التعليم",
    Certifications: "الشهادات",
    Tools: "الأدوات",
    "UX craft": "حرفة تجربة المستخدم",
    "Figma, advanced": "Figma، مستوى متقدم",
    "Email Ilayanila": "راسلوا Ilayanila",
    "Open contact modal": "فتح نموذج التواصل",
    "This opens your mail client to {email}.": "يفتح هذا برنامج البريد على {email}.",
    "Intro — Senior UX opportunity": "تعريف — فرصة تصميم تجربة مستخدم أولى",
    "Hi Ilayanila,": "مرحبًا Ilayanila،",
    "All work": "كل الأعمال",
    "Skip to case study": "إلى دراسة الحالة",
    "Case study": "دراسة حالة",
    "Next case, or a role.": "الدراسة التالية، أو دور جديد.",
    "Skip to the studies": "إلى الدراسات",
    "Skip to context": "إلى السياق",
    Overview: "نظرة عامة",
    "Hiring decision": "قرار التوظيف",
    "Operating views": "واجهات التشغيل",
    Assignment: "التعيين",
    Problems: "المشكلات",
    Process: "المنهج",
    "Deep dive": "تعمّق",
    Evidence: "الأدلة",
    "Trade-offs": "الموازنات",
    "Edge states": "الحالات الحدّية",
    Outcomes: "النتائج",
    "Looking back": "نظرة إلى الوراء",
    Problem: "المشكلة",
    Solution: "الحل",
    Screens: "الشاشات",
    Decisions: "القرارات",
    "Back to selected work": "العودة إلى الأعمال المختارة",
    "01 — Overview & role": "01 — نظرة عامة والدور",
    Scope: "النطاق",
    Role: "الدور",
    Team: "الفريق",
    Timeline: "المدة",
    Company: "الشركة",
    "Problem statement": "صياغة المشكلة",
    "Cover · replace with Figma export": "الغلاف · يُستبدل بتصدير من Figma",
    Preview: "معاينة",
    "02 — The challenge": "02 — التحدي",
    "Users and business": "المستخدم والعمل",
    "User pain / context": "سياق المستخدم",
    "Business goals": "أهداف العمل",
    "03 — Research & discovery": "03 — البحث والاستكشاف",
    "What we learned": "ما الذي اتضح",
    "04 — Solution & process": "04 — الحل والمنهج",
    "How it was designed": "كيف صُمّم",
    "IA, wireframes, iteration, and high-fidelity UI live in Figma. Link screens below when you export them.":
      "هندسة المعلومات والإطارات والتكرار والواجهة عالية الدقة في Figma. اربط الشاشات هنا بعد تصديرها.",
    "05 — Results & impact": "05 — النتيجة والأثر",
    "What the résumé supports": "ما تسنده السيرة",
    "Senior Product Designer & AI Experience Engineer": "مصممة منتجات أولى ومهندسة تجربة الذكاء الاصطناعي",
    "Ilayanila M — Senior Product Designer & AI Experience Engineer": "Ilayanila M — مصممة منتجات أولى ومهندسة تجربة الذكاء الاصطناعي",
    "I design enterprise software and AI features people can actually trust.": "أصمّم برمجيات مؤسسية وميزات ذكاء اصطناعي يمكن للناس أن يثقوا بها فعلًا.",
    "Currently at Simplify VMS · Product AI UX Engineer": "أعمل حاليًا في Simplify VMS · مهندسة تجربة الذكاء الاصطناعي للمنتج",
    "9+ years across enterprise SaaS, fintech and logistics. I lead design from research to shipped UI, build design systems that hold up at scale, mentor designers and keep every screen accessible to WCAG 2.1.": "أكثر من 9 سنوات في SaaS المؤسسي والتقنية المالية واللوجستيات. أقود التصميم من البحث حتى الواجهة المُطلقة، وأبني أنظمة تصميم تصمد على نطاق واسع، وأوجّه المصممين، وأبقي كل شاشة متاحة وفق WCAG 2.1.",
    "Senior Product and UX designer shaping complex enterprise SaaS, fintech and logistics products. At Simplify VMS I lead end-to-end design for a workforce platform named a Leader and Star Performer in the 2026 Everest Group PEAK Matrix, and I work on its AI transformation as a Product AI UX Engineer: designing explainable, human-in-the-loop AI and prototyping it in code with Claude and Cursor.": "مصممة منتجات وتجربة مستخدم أولى لمنتجات SaaS مؤسسية معقدة وتقنية مالية ولوجستيات. في Simplify VMS أقود التصميم من البداية إلى النهاية لمنصة قوى عاملة صُنّفت قائدة وأداءً متميزًا في مصفوفة Everest Group PEAK لعام 2026، وأعمل على تحوّلها بالذكاء الاصطناعي بصفتي مهندسة تجربة الذكاء الاصطناعي للمنتج: أصمّم ذكاءً اصطناعيًا قابلًا للتفسير يبقي الإنسان في القرار، وأنمذجه برمجيًا باستخدام Claude وCursor.",
    "Product · UX · AI UX Engineering": "المنتج · تجربة المستخدم · هندسة تجربة الذكاء الاصطناعي",
    "Hey, I’m Ilayanila": "مرحبًا، أنا Ilayanila",
    "Currently at Simplify VMS": "أعمل حاليًا في Simplify VMS",
    "Chennai, Tamil Nadu, India": "تشيناي، تاميل نادو، الهند",
    "I design scalable, user-centered enterprise SaaS and fintech products.":
      "أصمّم منتجات SaaS مؤسسية ومنتجات تقنية مالية، قابلة للتوسع ومتمحورة حول المستخدم.",
    "Based in Chennai · Open to Senior UX conversations (product-based SaaS & fintech)":
      "من تشيناي · منفتحة على حوارات لدور مصممة تجربة مستخدم أولى في منتجات SaaS والتقنية المالية",
    "Strategic Senior UI/UX Designer with over 9 years of experience designing scalable, user-centered digital products across global product-based and service-based environments. Currently serving as Senior UX Designer at Simplify VMS, leading end-to-end design strategy for complex enterprise-level SaaS solutions.":
      "مصممة أولى لواجهات وتجربة المستخدم، بخبرة تتجاوز ثماني سنوات في منتجات رقمية قابلة للتوسع ومتمحورة حول الناس، داخل فرق منتجات وفرق خدمات حول العالم. أعمل اليوم في Simplify VMS، وأقود استراتيجية التصميم لمنتجات SaaS مؤسسية معقّدة من أول فهم حتى التسليم.",
    "Mentoring cross-functional design teams, establishing robust design systems, and delivering high-impact, accessible digital solutions that bridge user behavior metrics with business value.":
      "أوجّه فرق التصميم عبر التخصصات، أرسّخ أنظمة تصميم يمكن البناء عليها، وأسلّم حلولًا رقمية واضحة وسهلة الوصول تصل بين سلوك المستخدم وقيمة العمل.",
    "9+ Years Experience": "أكثر من 9 سنوات خبرة",
    "Enterprise SaaS · Fintech · Logistics": "SaaS مؤسسي · تقنية مالية · لوجستيات",
    "WCAG 2.1 · Design Systems": "WCAG 2.1 · أنظمة التصميم",
    "UI/UX Design": "تصميم الواجهات وتجربة المستخدم",
    "Product Design": "تصميم المنتج",
    "User Research": "بحث المستخدمين",
    "Usability Testing": "اختبارات قابلية الاستخدام",
    "Information Architecture": "هندسة المعلومات",
    Wireframing: "الإطارات الشبكية",
    "High-Fidelity Prototyping": "نماذج عالية الدقة",
    "Interaction Design": "تصميم التفاعل",
    "User Flows": "مسارات المستخدم",
    "Journey Mapping": "خرائط الرحلة",
    "UX Strategy": "استراتيجية تجربة المستخدم",
    "Design Systems": "أنظمة التصميم",
    "Accessibility (WCAG 2.1)": "إتاحة الوصول (WCAG 2.1)",
    "Responsive Design": "تصميم متجاوب",
    "UX Audit": "تدقيق تجربة المستخدم",
    "Persona Development": "بناء الشخصيات",
    "A/B Testing": "اختبارات أ/ب",
    "Design & architecture": "التصميم والبنية",
    "Research & strategy": "البحث والاستراتيجية",
    "Systems & compliance": "الأنظمة والامتثال",
    "Leadership & workflow": "القيادة وطريقة العمل",
    "Scalable Design Systems": "أنظمة تصميم قابلة للتوسع",
    "Atomic Design Principles": "مبادئ التصميم الذري",
    "Style Guides & Branding": "أدلة الأسلوب والهوية",
    "Team Leadership": "قيادة الفريق",
    Mentoring: "إرشاد",
    "Stakeholder Collaboration": "التعاون مع أصحاب المصلحة",
    "Agile Workflow": "أسلوب عمل رشيق",
    "Cross-functional Design Reviews": "مراجعات تصميم عابرة للتخصصات",
    "Figma (Advanced)": "Figma (متقدم)",
    "Senior UI/UX Designer": "مصممة واجهات وتجربة مستخدم أولى",
    "UI/UX Designer": "مصممة واجهات وتجربة مستخدم",
    "UI Designer": "مصممة واجهات",
    "Nov 2024 — Present": "نوفمبر 2024 — الآن",
    "Dec 2021 — Oct 2024": "ديسمبر 2021 — أكتوبر 2024",
    "Mar 2021 — Aug 2021": "مارس 2021 — أغسطس 2021",
    "Sep 2019 — Feb 2021": "سبتمبر 2019 — فبراير 2021",
    "Jul 2017 — Sep 2019": "يوليو 2017 — سبتمبر 2019",
    "Within Dec 2021 — Oct 2024": "ضمن ديسمبر 2021 — أكتوبر 2024",
    "Product-based enterprise SaaS": "SaaS مؤسسي قائم على المنتج",
    "Vendor Management System": "نظام إدارة المورّدين",
    "Web application": "تطبيق ويب",
    "Bachelor of Engineering (Mechanical)": "بكالوريوس هندسة (ميكانيكا)",
    "Lead end-to-end UX design strategy for core product features within a complex, enterprise-level SaaS product environment.":
      "أقود استراتيجية تجربة المستخدم لوظائف المنتج الأساسية داخل بيئة SaaS مؤسسية معقّدة.",
    "Manage and mentor an internal team of UX designers, conducting rigorous design reviews to ensure consistent quality, cohesion, and brand standards.":
      "أدير فريق تصميم داخلي وأراجعه بمراجعات دقيقة حتى تبقى الجودة والتماسك ومعايير العلامة في مكانها.",
    "Architect and scale centralized design systems and reusable component libraries in Figma to dramatically optimize design-to-development handoffs.":
      "أبني أنظمة تصميم مركزية ومكتبات مكوّنات قابلة لإعادة الاستخدام في Figma، حتى تصبح التسليم للتطوير أوضح وأخف.",
    "Ensure all designs strictly comply with accessibility best practices (WCAG 2.1) for global compliance and inclusivity.":
      "ألتزم في كل تصميم بممارسات الإتاحة وفق WCAG 2.1، كشرط للامتثال ولمن يستطيع استخدام المنتج.",
    "Crafted and delivered user-centric design solutions for high-impact, industry-leading Fintech and Logistics products.":
      "صمّمت وسلّمت حلولًا تتمحور حول المستخدم لمنتجات مالية ولوجستية ذات أثر في السوق.",
    "Key project portfolio: TransUnion CIBIL, Axis Bank, Equifax, CRIF Connect, Leadspeed, and Portfolio BI.":
      "من أبرز الأعمال: TransUnion CIBIL وAxis Bank وEquifax وCRIF Connect وLeadspeed وPortfolio BI.",
    "Led corporate client calls to gather requirements, translating complex stakeholder visions into intuitive, user-centric interface layouts.":
      "أدرت مكالمات العملاء لجمع المتطلبات، وحوّلت تصورات معقّدة إلى تخطيطات يمكن استخدامها بهدوء.",
    "Analyzed qualitative and quantitative research data to identify precise user personas, ecosystem maps, and key user flows that actively guided product roadmaps.":
      "حلّلت بحثًا نوعيًا وكميًا لصياغة شخصيات وخرائط للمنظومة ومسارات استخدام أسهمت فعلًا في خارطة المنتج.",
    "Mentored junior designers and fostered a high-performing, collaborative design environment.":
      "أرشدت المصممين الأصغر سنًا في المهنة، وبنيت جوًا يتعاون فيه الفريق بدل أن يسلم الملفات فقط.",
    "Conducted user research, including targeted interviews and structured usability testing sessions, to isolate and resolve critical user friction points.":
      "أجريت بحث مستخدمين بمقابلات موجّهة واختبارات استخدام منظمة، لعزل مواضع الاحتكاك وحلّها.",
    "Designed highly accessible, visually polished interfaces precisely engineered to align with established corporate brand identities.":
      "صمّمت واجهات سهلة الوصول ومتقنة بصريًا، مضبوطة على هوية الشركة القائمة.",
    "Iterated continuously on product layouts based on real-world user behavior data and product usage metrics to ensure sustained UX optimization.":
      "واصلت تعديل التخطيطات وفق سلوك حقيقي ومؤشرات استخدام، حتى لا تتوقف التجربة عند المسودة الأولى.",
    "Partnered closely with agile cross-functional engineering and product teams spanning the EdTech, E-commerce, and SaaS sectors.":
      "عملت عن قرب مع فرق منتج وهندسة رشيقة في التعليم الرقمي والتجارة الإلكترونية وSaaS.",
    "Utilized systematic design thinking methodologies to translate fundamental user needs into elegant, practical design concepts.":
      "استخدمت التفكير التصميمي لترجمة احتياجات أساسية إلى مفاهيم واضحة يمكن بناؤها.",
    "Created comprehensive wireframes, detailed interactive user flows, and pixel-perfect high-fidelity mockups for web, mobile, and digital products.":
      "أعددت إطارات ومسارات تفاعلية ونماذج عالية الدقة للويب والجوال والمنتجات الرقمية.",
    "Successfully translated client functional briefs into clean low-fidelity wireframes and structured visual concepts.":
      "حوّلت موجزات العملاء الوظيفية إلى إطارات منخفضة الدقة ومفاهيم بصرية مرتبة.",
    "Developed premium high-fidelity mockups incorporating fine visual design elements, precise typography principles, and brand imagery layouts.":
      "طوّرت نماذج عالية الدقة بخط مدروس وعناصر بصرية وهوية بصرية في مكانها.",
    "Contingent workforce at enterprise scale: AI-assisted hiring, operational dashboards, and the assignment and procurement modules that run the day-to-day.":
      "قوى عاملة مرنة على نطاق المؤسسات: توظيف بمساعدة الذكاء الاصطناعي، ولوحات تشغيل، ووحدات التعيين والمشتريات التي تدير اليوم العادي.",
    "How I designed clarity into an industry-leading vendor management system. The case study covers AI hiring, dashboards and reports, and the assignment, vendor, and configuration system underneath.":
      "كيف صنعت الوضوح داخل نظام رائد لإدارة المورّدين. تغطي الدراسة التوظيف بالذكاء الاصطناعي، ولوحات المعلومات والتقارير، ونظام التعيين والمورّدين والإعدادات تحتها.",
    "CRIF Connect — fintech product UX from client requirements to layouts.":
      "CRIF Connect — تجربة منتج مالي من متطلبات العميل إلى التخطيط.",
    "Fintech product UX for CRIF Connect — requirements from client calls, research-backed flows, and user-centric layouts.":
      "تجربة منتج CRIF Connect: متطلبات من مكالمات العملاء، ومسارات مبنية على البحث، وتخطيطات تتمحور حول المستخدم.",
    "A worker app for the shift in front of you: clock in, hours, and credentials.":
      "تطبيق للعامل عن الوردية التي أمامه: تسجيل الحضور، والساعات، والاعتمادات.",
    "The Simplify worker app puts today’s shift, clock-in, timesheet status, and credential requests on one phone, so a clinician can see what is assigned, what is open, and what still needs a decision.":
      "يضع تطبيق Simplify للعاملين وردية اليوم وتسجيل الحضور وحالة الجدول وطلبات الاعتماد على هاتف واحد، فيرى العامل ما هو مُسند وما هو متاح وما يزال بانتظار قرار.",
    "Designing an Award-Winning Contingent Workforce Management Platform":
      "تصميم منصة حائزة على تقدير لإدارة القوى العاملة المرنة",
    "How role-based dashboards, explainable AI and a configurable-but-calm design system turned a dense vendor management product into a platform recognised as an industry leader.":
      "كيف حوّلت لوحات حسب الدور، وذكاء اصطناعي يمكن تفسيره، ونظام تصميم هادئ وقابل للضبط، منتجًا كثيفًا لإدارة المورّدين إلى منصة يُشار إليها في المجال.",
    "V4 of a contingent workforce platform: role-based dashboards, a guided assistant that recommends the engagement type before anything is created, a match a reviewer can question, and the dense work of time, offers, and vendor evaluation.":
      "الإصدار الرابع لمنصة قوى عاملة مرنة: لوحات حسب الدور، ومساعد يقترح نوع التعاقد قبل إنشاء أي شيء، ومطابقة يمكن للمراجع أن يسألها، والعمل الكثيف للوقت والعروض وتقييم المورّدين.",
    "Designing trust into AI-driven hiring": "تصميم الثقة في التوظيف المدفوع بالذكاء الاصطناعي",
    "How a contingent-workforce platform used AI to speed up screening and standardise evaluation, while keeping every automated judgment visible, editable and in a recruiter's hands.":
      "كيف سرّعت منصة للقوى العاملة المرنة الفرز بالذكاء الاصطناعي ووحّدت التقييم، مع إبقاء كل حكم آلي ظاهرًا وقابلًا للتعديل وفي يد من يوظّف.",
    "End-to-end flow design for AI interview scheduling and assessment: format as a choice, an editable rubric, a reviewable transcript, a fit score with evidence, and a comparison a recruiter can override.":
      "تصميم المسار كاملًا لجدولة مقابلات الذكاء الاصطناعي وتقييمها: الصيغة كخيار، ومعيار يمكن تعديله، ونص يمكن مراجعته، ودرجة ملاءمة مع دليل، ومقارنة يستطيع من يوظّف أن يتجاوزها.",
    SaaS: "SaaS",
    Enterprise: "مؤسسات",
    Accessibility: "إتاحة الوصول",
    Fintech: "تقنية مالية",
    Mobile: "جوّال",
    Healthcare: "رعاية صحية",
    Workforce: "قوى عاملة",
    AI: "ذكاء اصطناعي",
    Hiring: "توظيف",
    Logistics: "لوجستيات",
    BI: "ذكاء الأعمال",
  };

  const packs = { de: de, ar: ar };

  function t(value) {
    const lang = document.documentElement.lang || "en";
    if (value == null || lang === "en") return value;
    const pack = packs[lang];
    if (pack && Object.prototype.hasOwnProperty.call(pack, value)) return pack[value];
    return value;
  }

  window.t = t;
  window.labelTheme = (light) => t(light ? "Switch to dark theme" : "Switch to light theme");
  window.labelMenu = (open) => t(open ? "Close menu" : "Open menu");

  function mountSwitcher() {
    const theme = document.querySelector("[data-theme-toggle]");
    if (!theme || theme.parentElement.querySelector(":scope > .lang-switch")) return;
    const group = document.createElement("div");
    group.className = "lang-switch";
    group.dir = "ltr";
    group.setAttribute("role", "radiogroup");
    group.innerHTML = [
      ["en", "EN", "English"],
      ["de", "DE", "Deutsch"],
      ["ar", "AR", "العربية"],
    ]
      .map(
        ([code, label, name]) =>
          `<button type="button" role="radio" data-set-lang="${code}" lang="${code}" aria-label="${name}">${label}</button>`
      )
      .join("");
    theme.before(group);
  }

  function applyDom() {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      if (el.childElementCount) return;
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
    });
  }

  function markLang() {
    const lang = document.documentElement.lang || "en";
    document.querySelectorAll(".lang-switch").forEach((group) => {
      group.setAttribute("aria-label", t("Language"));
      const buttons = [...group.querySelectorAll("[data-set-lang]")];
      buttons.forEach((btn) => {
        const on = btn.getAttribute("data-set-lang") === lang;
        btn.setAttribute("aria-checked", on ? "true" : "false");
        btn.classList.toggle("is-on", on);
        btn.tabIndex = on ? 0 : -1;
      });
    });
  }

  function bindLang() {
    document.querySelectorAll(".lang-switch").forEach((group) => {
      if (group.dataset.bound) return;
      group.dataset.bound = "1";
      group.addEventListener("click", (event) => {
        const btn = event.target.closest("[data-set-lang]");
        if (!btn) return;
        const next = btn.getAttribute("data-set-lang");
        if (!next || next === (document.documentElement.lang || "en")) return;
        try {
          localStorage.setItem("lang", next);
        } catch (err) {}
        location.reload();
      });
      group.addEventListener("keydown", (event) => {
        const horizontal = event.key === "ArrowRight" || event.key === "ArrowLeft";
        if (!horizontal && event.key !== "Home" && event.key !== "End") return;
        const buttons = [...group.querySelectorAll("[data-set-lang]")];
        let index = buttons.indexOf(document.activeElement);
        if (index < 0) index = buttons.findIndex((btn) => btn.getAttribute("aria-checked") === "true");
        if (event.key === "Home") index = 0;
        else if (event.key === "End") index = buttons.length - 1;
        else if (event.key === "ArrowRight") index = (index + 1) % buttons.length;
        else index = (index - 1 + buttons.length) % buttons.length;
        event.preventDefault();
        buttons[index].focus();
        buttons[index].click();
      });
    });
  }

  function syncThemeLabel() {
    document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
      const light = document.documentElement.getAttribute("data-theme") === "light";
      if (!button.hasAttribute("aria-pressed")) button.setAttribute("aria-pressed", String(light));
      button.setAttribute("aria-label", window.labelTheme(light));
    });
    document.querySelectorAll(".nav-toggle").forEach((toggle) => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-label", window.labelMenu(open));
    });
  }

  try {
    mountSwitcher();
    applyDom();
    markLang();
    bindLang();
    syncThemeLabel();
  } finally {
    document.documentElement.classList.remove("i18n-pending");
  }
})();
