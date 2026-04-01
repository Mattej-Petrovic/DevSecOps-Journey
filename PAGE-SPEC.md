# PAGE-SPEC.md — ~/.devsecops/mattej

Komplett specifikation för alla 8 sidor. Varje sida har: route, syfte, sektioner med placeholder-text, komponenter som behövs, och speciella designnoteringar.

---

## GEMENSAMMA KOMPONENTER

### Navigation (Nav)
- Floating pill-nav, centrerad, detached från toppen (mt-4/mt-6)
- Glass-effekt: backdrop-blur + thin border
- Länkar: Hem, Resan, SRE, Moln, Incident, Data, Labb, Reflektion
- Aktiv sida: emerald accent (text + underline/glow)
- Mobil: hamburger → fullscreen overlay med staggered reveal
- Sticky vid scroll

### Layout Wrapper
- Gemensam layout med nav + main content area + page transition
- AnimatePresence från Framer Motion för sidbyten
- Max-width container: 1400px
- Konsekvent padding: px-6 md:px-12 lg:px-16

### Page Transition
- Framer Motion: fade in/out + subtle translateY
- Duration: 300ms
- Exit animation innan ny sida renderas

### Footer
- Minimal: namn, "Chas Academy 2026", länk till GitHub-repo
- Monospace-stil

---

## SIDA 1 — `/` HEM (Landing)

**Syfte:** Första intryck. Sätter tonen — portfolio, inte skoluppgift.

### Sektioner:

**Hero**
- Profilbild (cirkulär, med subtle emerald glow/ring) — PLACEHOLDER: grå cirkel med ikon
- Titel: `~/.devsecops/mattej`
- Undertitel med typing-animation: "11 veckor DevSecOps — Individuell reflektion"
- 1-2 meningar intro-pitch

Placeholder-text för pitch:
> [PLACEHOLDER: 2-3 meningar — kort intro om vem jag är, att detta är min individuella reflektion för DevSecOps-kursen på Chas Academy, och att sidan dokumenterar min resa genom 11 veckor av molnsäkerhet, CI/CD, containers och SRE.]

**Quick Stats (valfritt)**
- 3-4 stat-cards i rad: "11 veckor", "189→4 sårbarheter", "2 labbar", "X commits" eller liknande
- Stora siffror, emerald accent, monospace

**Navigation Cards**
- Grid med 4-6 kort som leder till de viktigaste sidorna
- Varje kort: ikon + titel + en rad beskrivning
- Hover: subtle lift + glow

### Designnoteringar:
- DEN flashiga sidan — här kan du gå bold med animationer
- Hero tar minst 80vh
- Scan-line eller grid-pattern i bakgrunden (subtilt) OK här
- Staggered entrance animation på alla element

---

## SIDA 2 — `/resa` MIN RESA (Timeline)

**Syfte:** Visa progression vecka för vecka genom kursen.

### Sektioner:

**Page Header**
- Titel: "Min resa"
- Undertitel: "Vecka för vecka genom DevSecOps-kursen"

**Timeline (huvudkomponent)**
- 10 veckor (V1-V10, vecka 11 är den här reflektionen)
- ICKE-LINJÄR layout — INTE en rak horisontell/vertikal linje
- Kreativ visualisering: tänk nätverksgraf, orbital, topografisk karta, eller annat som bryter mönstret
- Varje vecka är en nod som är klickbar/expanderbar
- Expanded state visar: rubrik, kort reflektionstext, milstolpar/punkter
- Visuell progression: tidiga veckor dimmade/kalla → senare veckor starkare/varmare
- Animerad: noder fadear in, connections ritas ut

Placeholder-data för varje vecka:

| Vecka | Rubrik | Status |
|-------|--------|--------|
| V1 | Grunden läggs | [PLACEHOLDER: text från individuell submission] |
| V2 | Containers och Docker | [PLACEHOLDER: text från individuell submission] |
| V3 | Docker Compose och orkestrering | [PLACEHOLDER: text från individuell submission] |
| V4 | CI/CD och Hackathon | [PLACEHOLDER: text från individuell submission] |
| V5 | Kubernetes | [PLACEHOLDER: text från individuell submission] |
| V6 | Produktion i GKE | [PLACEHOLDER: text från individuell submission] |
| V7 | Terraform och Infrastructure as Code | [PLACEHOLDER: text från individuell submission] |
| V8 | Container Security och Härdning | [PLACEHOLDER: text från individuell submission] |
| V9 | Monitoring och Observability | [PLACEHOLDER: text från individuell submission] |
| V10 | Säkerhetsanalys och Attack Chains | [PLACEHOLDER: text från individuell submission] |

### Designnoteringar:
- Den mest visuellt kreativa sidan — timeline-designen ska vara unik
- Interaktiv men inte förvirrande — ska vara tydligt att det är en kronologisk progression
- Mobil: kan falla tillbaka till en mer vertikal layout men fortfarande unik
- Tänk: om läraren sett 38 studenters reflektioner, ska den HÄR sticka ut

---

## SIDA 3 — `/sre` SRE I PRAKTIKEN (Kursmål 4)

**Syfte:** Personlig reflektion kring SRE-metodik och dess roll i incidenthantering och systemresiliens.

### Sektioner:

**Page Header**
- Titel: "SRE i praktiken"
- Undertitel: "Kursmål 4 — SRE-metodik, incidenthantering och systemresiliens"
- Kopplings-badge: "Mål 4"

**Intro**
> [PLACEHOLDER: 1-2 stycken — vad SRE är i mina egna ord, varför det var relevant i kursen, första intrycket av konceptet]

**Error Budgets & Tillförlitlighetsmål**
> [PLACEHOLDER: Min reflektion kring error budgets. Vad lärde jag mig? Förstod jag det direkt eller tog det tid? Hur kopplar det till RPO/RTO från Lab 1?]

Callout-box: Kort förklaring av error budget-konceptet (2-3 rader, teknisk)

**Toil — Automatisering vs. Manuellt arbete**
> [PLACEHOLDER: Reflektion kring toil. Vad i kursen var toil? Vad automatiserade vi (pipelines, Terraform)? Vad var fortfarande manuellt?]

**Blameless Culture & Post-mortems**
> [PLACEHOLDER: Reflektion kring blameless culture. Hur fungerade det i praktiken? Koppling till incidenter vi hade. Var det svårt att tänka "blameless"?]

**Monitoring & Observability**
> [PLACEHOLDER: Reflektion kring monitoring. Vad lärde jag mig vecka 9? Hur kopplar det till SRE?]

**Vad var teori vs. verklighet?**
> [PLACEHOLDER: Ärlig reflektion — vilka SRE-principer använde vi faktiskt, och vilka förblev teori? Vad hade jag velat testa mer?]

**Takeaways**
> [PLACEHOLDER: 3-5 punkter — vad tar jag med mig om SRE? Vad ändrade mitt sätt att tänka?]

### Designnoteringar:
- REN textsida — läsbarhet är #1 prioritet
- Max 720-760px textbredd
- Callout-boxes för tekniska koncept (emerald vänster-border)
- Sektioner separerade med generöst whitespace
- Subtila scroll-reveal animationer per sektion
- INGEN bakgrundsnoise/pattern — ren läsyta

---

## SIDA 4 — `/moln` MOLNARKITEKTUR (Kursmål 10)

**Syfte:** Bedöma molnarkitekturer ur kostnads-, säkerhets- och compliance-perspektiv med fokus på Linux-miljöer.

### Sektioner:

**Page Header**
- Titel: "Molnarkitektur — Min bedömning"
- Undertitel: "Kursmål 10 — Kostnad, säkerhet och compliance i Linux-miljöer"
- Kopplings-badge: "Mål 10"

**Vad jag byggde — Översikt**
> [PLACEHOLDER: Kort sammanfattning av Lab 1 (Terraform/GCP) och Lab 2 (Container Security). Vad var uppgiften, vad levererade jag.]

Möjlig visuell: enkel arkitektur-översikt eller stack-diagram (kan vara SVG eller stiliserad lista)

**Kostnadsbedömning**
> [PLACEHOLDER: Vad kostade min setup? e2-micro, GCS bucket, snapshot-policy. Var det kostnadseffektivt? Vad hade kunnat optimeras? Jämförelse med alternativ.]

**Säkerhetsbedömning**
> [PLACEHOLDER: CIS Benchmark-härdning — vad gjorde jag (SSH, kernel, ufw, fail2ban, auditd). Vad var starkt? Vad saknades? Container-härdning: vulnerable→hardened image, Trivy 189→4. Vad lärde jag mig om supply chain security (SBOM, Cosign)?]

Callout-box: CIS Benchmark — kort förklaring

**Compliance-perspektiv**
> [PLACEHOLDER: Hur förhåller sig min setup till compliance-krav? Vad hade behövts för att vara production-ready? Logging, auditing, access control.]

**Linux-fokus**
> [PLACEHOLDER: Specifikt hur Linux-miljöer spelade in. Ubuntu 22.04, sysctl-härdning, kernel-parametrar, startup-script. Varför Linux i cloud?]

**Vad jag hade gjort annorlunda**
> [PLACEHOLDER: Ärlig reflektion — svagheterna i min arkitektur. Vad hade jag ändrat med mer tid/kunskap?]

### Designnoteringar:
- Textsida men med möjlighet till tekniska diagram/visuals
- Callout-boxes för tekniska koncept
- Eventuellt en "styrkor vs. svagheter" jämförelsesektion med visuell markering (grön/röd)
- Kodblock för eventuella Terraform-snippets eller kommandon (Geist Mono, dark bg)

---

## SIDA 5 — `/incident` INCIDENTRESPONS & POST-MORTEM (Kursmål 11)

**Syfte:** Visa att jag kan leda incidentrespons och genomföra post-mortem-analyser enligt SRE-principer.

### Sektioner:

**Page Header**
- Titel: "Incidentrespons & Post-mortem"
- Undertitel: "Kursmål 11 — Leda incidentrespons enligt SRE-principer"
- Kopplings-badge: "Mål 11"

**Intro**
> [PLACEHOLDER: Kort om varför incidenthantering är viktigt, mitt perspektiv, koppling till SRE]

**Incident 1 — [PLACEHOLDER: Titel]**
Post-mortem-format:
- **Sammanfattning:** [PLACEHOLDER]
- **Severity/Impact:** [PLACEHOLDER]
- **Timeline:** [PLACEHOLDER — tidslinje för incidenten]
- **Root Cause:** [PLACEHOLDER]
- **Åtgärd:** [PLACEHOLDER]
- **Lärdomar:** [PLACEHOLDER]

**Incident 2 — [PLACEHOLDER: Titel]**
(Samma format som ovan)

**Incident 3 — [PLACEHOLDER: Titel]** (valfritt)
(Samma format som ovan)

**Sammanfattande reflektioner**
> [PLACEHOLDER: Vad lärde jag mig om att leda incidentrespons? Vad var svårast? Hur kopplar det till blameless culture?]

### Designnoteringar:
- Post-mortem-korten ska se ut som riktiga incident-rapporter
- Terminal/log-känsla: monospace headers, severity-badges (med färgkodning)
- Timeline inom varje incident: visuell mini-tidslinje
- Varje incident som ett eget stort kort/sektion med tydlig avgränsning
- Expanderbara sektioner kan funka här om det blir långt
- Severity-badges: SEV-1 (röd), SEV-2 (gul/orange), SEV-3 (grön)

---

## SIDA 6 — `/data` DATA & STATISTIK

**Syfte:** Kvantifierbart bevis på min resa och mina resultat.

### Sektioner:

**Page Header**
- Titel: "Data & Statistik"
- Undertitel: "Siffrorna bakom 11 veckor"

**Hero Stats**
- Stora stat-cards (3-4 st): nyckeltal som sammanfattar kursen
- [PLACEHOLDER: Behöver faktiska siffror — totala commits, närvaro-%, login-sessions, etc.]

**Trivy Scan — Before & After**
- Visuellt dramatic jämförelse: 189 → 4 sårbarheter
- Kan vara animerat räkneverk, bar chart, eller liknande
- Kategorier: Critical, High, Medium, Low (om data finns)

**Närvaro över tid**
- Recharts linjediagram eller area chart
- Vecka för vecka
- [PLACEHOLDER: Behöver attendance-data]

**Inloggnings-/Aktivitetsmönster**
- Recharts — typ heatmap, bar chart, eller scatter
- [PLACEHOLDER: Behöver login-data med timestamps]

**Övrig statistik**
- [PLACEHOLDER: Annan relevant data — commits per vecka, support tickets, etc.]

### Designnoteringar:
- DASHBOARD-känsla — högre VISUAL_DENSITY (7-8) här
- Stat-cards med stora siffror i Geist Mono
- Recharts med custom dark theme (matcha sidan)
- Emerald som primary chart-färg, grå som secondary
- Animerade siffror (count-up) vid scroll-reveal
- Grid-layout för stats: 2x2 eller 4x1 beroende på skärm

---

## SIDA 7 — `/labb` MITT LABB

**Syfte:** Visa HUR jag jobbar — min verktygslåda och workflow.

### Sektioner:

**Page Header**
- Titel: "Mitt labb"
- Undertitel: "Verktygen och kommandona bakom arbetet"

**Verktygs-grid**
Interaktiva kort i grid-layout. Varje verktyg:
- Ikon (Phosphor icons)
- Namn
- Kort beskrivning (1 rad)
- Klickbar → expanderar till detaljvy

Verktyg att inkludera:

| Verktyg | Kategori | Säkerhetskoppling |
|---------|----------|-------------------|
| VS Code | Editor | — |
| Docker | Containers | Container-härdning (Mål 10) |
| kubectl | Orchestration | Kluster-hantering |
| Terraform CLI | IaC | Infrastruktur-provisionering (Mål 10) |
| Trivy | Security Scanner | Sårbarhetsskanning (Mål 10) |
| GitHub Actions | CI/CD | Pipeline-automation |
| Cosign | Supply Chain | Image-signering (Mål 10) |
| OPA/Gatekeeper | Policy Engine | Policy enforcement (Mål 10) |
| Lynis | Audit | System-härdning (Mål 10) |
| ufw | Firewall | Nätverkssäkerhet (Mål 10) |
| fail2ban | IDS/IPS | Intrusion prevention (Mål 10) |
| auditd | Logging | Audit logging (Mål 10+11) |

Expanded state per verktyg:
- Fullständig beskrivning
- Faktiska kommandon jag körde (kodblock)
- Syfte/säkerhetskoppling
- [PLACEHOLDER: Behöver terminal-historik för faktiska kommandon]

### Designnoteringar:
- Grid: 3-4 kolumner desktop, 2 tablet, 1 mobil
- Kort med ikon + namn + kategori-tag
- Expand: smooth animation, visar terminal-block med kommandon
- Terminal-block: mörk bakgrund, Geist Mono, emerald prompt-symbol
- Hover: subtle glow + scale
- Kan grupperas per kategori (Security, Infrastructure, CI/CD, etc.)

---

## SIDA 8 — `/reflektion` SLUTREFLEKTION

**Syfte:** Ärlig sammanfattning och framåtblick. Kort och slagkraftigt.

### Sektioner:

**Page Header**
- Titel: "Slutreflektion"
- Undertitel: "11 veckor — sammanfattat"

**Vad kursen gett mig**
> [PLACEHOLDER: Ärlig reflektion — vad har jag faktiskt lärt mig? Inte bara tekniskt utan som person/professionell.]

**Vad jag fortfarande saknar**
> [PLACEHOLDER: Ärlig om gaps — vad hade jag velat lära mig mer om? Vad känner jag mig osäker på?]

**Koppling till LIA och framtid**
> [PLACEHOLDER: Hur kopplar det här till min framtida karriär? Vad vill jag jobba med under LIA? Hur har kursen förberett mig?]

**Avslutande ord**
> [PLACEHOLDER: 2-3 meningar — slagkraftigt avslut]

### Designnoteringar:
- Kortaste textsidan — ska inte dra ut på tiden
- Ren, minimal layout — låt orden stå för sig själva
- Eventuellt en avslutande CTA-sektion: "Kontakta mig" med GitHub/LinkedIn/email
- Kan ha en subtle "terminal closing" animation längst ner (cursor blink → fade)

---

## DATAFLÖDE — Vad som behövs från Mattej

| Data | Vilka sidor | Status |
|------|-------------|--------|
| Individuella submissions (JSON) v1-v10 | /resa, /sre, /moln, /incident | ❌ Saknas |
| Support tickets | /incident | ❌ Saknas |
| Lab 1 README + main.tf + pipeline YAML | /moln, /labb | ❌ Saknas |
| Lab 2 README + Dockerfiles + Trivy scans | /moln, /data, /labb | ❌ Saknas |
| Attendance/login data | /data | ❌ Saknas |
| Terminal-historik | /labb | ❌ Saknas |
| AI-genererad profilbild | / (landing) | ❌ Saknas |
| Kursöversikter per vecka | /resa (referens) | ❌ Saknas |
| Reflektionstexter (skrivna av Mattej + Opus) | /sre, /moln, /incident, /reflektion | ❌ Ska skrivas |
