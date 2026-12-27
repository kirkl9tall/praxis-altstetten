/* Texts of the /leistungen pages and /verkehrsmedizin.
   "sections" and all FAQ answers are copied character by character from
   data/altstetten-facts.json. Do not edit the wording here.
   Two exceptions until the clinic confirms them: on akutsprechstunde,
   ", wenn möglich am selben Tag" is left out (A10); on impfungen-reisemedizin,
   ", etwa für Reisen," is left out (A9).
   "general" is medical information that is NOT in the facts: the clinic must approve it.
   Import this file in server components only, so the texts stay out of the browser code. */

export const BOOKING_TEXT = "Einen Termin buchen Sie online oder unter 044 244 09 99.";

/* Shown in full on /leistungen and on the service's own page */
export const OVERVIEW_TEXTS = {
  "allgemeine-untersuchung": [
    {
      heading: "Was ist das?",
      text: "Die allgemeine Untersuchung ist der Kern der hausärztlichen Sprechstunde in Zürich-Altstetten. Ob Sie mit einer konkreten Frage kommen oder sich einfach durchchecken lassen möchten: Wir nehmen uns Zeit für Ihre Krankengeschichte, Ihre Medikamente und Ihre aktuellen Beschwerden. So entsteht ein vollständiges Bild Ihrer Gesundheit, auf dem alle weiteren Schritte aufbauen.",
    },
    {
      heading: "Ablauf",
      text: "Nach dem Gespräch untersuchen wir Sie körperlich. Wir hören Herz und Lunge ab, messen Blutdruck, Puls und Gewicht und kontrollieren je nach Situation weitere Vitalzeichen. Wenn nötig, bestimmen wir im Praxislabor Stoffwechselwerte wie Blutzucker, Blutfette, Nieren- oder Leberwerte. Viele Resultate besprechen wir noch am selben Tag mit Ihnen.",
    },
    {
      heading: "Danach",
      text: "Sie erhalten eine klare Einschätzung und, falls nötig, einen Behandlungsplan. Braucht es eine weitere Abklärung, organisieren wir diese für Sie – in der Praxis oder bei einer Fachärztin, einem Facharzt.",
    },
    {
      heading: "Kosten",
      text: "Die allgemeine Untersuchung ist eine Leistung der Grundversicherung. Sie bezahlen Ihre Franchise und den Selbstbehalt.",
    },
  ],
  "chronische-krankheiten": [
    {
      heading: "Was ist das?",
      text: "Viele Krankheiten begleiten einen über Jahre: Bluthochdruck, Diabetes, erhöhte Blutfette, Herzschwäche, Asthma, COPD oder Schilddrüsenerkrankungen. Als Hausarztpraxis in Zürich-Altstetten betreuen wir Sie dabei langfristig. Ziel ist, dass die Krankheit gut eingestellt bleibt, Folgeschäden vermieden werden und Sie Ihren Alltag möglichst ohne Einschränkungen leben.",
    },
    {
      heading: "Ablauf",
      text: "Bei regelmässigen Kontrollen messen wir die wichtigen Werte – zum Beispiel Blutdruck, Blutzucker und HbA1c, Blutfette oder Nierenwerte – und besprechen, wie es Ihnen geht. Wir passen die Medikamente an, prüfen Wechselwirkungen und halten Ihren Medikamentenplan aktuell. Wenn nötig, koordinieren wir die Betreuung mit Spezialistinnen und Spezialisten, mit dem Spital, der Physiotherapie oder der Spitex.",
    },
    {
      heading: "Ihr Vorteil",
      text: "Sie haben eine feste Ansprechperson, die Ihre ganze Krankengeschichte kennt. Alle Befunde laufen bei uns zusammen.",
    },
    {
      heading: "Kosten",
      text: "Die Betreuung chronischer Krankheiten ist eine Leistung der Grundversicherung.",
    },
  ],
  "rezepte-zeugnisse-berichte": [
    {
      heading: "Was ist das?",
      text: "Neben der Behandlung erledigen wir als Hausarztpraxis in Zürich-Altstetten auch die Schreibarbeit rund um Ihre Gesundheit: Rezepte für Medikamente, Arbeitsunfähigkeitszeugnisse für Ihren Arbeitgeber, ärztliche Berichte und Bescheinigungen sowie Verordnungen, zum Beispiel für Physiotherapie, Spitex oder Hilfsmittel.",
    },
    {
      heading: "Ablauf",
      text: "Ein Arztzeugnis stellen wir nach einer Konsultation aus, wenn Sie aus gesundheitlichen Gründen nicht arbeiten können. Bei Dauermedikamenten erneuern wir Ihr Rezept nach ärztlicher Kontrolle; bitte melden Sie sich rechtzeitig, bevor die Packung leer ist. Berichte für Versicherungen, Arbeitgeber oder Behörden schreiben wir auf Anfrage.",
    },
    {
      heading: "Kosten",
      text: "Rezepte und Zeugnisse im Rahmen einer Behandlung laufen über die Grundversicherung. Berichte für Dritte, etwa für Versicherungen, werden je nach Auftrag separat verrechnet.",
    },
  ],
  "ueberweisung-koordination": [
    {
      heading: "Was ist das?",
      text: "Als Hausarztpraxis in Zürich-Altstetten sind wir Ihre erste Anlaufstelle und behalten den Überblick über Ihre Gesundheit. Braucht es eine spezialisierte Abklärung oder Behandlung, überweisen wir Sie gezielt an die richtige Stelle: an Fachärztinnen und Fachärzte, an ein Spital, an die Physiotherapie oder an die Spitex.",
    },
    {
      heading: "Ablauf",
      text: "Wir wählen mit Ihnen die passende Stelle aus, melden Sie an und senden die wichtigen Unterlagen mit, also Vorgeschichte, Medikamente und bisherige Befunde. So müssen Sie nicht alles noch einmal erzählen, und Untersuchungen werden nicht doppelt gemacht. Die Berichte kommen danach zu uns zurück. Wir besprechen sie mit Ihnen und planen die weitere Behandlung.",
    },
    {
      heading: "Hausarztmodell",
      text: "Haben Sie bei Ihrer Krankenkasse ein Hausarzt-, HMO- oder Telmed-Modell, brauchen Sie für die meisten Fachärztinnen und Fachärzte eine Überweisung. Kommen Sie deshalb zuerst zu uns; wir stellen die Überweisung direkt aus.",
    },
    {
      heading: "Kosten",
      text: "Die Koordination ist Teil der hausärztlichen Betreuung und wird über die Grundversicherung abgerechnet.",
    },
  ],
};

export const SERVICE_TEXTS = {
  "akutsprechstunde": {
    metaTitle: "Akutsprechstunde | Hausarztpraxis Zürich-Altstetten",
    metaDesc:
      "Akutsprechstunde in Zürich-Altstetten bei Fieber, Husten, Halsschmerzen, Harnwegsinfekt oder kleinen Verletzungen. Sprechstunde nur mit Termin.",
    sections: [
      {
        heading: "Was ist das?",
        text: "In der Akutsprechstunde behandeln wir Beschwerden, die plötzlich auftreten und nicht warten sollten: Fieber, Husten, Halsschmerzen, Ohrenschmerzen, Magen-Darm-Infekte, Harnwegsinfekte, Rückenschmerzen, Hautausschläge oder kleine Verletzungen. Auch wenn Sie unsicher sind, ob Ihre Beschwerden ernst sind, sind Sie bei uns in Zürich-Altstetten richtig.",
      },
      {
        heading: "Ablauf",
        text: "Rufen Sie uns an oder buchen Sie online einen Akuttermin. Wir arbeiten nur mit Termin, suchen bei akuten Beschwerden aber einen Termin so rasch wie möglich. In der Praxis klären wir die Ursache gezielt ab, oft mit einem Schnelltest im Praxislabor (zum Beispiel CRP, Blutbild oder Urinstatus) oder einem EKG. So können wir rasch entscheiden, ob zum Beispiel ein Antibiotikum nötig ist oder nicht.",
      },
      {
        heading: "Dringende Fälle",
        text: "Dringende Situationen versorgen wir in der Praxis zuerst und leiten wenn nötig die Weiterbehandlung im Spital ein. Ausserhalb unserer Öffnungszeiten hilft das AERZTEFON des Kantons Zürich unter 0800 33 66 55. Bei Lebensgefahr – zum Beispiel starken Brustschmerzen, Atemnot oder Lähmungen – wählen Sie sofort 144.",
      },
      {
        heading: "Kosten",
        text: "Die Behandlung wird über die Grundversicherung abgerechnet. Ein Arztzeugnis für Ihren Arbeitgeber stellen wir bei Bedarf direkt aus.",
      },
    ],
    faqs: [
      {
        q: "Können Sie akute Schnittwunden versorgen?",
        a: "Wir versorgen kleine Schnitt- und Schürfwunden sowie leichte Verbrennungen, wechseln Verbände, kontrollieren den Heilungsverlauf und entfernen Fäden nach einer Operation.",
      },
    ],
    relatedSlugs: ["roentgenuntersuchung", "labor", "therapien", "herzuntersuchung"],
  },
  "therapien": {
    metaTitle: "Infusion & Wundversorgung | Hausarztpraxis Zürich-Altstetten",
    metaDesc:
      "Infusionen nach ärztlicher Indikation, Injektionen, Wundversorgung und Verbandswechsel in der Praxis in Zürich-Altstetten. Sprechstunde nur mit Termin.",
    sections: [
      {
        heading: "Was ist das?",
        text: "Viele Behandlungen machen wir direkt in der Praxis in Zürich-Altstetten, ohne Umweg ins Spital. Dazu gehören Infusionen nach ärztlicher Indikation, zum Beispiel bei Flüssigkeitsmangel oder Eisenmangel, sowie Injektionen, etwa von Vitamin B12 oder Schmerzmitteln.",
      },
      {
        heading: "Wundversorgung",
        text: "Wir versorgen kleine Schnitt- und Schürfwunden sowie leichte Verbrennungen, wechseln Verbände, kontrollieren den Heilungsverlauf und entfernen Fäden nach einer Operation. Bei grösseren oder tiefen Wunden prüfen wir zusätzlich den Tetanusschutz.",
      },
      {
        heading: "Ablauf",
        text: "Vor jeder Therapie klären wir ab, ob sie für Sie sinnvoll ist. Eine Infusion dauert je nach Mittel etwa 15 bis 60 Minuten. Sie sitzen dabei bequem und werden von unserem Praxisteam betreut. Bei Wunden kommen Sie wenn möglich am selben Tag, damit die Versorgung rechtzeitig erfolgt.",
      },
      {
        heading: "Kosten",
        text: "Ärztlich notwendige Therapien bezahlt die Grundversicherung. Behandlungen auf Wunsch, ohne medizinische Indikation, sind selbst zu bezahlen; wir informieren Sie vorher.",
      },
    ],
    faqs: [
      {
        q: "Wie lange dauert eine Infusionstherapie?",
        a: "Eine Infusion dauert je nach Mittel etwa 15 bis 60 Minuten. Sie sitzen dabei bequem und werden von unserem Praxisteam betreut.",
      },
    ],
    relatedSlugs: ["akutsprechstunde", "labor", "eiseninfusion-labor", "impfungen-reisemedizin"],
  },
  "ohrenspuelung": {
    metaTitle: "Ohrenspülung | Hausarztpraxis Zürich-Altstetten",
    metaDesc:
      "Ohrenspülung in Zürich-Altstetten: schonende Entfernung von Ohrenschmalz bei verstopftem Ohr, in der Regel schmerzfrei. Sprechstunde nur mit Termin.",
    sections: [
      {
        heading: "Was ist das?",
        text: "Ohrenschmalz schützt das Ohr. Sammelt es sich aber an, kann es den Gehörgang verstopfen. Typische Zeichen sind ein Druckgefühl, schlechteres Hören, Pfeifen im Ohr oder Juckreiz. Wattestäbchen verschlimmern das oft, weil sie das Schmalz tiefer hineinschieben.",
      },
      {
        heading: "Ablauf",
        text: "Zuerst schauen wir mit dem Otoskop in den Gehörgang und prüfen, ob wirklich Ohrenschmalz die Ursache ist. Ist der Pfropf sehr hart, geben wir Ihnen Tropfen mit, die ihn einige Tage lang aufweichen. Danach spülen wir den Gehörgang mit körperwarmem Wasser schonend aus. Die Spülung dauert nur wenige Minuten und ist in der Regel schmerzfrei. Die meisten Patientinnen und Patienten hören danach sofort besser.",
      },
      {
        heading: "Wann nicht?",
        text: "Bei einem Loch im Trommelfell, nach einer Ohroperation oder bei einer akuten Ohrenentzündung spülen wir nicht. Sagen Sie uns deshalb, wenn Sie früher Probleme mit den Ohren hatten. In diesen Fällen finden wir eine andere Lösung oder überweisen Sie an eine HNO-Ärztin, einen HNO-Arzt.",
      },
      {
        heading: "Kosten",
        text: "Die Ohrenspülung wird über die Grundversicherung abgerechnet.",
      },
    ],
    general: [
      "Reinigen Sie nur die sichtbare Ohrmuschel mit einem feuchten Tuch.",
      "Bei liegendem Paukenröhrchen darf kein Wasser in den Gehörgang gelangen. Bitte teilen Sie uns dies vor der Behandlung mit.",
    ],
    faqs: [
      {
        q: "Tut eine Ohrenspülung weh?",
        a: "Die Spülung dauert nur wenige Minuten und ist in der Regel schmerzfrei.",
      },
      {
        q: "Warum sollte man keine Wattestäbchen zur Ohrenreinigung verwenden?",
        a: "Ohrenschmalz schützt das Ohr. Sammelt es sich aber an, kann es den Gehörgang verstopfen. Wattestäbchen verschlimmern das oft, weil sie das Schmalz tiefer hineinschieben.",
      },
    ],
    relatedSlugs: ["akutsprechstunde", "labor", "therapien"],
  },
  "eiseninfusion-labor": {
    metaTitle: "Eiseninfusion | Hausarztpraxis Zürich-Altstetten",
    metaDesc:
      "Eisenmangel und Eiseninfusion in Zürich-Altstetten: Wir messen Ferritin und Blutbild und suchen die Ursache des Mangels. Sprechstunde nur mit Termin.",
    sections: [
      {
        heading: "Was ist das?",
        text: "Eisenmangel ist häufig, besonders bei Frauen. Er zeigt sich oft durch Müdigkeit, Erschöpfung, Konzentrationsprobleme, Haarausfall oder Kurzatmigkeit bei Anstrengung. Ob wirklich ein Eisenmangel vorliegt, zeigt eine Blutuntersuchung.",
      },
      {
        heading: "Ablauf",
        text: "Im Praxislabor in Zürich-Altstetten messen wir Ihr Ferritin, den Eisenspeicher, und das Blutbild. Wir suchen auch nach der Ursache des Mangels. Oft genügen Eisentabletten. Reichen sie nicht aus oder vertragen Sie sie nicht, ist eine Eiseninfusion eine gute Möglichkeit: Das Eisen wird direkt in die Vene gegeben und füllt die Speicher rasch auf. Die Infusion dauert etwa 15 bis 30 Minuten; danach bleiben Sie zur Sicherheit noch kurz in der Praxis. Nach einigen Wochen kontrollieren wir die Werte erneut.",
      },
      {
        heading: "Kosten",
        text: "Bei nachgewiesenem Eisenmangel und ärztlicher Indikation bezahlt die Grundversicherung die Abklärung und die Infusion. Wir besprechen das vorher mit Ihnen.",
      },
    ],
    faqs: [
      {
        q: "Welche Vorteile hat eine Eiseninfusion gegenüber Eisentabletten?",
        a: "Oft genügen Eisentabletten. Reichen sie nicht aus oder vertragen Sie sie nicht, ist eine Eiseninfusion eine gute Möglichkeit: Das Eisen wird direkt in die Vene gegeben und füllt die Speicher rasch auf.",
      },
    ],
    relatedSlugs: ["labor", "therapien"],
  },
  "labor": {
    metaTitle: "Blutuntersuchung & Labor | Hausarztpraxis Zürich-Altstetten",
    metaDesc:
      "Blut- und Urinuntersuchung im Praxislabor in Zürich-Altstetten. Viele Resultate liegen noch während der Konsultation vor. Sprechstunde nur mit Termin.",
    sections: [
      {
        heading: "Was ist das?",
        text: "Mit einer Blut- oder Urinuntersuchung klären wir viele Beschwerden rasch und zuverlässig ab: Entzündungen und Infekte, Blutarmut, Eisenmangel, Diabetes, erhöhte Blutfette, Nieren-, Leber- oder Schilddrüsenwerte. Auch bei chronischen Krankheiten und beim Check-up gehört das Labor dazu.",
      },
      {
        heading: "Ablauf",
        text: "Die Blutentnahme dauert nur wenige Minuten und erfolgt direkt in der Praxis in Zürich-Altstetten. Viele Werte bestimmen wir im eigenen Praxislabor, zum Beispiel CRP, Blutbild, Blutzucker oder den Urinstatus. Diese Resultate liegen oft noch während Ihrer Konsultation vor, sodass wir sie gleich mit Ihnen besprechen und die Behandlung sofort beginnen können. Spezielle Werte schicken wir an ein externes Partnerlabor; diese Resultate erhalten wir in der Regel innert weniger Tage und informieren Sie darüber.",
      },
      {
        heading: "Vorbereitung",
        text: "Für einige Werte, etwa Blutzucker oder Blutfette, sollten Sie nüchtern kommen, also am Morgen nichts essen. Wasser trinken ist erlaubt. Wir sagen Ihnen bei der Terminvereinbarung, ob das für Sie nötig ist. Bringen Sie, wenn möglich, frühere Laborresultate mit.",
      },
      {
        heading: "Kosten",
        text: "Ärztlich verordnete Laboruntersuchungen bezahlt die Grundversicherung. Analysen auf eigenen Wunsch ohne medizinischen Grund sind selbst zu bezahlen.",
      },
    ],
    faqs: [
      {
        q: "Muss ich für jede Blutentnahme nüchtern sein?",
        a: "Für einige Werte, etwa Blutzucker oder Blutfette, sollten Sie nüchtern kommen, also am Morgen nichts essen. Wasser trinken ist erlaubt. Wir sagen Ihnen bei der Terminvereinbarung, ob das für Sie nötig ist.",
      },
      {
        q: "Wie schnell erhalte ich die Ergebnisse meiner Laboruntersuchung?",
        a: "Viele Werte bestimmen wir im eigenen Praxislabor, zum Beispiel CRP, Blutbild, Blutzucker oder den Urinstatus. Diese Resultate liegen oft noch während Ihrer Konsultation vor, sodass wir sie gleich mit Ihnen besprechen und die Behandlung sofort beginnen können. Spezielle Werte schicken wir an ein externes Partnerlabor; diese Resultate erhalten wir in der Regel innert weniger Tage und informieren Sie darüber.",
      },
    ],
    relatedSlugs: ["eiseninfusion-labor", "akutsprechstunde", "vorsorge-checkup", "urologie"],
  },
  "herzuntersuchung": {
    metaTitle: "EKG & Herzuntersuchung | Hausarztpraxis Zürich-Altstetten",
    metaDesc:
      "EKG in Zürich-Altstetten bei Brustschmerzen, Herzstolpern, Schwindel oder Atemnot, direkt in der Praxis ausgewertet. Sprechstunde nur mit Termin.",
    sections: [
      {
        heading: "Was ist das?",
        text: "Das Elektrokardiogramm (EKG) zeichnet die elektrische Aktivität des Herzens auf. Es zeigt, wie regelmässig und wie schnell Ihr Herz schlägt, und gibt Hinweise auf Durchblutungsstörungen oder eine Belastung des Herzmuskels. Wir machen ein EKG zum Beispiel bei Brustschmerzen, Herzstolpern, Herzrasen, Schwindel, Atemnot, bei Bluthochdruck, vor gewissen Medikamenten oder im Rahmen eines Check-ups.",
      },
      {
        heading: "Ablauf",
        text: "Sie liegen entspannt auf der Liege. Wir kleben einige Elektroden auf Brust, Arme und Beine. Die Aufzeichnung selbst dauert nur wenige Minuten und ist völlig schmerzfrei. Die Ärztin oder der Arzt wertet das EKG direkt in der Praxis in Zürich-Altstetten aus und bespricht das Resultat mit Ihnen, zusammen mit Ihren Beschwerden, dem Blutdruck und wenn nötig den Laborwerten.",
      },
      {
        heading: "Danach",
        text: "Ist das EKG unauffällig, ist das oft schon eine Beruhigung. Braucht es weitere Abklärungen, etwa ein Langzeit-EKG, einen Herzultraschall oder einen Belastungstest, organisieren wir diese für Sie, wenn möglich in der kardiologischen Sprechstunde unserer Praxen.",
      },
      {
        heading: "Kosten",
        text: "Ein ärztlich angezeigtes EKG wird über die Grundversicherung abgerechnet.",
      },
    ],
    general: [
      "Das Ruhe-EKG liefert eine Momentaufnahme von wenigen Sekunden im Liegen. Ein Langzeit-EKG zeichnet Ihren Herzrhythmus über 24 bis 48 Stunden auf.",
      "Bitte cremen Sie Ihren Oberkörper am Untersuchungstag nicht ein, damit die Klebeelektroden stabilen Hautkontakt behalten.",
    ],
    faqs: [
      {
        q: "Ist eine EKG-Untersuchung mit Schmerzen verbunden?",
        a: "Die Aufzeichnung selbst dauert nur wenige Minuten und ist völlig schmerzfrei.",
      },
      {
        q: "Wie schnell liegen die Befunde der Herzuntersuchung vor?",
        a: "Die Ärztin oder der Arzt wertet das EKG direkt in der Praxis in Zürich-Altstetten aus und bespricht das Resultat mit Ihnen, zusammen mit Ihren Beschwerden, dem Blutdruck und wenn nötig den Laborwerten.",
      },
      {
        q: "Erfolgt bei auffälligen Befunden eine Überweisung an Spezialisten?",
        a: "Braucht es weitere Abklärungen, etwa ein Langzeit-EKG, einen Herzultraschall oder einen Belastungstest, organisieren wir diese für Sie, wenn möglich in der kardiologischen Sprechstunde unserer Praxen.",
      },
    ],
    relatedSlugs: ["kardiologie", "lungenuntersuchungen", "labor", "vorsorge-checkup"],
  },
  "lungenuntersuchungen": {
    metaTitle: "Lungenfunktionstest | Hausarztpraxis Zürich-Altstetten",
    metaDesc:
      "Lungenfunktionstest (Spirometrie) in der Praxis in Zürich-Altstetten bei chronischem Husten, Atemnot oder pfeifender Atmung. Sprechstunde nur mit Termin.",
    sections: [
      {
        heading: "Was ist das?",
        text: "Die Spirometrie misst, wie viel Luft Sie ein- und ausatmen können und wie schnell. Damit lassen sich Asthma, COPD (zum Beispiel bei Raucherinnen und Rauchern) und andere Lungenerkrankungen erkennen und im Verlauf kontrollieren. Wir empfehlen sie bei chronischem Husten, Atemnot, pfeifender Atmung oder wenn Sie bei Anstrengung schnell ausser Atem kommen.",
      },
      {
        heading: "Ablauf",
        text: "Sie atmen über ein Mundstück in ein Messgerät, während eine Klammer die Nase verschliesst. Auf Anweisung unseres Teams atmen Sie tief ein und dann so kräftig und schnell wie möglich aus. Der Test wird meist dreimal wiederholt und dauert insgesamt etwa 10 bis 15 Minuten. Manchmal wiederholen wir die Messung nach einem Spray, der die Bronchien erweitert; so erkennen wir, ob sich die Atemwege öffnen lassen, wie es typisch für Asthma ist.",
      },
      {
        heading: "Vorbereitung",
        text: "Bitte rauchen Sie vor dem Test nicht und tragen Sie bequeme Kleidung. Fragen Sie uns, ob Sie Ihre Inhalationsmedikamente am Untersuchungstag nehmen sollen.",
      },
      {
        heading: "Kosten",
        text: "Die Spirometrie in der Praxis in Zürich-Altstetten wird über die Grundversicherung abgerechnet.",
      },
    ],
    faqs: [
      {
        q: "Muss ich meine Lungenmedikamente vor dem Spirometrie-Test absetzen?",
        a: "Fragen Sie uns, ob Sie Ihre Inhalationsmedikamente am Untersuchungstag nehmen sollen.",
      },
      {
        q: "Ist der Lungenfunktionstest anstrengend?",
        a: "Auf Anweisung unseres Teams atmen Sie tief ein und dann so kräftig und schnell wie möglich aus. Der Test wird meist dreimal wiederholt und dauert insgesamt etwa 10 bis 15 Minuten.",
      },
      {
        q: "Wie unterscheidet die Spirometrie zwischen Asthma und COPD?",
        a: "Manchmal wiederholen wir die Messung nach einem Spray, der die Bronchien erweitert; so erkennen wir, ob sich die Atemwege öffnen lassen, wie es typisch für Asthma ist.",
      },
    ],
    relatedSlugs: ["roentgenuntersuchung", "herzuntersuchung", "labor"],
  },
  "roentgenuntersuchung": {
    metaTitle: "Röntgen-Überweisung | Hausarztpraxis Zürich-Altstetten",
    metaDesc:
      "Röntgen: Wir klären in Zürich-Altstetten ab, ob ein Bild nötig ist, und melden Sie beim Radiologie-Institut an. Sprechstunde nur mit Termin.",
    sections: [
      {
        heading: "Was ist das?",
        text: "Nicht jede Beschwerde braucht ein Röntgenbild. Bei Verdacht auf einen Knochenbruch, eine Lungenentzündung, nach einem Sturz oder bei anhaltenden Gelenk- und Rückenschmerzen kann eine Bildgebung aber wichtig sein. Wir klären zuerst in der Sprechstunde in Zürich-Altstetten ab, ob ein Röntgenbild, ein Ultraschall, ein CT oder ein MRI wirklich nötig ist und welche Untersuchung die richtige ist.",
      },
      {
        heading: "Ablauf",
        text: "Wir untersuchen Sie und stellen die Indikation. Danach melden wir Sie direkt bei einem Radiologie-Institut in der Nähe an und senden die nötigen Angaben mit. Sie müssen sich also nicht selbst um eine Zuweisung kümmern. Eine Röntgenanlage haben wir in der Praxis nicht.",
      },
      {
        heading: "Danach",
        text: "Der Befund der Radiologie kommt zu uns. Wir besprechen das Resultat mit Ihnen und legen das weitere Vorgehen fest, zum Beispiel eine Behandlung in der Praxis, Physiotherapie oder eine Überweisung an eine Fachärztin, einen Facharzt.",
      },
      {
        heading: "Kosten",
        text: "Ärztlich angezeigte Bildgebung bezahlt die Grundversicherung. Die Radiologie rechnet ihre Leistung direkt ab.",
      },
    ],
    general: [
      "Während einer Schwangerschaft wird die Indikation für Röntgenaufnahmen besonders streng gestellt. Bitte informieren Sie uns vorab, falls eine Schwangerschaft vorliegt.",
    ],
    faqs: [
      {
        q: "Wer bespricht die Röntgenbefunde mit mir?",
        a: "Der Befund der Radiologie kommt zu uns. Wir besprechen das Resultat mit Ihnen und legen das weitere Vorgehen fest, zum Beispiel eine Behandlung in der Praxis, Physiotherapie oder eine Überweisung an eine Fachärztin, einen Facharzt.",
      },
    ],
    relatedSlugs: ["herzuntersuchung", "labor", "akutsprechstunde", "lungenuntersuchungen"],
  },
  "vorsorge-checkup": {
    metaTitle: "Gesundheits-Check-up | Hausarztpraxis Zürich-Altstetten",
    metaDesc:
      "Gesundheitscheck und Check-up in Zürich-Altstetten: Gespräch, körperliche Untersuchung, je nach Bedarf Laborwerte oder EKG. Sprechstunde nur mit Termin.",
    sections: [
      {
        heading: "Was ist das?",
        text: "Viele Krankheiten wie Bluthochdruck, Diabetes oder erhöhte Blutfette verursachen lange keine Beschwerden. Ein Check-up erkennt solche Risiken früh, wenn sie noch gut behandelbar sind. Wir stellen die Vorsorge auf Ihr Alter, Ihre Familiengeschichte und Ihren Lebensstil ab, statt allen dasselbe Programm anzubieten.",
      },
      {
        heading: "Ablauf",
        text: "Im Gespräch erfassen wir Ihre Vorgeschichte, Krankheiten in der Familie, Medikamente, Rauchen, Bewegung und Ernährung. Danach folgen die körperliche Untersuchung mit Blutdruck, Gewicht und Bauchumfang sowie je nach Bedarf Laborwerte wie Blutzucker, Blutfette, Nieren- und Leberwerte. Wenn sinnvoll, ergänzen wir ein EKG oder einen Lungenfunktionstest. Wir kontrollieren auch Ihren Impfausweis und besprechen empfohlene Vorsorgeuntersuchungen, zum Beispiel zur Darmkrebsvorsorge ab 50 Jahren.",
      },
      {
        heading: "Danach",
        text: "Im Schlussgespräch erhalten Sie Ihre Resultate und konkrete Empfehlungen. Wo nötig, planen wir Kontrollen oder weitere Abklärungen in der Praxis in Zürich-Altstetten.",
      },
      {
        heading: "Kosten",
        text: "Nicht jeder Check-up wird von der Grundversicherung bezahlt. Untersuchungen ohne Beschwerden oder Risikofaktoren sind oft selbst zu bezahlen; einzelne Vorsorgeleistungen übernimmt die Grundversicherung. Wir informieren Sie vor dem Check-up über die zu erwartenden Kosten.",
      },
    ],
    faqs: [
      {
        q: "Muss ich für den Vorsorgetermin nüchtern sein?",
        a: "Für einige Werte, etwa Blutzucker oder Blutfette, sollten Sie nüchtern kommen, also am Morgen nichts essen. Wasser trinken ist erlaubt. Wir sagen Ihnen bei der Terminvereinbarung, ob das für Sie nötig ist.",
      },
    ],
    relatedSlugs: ["herzuntersuchung", "labor", "eiseninfusion-labor", "lungenuntersuchungen", "impfungen-reisemedizin"],
  },
  "verkehrsmedizin": {
    metaTitle: "Verkehrsmedizinische Untersuchung Stufe 1–3 | Zürich",
    metaDesc:
      "Verkehrsmedizinische Untersuchung Stufe 1 bis 3 in Zürich-Altstetten, etwa ab 75 Jahren oder für Berufschauffeure. Sprechstunde nur mit Termin.",
    sections: [
      {
        heading: "Was ist das?",
        text: "Wer Auto, Lastwagen oder Bus fährt, muss je nach Alter und Ausweiskategorie regelmässig seine Fahreignung ärztlich prüfen lassen. Diese Untersuchungen dürfen nur Ärztinnen und Ärzte mit einer kantonalen verkehrsmedizinischen Anerkennung durchführen. In der Praxis in Zürich-Altstetten bieten wir die Untersuchungen der Stufen 1, 2 und 3 an.",
      },
      {
        heading: "Unsere Untersuchungen",
        items: [
          "Stufe 1 – Kontrolluntersuchung ab 75 Jahren: Wer 75 Jahre alt oder älter ist, muss alle zwei Jahre zur Kontrolle, um den Führerausweis zu behalten.",
          "Stufe 2 – höhere Ausweiskategorien: für Lastwagen- und Buschauffeure sowie für den berufsmässigen Personentransport, etwa im Taxi. Die Kontrolle ist alle fünf Jahre fällig, ab 50 Jahren alle drei und ab 75 Jahren alle zwei Jahre. Auch die erste Untersuchung für einen solchen Ausweis führen wir durch.",
          "Stufe 3 – weitergehende Abklärungen: zum Beispiel die erste Untersuchung, wenn Sie nach 75 Jahren einen Lernfahr- oder Führerausweis erwerben möchten, oder eine Abklärung, die das Strassenverkehrsamt anordnet.",
        ],
      },
      {
        heading: "Ablauf",
        text: "Das Strassenverkehrsamt schickt Ihnen rechtzeitig ein Schreiben mit dem Formular. Vereinbaren Sie damit einen Termin bei uns. In der Untersuchung prüfen wir unter anderem Sehvermögen, Hören, Beweglichkeit, Reaktion und Gedächtnis, messen den Blutdruck und besprechen Ihre Krankheiten und Medikamente. Rechnen Sie mit etwa 30 bis 45 Minuten. Das Ergebnis senden wir an das Strassenverkehrsamt.",
      },
      {
        heading: "Mitbringen",
        text: "das Schreiben und Formular des Strassenverkehrsamts, Ihre Brille oder Kontaktlinsen, Ihr Hörgerät, eine Liste Ihrer Medikamente und einen Ausweis.",
      },
      {
        heading: "Kosten",
        text: "Die verkehrsmedizinische Untersuchung ist keine Leistung der Krankenkasse und wird Ihnen direkt verrechnet. Den Preis nennen wir Ihnen bei der Terminvereinbarung.",
      },
    ],
    faqs: [
      {
        q: "Führen Sie die Strassenverkehrsuntersuchung Stufe 2 und Stufe 3 durch?",
        a: "In der Praxis in Zürich-Altstetten bieten wir die Untersuchungen der Stufen 1, 2 und 3 an.",
      },
      {
        q: "Wann muss ich zur ersten Senioren-Kontrolluntersuchung?",
        a: "Wer 75 Jahre alt oder älter ist, muss alle zwei Jahre zur Kontrolle, um den Führerausweis zu behalten. Das Strassenverkehrsamt schickt Ihnen rechtzeitig ein Schreiben mit dem Formular.",
      },
      {
        q: "Werden die Kosten von der Krankenkasse bezahlt?",
        a: "Die verkehrsmedizinische Untersuchung ist keine Leistung der Krankenkasse und wird Ihnen direkt verrechnet. Den Preis nennen wir Ihnen bei der Terminvereinbarung.",
      },
      {
        q: "Wie lange dauert die Untersuchung?",
        a: "Rechnen Sie mit etwa 30 bis 45 Minuten.",
      },
    ],
    relatedSlugs: ["vorsorge-checkup", "herzuntersuchung", "labor", "akutsprechstunde"],
  },
  "hauseigene-apotheke": {
    metaTitle: "Praxisapotheke | Hausarztpraxis Zürich-Altstetten",
    metaDesc:
      "Praxisapotheke in Zürich-Altstetten: Verordnete Medikamente erhalten Sie in der Regel direkt nach der Konsultation. Sprechstunde nur mit Termin.",
    sections: [
      {
        heading: "Was ist das?",
        text: "In unserer Praxisapotheke in Zürich-Altstetten erhalten Sie die Medikamente, die wir Ihnen verordnen, direkt nach der Konsultation. Sie sparen sich den Weg in die Apotheke und können die Behandlung sofort beginnen – besonders praktisch, wenn Sie krank sind.",
      },
      {
        heading: "Ablauf",
        text: "Die Ärztin oder der Arzt bespricht mit Ihnen, wie und wie lange Sie das Medikament einnehmen. Unser Praxisteam gibt es Ihnen mit, erklärt die Einnahme und beantwortet Ihre Fragen. Wir kennen Ihre übrigen Medikamente und prüfen mögliche Wechselwirkungen. Ist ein Medikament nicht vorrätig, stellen wir Ihnen ein Rezept für die Apotheke aus.",
      },
      {
        heading: "Kosten",
        text: "Die Medikamente werden wie in der Apotheke über Ihre Krankenkasse abgerechnet; es gelten dieselben Preise, Franchise und Selbstbehalt.",
      },
    ],
    faqs: [
      {
        q: "Werden die Medikamente von der Krankenkasse bezahlt?",
        a: "Die Medikamente werden wie in der Apotheke über Ihre Krankenkasse abgerechnet; es gelten dieselben Preise, Franchise und Selbstbehalt.",
      },
    ],
    relatedSlugs: ["therapien", "akutsprechstunde", "labor", "vorsorge-checkup"],
  },
  "impfungen-reisemedizin": {
    metaTitle: "Impfungen | Hausarztpraxis Zürich-Altstetten",
    metaDesc:
      "Impfungen in Zürich-Altstetten: Impfberatung, Kontrolle des Impfausweises, Grippe- und Auffrischimpfungen nach BAG. Sprechstunde nur mit Termin.",
    sections: [
      {
        heading: "Was ist das?",
        text: "Impfungen schützen Sie und Ihr Umfeld vor Krankheiten, die schwer verlaufen können. In der Praxis in Zürich-Altstetten prüfen wir Ihren Impfschutz und impfen nach den aktuellen Empfehlungen des Bundesamts für Gesundheit (BAG).",
      },
      {
        heading: "Unser Angebot",
        text: "Wir kontrollieren Ihren Impfausweis und ergänzen fehlende Impfungen. Dazu gehören Auffrischimpfungen gegen Starrkrampf (Tetanus), Diphtherie und Keuchhusten, die jährliche Grippeimpfung im Herbst – empfohlen vor allem ab 65 Jahren und bei chronischen Krankheiten – sowie weitere Impfungen je nach Alter, Gesundheit und Beruf.",
      },
      {
        heading: "Ablauf",
        text: "Bringen Sie Ihren Impfausweis oder Ihr elektronisches Impfdossier mit. Wir besprechen, welche Impfungen für Sie sinnvoll sind, und klären ab, ob etwas dagegen spricht, etwa eine Allergie oder eine Schwangerschaft. Die Impfung selbst dauert nur einen Moment. Danach bleiben Sie zur Sicherheit noch einige Minuten in der Praxis. Wir tragen die Impfung in Ihren Impfausweis ein.",
      },
      {
        heading: "Kosten",
        text: "Viele empfohlene Impfungen bezahlt die Grundversicherung, zum Beispiel die Grippeimpfung für Risikogruppen. Andere Impfungen sind meist selbst zu bezahlen. Wir sagen Ihnen vorher, was Ihre Impfung kostet.",
      },
    ],
    relatedSlugs: ["vorsorge-checkup", "therapien", "akutsprechstunde"],
  },
  "kardiologie": {
    metaTitle: "Kardiologie-Sprechstunde | Hausarztpraxis Zürich-Altstetten",
    metaDesc:
      "Kardiologie in Zürich-Altstetten: PD Dr. med. Mohammad Kassar, Facharzt für Kardiologie, klärt Herzbeschwerden ab. Sprechstunde nur mit Termin.",
    sections: [
      {
        heading: "Was ist das?",
        text: "In der kardiologischen Sprechstunde in Zürich-Altstetten klärt PD Dr. med. Mohammad Kassar, Facharzt für Kardiologie, Herzbeschwerden ab. Typische Gründe sind Brustschmerzen oder Druck auf der Brust, Herzstolpern oder Herzrasen, Atemnot bei Belastung, Schwindel oder kurze Bewusstlosigkeit, schwer einstellbarer Bluthochdruck oder ein auffälliges EKG. Auch die Kontrolle bekannter Herzkrankheiten gehört dazu.",
      },
      {
        heading: "Ablauf",
        text: "Der Kardiologe bespricht Ihre Beschwerden und Ihre Risikofaktoren, untersucht Sie und beurteilt EKG und Laborwerte. Er erklärt Ihnen das Resultat und schlägt eine Behandlung vor. Braucht es weitere Untersuchungen, organisiert er diese für Sie. Weil die Sprechstunde in Ihrer Hausarztpraxis stattfindet, liegen alle Befunde an einem Ort, und Ihre Hausärztin oder Ihr Hausarzt ist direkt informiert.",
      },
      {
        heading: "Termin",
        text: "Die Sprechstunde findet nach Vereinbarung statt. Bringen Sie frühere Herzbefunde, Ihre Medikamentenliste und wenn möglich Ihre Blutdruckwerte von zu Hause mit.",
      },
      {
        heading: "Kosten",
        text: "Die kardiologische Abklärung bezahlt die Grundversicherung. Mit Hausarzt-, HMO- oder Telmed-Modell brauchen Sie eine Überweisung, die wir in der Praxis ausstellen.",
      },
    ],
    relatedSlugs: ["herzuntersuchung", "labor", "vorsorge-checkup"],
  },
  "urologie": {
    metaTitle: "Urologe in Zürich-Altstetten | Dr. med. Jamil Alsaaydeh",
    metaDesc:
      "Urologie-Sprechstunde in Zürich-Altstetten: Dr. med. Jamil Alsaaydeh behandelt Beschwerden von Nieren, Blase und Harnwegen. Sprechstunde nur mit Termin.",
    sections: [
      {
        heading: "Was ist das?",
        text: "In der urologischen Sprechstunde in Zürich-Altstetten behandelt Dr. med. Jamil Alsaaydeh, Facharzt für Urologie, Beschwerden von Nieren, Blase, Harnwegen und männlichen Geschlechtsorganen – bei Frauen und Männern. Dazu gehören wiederkehrende Harnwegsinfekte, Blut im Urin, häufiger Harndrang oder Blasenschwäche, Prostatabeschwerden, Nierensteine sowie Fragen zur Männergesundheit wie Erektionsstörungen oder unerfüllter Kinderwunsch.",
      },
      {
        heading: "Ablauf",
        text: "Im ersten Termin bespricht der Urologe Ihre Beschwerden und untersucht Sie. Oft gehört eine Urinuntersuchung dazu, bei Männern je nach Alter und Situation auch der PSA-Wert im Blut zur Prostatavorsorge. Danach erklärt er Ihnen den Befund und die möglichen Behandlungen. Weitere Untersuchungen organisieren wir für Sie.",
      },
      {
        heading: "Termin",
        text: "Die Sprechstunde findet nach Vereinbarung statt. Bitte bringen Sie frühere Befunde und Ihre Medikamentenliste mit.",
      },
      {
        heading: "Kosten",
        text: "Die urologische Abklärung bezahlt die Grundversicherung. Mit Hausarzt-, HMO- oder Telmed-Modell brauchen Sie eine Überweisung, die wir in der Praxis ausstellen.",
      },
    ],
    relatedSlugs: ["labor", "akutsprechstunde", "vorsorge-checkup"],
  },
  "allgemeine-untersuchung": {
    metaTitle: "Allgemeine Untersuchung | Hausarztpraxis Zürich-Altstetten",
    metaDesc:
      "Allgemeine Untersuchung in Zürich-Altstetten: Kontrolle von Herz, Lunge, Blutdruck, Gewicht und Stoffwechselwerten. Sprechstunde nur mit Termin.",
    sections: OVERVIEW_TEXTS["allgemeine-untersuchung"],
    relatedSlugs: ["vorsorge-checkup", "labor", "herzuntersuchung", "chronische-krankheiten"],
  },
  "chronische-krankheiten": {
    metaTitle: "Chronische Krankheiten | Hausarztpraxis Zürich-Altstetten",
    metaDesc:
      "Kontrolle und Behandlung von Bluthochdruck, Diabetes, Asthma und anderen chronischen Krankheiten in Zürich-Altstetten. Sprechstunde nur mit Termin.",
    sections: OVERVIEW_TEXTS["chronische-krankheiten"],
    relatedSlugs: ["labor", "herzuntersuchung", "lungenuntersuchungen", "ueberweisung-koordination"],
  },
  "rezepte-zeugnisse-berichte": {
    metaTitle: "Rezepte & Arztzeugnisse | Hausarztpraxis Zürich-Altstetten",
    metaDesc:
      "Rezepte, Arbeitsunfähigkeitszeugnisse, ärztliche Berichte und Verordnungen in Zürich-Altstetten, etwa für Physiotherapie. Sprechstunde nur mit Termin.",
    sections: OVERVIEW_TEXTS["rezepte-zeugnisse-berichte"],
    relatedSlugs: ["hauseigene-apotheke", "akutsprechstunde", "chronische-krankheiten", "ueberweisung-koordination"],
  },
  "ueberweisung-koordination": {
    metaTitle: "Überweisung | Hausarztpraxis Zürich-Altstetten",
    metaDesc:
      "Überweisung an Fachärztinnen, Fachärzte oder Spitäler aus der Praxis in Zürich-Altstetten, auch im Hausarztmodell. Sprechstunde nur mit Termin.",
    sections: OVERVIEW_TEXTS["ueberweisung-koordination"],
    relatedSlugs: ["roentgenuntersuchung", "chronische-krankheiten", "urologie", "allgemeine-untersuchung"],
  },
};
