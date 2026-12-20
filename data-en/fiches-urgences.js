// English overlay for module E (emergencies and trauma): fiches, high-yield layer, photos, quiz.
// Same keys as the French sources (data/fiches-urgences.js, data/hy-urgences.js, data/ext-urgences.js, data/quiz-e.js); arrays replace the French ones.
var G = (typeof window !== 'undefined') ? window : globalThis;
G.OPH_EN = G.OPH_EN || {};

G.OPH_EN.fiches = Object.assign(G.OPH_EN.fiches || {}, {
"u-oeil-rouge": {
 sources: [
  "Cronau H et al., Diagnosis and management of red eye in primary care, Am Fam Physician 2010;81:137-44",
  "EyeWiki (AAO): Conjunctivitis; Subconjunctival Hemorrhage; Episcleritis; Topical Anesthetic Abuse Keratopathy",
  "Canadian Paediatric Society: Prevention of ophthalmia neonatorum (2015)"
 ],
 title: "Red eye: triage in 5 questions",
 oneLiner: "Most red eyes are benign; five questions pick out the ones that threaten sight and must be referred immediately.",
 definition: "Most red eyes are benign: conjunctivitis, subconjunctival hemorrhage, episcleritis. Reduced vision, real pain, an abnormal pupil or cornea mean the eye itself is involved.",
 anatomy: { text: "The conjunctiva covers the sclera and the inside of the lids; its vessels move with it and redden mostly toward the fornices. The deeper ciliary vessels surround the limbus: a ring of redness there signals inflammation of the cornea, iris or ciliary body." },
 causal: {
  title: "From harmless red to sight-threatening red",
  steps: [
   { label: "Diffuse redness, normal vision", detail: "Dilated conjunctival vessels, redder toward the fornices: viral, bacterial or allergic conjunctivitis.", kind: "signe" },
   { label: "A sharply bordered red patch", detail: "Blood under the conjunctiva, with no pain or vision loss: subconjunctival hemorrhage, benign.", kind: "signe" },
   { label: "A red ring at the limbus", detail: "Ciliary injection: the inflammation is inside the eye (iritis, keratitis, angle closure), often with photophobia.", kind: "mecanisme" },
   { label: "Hazy cornea or a white spot", detail: "Edema (angle closure) or an infiltrate (keratitis, especially with contact lenses): vision drops.", kind: "lesion" },
   { label: "Abnormal pupil", detail: "Small and irregular (iritis), mid-dilated and fixed (angle closure), peaked (open globe).", kind: "complication" }
  ],
  levers: [
   { at: 0, label: "Supportive care", detail: "Conjunctivitis: compresses, artificial tears, hand hygiene; topical antibiotic only if the discharge is purulent." },
   { at: 2, label: "Slit lamp immediately", detail: "As soon as a sign involves the eye itself: limbal ring, cornea, pupil, vision." },
   { at: 4, label: "Immediately", detail: "A fixed pupil with pain and halos (angle closure) or a peaked pupil after trauma (open globe)." }
  ]
 },
 risk: [
  "Contact lens wear (especially overnight or in pools)",
  "Recent eye surgery or intravitreal injection",
  "Trauma, hammering or grinding without eye protection",
  "Hyperopia, age over 50, East Asian or Inuit origin (angle closure)",
  "Autoimmune disease (uveitis, scleritis); newborn (ophthalmia neonatorum)"
 ],
 presentation: [
  "Benign: diffuse redness, discharge, gritty feeling, vision that clears with blinking",
  "Subconjunctival hemorrhage: a bright red, painless patch, often noticed in the mirror",
  "Serious: deep pain, photophobia, halos, nausea, vision that stays blurred",
  "Serious: a red ring at the limbus, a dull or white cornea, an abnormal pupil"
 ],
 exam: {
  signs: [
   { sign: "Acuity of each eye, with glasses or a pinhole", why: "Low acuity that does not improve with a pinhole is not benign." },
   { sign: "Ciliary injection (limbal ring)", why: "Inflammation of the cornea or uvea; conjunctivitis reddens mostly at the periphery." },
   { sign: "A small irregular, fixed mid-dilated or peaked pupil", why: "Iritis, angle closure, open globe: none of them is conjunctivitis." },
   { sign: "Cornea: white spot, fluorescein uptake, hazy look", why: "Infiltrate (keratitis), dendrite (herpes), abrasion; hazy edema (angle closure)." },
   { sign: "Consensual photophobia", why: "Light in the healthy eye hurts the affected eye: iritis or keratitis rather than conjunctivitis." }
  ],
  tests: [
   { test: "Fluorescein under cobalt blue", when: "Every painful red eye, every contact lens wearer", read: "Green uptake: epithelial defect; branching = herpes; white spot under the uptake = infiltrate." },
   { test: "IOP", when: "Pain, halos, mid-dilated pupil; never if an open globe is possible", read: "Very high IOP with a fixed pupil and hazy cornea: angle closure." },
   { test: "Swabs (Gram, culture, PCR)", when: "Newborn; copious purulent discharge; contact lens wearer with an infiltrate", read: "Guide treatment (gonococcus, chlamydia, Pseudomonas)." }
  ]
 },
 ddx: [
  { dx: "Viral conjunctivitis", clue: "Watering, gritty feeling, preauricular node; the other eye often follows within days." },
  { dx: "Bacterial conjunctivitis", clue: "Purulent discharge, lids stuck in the morning; hyperacute and copious = gonococcus, urgent." },
  { dx: "Allergic conjunctivitis", clue: "Itching first and foremost, both eyes, atopic background." },
  { dx: "Subconjunctival hemorrhage", clue: "A sharply bordered bright red patch, painless, normal vision." },
  { dx: "Episcleritis or scleritis", clue: "Episcleritis: sectoral redness, little pain. Scleritis: deep pain that wakes the patient at night, violaceous hue; urgent." }
 ],
 redFlags: [
  "Reduced vision, real pain or photophobia: ophthalmologist immediately",
  "Abnormal pupil, hazy cornea or a white spot: slit lamp immediately",
  "Contact lenses, trauma or projectile, newborn: never treat blind"
 ],
 cat: {
  vignette: "A 24-year-old contact lens wearer: red, painful right eye since yesterday, photophobia. A small white spot on the cornea.",
  algo: [
   { q: "Trauma, projectile or chemical?", yes: { t: "Chemical: irrigate first. Wound: shield, refer immediately.", urgent: true }, no: "", noGo: 1 },
   { q: "Newborn, or contact lens wearer?", yes: { t: "Slit lamp immediately; remove the lenses.", urgent: true }, no: "", noGo: 2 },
   { q: "Reduced vision, real pain or photophobia?", yes: "", yesGo: 3, no: "", noGo: 4 },
   { q: "Fixed pupil, or hazy or white cornea?", yes: { t: "Angle closure or keratitis: ophthalmologist immediately.", urgent: true }, no: { t: "Iritis, scleritis, herpes: ophthalmologist immediately.", urgent: true } },
   { q: "A flat, sharply bordered red patch?", yes: "Subconjunctival hemorrhage: reassure, check the BP.", no: "Conjunctivitis or episcleritis: supportive care; review if worse." }
  ],
  phases: [
   { phase: "observation", items: ["Subconjunctival hemorrhage: reassure; clears in 2–3 weeks; BP, INR if on warfarin", "Viral conjunctivitis: cold compresses, artificial tears, hand hygiene; contagious for 10 to 14 days from onset"] },
   { phase: "medical", items: ["Bacterial conjunctivitis: topical antibiotic; contact lens wearer: cover Pseudomonas", "Keratitis, iritis, angle closure: treated by the ophthalmologist (dedicated topics)"] },
   { phase: "suivi", items: ["Review if not better in 7–10 days, if vision drops or if pain appears"] }
  ],
  local: "In Quebec, an optometrist can see a red eye without referral and refers to the ophthalmologist as needed. Serious cases go to a center’s eye emergency, often after a call to the on-call ophthalmologist."
 },
 treatments: [
  { name: "Supportive care (viral conjunctivitis)", how: "Cold compresses, artificial tears, hand hygiene, no contact lenses or eye make-up.", why: "Adenovirus: resolves on its own in 1 to 3 weeks.", pros: "No side effects.", cons: "Does not shorten the infection; highly contagious.", cx: "Subepithelial infiltrates: hazy vision for weeks." },
  { name: "Topical antibiotic (bacterial conjunctivitis)", how: "Antibiotic drops or ointment for a few days (e.g. polymyxin B-trimethoprim, erythromycin).", why: "Purulent discharge; contact lens wearer: a fluoroquinolone that covers Pseudomonas.", pros: "Slightly faster recovery.", cons: "Useless in viral or allergic conjunctivitis.", cx: "Contact allergy." },
  { name: "Subconjunctival hemorrhage", how: "No treatment; artificial tears if irritated.", why: "The blood clears in 2 to 3 weeks.", pros: "Benign.", cons: "Recurrences: look for hypertension, a bleeding disorder, INR on warfarin.", cx: "After trauma: look for an open globe." }
 ],
 pearls: [
  { q: "How do you tell the redness of conjunctivitis from that of iritis?", a: "Conjunctivitis reddens mostly at the periphery and toward the fornices. Iritis makes a red ring around the cornea (ciliary injection), with photophobia and a small pupil (Acute anterior uveitis topic)." },
  { q: "Why never prescribe anesthetic drops to take home?", a: "They relieve pain and so hide worsening; repeated, they stop the epithelium from healing and can lead to severe keratitis, sometimes requiring a corneal graft. They are for examining only." },
  { q: "Purulent red eye in a 4-day-old newborn: what do you fear?", a: "Gonococcal ophthalmia neonatorum (2 to 5 days after birth, copious discharge, possible perforation) or chlamydial (5 to 14 days). Swabs, systemic treatment, ophthalmologist and pediatrician immediately." }
 ],
 treatment: {
  first: [
   "**You**: acuity of each eye, pupils, fluorescein; remove contact lenses and keep the lens and its case for culture. No red flag: treat the benign cause.",
   "**Ophthalmologist**: slit lamp, IOP, treatment of the cause (keratitis, iritis, angle closure)."
  ],
  refer: "Refer to ophthalmology: immediately for reduced vision, real pain, photophobia, an abnormal pupil or cornea, contact lenses, trauma or a newborn; otherwise, routine follow-up with the family doctor, and review if not better in 7–10 days.",
  pitfall: [
   "**Anesthetic drops to take home** (tetracaine, proparacaine): they hide keratitis and erode the epithelium; for examining only.",
   "**Blind corticosteroids**: they worsen herpetic or fungal keratitis and raise IOP; never without a slit lamp."
  ],
  qc: ["An optometrist sees red eyes without referral and refers to the ophthalmologist.", "Recurrent subconjunctival hemorrhage: BP, INR if on warfarin."]
 }
},
"u-globe-ouvert": {
 sources: [
  "EyeWiki (AAO): Ruptured Globe (accessed Dec 13, 2026)",
  "AAO EyeNet, Ophthalmic Pearls: Open Globe Injury (Wang, Deobhakta, août 2020)"
 ],
 title: "Open globe: laceration or rupture",
 oneLiner: "Trauma with a peaked pupil or a positive Seidel: rigid shield without pressure, nil by mouth, CT, ophthalmologist immediately; nothing in the eye.",
 definition: "The wall of the eye is opened full thickness by a sharp object or a violent blow. Any pressure can push its contents out: protect, do not touch.",
 anatomy: { text: "The eye’s shell is the cornea in front and the sclera. It is thinnest at the limbus and just behind the insertions of the rectus muscles: that is where a blow bursts the globe. The iris or vitreous moves into the breach and often plugs it." },
 compare: {
  title: "Front view: normal or open globe?",
  normal: { caption: "Round pupil, iris inside the chamber" },
  patho: { caption: "Pupil peaked toward the wound, iris out", reveal: ["Peaked pupil: it points to 4 o’clock, where the iris is drawn into the wound.", "A small brown mass at the limbus: iris out through the wound; do not touch it.", "Open globe: rigid shield without pressure, nil by mouth, CT, ophthalmologist immediately."] }
 },
 causal: {
  title: "From the blow to the lost eye",
  steps: [
   { label: "Sharp object or violent blow", detail: "A cut, a high-speed projectile (hammering metal, grinder) or a direct blow (fist, ball, fall).", kind: "cause" },
   { label: "The wall opens", detail: "A wound at the point of impact, or a burst where the sclera is thin: limbus, behind the muscles.", kind: "mecanisme" },
   { label: "The contents come out", detail: "Aqueous leaks (Seidel), the iris moves into the wound: peaked pupil, flat chamber.", kind: "lesion" },
   { label: "Any pressure makes it worse", detail: "A pressure patch, palpation, retching: the iris, lens or vitreous can be pushed out.", kind: "complication" },
   { label: "Infection, loss of the eye", detail: "Endophthalmitis (especially with a foreign body), retinal detachment; rarely, sympathetic ophthalmia of the other eye.", kind: "complication" }
  ],
  levers: [
   { at: 3, label: "Shield, nil by mouth, antiemetic", detail: "A rigid shield resting on the bone, nothing under it; analgesia and an antiemetic to prevent retching." },
   { at: 4, label: "IV antibiotic, tetanus", detail: "Systemic prophylaxis per the local protocol; tetanus brought up to date." },
   { at: 2, label: "Closure in the OR", detail: "The ophthalmologist closes the wound, usually within 24 h, and removes any foreign body." }
  ]
 },
 risk: [
  "Hammering metal, grinding, trimming without safety glasses",
  "Fireworks, BB or air guns",
  "Assault; an older person falling onto the corner of furniture",
  "Previous eye surgery (corneal graft): the scar gives way more easily"
 ],
 presentation: [
  "Trauma, then pain and often marked vision loss",
  "A peaked pupil pointing to the wound; brown tissue (iris) at the surface",
  "A flat or abnormally deep anterior chamber, hyphema",
  "Dense, bulging subconjunctival hemorrhage all around the cornea",
  "Sometimes few signs: a small self-sealed wound, a hidden foreign body"
 ],
 exam: {
  signs: [
   { sign: "Peaked (irregular) pupil", why: "The iris is drawn toward the wound: highly suggestive of an open globe." },
   { sign: "Positive Seidel test", why: "Leaking aqueous dilutes the fluorescein into a green stream; pointless if the wound is obvious." },
   { sign: "360° hemorrhagic chemosis", why: "Can hide a scleral rupture under the conjunctiva." },
   { sign: "Abnormal anterior chamber, hyphema", why: "Flat (anterior leak) or too deep (posterior rupture)." },
   { sign: "Do not measure the IOP", why: "Tonometry presses on the eye; a normal IOP rules nothing out." }
  ],
  tests: [
   { test: "Visual acuity, even rough", when: "On arrival, without pressing on the eye", read: "Prognostic value; record it before any intervention." },
   { test: "Non-contrast thin-slice orbital CT", when: "Any possible open globe, especially after a projectile", read: "Globe contour, air, metallic foreign body; imperfect sensitivity (≈ 74%)." },
   { test: "MRI", when: "Never while a metallic foreign body is possible", read: "Metal can move and tear the eye." }
  ]
 },
 ddx: [
  { dx: "Corneal abrasion", clue: "Fluorescein uptake without a stream, round pupil, normal chamber (Erosion topic)." },
  { dx: "Simple subconjunctival hemorrhage", clue: "Flat, limited, no vision loss; bulging at 360° after a blow, it raises fear of a rupture." },
  { dx: "Hyphema after a contusion", clue: "Closed globe: blood in the chamber, round pupil; same precautions until proven otherwise." },
  { dx: "Superficial corneal foreign body", clue: "Visible at the surface, Seidel negative; high-speed projectile: look for an intraocular foreign body." }
 ],
 redFlags: [
  "Peaked pupil, brown tissue at the surface, positive Seidel: open globe",
  "High-speed projectile (hammer, grinder): intraocular foreign body until proven otherwise",
  "360° hemorrhagic chemosis after a blow: possible hidden rupture"
 ],
 cat: {
  vignette: "A 38-year-old man hammering metal without glasses: pain, blurred vision, a pupil peaked toward 4 o’clock.",
  algo: [
   { q: "Peaked pupil, extruded tissue or Seidel?", yes: { t: "Open globe: rigid shield, ophthalmologist immediately.", urgent: true }, yesGo: 2, no: "", noGo: 1 },
   { q: "High-speed projectile or 360° chemosis?", yes: { t: "Possible open globe: same precautions.", urgent: true }, yesGo: 2, no: "Probably closed globe: full exam, dedicated topics." },
   { q: "Object stuck in the eye?", yes: { t: "Do not remove it: stabilize it without pressure; CT.", urgent: true }, no: { t: "Shield, nil by mouth, orbital CT; never MRI if metal.", urgent: true } }
  ],
  phases: [
   { phase: "medical", items: ["Rigid shield, nil by mouth, head up 30°, analgesia, antiemetic", "IV antibiotic prophylaxis per the local protocol; tetanus: booster if the last one was more than 5 years ago, immune globulin if fewer than 3 doses or unknown status"] },
   { phase: "chirurgie", items: ["Wound closure in the OR, usually within 24 h; removal of an intraocular foreign body"] },
   { phase: "suivi", items: ["Watch for endophthalmitis, retinal detachment, glaucoma; safety glasses afterwards", "Any vision loss in the other eye: seek care (sympathetic ophthalmia, rare)"] }
  ],
  local: "In Quebec, transfer goes to a center with an on-call ophthalmologist and an operating room; work injury: CNESST forms. CSA-certified safety glasses prevent most of these wounds."
 },
 treatments: [
  { name: "Protection and preparation", how: "Rigid shield resting on the bone, nil by mouth, head raised, analgesia, antiemetic, tetanus.", why: "Keep the contents in and prepare for the OR.", pros: "Simple, done by the whole team.", cons: "Does not replace closure.", cx: "Pressure patch or retching: the contents come out." },
  { name: "Systemic antibiotic prophylaxis", how: "Broad-spectrum IV antibiotic per the local protocol (often vancomycin and ceftazidime for 48 h).", why: "Prevent post-traumatic endophthalmitis, especially with a foreign body.", pros: "Lowers the infection risk.", cons: "Agent and duration vary between centers.", cx: "Antibiotic side effects." },
  { name: "Surgical closure", how: "Suture of the cornea or sclera in the OR, foreign body removal, sometimes vitrectomy.", why: "Every open globe.", pros: "Restores a watertight eye; done early, usually within 24 h.", cons: "Several operations are often needed.", cx: "Endophthalmitis, detachment, glaucoma, shrunken eye." }
 ],
 pearls: [
  { q: "Why a rigid shield and not a patch?", a: "A pressure patch presses on the globe and can push the iris, lens or vitreous out through the wound. The shield rests on the orbital bone without touching the eye." },
  { q: "Why an antiemetic straight away?", a: "Vomiting suddenly raises the pressure in the eye and can push its contents out. Same reason for analgesia and for never forcing the lids open." },
  { q: "Possible metallic foreign body: which imaging?", a: "Non-contrast thin-slice orbital CT. Never MRI while metal is possible: it can move and tear the eye." }
 ],
 treatment: {
  first: [
   "**You**: acuity; rigid shield with nothing under it; nil by mouth, analgesia, antiemetic, tetanus; IV antibiotic per the protocol; orbital CT.",
   "**Ophthalmologist**: closure in the OR, usually within 24 h; foreign body removal."
  ],
  refer: "Refer to ophthalmology: immediately, as soon as an open globe is possible; call without waiting for imaging, and put nothing in the eye.",
  pitfall: [
   "**Ointment, drops or a pressure patch**: nothing should enter the eye or press on it before closure.",
   "**Removing an impaled object**: it may be plugging the wound; stabilize it, and the ophthalmologist removes it in the OR."
  ],
  qc: ["Transfer to a center with an on-call ophthalmologist and an operating room.", "Work injury: CNESST forms.", "Tetanus per the Canadian Immunization Guide: dirty wound, booster after 5 years."]
 }
},
"u-vision-brutale": {
 sources: [
  "AAO Summary Benchmarks 2023, Retina: acute arterial occlusions, immediate referral to a stroke center",
  "Sudden Vision Loss: A Diagnostic Approach, Am Fam Physician 2025 (PubMed 39823616)",
  "EULAR 2018, large-vessel vasculitis (Hellmich B et al., Ann Rheum Dis 2020)"
 ],
 title: "Sudden vision loss: triage in 4 questions",
 oneLiner: "Pain, one eye or both, transient or not, over 50: four questions locate the problem and set the delay.",
 definition: "Sudden vision loss comes from the eye’s media, the retina, the optic nerve or the brain. Almost every cause is referred immediately; central retinal artery occlusion is managed like a stroke.",
 anatomy: { text: "Light crosses the cornea, lens and vitreous; the retina turns it into a signal that the optic nerve carries to the chiasm, then the visual pathways carry to the occipital cortex. A lesion in front of the chiasm affects one eye; behind it, both eyes, on the same side of the field." },
 causal: {
  title: "From eye to brain: where is the fault?",
  steps: [
   { label: "Media: blood in the vitreous", detail: "Diabetic retinopathy, retinal tear, trauma: veiled vision, dull red reflex, no clear RAPD.", kind: "lesion" },
   { label: "Retina: blocked artery or detachment", detail: "Central retinal artery occlusion (painless, white retina), vein occlusion, detachment (curtain).", kind: "lesion" },
   { label: "Optic nerve: RAPD", detail: "AION (arteritic over 50) or optic neuritis (young adult, pain on eye movement).", kind: "lesion" },
   { label: "Behind the chiasm: both eyes", detail: "Occipital stroke: the same half of the field lost in both eyes, normal pupils and fundus.", kind: "complication" },
   { label: "Over 50: arteritis", detail: "Giant cell arteritis can take the other eye within days without corticosteroids.", kind: "complication" }
  ],
  levers: [
   { at: 1, label: "CRAO: like a stroke", detail: "Immediate emergency at a stroke center: MRI, carotids, heart rhythm." },
   { at: 4, label: "Steroids without waiting", detail: "Probable GCA: ESR, CRP, platelets and corticosteroids without waiting for the biopsy." },
   { at: 3, label: "Stroke code", detail: "Sudden hemianopia: neurological emergency." }
  ]
 },
 risk: [
  "Over 50, hypertension, diabetes, atrial fibrillation, carotid stenosis",
  "High myopia, cataract surgery (detachment)",
  "Long-standing diabetes (vitreous hemorrhage)",
  "Hyperopia (angle closure); young adult, multiple sclerosis (neuritis)"
 ],
 presentation: [
  "Painless, one eye: CRAO, vein occlusion, detachment, vitreous hemorrhage, AION",
  "Painful: angle closure (red eye, halos), endophthalmitis, neuritis (pain on eye movement)",
  "Transient, one eye, a few minutes: amaurosis fugax, the TIA of the eye",
  "Both eyes, same side of the field: occipital stroke"
 ],
 exam: {
  signs: [
   { sign: "RAPD on the swinging-flashlight test", why: "Present: much of the retina or the optic nerve; absent: media, macula alone or brain." },
   { sign: "Finger confrontation fields, each eye", why: "Curtain (detachment), altitudinal defect (AION), same half in both eyes (brain)." },
   { sign: "Red reflex and fundus", why: "Dull reflex: blood in the vitreous; white retina, cherry-red spot: CRAO; swollen disc: AION." },
   { sign: "Red eye, hazy cornea, mid-dilated pupil", why: "Angle closure: measure the IOP." },
   { sign: "Signs of arteritis over 50", why: "Headache, scalp tenderness, jaw claudication, shoulder pain: GCA until proven otherwise." }
  ],
  tests: [
   { test: "ESR, CRP, platelets", when: "From age 50, for CRAO, AION or unexplained loss", read: "Raised: GCA likely; corticosteroids without waiting for the biopsy." },
   { test: "Stroke work-up (diffusion MRI, carotids, rhythm)", when: "CRAO, amaurosis fugax, hemianopia", read: "The same work-up as a stroke, without delay." },
   { test: "B-scan ultrasound", when: "Fundus hidden (blood, dense cataract)", read: "Retina detached or not under the hemorrhage." }
  ]
 },
 ddx: [
  { dx: "Migraine aura", clue: "Shimmering zigzags in both eyes that spread and vanish within 20–30 min." },
  { dx: "Papilledema", clue: "Visual obscurations lasting seconds, headache, two swollen discs (neuro module)." },
  { dx: "Gradual loss noticed suddenly", clue: "Cataract or AMD in one eye discovered by covering the other: was the onset truly sudden?" },
  { dx: "Functional loss", clue: "Normal, consistent objective exam; a diagnosis of exclusion." }
 ],
 redFlags: [
  "Painless loss in one eye, RAPD or white retina: stroke of the eye, immediately",
  "Over 50 with headache or jaw claudication: ESR, CRP, corticosteroids without delay",
  "Same half of the field lost in both eyes: stroke, neurological emergency"
 ],
 cat: {
  vignette: "A 71-year-old man with atrial fibrillation: painless loss of vision in the right eye 2 h ago, right RAPD.",
  algo: [
   { q: "Red, painful eye?", yes: { t: "Angle closure, endophthalmitis, keratitis: ophthalmologist immediately.", urgent: true }, no: "", noGo: 1 },
   { q: "Both eyes, same half of the field?", yes: { t: "Possible occipital stroke: neurological emergency, stroke code.", urgent: true }, no: "", noGo: 2 },
   { q: "Over 50 with signs of arteritis?", yes: { t: "GCA: ESR, CRP, platelets; corticosteroids without delay.", urgent: true }, yesGo: 3, no: "", noGo: 3 },
   { q: "Transient, vision back to normal?", yes: { t: "Amaurosis fugax, a TIA of the eye: stroke work-up immediately.", urgent: true }, no: { t: "Ophthalmologist immediately; typical neuritis: within 24 h.", urgent: true } }
  ],
  phases: [
   { phase: "medical", items: ["CRAO, amaurosis fugax within 48 h: emergency at a stroke center; older episode: stroke prevention clinic as soon as possible (Amaurosis fugax topic)", "From age 50: ESR, CRP, platelets; suspected GCA: high-dose corticosteroids without delay (CRAO topic)"] },
   { phase: "escalade", items: ["Detachment, vitreous hemorrhage, angle closure, endophthalmitis: ophthalmologist immediately (dedicated topics)", "Typical optic neuritis: ophthalmologist within 24 h; AION: rule out GCA first (work-up per the neuro module)"] }
  ],
  local: "In Quebec, a CRAO or amaurosis fugax seen in clinic goes to the emergency department of a designated stroke center; the on-call ophthalmologist is called in parallel. The dedicated topics detail each cause."
 },
 treatments: [
  { name: "Stroke pathway (CRAO, amaurosis fugax, hemianopia)", how: "Emergency at a stroke center: diffusion MRI, carotids, heart rhythm, secondary prevention.", why: "The same disease as a stroke, with the same risk in the following days.", pros: "Prevents a brain stroke.", cons: "Vision in the affected eye rarely recovers.", cx: "Delay if the patient is sent to an outpatient clinic." },
  { name: "Corticosteroids for GCA", how: "High-dose corticosteroids without delay, then temporal artery biopsy within 2 weeks.", why: "Protect the other eye.", pros: "Very effective at preventing bilateral blindness.", cons: "Side effects of long treatment.", cx: "Diabetes, osteoporosis, infections." },
  { name: "Referral to the ophthalmologist", how: "Depending on the cause: laser, surgery, injections, IOP lowering.", why: "Detachment, vitreous hemorrhage, angle closure, endophthalmitis, neuritis.", pros: "Treats the cause, without delay.", cons: "Depends on a dilated exam.", cx: "Depends on the cause." }
 ],
 pearls: [
  { q: "Why look for an RAPD in sudden vision loss?", a: "It locates the lesion: present, much of the retina or the optic nerve is involved; absent, think of the media (blood in the vitreous), the macula alone or the brain." },
  { q: "Loss of vision in one eye for 5 minutes yesterday, normal today: do you reassure?", a: "No. Amaurosis fugax is a TIA of the retina, with the same stroke risk in the following days. Stroke work-up without delay and, from age 50, ESR and CRP." },
  { q: "A 75-year-old with sudden loss in one eye and jaw claudication: when do you give corticosteroids?", a: "Straight away, without waiting for the biopsy: giant cell arteritis can take the other eye within days. The biopsy remains valid within 2 weeks." }
 ],
 treatment: {
  first: [
   "**You**: acuity, RAPD, finger fields of each eye, red reflex; from age 50, ESR, CRP, platelets.",
   "**By cause**: stroke center (CRAO, amaurosis fugax, hemianopia), corticosteroids (GCA), ophthalmologist (the rest)."
  ],
  refer: "Refer: immediately, like a stroke, for CRAO or amaurosis fugax within 48 h; immediately to ophthalmology for other sudden losses, except typical optic neuritis (within 24 h); corticosteroids without delay if GCA is possible.",
  pitfall: [
   "**Reassuring amaurosis fugax** because vision came back: it is a TIA, and the stroke work-up cannot wait.",
   "**Waiting for the biopsy** before corticosteroids in a patient over 50 with signs of arteritis: the other eye can be lost."
  ],
  qc: ["CRAO seen in clinic: emergency department of a designated stroke center, ophthalmologist informed.", "GCA corticosteroid doses: see the CRAO topic."]
 }
},
"u-hematome-retrobulbaire": {
 sources: [
  "EyeWiki (AAO): Retrobulbar Hemorrhage (accessed Dec 13, 2026)",
  "Merck Manual (MSD): How To Do Lateral Canthotomy (revised 2025)",
  "Lateral canthotomy and cantholysis: a simple, vision-saving procedure, CJEM 2002;4(1):49-52"
 ],
 title: "Retrobulbar hemorrhage",
 oneLiner: "Tense proptosis, an RAPD and a very high IOP after trauma or surgery: canthotomy and cantholysis without waiting for imaging.",
 definition: "Blood collects behind the eye, in an orbit closed by bone and the lids. The pressure crushes the optic nerve: decompress within 2 hours.",
 anatomy: { text: "The orbit is a bony cone open only at the front, where the canthal tendons attach the lids to the rim. Its volume cannot grow: a few millilitres of blood are enough to push the eye forward until the lids hold it back, then the pressure rises." },
 compare: {
  title: "From above: normal orbit or hemorrhage?",
  normal: { caption: "Globe in place, slack nerve" },
  patho: { caption: "Blood behind the eye, globe pushed forward", reveal: ["Blood (red) behind the eye: the bony box is full.", "Globe pushed forward against tense lids, optic nerve stretched.", "Tense proptosis with an RAPD or raised IOP: canthotomy and cantholysis, without waiting for CT."] }
 },
 causal: {
  title: "A closed box filling up",
  steps: [
   { label: "Bleeding behind the eye", detail: "Trauma, lid, orbital or sinus surgery, retrobulbar injection; an anticoagulant makes it worse.", kind: "cause" },
   { label: "The box cannot expand", detail: "Bone behind and on the sides, lids held by the canthal tendons in front: the pressure rises.", kind: "mecanisme" },
   { label: "The eye is pushed forward", detail: "Tense proptosis, hard lids that are hard to open, resistance to retropulsion.", kind: "signe" },
   { label: "The optic nerve suffers", detail: "Very high IOP, RAPD, limited eye movements, falling vision.", kind: "lesion" },
   { label: "Permanent vision loss", detail: "The nerve and retina tolerate this pressure only briefly: act within 2 hours.", kind: "complication" }
  ],
  levers: [
   { at: 1, label: "Canthotomy and cantholysis", detail: "Cut the lateral canthus, then the inferior crus of the lateral canthal tendon: the lid lets go and the orbit decompresses." },
   { at: 3, label: "Do not wait for imaging", detail: "The diagnosis is clinical; CT comes after decompression." },
   { at: 4, label: "Acetazolamide as an adjunct", detail: "Can lower IOP, but must never delay the procedure." }
  ]
 },
 risk: [
  "Facial or orbital trauma",
  "Lid, orbital or sinus surgery; retrobulbar injection",
  "Anticoagulant or antiplatelet drug, bleeding disorder",
  "Coughing, vomiting or straining after surgery"
 ],
 presentation: [
  "Severe pain behind the eye, nausea",
  "Proptosis, tense bruised lids that are hard to open",
  "Falling vision, double vision, limited eye movements",
  "Subconjunctival hemorrhage, chemosis"
 ],
 exam: {
  signs: [
   { sign: "Tense proptosis, resistance to retropulsion", why: "The orbit is full: the eye can no longer move back." },
   { sign: "RAPD", why: "The optic nerve is suffering: a sign of absolute urgency." },
   { sign: "Reduced acuity", why: "Vision loss in progress; record acuity before and after the procedure." },
   { sign: "Very high IOP", why: "Reflects the pressure in the orbit; above 40 mmHg with proptosis: canthotomy. Do not measure it if the globe may be open." },
   { sign: "Limited eye movements", why: "Herald optic nerve damage, even with a normal IOP." }
  ],
  tests: [
   { test: "Acuity, pupils, IOP", when: "Any orbital trauma with proptosis", read: "Vision loss, RAPD or raised IOP with proptosis: immediate decompression." },
   { test: "Orbital CT", when: "After decompression, or if in doubt with intact vision", read: "A collection behind the eye, globe stretched backward, associated fracture." }
  ]
 },
 ddx: [
  { dx: "Open globe", clue: "Peaked pupil, Seidel, 360° chemosis: canthotomy contraindicated; shield and ophthalmologist." },
  { dx: "Orbital fracture", clue: "Enophthalmos rather than proptosis, diplopia on upgaze, numb cheek." },
  { dx: "Orbital cellulitis", clue: "Fever, sinusitis, onset over days rather than minutes (oculoplastics module)." },
  { dx: "Lid hematoma alone", clue: "Swollen lids but a soft orbit, normal vision and pupils." }
 ],
 redFlags: [
  "Tense proptosis after trauma or surgery: retrobulbar hemorrhage",
  "Vision loss, RAPD or IOP > 40 mmHg with proptosis: canthotomy without waiting for imaging",
  "On an anticoagulant: bleeding more frequent and more abundant"
 ],
 cat: {
  vignette: "A 78-year-old man on apixaban fell on his face: left eye proptotic and hard, tense lids, vision 6/60, left RAPD.",
  algo: [
   { q: "Tense proptosis after trauma or surgery?", yes: "", yesGo: 1, no: "Another cause: fracture, cellulitis, open globe (dedicated topics)." },
   { q: "Possible open globe?", yes: { t: "No canthotomy: rigid shield, ophthalmologist immediately.", urgent: true }, no: "", noGo: 2 },
   { q: "Vision loss, RAPD or IOP > 40 mmHg?", yes: { t: "Canthotomy and cantholysis now, before the CT.", urgent: true }, yesGo: 3, no: { t: "CT and ophthalmologist immediately; re-examine often.", urgent: true } },
   { q: "Vision and IOP better after the procedure?", yes: "Orbital CT; monitor vision and pupils.", no: { t: "Check the inferior cantholysis, then cut the superior crus.", urgent: true } }
  ],
  phases: [
   { phase: "medical", items: ["Possible adjunct: IV acetazolamide 500 mg or IV mannitol, antiemetic, cough suppressant; never instead of the procedure", "Anticoagulant: management discussed with the team according to its indication"] },
   { phase: "chirurgie", items: ["Lateral canthotomy and inferior cantholysis at the bedside, under local anesthesia: the sight-saving step", "Evacuation of the hematoma in the OR if the pressure stays high"] },
   { phase: "suivi", items: ["Repeat acuity, pupils and IOP; the canthal wound is repaired later, usually without difficulty"] }
  ],
  local: "In Quebec, the procedure is done by a trained emergency physician or the on-call ophthalmologist. If vision is falling, decompress before any transfer: the useful window is counted in hours."
 },
 treatments: [
  { name: "Lateral canthotomy and inferior cantholysis", how: "Local anesthetic with adrenaline, clamp the canthus for 20 seconds to 2 minutes, a 1 to 2 cm incision, then cut the inferior crus of the lateral canthal tendon.", why: "Vision loss, RAPD, raised IOP or tense proptosis after trauma or surgery.", pros: "At the bedside, in minutes; drops the orbital pressure.", cons: "Invasive; contraindicated if the globe may be open.", cx: "Bleeding, infection, injury to the lacrimal gland or lateral rectus, lid malposition." },
  { name: "Medical adjunct", how: "IV acetazolamide 500 mg; sometimes an IV corticosteroid.", why: "Lower the IOP alongside the procedure.", pros: "Simple.", cons: "Never replaces decompression.", cx: "Depends on the drug." },
  { name: "Surgical evacuation", how: "Drainage of the hematoma or decompression in the OR.", why: "Pressure that stays high after cantholysis.", pros: "Treats the cause.", cons: "Operating room, delay.", cx: "Depends on the procedure." }
 ],
 pearls: [
  { q: "Why not wait for the CT?", a: "The diagnosis is clinical and the optic nerve suffers within hours: act within 2 hours. CT comes after decompression." },
  { q: "What exactly do you cut?", a: "The lateral canthus over 1 to 2 cm, then the inferior crus of the lateral canthal tendon, aiming down toward the rim. The lower lid must become free; if not, the cantholysis is incomplete." },
  { q: "When is canthotomy contraindicated?", a: "When the globe may be open (irregular pupil, hyphema, herniated iris, Seidel): the contraindication is absolute. Rigid shield and ophthalmologist immediately." }
 ],
 treatment: {
  first: [
   "**You**: acuity, pupils, IOP; if vision loss, RAPD or IOP > 40 mmHg with proptosis, canthotomy and inferior cantholysis now, then CT.",
   "**Ophthalmologist**: completes the decompression, evacuates the hematoma in the OR if needed."
  ],
  refer: "Refer to ophthalmology: immediately, calling while decompression is being prepared; do not wait for imaging or transfer if vision is falling.",
  pitfall: [
   "**Waiting for the CT** before canthotomy: the optic nerve is lost while waiting.",
   "**Canthotomy on an open globe**: absolute contraindication; look first for an irregular pupil, hyphema, Seidel."
  ],
  qc: ["Decompress before any transfer if vision is falling.", "On an anticoagulant: management discussed with the team, after the procedure."]
 }
},
"u-fracture-orbite": {
 title: "Orbital floor fracture",
 sources: [
  "CMAJ, “Orbital floor fracture” (Five things to know), 2021;193(8):E289 (accessed 19 Dec 2026)",
  "EyeWiki (AAO): Orbital Floor Fracture (accessed 13 Dec 2026)",
  "EyeWiki (AAO): White-Eyed Blow Out Fracture (accessed 13 Dec 2026)"
 ],
 oneLiner: "Diplopia on upgaze, numb cheek: CT, no nose blowing; a child with a white eye who vomits: trapdoor, urgent surgery.",
 definition: "A blow to the eye raises the pressure in the orbit and breaks its floor into the maxillary sinus. In a child, the bone snaps shut like a trapdoor on the muscle: a surgical emergency.",
 anatomy: { text: "The orbital floor is the roof of the maxillary sinus: a very thin bone crossed by the infraorbital nerve (V2), which gives sensation to the cheek and upper lip. The inferior rectus lies just above it. In children, the bone is pliable: it bends and springs back." },
 compare: {
  title: "Coronal section: normal floor or fracture?",
  normal: { caption: "Intact floor, inferior rectus above it" },
  patho: { caption: "Floor pushed down into the sinus", reveal: ["The floor is broken and pushed down into the maxillary sinus.", "Fat and the inferior rectus drop into the fracture: the eye no longer looks up.", "The infraorbital nerve (yellow dot) runs in the floor: numb cheek."] }
 },
 causal: {
  title: "From the blow to the trapdoor",
  steps: [
   { label: "Direct blow to the eye", detail: "Ball, fist, elbow, knee: the pressure in the orbit rises suddenly.", kind: "cause" },
   { label: "The floor gives way", detail: "The thinnest bone breaks into the maxillary sinus; fat and muscle can slip into it.", kind: "mecanisme" },
   { label: "Muscle caught, nerve injured", detail: "Diplopia on upgaze, numb cheek and upper lip (V2), air in the orbit.", kind: "signe" },
   { label: "Child: the trapdoor closes", detail: "The pliable bone springs back and pinches the inferior rectus: few external signs, white eye.", kind: "lesion" },
   { label: "Pinched muscle, vagal reflex", detail: "Nausea, vomiting, bradycardia (oculocardiac reflex); the muscle suffers if it stays pinched.", kind: "complication" }
  ],
  levers: [
   { at: 2, label: "No nose blowing", detail: "For 4 to 6 weeks: sinus air would pass into the orbit." },
   { at: 4, label: "Urgent surgery", detail: "Trapdoor with an entrapped muscle: release it ideally within 24 to 48 h, earlier the younger the child." },
   { at: 1, label: "Delayed surgery", detail: "Adult without entrapment: wait at least 14 days; operate if disabling diplopia persists." }
  ]
 },
 risk: [
  "Ball or contact sports, punch, fall",
  "Child or teenager: trapdoor fracture",
  "Road accident, assault"
 ],
 presentation: [
  "Double vision looking up or down",
  "Numb cheek, side of the nose and upper lip",
  "Swollen lids that crackle after nose blowing (air)",
  "Sunken eye (enophthalmos), often a few days later",
  "Child: white eye, nausea, vomiting, pain on eye movement"
 ],
 exam: {
  signs: [
   { sign: "Limited elevation, diplopia on upgaze", why: "Inferior rectus or fat caught in the fracture." },
   { sign: "Cheek hypoesthesia (V2)", why: "The infraorbital nerve runs in the floor." },
   { sign: "Lid or orbital emphysema", why: "Sinus air passes through the fracture." },
   { sign: "Enophthalmos", why: "Orbital contents escape into the sinus; often delayed." },
   { sign: "Nausea, bradycardia on eye movement", why: "Oculocardiac reflex: entrapped muscle, especially in children." }
  ],
  tests: [
   { test: "Full eye examination", when: "Every orbital fracture", read: "Rule out first an open globe, hyphema, detachment, retrobulbar hemorrhage." },
   { test: "Thin-slice orbital CT with coronal reconstructions", when: "Diplopia, hypoesthesia, enophthalmos or a major blow", read: "Fracture, herniated fat or muscle; a trapdoor can look almost normal." }
  ]
 },
 ddx: [
  { dx: "Swelling without fracture", clue: "Movements limited by swelling, no hypoesthesia; better within days." },
  { dx: "Retrobulbar hemorrhage", clue: "Tense proptosis rather than enophthalmos, raised IOP, RAPD." },
  { dx: "Open globe", clue: "Peaked pupil, Seidel: takes priority over the fracture." },
  { dx: "Ocular motor nerve palsy", clue: "Diplopia without a fracture, often after head trauma (neuro module)." }
 ],
 redFlags: [
  "Possible ruptured globe, or acuity of 6/12 (20/40) or worse: urgent referral",
  "Binocular diplopia when the lid is lifted by hand (upgaze), with edema: urgent referral",
  "Entrapped muscle (elevation impossible, pain) or a child with a white eye, nausea, bradycardia: urgent surgery"
 ],
 cat: {
  vignette: "A 12-year-old boy kneed in the face at soccer: white right eye that no longer looks up, nausea, pulse 48.",
  algo: [
   { q: "Possible open globe, RAPD or tense proptosis?", yes: { t: "Open globe or retrobulbar hemorrhage: dedicated topics, immediately.", urgent: true }, no: "", noGo: 1 },
   { q: "Child, white eye, nausea or bradycardia?", yes: { t: "Trapdoor: CT, orbital surgeon immediately.", urgent: true }, no: "", noGo: 2 },
   { q: "Acuity 6/12 or worse, lid-up diplopia, or entrapment?", yes: { t: "Urgent ophthalmology referral, immediately.", urgent: true }, no: "", noGo: 3 },
   { q: "Fracture without these criteria?", yes: "CT, no nose blowing, outpatient ophthalmology in 1 to 2 weeks.", no: "Contusion: full eye exam, return advice." }
  ],
  phases: [
   { phase: "observation", items: ["No nose blowing; avoid forceful sneezing, straining, swimming and diving for 4 to 6 weeks"] },
   { phase: "medical", items: ["Swelling that prevents opening the eye: prednisone 1 mg/kg for 7 days, tapered over 4 days, with cephalexin or clindamycin (Gram-positive cover)"] },
   { phase: "chirurgie", items: ["Trapdoor or severe entrapment: release the muscle ideally within 24 to 48 h", "Adult without entrapment: wait at least 14 days; operate if disabling diplopia persists after 2 to 3 weeks or if enophthalmos is troublesome; decision by 3 to 4 weeks"] },
   { phase: "suivi", items: ["Outpatient ophthalmology in 1 to 2 weeks: diplopia, enophthalmos, cheek sensation"] }
  ],
  local: "In Quebec, depending on the center, orbital fractures are repaired by ophthalmology (oculoplastics), plastic surgery or maxillofacial surgery. A child with a trapdoor is transferred without delay to a pediatric center."
 },
 treatments: [
  { name: "Sinus precautions", how: "No nose blowing; avoid forceful sneezing, straining, swimming and diving for 4 to 6 weeks.", why: "Every floor fracture, which opens the orbit onto the sinus.", pros: "Prevents emphysema and orbital infection.", cons: "Restrictive.", cx: "Orbital emphysema." },
  { name: "Urgent release (trapdoor)", how: "Surgery: free the pinched muscle and repair the floor.", why: "Child with a trapdoor, severe entrapment, oculocardiac reflex.", pros: "Prevents muscle fibrosis and permanent diplopia.", cons: "General anesthesia without waiting.", cx: "Residual diplopia, hypoesthesia." },
  { name: "Delayed repair (adult)", how: "Floor implant after at least 2 weeks.", why: "Disabling diplopia still present 2 to 3 weeks after the injury.", pros: "Lets the swelling settle; diplopia often improves on its own.", cons: "Unnecessary for many.", cx: "Infection, implant displacement, rarely vision loss." }
 ],
 pearls: [
  { q: "A child after a blow to the eye: white eye, vomiting, CT almost normal. Do you reassure?", a: "No. In a trapdoor fracture the bone springs back and the CT can look normal: entrapment is a clinical diagnosis. Limited elevation, nausea, bradycardia: urgent surgery." },
  { q: "Why is the cheek numb?", a: "The infraorbital nerve (V2) runs in the orbital floor: the fracture stretches or compresses it. It supplies the cheek, the side of the nose and the upper lip." },
  { q: "Why forbid nose blowing?", a: "The fracture opens the orbit onto the sinus: blowing pushes air and germs into it; the lids swell and crackle, and the orbit can become infected." }
 ],
 treatment: {
  first: [
   "**You**: acuity, pupils, eye movements, cheek sensation; rule out an open globe and retrobulbar hemorrhage; thin-slice orbital CT.",
   "**Orbital surgeon**: releases a trapdoor without waiting; otherwise decides after about 2 weeks."
  ],
  refer: "Refer: immediately if a ruptured globe is possible, acuity is 6/12 (20/40) or worse, there is binocular diplopia with the lid lifted and edema, entrapment, or a child's trapdoor; otherwise outpatient in 1 to 2 weeks.",
  pitfall: [
   "**Trusting the white eye and an almost normal CT** in a child: the trapdoor goes unnoticed and the muscle suffers.",
   "**Nose blowing** in the weeks that follow: sinus air passes into the orbit."
  ],
  qc: ["Depending on the center: ophthalmology (oculoplastics), plastic or maxillofacial surgery.", "Child with a trapdoor: transfer without delay to a pediatric center."]
 }
},
"u-hyphema": {
 sources: [
  "EyeWiki (AAO): Hyphema (accessed Dec 13, 2026)",
  "AAO YO Info: 5 pearls for managing hyphema (Schmuter, Armstrong, Justin, 2024)"
 ],
 title: "Traumatic hyphema",
 oneLiner: "Blood in the anterior chamber after a blow: rule out an open globe, IOP, sickle cell, head up; ophthalmologist immediately.",
 definition: "A blow to the eye tears a vessel of the iris or angle: blood settles at the bottom of the anterior chamber. The dangers: rebleeding in the first days and a rising IOP.",
 anatomy: { text: "The anterior chamber, between the cornea and the iris, holds the aqueous humor, which drains through the trabecular meshwork in the angle. A blow suddenly stretches the iris and angle: a small vessel tears, and red cells can clog the meshwork." },
 causal: {
  title: "From the blow to a clogged meshwork",
  steps: [
   { label: "Blow to the eye", detail: "Ball, hockey puck, fist, elastic cord: the globe is squashed from front to back.", kind: "cause" },
   { label: "A vessel tears", detail: "A tear of the iris or ciliary body in the angle; blood falls to the bottom of the chamber.", kind: "lesion" },
   { label: "Blood blocks the outflow", detail: "Red cells and clot clog the meshwork: the IOP rises.", kind: "mecanisme" },
   { label: "Rebleeding", detail: "Mostly within the first 5 days, often worse than the first bleed.", kind: "complication" },
   { label: "Stained cornea, damaged nerve", detail: "A lasting high IOP stains the cornea with blood and damages the optic nerve, faster in sickle cell disease.", kind: "complication" }
  ],
  levers: [
   { at: 3, label: "Head up, shield, rest", detail: "Blood settles low, away from the visual axis; no aspirin or NSAIDs, which promote rebleeding." },
   { at: 2, label: "Lower the IOP", detail: "Topical beta-blocker first; in sickle cell, no carbonic anhydrase inhibitor and no hyperosmotic agent." },
   { at: 4, label: "Anterior chamber washout", detail: "Uncontrolled IOP, a total hyphema that persists, a cornea starting to stain: surgery." }
  ]
 },
 risk: [
  "Ball and stick sports (hockey, squash, baseball), elastic cords, projectile toys",
  "Sickle cell disease or trait",
  "Anticoagulant, antiplatelet drug, aspirin"
 ],
 presentation: [
  "Blurred vision after a blow, sometimes markedly reduced",
  "Blood layered at the bottom of the chamber; sometimes only suspended (microhyphema)",
  "Pain, photophobia; nausea if the IOP rises"
 ],
 exam: {
  signs: [
   { sign: "Blood level in the chamber (grade I to IV)", why: "Under a third, a third to a half, over a half, total: guides follow-up." },
   { sign: "IOP", why: "Can rise over hours or days; measure it unless an open globe is possible." },
   { sign: "Signs of an open globe", why: "Peaked pupil, Seidel, 360° chemosis: they come first (Open globe topic)." },
   { sign: "Dark total hyphema", why: "A clot that blocks aqueous flow: very high IOP, cornea at risk." }
  ],
  tests: [
   { test: "Sickle cell screening", when: "At-risk patient (African or Caribbean origin) with unknown status", read: "Positive: lower IOP thresholds, no carbonic anhydrase inhibitor or hyperosmotic agent." },
   { test: "Orbital CT", when: "Violent blow, possible open globe or fracture", read: "Foreign body, fracture, globe contour." },
   { test: "Gonioscopy, later", when: "After resorption, by the ophthalmologist", read: "Angle recession: risk of glaucoma years later." }
  ]
 },
 ddx: [
  { dx: "Open globe", clue: "Peaked pupil, Seidel, 360° chemosis: shield, no IOP." },
  { dx: "Spontaneous hyphema", clue: "No trauma: new vessels (diabetes, vein occlusion), lens implant, anticoagulant; look for the cause." },
  { dx: "Hypopyon", clue: "A white-yellow level of pus, not blood: endophthalmitis, keratitis, uveitis (dedicated topics, including Acute anterior uveitis)." }
 ],
 redFlags: [
  "Peaked pupil or positive Seidel: treat as an open globe first",
  "Raised IOP, total or dark hyphema: ophthalmologist immediately",
  "Sickle cell disease or trait: lower IOP thresholds, no carbonic anhydrase inhibitor"
 ],
 cat: {
  vignette: "A 14-year-old boy hit in the right eye by a hockey puck: blurred vision, blood level in the lower third of the chamber.",
  algo: [
   { q: "Peaked pupil, Seidel or 360° chemosis?", yes: { t: "Open globe: shield, no IOP, ophthalmologist immediately.", urgent: true }, no: "", noGo: 1 },
   { q: "Sickle cell disease or trait?", yes: { t: "No CAI or hyperosmotic agent; lower IOP thresholds.", urgent: true }, yesGo: 2, no: "", noGo: 2 },
   { q: "Raised IOP or total hyphema?", yes: { t: "Topical beta-blocker, ophthalmologist immediately.", urgent: true }, yesGo: 3, no: "Head up, shield, rest; ophthalmologist immediately.", noGo: 3 },
   { q: "New bleeding in the following days?", yes: { t: "Review immediately: IOP, possible washout.", urgent: true }, no: "Close reviews over the first 5 days." }
  ],
  phases: [
   { phase: "observation", items: ["Head raised 45° or more, rigid shield, relative rest; analgesia without aspirin or NSAIDs"] },
   { phase: "medical", items: ["Cycloplegic (atropine 1%) and topical corticosteroid (prednisolone acetate 1%) as the ophthalmologist decides", "Raised IOP: topical beta-blocker first; sickle cell: avoid CAIs, hyperosmotics and apraclonidine"] },
   { phase: "chirurgie", items: ["Chamber washout if IOP is uncontrolled (≥ 50 mmHg for over 5 days; > 25 mmHg for over 24 h in sickle cell), a total hyphema persists or the cornea starts to stain"] },
   { phase: "suivi", items: ["Close reviews over the first 5 days (rebleeding); long term, cataract, angle recession, glaucoma"] }
  ],
  local: "In Quebec, a traumatic hyphema is seen without delay by the on-call ophthalmologist; most patients are then followed as outpatients with close visits."
 },
 treatments: [
  { name: "General measures", how: "Head raised 45° or more, rigid shield, relative rest, acetaminophen rather than aspirin or NSAIDs.", why: "Every traumatic hyphema.", pros: "Blood settles away from the axis; less rebleeding.", cons: "Restrictive for a few days.", cx: "None." },
  { name: "Topical treatment", how: "Cycloplegic (spasm, photophobia) and corticosteroid as the ophthalmologist decides; beta-blocker if the IOP rises.", why: "Inflammation, raised IOP.", pros: "Simple, outpatient.", cons: "Needs close follow-up.", cx: "Depends on the drug." },
  { name: "Anterior chamber washout", how: "Removal of the blood in the OR.", why: "Uncontrolled IOP, a persistent total hyphema, a cornea starting to stain.", pros: "Protects the optic nerve and cornea.", cons: "Rarely needed; surgical risk.", cx: "Rebleeding, lens injury." }
 ],
 pearls: [
  { q: "Why ask whether the patient has sickle cell disease or trait?", a: "Sickled red cells clog the meshwork more easily and the optic nerve tolerates IOP less well. Avoid carbonic anhydrase inhibitors and hyperosmotic agents, and operate earlier (IOP > 25 mmHg for over 24 h)." },
  { q: "When does rebleeding happen?", a: "Mostly within the first 5 days, and it is often worse than the first bleed: hence the rest and the close reviews." },
  { q: "Why no aspirin or NSAIDs for the pain?", a: "They raise the risk of rebleeding. Give acetaminophen." }
 ],
 treatment: {
  first: [
   "**You**: acuity, rule out an open globe, IOP, sickle cell; head up, shield, analgesia without aspirin or NSAIDs.",
   "**Ophthalmologist**: grade, IOP, cycloplegic and corticosteroid; close reviews over the first 5 days."
  ],
  refer: "Refer to ophthalmology: immediately for any traumatic hyphema; rebleeding and IOP are watched closely over the first 5 days.",
  pitfall: [
   "**Carbonic anhydrase inhibitor** (acetazolamide, dorzolamide) in sickle cell disease or trait: it promotes sickling in the eye.",
   "**Aspirin or NSAIDs** for the pain: they promote rebleeding."
  ],
  qc: ["On-call ophthalmologist without delay; follow-up often as an outpatient.", "Sport: eye protection (visor or cage in hockey)."]
 }
},
"u-corps-etranger": {
 title: "Corneal foreign body",
 sources: [
  "CMAJ, “Clinical evaluation of corneal foreign bodies includes lid eversion and fluorescein staining” (Five things to know), 2022;194(11):E419 (accessed 19 Dec 2026)",
  "EyeWiki (AAO): Removal of Corneal Foreign Bodies (accessed 16 Dec 2026)",
  "Merck Manual, Canadian edition: Corneal Abrasions and Corneal Foreign Bodies (accessed 16 Dec 2026)"
 ],
 oneLiner: "Gritty feeling after grinding: evert the lid, remove with a needle at the slit lamp; high-speed projectile: CT, possible open globe.",
 definition: "A particle of metal, glass or plant matter lodges in the surface of the cornea or under the lid. Usually benign once removed, it sometimes hides a penetrating wound or a foreign body inside the eye.",
 anatomy: { text: "The epithelium, on the surface of the cornea, repairs in 1 to 3 days; the stroma beneath heals slowly and can keep an opacity. An iron fragment oxidizes within hours and leaves a rust ring in the superficial stroma. A particle left under the upper lid scratches the cornea with every blink." },
 compare: {
  title: "Fluorescein under cobalt blue: normal or a hidden foreign body?",
  normal: { caption: "No fluorescein uptake" },
  patho: { caption: "Vertical green scratches", reveal: ["Fine vertical scratches that take up fluorescein: a particle under the upper lid scratches the cornea with every blink.", "Evert the upper lid and sweep the fornix with a moist cotton bud.", "Scratches still present after removal: review in 1 to 2 days."] }
 },
 causal: {
  title: "From a flying fragment to an injured cornea",
  steps: [
   { label: "A flying particle", detail: "Grinding, welding, cutting or hammering metal, wind, a branch; usually without safety glasses.", kind: "cause" },
   { label: "Lodged in the cornea", detail: "It embeds in the epithelium or superficial stroma; under the lid, it scratches the cornea with every blink.", kind: "mecanisme" },
   { label: "Grit, tears, photophobia", detail: "Pain on blinking, red eye; fluorescein uptake around the particle.", kind: "signe" },
   { label: "Rust ring", detail: "An iron fragment oxidizes within hours: a brown halo that irritates and delays healing.", kind: "lesion" },
   { label: "Infection, scar, open globe", detail: "Infected ulcer (plant matter, contact lenses), an opacity in the visual axis; high-speed projectile: a hidden penetrating wound.", kind: "complication" }
  ],
  levers: [
   { at: 0, label: "Safety glasses", detail: "CSA-certified for grinding, welding or cutting: they prevent most of these injuries." },
   { at: 1, label: "Removal at the slit lamp", detail: "Anesthetic drop, moist cotton bud or a 25 or 27 G needle held sideways; evert the upper lid." },
   { at: 4, label: "Topical antibiotic", detail: "Until the epithelium heals; contact lens wearer: antipseudomonal cover." }
  ]
 },
 risk: [
  "Grinding, welding, cutting or hammering metal without glasses",
  "Gardening, branches, soil work (plant matter: risk of fungal infection)",
  "Contact lens wear",
  "Drilling overhead, wind, sand"
 ],
 presentation: [
  "Gritty feeling, pain on blinking",
  "Tearing, photophobia, red eye",
  "A brown or black dot on the cornea, sometimes with a rust halo",
  "Vertical scratches on fluorescein: a particle under the upper lid"
 ],
 exam: {
  signs: [
   { sign: "History and acuity of each eye", why: "Type and speed of the projectile, delay, lenses; a marked drop calls for a search for axis involvement or a wound." },
   { sign: "Eversion of the upper lid", why: "A particle under the lid causes vertical scratches; without eversion, it is missed." },
   { sign: "Particle and rust ring at the slit lamp", why: "Depth, position relative to the visual axis; the rust ring is removed too." },
   { sign: "Seidel, pupil, anterior chamber", why: "A stream of fluorescein, an irregular pupil, a flat chamber: open globe, remove nothing." },
   { sign: "White infiltrate around the particle", why: "Early infection: culture and ophthalmologist, especially with plant matter or contact lenses." }
  ],
  tests: [
   { test: "Fluorescein under cobalt blue", when: "Every eye with a foreign body sensation", read: "Uptake around the particle; vertical scratches = a particle under the lid; a green stream = positive Seidel." },
   { test: "Thin-slice orbital CT", when: "High-speed projectile (hammer on metal, grinder), Seidel or irregular pupil", read: "Foreign body inside the eye; never MRI while metal is possible." },
   { test: "Wood lamp", when: "No slit lamp", read: "52% sensitivity for fluorescein uptake: a negative exam does not reassure; re-examine if symptoms last 24 h." }
  ]
 },
 ddx: [
  { dx: "Corneal abrasion", clue: "An epithelial defect without a particle; fingernail, branch, contact lens (Erosion topic)." },
  { dx: "Intraocular foreign body", clue: "Hammer on metal, grinder: a tiny entry wound, sometimes little pain; CT." },
  { dx: "Ultraviolet keratitis", clue: "Both eyes, a few hours after welding: fine punctate keratitis, no particle." },
  { dx: "Infectious keratitis", clue: "White infiltrate, chamber reaction, contact lens wearer: Bacterial keratitis topic." }
 ],
 redFlags: [
  "Hammer on metal or grinder: foreign body inside the eye until proven otherwise, CT",
  "Positive Seidel or irregular pupil: open globe, remove nothing",
  "Infiltrate, ulcer, hyphema, hypopyon or a clear drop in acuity: ophthalmologist"
 ],
 cat: {
  vignette: "A 45-year-old man, grinding without glasses: grit in the right eye since yesterday. Brown dot at 4 o’clock, rust halo, Seidel negative.",
  algo: [
   { q: "Hammer on metal, Seidel or irregular pupil?", yes: { t: "Possible open globe: shield, CT, ophthalmologist immediately.", urgent: true }, no: "", noGo: 1 },
   { q: "Particle visible at the slit lamp?", yes: "", yesGo: 2, no: "", noGo: 3 },
   { q: "Superficial, off-axis, no infiltrate?", yes: "Remove: moist cotton bud or needle; topical antibiotic.", no: { t: "Central, deep or infiltrate: ophthalmologist within 24 h.", urgent: true } },
   { q: "Vertical scratches on fluorescein?", yes: "Evert the upper lid, sweep the fornix.", no: "Abrasion alone: Erosion topic." }
  ],
  phases: [
   { phase: "medical", items: ["After removal: broad-spectrum topical antibiotic (erythromycin or bacitracin-polymyxin B ointment); contact lenses: a fluoroquinolone (antipseudomonal)", "Oral analgesic; tetanus if indicated; no topical NSAID, steroid, cycloplegic or patch: no proven benefit"] },
   { phase: "chirurgie", items: ["Rust ring: needle or a small low-speed burr, often by the ophthalmologist", "Deep particle or penetrating wound: removal in the OR"] },
   { phase: "suivi", items: ["Review at 24 h; refer if symptoms persist or worsen (sooner if the pain increases)", "No contact lenses until healed; safety glasses at work"] }
  ],
  local: "In Quebec, a superficial particle is often removed in the emergency department by a physician trained at the slit lamp; otherwise, the on-call ophthalmologist sees it within 24 h. Work injury: CNESST forms."
 },
 treatments: [
  { name: "Removal at the slit lamp", how: "Anesthetic drop; a moist cotton bud for a loose particle, a 25 or 27 G needle held sideways, never head-on, for an embedded one.", why: "Superficial particle, once an open globe is ruled out.", pros: "Quick; immediate relief.", cons: "Needs a slit lamp and a trained hand.", cx: "Perforation if the needle comes head-on; scar." },
  { name: "Rust ring removal", how: "Needle or a small low-speed rotary burr.", why: "A rust halo after an iron fragment.", pros: "Relieves and speeds healing.", cons: "Sometimes in two stages; often done by the ophthalmologist.", cx: "A larger epithelial defect, a scar in the axis." },
  { name: "Topical antibiotic", how: "Erythromycin or bacitracin-polymyxin B ointment until healed; contact lenses: a fluoroquinolone.", why: "Epithelial defect after removal.", pros: "May prevent superinfection; simple, cheap.", cons: "Must cover Pseudomonas in a contact lens wearer.", cx: "Contact allergy." }
 ],
 pearls: [
  { q: "Why evert the upper lid?", a: "A particle stuck under the lid scratches the cornea with every blink: fine vertical scratches on fluorescein. Without eversion, it is missed and the pain persists." },
  { q: "He was hammering metal, felt a small impact and has little pain. Do you remove what you see?", a: "Not before ruling out a foreign body inside the eye: a very fast fragment enters through a tiny wound. Seidel, pupil, orbital CT; never MRI." },
  { q: "Why hold the needle sideways?", a: "Approached head-on, it can perforate the cornea if the patient moves. From the side, the bevel lifts the particle; the patient fixes on a target with the head supported." }
 ],
 mnemonic: { title: "Foreign body: “Evert, Seidel, Scan”", text: "**Evert** the lid, look for a **Seidel**, **scan** (CT) if the projectile was fast." },
 treatment: {
  first: [
   "**You**: acuity, lid eversion, fluorescein, Seidel; high-speed projectile: shield and CT. Superficial off-axis particle: removal at the slit lamp if you are trained, then a topical antibiotic.",
   "**Ophthalmologist**: central or deep particle, rust ring, infiltrate; removal in the OR if there is a penetrating wound."
  ],
  refer: "Refer to ophthalmology: within 24 h if the particle is central, deep, with rust, infiltrate or ulcer, if you cannot remove it or if symptoms persist at 24 h; immediately if an open globe or an intraocular foreign body is possible, without removing the object.",
  pitfall: [
   "**Take-home anesthetic drops**: they hide keratitis and stop the epithelium from healing.",
   "**MRI**, or removal straight away, after hammering metal: look first for a foreign body inside the eye (CT)."
  ],
  qc: ["Work injury: CNESST forms.", "CSA-certified safety glasses for grinding, welding or cutting."]
 }
},
"u-plaie-paupiere": {
 title: "Eyelid laceration: lid margin and canaliculus",
 oneLiner: "Eyelid wound: examine the eye first; lid margin, canaliculus or fat involved: ophthalmologist within 24 h.",
 definition: "A lid wound looks trivial but can hide an injured globe. Lid margin or canaliculus involved: precise repair, or a notch and tearing remain.",
 anatomy: { text: "The lid margin carries the lashes in front and a gray line in the middle: that line is the landmark for the suture. The canaliculus runs in the lid, medial to the punctum, and drains tears toward the sac. The orbital septum holds back the fat: visible fat means a breached septum." },
 compare: {
  title: "Lid margin: intact or cut?",
  normal: { figure: { type: "oculo", view: "lid-normal" }, caption: "Lashes and orifices aligned" },
  patho: { figure: { type: "oculo", view: "lid-lac" }, caption: "Lid margin laceration: notch",
   reveal: ["The lid margin is interrupted: lashes and orifices are missing at the wound.", "If the gray line is not realigned, a permanent notch remains.", "Wound medial to the punctum: think of the canaliculus."] }
 },
 causal: {
  title: "From a cut to a notch or tearing",
  steps: [
   { label: "Blow, glass or bite", detail: "Fist, windshield, glass shard, dog bite: the lid is cut or torn.", kind: "cause" },
   { label: "Lid margin interrupted", detail: "Lashes and orifices are missing at the wound; badly realigned, it leaves a notch.", kind: "lesion" },
   { label: "Canaliculus cut", detail: "Wound medial to the punctum, mostly in the lower lid: tear drainage is severed.", kind: "lesion" },
   { label: "Fat or ptosis", detail: "Visible fat: breached septum; a lid that will not open: levator involved.", kind: "signe" },
   { label: "Injured globe behind", detail: "An apparently trivial wound can hide an open globe or a foreign body.", kind: "complication" }
  ],
  levers: [
   { at: 4, label: "Examine the eye first", detail: "Acuity, pupil, slit lamp; shield and CT if an open globe is possible." },
   { at: 2, label: "Look for the canaliculus", detail: "Wound medial to the punctum or displaced punctum: the ophthalmologist probes, then repairs over a stent." },
   { at: 1, label: "Layered repair", detail: "Gray line of the lid margin first, then tarsus and skin; ideally within 24 h." }
  ]
 },
 risk: ["Road crash, windshield or glass breakage", "Fight, punch or ring", "Bite, especially from a dog", "Fall onto an object, contact sport, nail or fish hook"],
 presentation: ["Eyelid wound, often with bruising and swelling", "Interrupted lid margin, missing lashes, notch", "Tearing from the first day: canaliculus", "Yellow fat in the wound or a lid that opens poorly: deep wound"],
 exam: {
  signs: [
   { sign: "Acuity, pupils, slit lamp", why: "A lid wound can hide an injury to the globe: examine the eye before suturing." },
   { sign: "Lid margin: continuity, gray line", why: "Any break in the lid margin is repaired by the ophthalmologist." },
   { sign: "Displaced punctum, wound medial to the punctum", why: "Canalicular injury until proven otherwise." },
   { sign: "Visible fat, ptosis", why: "Breached septum; levator possibly involved." },
   { sign: "Lax inner corner, numb forehead", why: "Torn medial canthal tendon; wound near the supraorbital rim: nerve and orbit." }
  ],
  tests: [
   { test: "Wound exploration, lid everted", when: "Every wound, after the globe exam", read: "Depth, foreign body, fat; plant debris is cultured after removal." },
   { test: "Canalicular probing or irrigation (ophthalmologist)", when: "Displaced punctum or wound medial to the punctum", read: "Probe visible in the wound, or fluid coming out of the wound: canaliculus cut." },
   { test: "CT of the orbits and facial bones (never MRI)", when: "Penetrating or severe blunt trauma", read: "Foreign body, fracture, globe." }
  ]
 },
 ddx: [
  { dx: "Simple superficial wound", clue: "Horizontal, in a skin crease, under a quarter of the lid, margin intact: local care." },
  { dx: "Open globe", clue: "Reduced vision, teardrop pupil, Seidel: comes before the lid (Open globe topic)." },
  { dx: "Bruising or swelling with no wound", clue: "Intact skin, normal movements and vision; look for a fracture (Orbital floor fracture topic)." },
  { dx: "Fracture of the rim or orbit", clue: "Diplopia, numb cheek, emphysema: CT." }
 ],
 redFlags: [
  "Reduced vision, irregular pupil or tissue protruding: open globe, ophthalmologist immediately",
  "Interrupted lid margin, wound medial to the punctum or displaced punctum: ophthalmologist within 24 h",
  "Visible fat, ptosis or lax inner corner: deep wound, ophthalmologist within 24 h"
 ],
 cat: {
  vignette: "A 30-year-old man, punched: a 1 cm wound of the right lower lid, medial to the punctum; tearing.",
  algo: [
   { q: "Reduced vision, irregular pupil or protruding tissue?", yes: { t: "Open globe: shield, CT, ophthalmologist immediately.", urgent: true }, no: "", noGo: 1 },
   { q: "Lid margin cut or wound near the punctum?", yes: { t: "Margin or canaliculus: ophthalmologist within 24 h.", urgent: true }, no: "", noGo: 2 },
   { q: "Visible fat, ptosis or lax inner corner?", yes: { t: "Septum, levator or tendon: ophthalmologist within 24 h.", urgent: true }, no: "", noGo: 3 },
   { q: "Horizontal, superficial, under a quarter?", yes: "Local care: irrigation, antibiotic ointment or glue.", no: "Simple wound: fine suture, remove stitches at 5 to 7 days." }
  ],
  phases: [
   { phase: "medical", items: ["Saline irrigation, debris removed", "Oral antibiotic only for a contaminated wound or a bite (bite: amoxicillin-clavulanate); tetanus and rabies per local protocol"] },
   { phase: "chirurgie", items: ["Lid margin, canaliculus, fat, levator or medial canthal tendon: repair in the OR by the ophthalmologist, ideally within 12 to 24 h", "Canaliculus: stent left for about 2 to 3 months; in series, repair delayed by a few days gives comparable results if the eye was examined urgently"] },
   { phase: "suivi", items: ["Lid margin stitches out at 5 to 10 days; notch, tearing and lid closure reviewed at 3 to 6 months"] }
  ],
  local: "Depending on the center, a complex lid wound is repaired by ophthalmology (oculoplastics) or plastic surgery. Bite: tetanus and rabies per local protocol."
 },
 treatments: [
  { name: "Local care", how: "Saline irrigation, debris removed, antibiotic ointment or tissue glue.", why: "Horizontal, superficial wound in a crease, under a quarter of the lid, margin intact.", pros: "No stitches.", cons: "Only for simple wounds.", cx: "Infection, scar." },
  { name: "Fine suture of a simple wound", how: "6-0 or 7-0 thread; no deep stitches between the tarsus and the orbital rim, which can pierce the septum.", why: "Simple skin wound, margin and canaliculus spared.", pros: "Quick, no OR.", cons: "Stitches out at about 5 to 7 days.", cx: "Infection, hypertrophic scar." },
  { name: "Lid margin repair", how: "In the OR: landmark stitch in the gray line, then tarsus, margin and skin.", why: "Wound that interrupts the lid margin.", pros: "Avoids a notch.", cons: "OR and ophthalmologist.", cx: "Notch, lagophthalmos, scar." },
  { name: "Canalicular repair", how: "In the OR: find both ends and suture them over a stent left for about 2 to 3 months.", why: "Wound medial to the punctum.", pros: "Restores tear drainage.", cons: "Stent to remove later.", cx: "Residual tearing, ectropion, lost stent." }
 ],
 pearls: [
  { q: "An apparently trivial lid wound: what do you do before suturing it?", a: "You examine the eye: acuity, pupil, slit lamp. A lid wound can hide an open globe or a foreign body; the suture comes after." },
  { q: "Why look for the canaliculus when the wound is medial to the punctum?", a: "The canaliculus runs there. Left unrepaired, it leaves permanent tearing. A displaced punctum or tearing from day one is a clue; the ophthalmologist probes and places a stent." },
  { q: "Why does everything rest on the gray line?", a: "It is the landmark of the lid margin: badly realigned, it leaves a permanent notch. The first stitch of the repair goes through it." }
 ],
 mnemonic: { title: "Before suturing", text: "**Eye first**, then **margin**, **canaliculus**, **fat**." },
 sources: [
  "EyeWiki (AAO): Eyelid Laceration; Canalicular Laceration (Trauma) (accessed 20 Dec 2026)",
  "AAO Editors’ Choice: “Is canalicular laceration repair a true emergency?” (334 patients, accessed 19 Dec 2026)",
  "Gland Surg 2022;11(11):1801-7: 338 canalicular lacerations repaired over a bicanalicular stent (PMC9742051)"
 ],
 treatment: {
  delai: "24h",
  first: [
   "**You**: acuity, pupil, slit lamp; simple wound: irrigation and local care. Open globe possible: shield and CT.",
   "**Ophthalmologist**: lid margin, canaliculus, septum, levator; repair in the OR."
  ],
  refer: "Refer to ophthalmology: immediately if an open globe is possible; within 24 h if the lid margin, canaliculus, fat, levator or medial canthal tendon is involved; simple superficial wound: local care.",
  pitfall: [
   "**Suturing without examining the eye**: a trivial-looking wound hides an open globe or a foreign body.",
   "**Closing a wound medial to the punctum** without looking for the canaliculus: permanent tearing."
  ],
  qc: ["Depending on the center: ophthalmology (oculoplastics) or plastic surgery.", "Bite: tetanus and rabies per local protocol; in a child, think of abuse."]
 }
},
"u-uveite": {
 title: "Acute anterior uveitis (iritis)",
 oneLiner: "Painful red eye, photophobia, small pupil, red ring at the limbus: ophthalmologist immediately, never a steroid without a slit lamp.",
 definition: "The iris and ciliary body become inflamed: the eye is red, painful and light-sensitive. Treated well, it settles within a few weeks, but it often comes back.",
 anatomy: { text: "The anterior uvea is the iris and the ciliary body; the ciliary body makes aqueous humor and carries the muscle of accommodation. Their vessels form a barrier that keeps the aqueous clear: when it gives way, cells and protein enter the anterior chamber." },
 compare: {
  title: "Normal eye or iritis?",
  normal: { caption: "White limbus, round pupil" },
  patho: { caption: "Red ring, small pupil",
   reveal: ["A tight red ring around the cornea: ciliary injection, the inflammation is inside the eye.", "A small, sometimes irregular pupil: sphincter spasm, iris stuck to the lens (synechiae).", "A clear cornea: neither the hazy cornea of angle closure nor the white spot of keratitis."] }
 },
 causal: {
  title: "From an inflamed iris to a damaged eye",
  steps: [
   { label: "Inflamed iris and ciliary body", detail: "Often no cause is found, or it is HLA-B27 related; sometimes herpes, sarcoidosis, syphilis, surgery or trauma.", kind: "cause" },
   { label: "Broken barrier: flare", detail: "Cells and protein leak into the aqueous: at the slit lamp, the beam becomes visible (flare, the Tyndall effect).", kind: "mecanisme" },
   { label: "Precipitates on the endothelium", detail: "Cells settle on the back of the cornea: fine, or large and greasy in granulomatous forms.", kind: "lesion" },
   { label: "Spasm, small pupil, synechiae", detail: "The ciliary muscle and the iris sphincter contract: pain, photophobia, miosis; the iris can stick to the lens (posterior synechiae).", kind: "signe" },
   { label: "IOP, cataract, macula", detail: "IOP often low (ciliary body shutdown), sometimes high (herpes, steroids); if inflammation lasts or recurs: cataract, glaucoma, macular edema.", kind: "complication" }
  ],
  levers: [
   { at: 0, label: "Topical steroid", detail: "Prescribed by the ophthalmologist after the slit lamp: it settles the inflammation, then is tapered slowly over weeks." },
   { at: 3, label: "Cycloplegic", detail: "It relaxes the ciliary muscle (less pain) and dilates the pupil: it prevents or breaks synechiae." },
   { at: 4, label: "Monitor, find the cause", detail: "IOP and fundus at every visit; work-up if the uveitis is severe, bilateral, recurrent or granulomatous." }
  ]
 },
 risk: [
  "HLA-B27: found in about half of acute anterior uveitis cases; adults aged 20 to 40, more often men",
  "Ankylosing spondylitis, psoriatic or reactive arthritis, Crohn’s disease or ulcerative colitis",
  "A previous episode: recurrences are common, often one eye then the other",
  "Ocular herpes or herpes zoster ophthalmicus",
  "Sarcoidosis, syphilis, tuberculosis",
  "Recent eye surgery or trauma; rarely a drug (rifabutin, a bisphosphonate)"
 ],
 presentation: [
  "A dull ache in the eye and brow, coming on over hours or days",
  "Photophobia, sometimes consensual: light in the healthy eye hurts the affected eye",
  "A red ring around the cornea, tearing, no purulent discharge",
  "Slightly blurred vision; usually one eye"
 ],
 exam: {
  signs: [
   { sign: "Ciliary injection (a red ring at the limbus)", why: "The inflammation is inside the eye; conjunctivitis is reddest toward the fornices." },
   { sign: "A small, sluggish, sometimes irregular pupil", why: "Sphincter spasm; a pupil that dilates irregularly means posterior synechiae." },
   { sign: "Cells and flare in the anterior chamber (slit lamp)", why: "The sign that confirms uveitis; cells graded 0 to 4+ in a 1 mm by 1 mm beam (SUN classification)." },
   { sign: "Keratic precipitates, fine or mutton-fat", why: "Mutton-fat: a granulomatous form (sarcoidosis, tuberculosis, syphilis, herpes), work-up needed." },
   { sign: "Hypopyon", why: "Sterile pus at the bottom of the chamber: severe uveitis (HLA-B27, Behçet); after surgery, endophthalmitis until proven otherwise." }
  ],
  tests: [
   { test: "Fluorescein under cobalt blue", when: "Every painful red eye, before any drop", read: "Uptake (dendrite, ulcer, infiltrate) points to keratitis, not iritis." },
   { test: "Slit lamp, IOP, dilated fundus exam (ophthalmologist)", when: "At every episode", read: "Cells, precipitates, synechiae; IOP often low, high in herpes or on steroids; macular edema." },
   { test: "Syphilis, HLA-B27, chest X-ray", when: "Severe, bilateral, recurrent or chronic uveitis (ordered by the ophthalmologist)", read: "Look for a cause that changes treatment: syphilis, spondyloarthritis, sarcoidosis, tuberculosis." },
   { test: "Targeted questions: back, bowel, skin, joints", when: "Every anterior uveitis", read: "Morning low back pain, chronic diarrhea, psoriasis: HLA-B27 spondyloarthritis likely; sacroiliac X-ray, rheumatology." }
  ]
 },
 ddx: [
  { dx: "Conjunctivitis", clue: "Redness mostly at the periphery, discharge, little pain; normal vision and pupil." },
  { dx: "Keratitis (herpes, contact lenses)", clue: "Fluorescein uptake: dendrite, ulcer or white infiltrate." },
  { dx: "Acute angle closure", clue: "Fixed mid-dilated pupil, hazy cornea, very high IOP, halos and nausea." },
  { dx: "Scleritis", clue: "Deep pain that wakes at night, violaceous and tender sclera; systemic disease." },
  { dx: "Endophthalmitis", clue: "After surgery, an injection or a wound: vision loss, hypopyon, cloudy vitreous." }
 ],
 redFlags: [
  "Pain, photophobia and a small pupil: ophthalmologist immediately",
  "Recent surgery or injection, or hypopyon: rule out endophthalmitis immediately",
  "Uveitis that recurs or involves both eyes: look for systemic disease"
 ],
 cat: {
  vignette: "A 32-year-old man with morning back stiffness: right eye red and painful for 2 days, photophobia, smaller right pupil.",
  algo: [
   { q: "Recent eye surgery, injection or wound?", yes: { t: "Possible endophthalmitis: ophthalmologist immediately.", urgent: true }, no: "", noGo: 1 },
   { q: "Pain, photophobia, red ring, small pupil?", yes: "", yesGo: 2, no: "No iritis: triage with the Red eye topic." },
   { q: "Hazy cornea or fluorescein uptake?", yes: { t: "Suspect keratitis: ophthalmologist immediately.", urgent: true }, no: { t: "Probable uveitis: ophthalmologist immediately, no steroid beforehand.", urgent: true }, noGo: 3 },
   { q: "Recurrence, both eyes or systemic disease?", yes: "Targeted work-up: syphilis, HLA-B27, chest X-ray; rheumatology if back or bowel symptoms.", no: "First episode, one eye: topical treatment and close follow-up." }
  ],
  phases: [
   { phase: "medical", items: ["Prednisolone acetate 1%, prescribed by the ophthalmologist: 1 drop every 1 to 2 waking hours at first, depending on severity, then tapered slowly over several weeks (often 6 or more)", "Cycloplegic: cyclopentolate 1% up to 3 times a day (or homatropine), once angle closure is ruled out", "Herpes: oral antiviral (valacyclovir 1 g three times a day) with the steroid; high IOP: an IOP-lowering drop"] },
   { phase: "suivi", items: ["Review within 48 h if possible, then at each step of the taper: IOP, cells, fundus", "Never stop the steroid abruptly: the inflammation rebounds"] },
   { phase: "escalade", items: ["Severe uveitis: periocular steroid injection or oral prednisone", "Frequent recurrences or systemic disease: immunomodulator with rheumatology (methotrexate, a biologic)"] }
  ],
  local: "In Quebec, an optometrist sees a red eye without referral and refers to the ophthalmologist. Diagnosis and first treatment happen at the slit lamp, often in the eye emergency clinic; rheumatology follows the spondyloarthritis."
 },
 treatments: [
  { name: "Topical steroid (prednisolone acetate 1%)", how: "Calms the inflammation of the iris and ciliary body.", why: "Non-infectious anterior uveitis, confirmed at the slit lamp.", pros: "Effective, no systemic effect.", cons: "Frequent drops; stopping abruptly makes the inflammation rebound.", cx: "Raised IOP, cataract, worsening of herpetic or fungal keratitis." },
  { name: "Cycloplegic (cyclopentolate 1%)", how: "Relaxes the ciliary muscle and dilates the pupil.", why: "Pain, photophobia; prevent or break posterior synechiae.", pros: "Quick relief.", cons: "Blurred near vision, glare.", cx: "Angle closure in a narrow angle; rarely, anticholinergic effects in older people." },
  { name: "Oral antiviral (herpetic uveitis)", how: "Suppresses the virus while the steroid calms the inflammation.", why: "One eye with high IOP, patchy iris atrophy or reduced corneal sensation.", pros: "Treats the cause; a low long-term dose may reduce recurrences.", cons: "Dose adjusted to kidney function.", cx: "Uncommon." }
 ],
 pearls: [
  { q: "Without a slit lamp, how do you tell iritis from conjunctivitis?", a: "Iritis: pain, photophobia (sometimes consensual), a red ring at the limbus, a small pupil. Conjunctivitis: redness mostly at the periphery, discharge, normal vision and pupil." },
  { q: "Why not prescribe a steroid drop yourself for this red eye?", a: "Without a slit lamp, you see neither the cells nor a herpetic or fungal keratitis, which steroids worsen; they also raise IOP." },
  { q: "A 30-year-old man has his third bout of iritis, alternating between eyes: what do you look for?", a: "HLA-B27 spondyloarthritis: morning low back pain that eases with movement, chronic diarrhea (Crohn, colitis), psoriasis. HLA-B27, rheumatology; test for syphilis too." }
 ],
 sources: [
  "EyeWiki (AAO): Acute Anterior Uveitis; HLA-B27 Associated Acute Anterior Uveitis; Herpes Simplex Uveitis (accessed 20 Dec 2026)",
  "Xie JS, Ocampo V, Kaplan AJ, Anterior uveitis for the comprehensive ophthalmologist, Can J Ophthalmol 2025;60(2):69-78",
  "SUN Working Group, Standardization of Uveitis Nomenclature, Am J Ophthalmol 2005;140:509-16",
  "StatPearls: Iritis (NCBI Bookshelf, NBK430909)",
  "NHS Scotland, Eyecare guidelines, 7.1 Acute Anterior Uveitis (reviewed Dec 2025)"
 ],
 treatment: {
  delai: "immediat",
  first: [
   "**You**: acuity, pupils, fluorescein (rule out keratitis); ask about recent surgery, herpes, back, bowel, skin. No steroid drop.",
   "**Ophthalmologist**: slit lamp, IOP, fundus; topical steroid and cycloplegic; work-up if recurrent or both eyes."
  ],
  refer: "Refer to ophthalmology: immediately for any painful red eye with photophobia or a small pupil; the diagnosis is made at the slit lamp.",
  pitfall: [
   "**Topical steroid without a slit lamp**: it worsens herpetic or fungal keratitis and raises IOP.",
   "**Recurrent iritis without a work-up**: spondyloarthritis, Crohn’s disease, sarcoidosis or syphilis go unnoticed."
  ],
  qc: ["An optometrist sees a red eye without referral and refers to the ophthalmologist.", "Suspected spondyloarthritis: rheumatology; a known patient should be seen as soon as a recurrence starts."]
 }
}
});

G.OPH_EN.hy = Object.assign(G.OPH_EN.hy || {}, {
 "u-oeil-rouge": {
  essentials: [
   "**Five questions**: vision, real pain or photophobia, pupil, cornea, context (contact lenses, trauma, newborn).",
   "**Diffuse** redness, normal vision, no pain: conjunctivitis, subconjunctival hemorrhage or episcleritis.",
   "**Red ring at the limbus**, hazy cornea or abnormal pupil: the eye itself is involved, **immediately**.",
   "**Contact lenses** and a painful red eye: keratitis until proven otherwise; remove the lens.",
   "Never **anesthetic drops to take home** or **corticosteroids** without a slit lamp."
  ],
  cloze: [
   "Redness in a ring around the cornea: [[ciliary]] injection, the inflammation is inside the eye.",
   "Fixed mid-dilated pupil, hazy cornea, halos and nausea: acute [[angle]] closure.",
   "Contact lens wearer with a white infiltrate: cover [[Pseudomonas]].",
   "A 3-day-old newborn with copious purulent discharge: think of [[gonococcus|Neisseria gonorrhoeae|N. gonorrhoeae|gonorrhea|gonorrhoea]].",
   "[[Anesthetic|Anesthetic]] drops are for examining, never to take home."
  ],
  triage: [
   { s: "A 55-year-old man: a bright red patch on the sclera on waking, no pain, normal vision.", u: "routine", why: "Subconjunctival hemorrhage: reassure, check the BP; review if it recurs." },
   { s: "A 62-year-old hyperopic woman: very painful red eye, halos, vomiting, fixed mid-dilated pupil.", u: "urgent", why: "Angle closure: IOP, treatment and ophthalmologist immediately." },
   { s: "A 30-year-old contact lens wearer: red eye, pain and photophobia for 12 h.", u: "urgent", why: "Keratitis to fear: remove the lens, ophthalmologist immediately." }
  ],
  cues: ["Fixed mid-dilated pupil, hazy cornea, red eye", "Flat painless red patch, normal vision"]
 },
 "u-globe-ouvert": {
  essentials: [
   "**Peaked pupil**, brown tissue, positive Seidel: **open globe**.",
   "**Rigid shield** on the bone; **no pressure, no drops, no ointment**.",
   "**Nil by mouth**, **antiemetic**, analgesia, tetanus, IV antibiotic.",
   "**Thin-slice CT**; **never MRI** if metal is possible.",
   "Impaled object: **do not remove it**; ophthalmologist **immediately**."
  ],
  cloze: [
   "Leaking aqueous dilutes the fluorescein: a positive [[Seidel]] test.",
   "The pupil points toward the wound: a [[peaked|teardrop]] pupil.",
   "Possible metallic foreign body: orbital [[CT|CT scan]], never MRI.",
   "An [[antiemetic|anti-emetic]] keeps retching from pushing the eye’s contents out.",
   "After a blow, a subconjunctival hemorrhage bulging over [[360]]° can hide a rupture."
  ],
  triage: [
   { s: "A 29-year-old man using a grinder without glasses: mild pain, vision 6/9, a tiny corneal wound.", u: "urgent", why: "High-speed projectile: possible intraocular foreign body; shield, CT, ophthalmologist immediately." },
   { s: "An 81-year-old woman fell onto the corner of a table: 360° hemorrhagic chemosis, light perception only.", u: "urgent", why: "Probable globe rupture hidden under the conjunctiva: shield, nil by mouth, CT, ophthalmologist immediately." },
   { s: "A 14-year-old, fingernail in the eye: linear fluorescein uptake, round pupil, Seidel negative.", u: "rapide", why: "Corneal abrasion: treatment and review per the Erosion topic, return advice." }
  ],
  cues: ["Peaked pupil after a hammer blow", "A green fluorescein stream on a blue background"]
 },
 "u-vision-brutale": {
  essentials: [
   "**Four questions**: pain, one eye or both, transient or not, over 50 with arteritis.",
   "Painless, one eye, **RAPD**, white retina: **stroke of the eye**, stroke center immediately.",
   "**Amaurosis fugax** back to normal: a TIA, stroke work-up **without delay**.",
   "From **age 50**: ESR, CRP, platelets; **corticosteroids** without delay if arteritis is possible.",
   "Same half of the field lost **in both eyes**: occipital stroke, normal fundus."
  ],
  cloze: [
   "Transient loss of vision in one eye for a few minutes: amaurosis [[fugax]].",
   "A media problem, such as blood in the [[vitreous]], gives little or no RAPD.",
   "The same half of the field lost in both eyes: [[homonymous]] hemianopia.",
   "Jaw claudication at 75 with vision loss: [[giant cell]] arteritis.",
   "Fundus hidden behind a vitreous hemorrhage: [[B-scan|ultrasound|B-scan ultrasound]]."
  ],
  triage: [
   { s: "A 68-year-old woman: a black veil over the left eye for 5 minutes yesterday, normal exam today.", u: "urgent", why: "Amaurosis fugax, a TIA: stroke work-up without delay; ESR and CRP from age 50." },
   { s: "A 58-year-old diabetic man: veiled vision in the right eye since this morning, dull red reflex, no RAPD.", u: "urgent", why: "Probable vitreous hemorrhage: ophthalmologist immediately, B-scan to see the retina." },
   { s: "A 30-year-old woman: blurred right eye for 3 days, pain on eye movement, right RAPD.", u: "rapide", why: "Probable optic neuritis: ophthalmologist within 24 h; work-up per the neuro-ophthalmology module." }
  ],
  cues: ["Painless loss in one eye, RAPD, cherry-red spot", "A black veil for 5 minutes, back to normal"]
 },
 "u-hematome-retrobulbaire": {
  essentials: [
   "**Tense proptosis** after trauma or surgery: retrobulbar hemorrhage.",
   "Vision loss, **RAPD** or **raised IOP**: **canthotomy and cantholysis** now.",
   "**Do not wait for imaging**: CT comes after.",
   "Cut the **inferior crus** of the lateral canthal tendon; the lid becomes free.",
   "**Possible open globe**: canthotomy contraindicated."
  ],
  cloze: [
   "Tense proptosis, RAPD and IOP 50 mmHg after a fall: [[canthotomy|lateral canthotomy]] and cantholysis without waiting for CT.",
   "You cut the [[inferior]] crus of the lateral canthal tendon.",
   "The useful window to decompress the orbit is counted in [[hours]]: act within 2 hours.",
   "Irregular pupil and positive Seidel: canthotomy is [[contraindicated]].",
   "An [[anticoagulant|anticoagulants]] makes the hematoma more frequent and larger."
  ],
  triage: [
   { s: "A 78-year-old man on apixaban fell: left eye proptotic and hard, vision 6/60, left RAPD.", u: "urgent", why: "Retrobulbar hemorrhage with nerve damage: canthotomy and cantholysis now, CT afterward." },
   { s: "A 60-year-old woman, 2 h after blepharoplasty: increasing pain, tense lids, falling vision.", u: "urgent", why: "Orbital hemorrhage after surgery: decompression and surgeon or ophthalmologist immediately." },
   { s: "A 25-year-old man punched in the eye: swollen bruised lids, soft orbit, vision 6/6, normal pupils.", u: "rapide", why: "Lid hematoma with no orbital sign: full eye exam, CT if a fracture is suspected." }
  ],
  cues: ["Tense proptosis, hard lids, RAPD after a fall", "Cut the inferior crus of the lateral canthal tendon"]
 },
 "u-fracture-orbite": {
  essentials: [
   "Floor fracture: **diplopia on upgaze**, **numb cheek** (V2), emphysema, enophthalmos.",
   "Rule out an **open globe** and a **retrobulbar hemorrhage** first; **acuity 6/12 or worse** or **diplopia with the lid lifted**: urgent referral.",
   "**Child**, **white eye**, nausea, **bradycardia**: trapdoor, **urgent surgery**.",
   "Thin-slice **CT**; a trapdoor can look normal on CT.",
   "**No nose blowing** for 4 to 6 weeks; adult without entrapment: delayed surgery."
  ],
  cloze: [
   "The [[infraorbital|infra-orbital|V2]] nerve runs in the floor: numb cheek.",
   "Muscle pinched in the trapdoor: bradycardia from the [[oculocardiac|oculo-cardiac]] reflex.",
   "Trapdoor fracture in a child: a [[white]] eye, few external signs.",
   "After a floor fracture: no nose [[blowing]].",
   "The muscle most often entrapped is the [[inferior]] rectus."
  ],
  triage: [
   { s: "A 12-year-old boy kneed in the face: white right eye that no longer looks up, nausea, pulse 48.", u: "urgent", why: "Trapdoor fracture with an entrapped muscle: CT and urgent surgery." },
   { s: "A 35-year-old man punched 2 days ago: numb cheek, no double vision even with the lid lifted, vision 6/6.", u: "rapide", why: "Floor fracture without an urgent criterion: CT, no nose blowing, outpatient ophthalmologist in 1 to 2 weeks." },
   { s: "A 40-year-old woman: lids that crackle after blowing her nose, the day after a blow; normal vision and movements.", u: "rapide", why: "Emphysema from a fracture: CT, no more nose blowing, full eye exam." }
  ],
  cues: ["Child, white eye, vomiting, elevation impossible", "Numb cheek and diplopia on upgaze after a punch"]
 },
 "u-hyphema": {
  essentials: [
   "Blood at the bottom of the chamber after a blow: **rule out an open globe first**.",
   "Measure the **IOP**; ask about **sickle cell** disease or trait.",
   "**Head up** (45° or more), **shield**, rest; **no aspirin or NSAIDs**.",
   "Sickle cell: **no carbonic anhydrase inhibitor or hyperosmotic agent**.",
   "**Rebleeding** mostly within the **first 5 days**: ophthalmologist immediately, then close reviews."
  ],
  cloze: [
   "Blood layered in the anterior chamber: [[hyphema|hyphema]].",
   "Rebleeding happens mostly within the first [[5|five]] days.",
   "In sickle cell disease, avoid [[acetazolamide]], which promotes sickling.",
   "Head raised [[45]]° or more: blood settles away from the visual axis.",
   "Later, [[gonioscopy]] looks for angle recession."
  ],
  triage: [
   { s: "A 14-year-old boy hit by a hockey puck: blood level in the lower third of the chamber.", u: "urgent", why: "Traumatic hyphema: rule out an open globe, IOP, head up, shield; ophthalmologist immediately." },
   { s: "A 22-year-old woman with sickle cell trait: small hyphema after a blow, IOP 30 mmHg.", u: "urgent", why: "Lower thresholds in sickle cell: topical beta-blocker, no acetazolamide; ophthalmologist immediately." },
   { s: "A 30-year-old man, hyphema 3 days ago, followed as an outpatient: vision dropping again tonight.", u: "urgent", why: "Probable rebleed: review immediately, IOP." }
  ],
  cues: ["Blood level at the bottom of the chamber", "Sickle cell trait: no acetazolamide"]
 },
 "u-corps-etranger": {
  essentials: [
   "Grit after grinding: **evert the lid**, then fluorescein.",
   "**Hammer on metal**: foreign body inside the eye until proven otherwise, **CT**.",
   "Removal with a cotton bud or a **needle held sideways**, at the slit lamp.",
   "Iron fragment: a **rust ring** forms within hours and is removed too."
  ],
  cloze: [
   "Vertical scratches on fluorescein call for eversion of the [[upper]] lid.",
   "After hammering metal, the imaging of choice is orbital [[CT|computed tomography]].",
   "An iron fragment leaves a [[rust]] ring in the stroma.",
   "The needle approaches the cornea [[sideways|from the side|tangentially]], never head-on.",
   "A green stream that dilutes the fluorescein: positive [[Seidel]] test."
  ],
  triage: [
   { s: "A 38-year-old welder: brown dot off the axis, rust halo, Seidel negative, vision 6/6.", u: "rapide", why: "Removal at the slit lamp by a trained physician, otherwise ophthalmologist within 24 h." },
   { s: "A 50-year-old man was striking a cold chisel with a hammer: small impact to the eye, slightly irregular pupil.", u: "urgent", why: "Possible foreign body inside the eye: shield, CT, ophthalmologist immediately." }
  ],
  cues: ["Vertical scratches on fluorescein", "Brown halo around a black dot"]
 },
"u-plaie-paupiere": {
  essentials: [
   "**Examine the eye first**: an open globe can hide.",
   "Lid margin cut or wound **medial to the punctum**: **canaliculus**, 24 h.",
   "Visible **fat** or ptosis: breached septum.",
   "Simple, horizontal, superficial: local care."
  ],
  cloze: [
   "A wound medial to the punctum threatens the [[canaliculus]].",
   "The landmark of the lid margin repair is the [[gray]] line.",
   "Before suturing a lid wound, examine the [[eye|globe]].",
   "Visible fat in the wound: the orbital [[septum]] is breached.",
   "Imaging of choice for a possible foreign body: orbital [[CT|computed tomography]], never MRI."
  ],
  triage: [
   { s: "A 30-year-old man, punched: a 1 cm wound of the lower lid, medial to the punctum, tearing.", u: "urgent", why: "Probable canalicular laceration: ophthalmologist within 24 h; examine the eye first." },
   { s: "A 25-year-old woman: a small horizontal skin wound of the upper lid in a crease, margin intact, vision 6/6.", u: "rapide", why: "Simple superficial wound: irrigation and local care; tetanus per protocol." },
   { s: "A 60-year-old man, fall onto a branch: lid wound, irregular pupil, vision 6/60.", u: "urgent", why: "Possible open globe: shield, CT, ophthalmologist immediately." }
  ],
  cues: ["Lashes interrupted on the margin", "Wound medial to the punctum"]
 },
 "u-uveite": {
  essentials: [
   "**Pain, photophobia, a red ring at the limbus, a small pupil**: think iritis.",
   "Only the **slit lamp** confirms it: cells and **flare** in the anterior chamber.",
   "**Never a steroid** without a slit lamp: herpes, fungi, IOP.",
   "Ophthalmologist **immediately**; recently operated eye: think **endophthalmitis**.",
   "**Recurrence** or both eyes: **HLA-B27**, spondyloarthritis, IBD, sarcoidosis, syphilis."
  ],
  cloze: [
   "Cells and protein visible in the slit-lamp beam: anterior chamber [[flare|Tyndall]].",
   "The iris stuck to the lens makes the pupil irregular: [[posterior]] synechiae.",
   "Large greasy precipitates on the endothelium: [[mutton-fat|mutton fat]] keratic precipitates, a granulomatous form.",
   "Uveitis in one eye with very high IOP and patchy iris atrophy: think of [[herpes|HSV]].",
   "The [[cycloplegic|cyclopentolate]] relaxes the ciliary muscle and prevents synechiae."
  ],
  triage: [
   { s: "A 28-year-old man: left eye red and painful since yesterday, photophobia, smaller left pupil, clear cornea.", u: "urgent", why: "Probable anterior uveitis: ophthalmologist immediately, no steroid drop before the slit lamp." },
   { s: "A 74-year-old woman 4 days after cataract surgery: red, painful eye, vision falling.", u: "urgent", why: "Endophthalmitis until proven otherwise: ophthalmologist immediately." },
   { s: "A 35-year-old man followed for HLA-B27 uveitis: quiet eye, steroid drops tapering as planned.", u: "routine", why: "Planned follow-up: IOP and inflammation at each step; come in as soon as a recurrence starts." }
  ],
  cues: ["Red ring at the limbus, small pupil, photophobia", "Precipitates on the endothelium, flare"]
 }
});

G.OPH_EN.photos = G.OPH_EN.photos || {};
(function (P) {
 var add = function (key, o) { P[key] = P[key] || {}; Object.keys(o).forEach(function (id) { P[key][id] = Object.assign(P[key][id] || {}, o[id]); }); };
 add("u-oeil-rouge", {
  "IMG3-054": { caption: "Red eye with a red flag: acute angle closure", look: "Look at the pupil, then at how clear the cornea is.", reveal: ["Mid-dilated, slightly oval pupil: in angle closure it no longer reacts to light.", "Dull, ground-glass cornea: edema caused by a very high IOP.", "Redness right up to the limbus: this is not conjunctivitis. IOP and ophthalmologist immediately (Acute angle closure topic)."] },
  "IMG3-135": { caption: "Ciliary injection: a red ring hugging the limbus", look: "Look where the redness is strongest: at the edge of the cornea or far out toward the fornices?", reveal: ["A tight red ring around the cornea: ciliary injection, the inflammation is inside the eye.", "A slightly dull cornea and white fibrin in the anterior chamber (arrow): this is not conjunctivitis.", "Here, neovascular glaucoma from ocular ischemia: slit lamp and ophthalmologist immediately."] },
  "IMG3-129": { caption: "Subconjunctival hemorrhage: reassure", look: "Look at the edges of the red patch, then at the cornea.", reveal: ["A bright red, flat, sharply bordered patch under the conjunctiva: blood, not dilated vessels.", "Clear cornea, round pupil: no red flag.", "Clears in 2 to 3 weeks; check the BP. After trauma, a bulging patch all around the cornea calls for a search for an open globe."] }
 });
 add("u-vision-brutale", {
  "IMG3-034": { caption: "Vision loss with a curtain: retinal detachment from a tear", look: "Look for the tear in the lower half of the image.", reveal: ["Horseshoe tear at the bottom: liquid vitreous passes underneath and detaches the retina.", "Painless, one eye, a spreading curtain: ophthalmologist immediately (Retinal detachment topic).", "Unnatural colors: wide-field scanning-laser photo."] },
  "IMG3-029": { caption: "Sudden painless vision loss: central retinal artery occlusion", look: "Look at the color of the retina, then at the center of the macula.", reveal: ["Cherry-red spot at the center: the fovea, with no inner retina, shows the intact choroid.", "Pale retina all around: the inner layers lack oxygen.", "It is a stroke of the eye: stroke center immediately; from age 50, ESR, CRP and platelets (CRAO topic)."] }
 });
 add("u-hyphema", {
  "IMG3-060": { caption: "Traumatic hyphema filling half of the anterior chamber", look: "Look at the lower half of the anterior chamber, behind the cornea.", reveal: ["Dark red blood settled in the lower half of the chamber, with a horizontal level: grade II hyphema.", "Red conjunctiva: the blow was violent.", "Rule out an open globe, measure the IOP, ask about sickle cell; ophthalmologist immediately."] }
 });
 add("bonus-E", {
  "OPH-280": { caption: "Commotio retinae after a BB-gun injury (fundus montage)", look: "Compare the color of the retina on the left of the montage with the macula.", reveal: ["A whitish area of peripheral retina: commotio retinae (Berlin edema).", "No visible tear here, but a full dilated exam is mandatory.", "Often recovers on its own within a few weeks."] }
 });
 add("u-corps-etranger", {
  "IMG3-090": { caption: "Iron fragment lodged near the edge of the cornea", look: "Find the small dark dot on the cornea, to the left of the pupil.", reveal: ["A small black dot on the cornea, left of the pupil: an iron fragment, with early rust.", "Red conjunctiva on the side of the fragment: the cornea is irritated.", "Removal at the slit lamp, then the rust ring; high-speed projectile: CT first."] },
  "IMG3-130": { caption: "Small foreign body near the limbus, quiet eye", look: "Look at the edge of the cornea, on the left side of the image.", reveal: ["A dark dot under a millimeter near the limbus, on the left: a subtle foreign body.", "White, quiet eye: discomfort can be mild, hence the slit lamp and fluorescein.", "Always evert the upper lid: a second particle may hide there."] },
  "OPH-366": { caption: "Metallic corneal foreign body at the slit lamp", look: "Follow the slit beam across the cornea.", reveal: ["A small dark dot in the superficial cornea: a metallic foreign body.", "Around an iron fragment, a rust ring forms and must also be removed.", "High-speed projectile: look for an intraocular foreign body (CT)."] }
 });
 add("u-fracture-orbite", {
  "IMG3-084": { caption: "Coronal CT: left orbital floor fracture", look: "Compare the roof of the two maxillary sinuses, below the orbits.", reveal: ["Fat, inferior rectus and inferior oblique herniate into the left maxillary sinus (arrow).", "The floor, the thinnest bone of the orbit, has given way.", "The fracture happened while blowing the nose: after a floor fracture, no nose blowing."] },
  "IMG3-085": { caption: "Trapdoor fracture: inferior rectus in the sinus", look: "Follow the two arrows below the right orbit (left of the image).", reveal: ["Inferior rectus (curved arrow) and fat (straight arrow) have passed into the maxillary sinus.", "The fracture is almost invisible: a trapdoor is easily missed on CT.", "Entrapped muscle: a clinical diagnosis, urgent surgery."] }
 });
 add("u-globe-ouvert", {
  "IMG3-100": { caption: "Nail-gun penetrating injury: irregular pupil", look: "Compare the outline of the pupil with a circle.", reveal: ["Irregular, deformed pupil: the iris is drawn toward the wound.", "Redness of the nasal conjunctiva.", "A foreign body may have entered: orbital CT, never MRI."] },
  "IMG3-101": { caption: "Positive Seidel under blue light after a penetrating injury", look: "Look where the fluorescein fades, then where it flows.", reveal: ["A darker zone on the cornea: leaking aqueous dilutes the fluorescein.", "Green streams running down: fluid flows out of the wound, a positive Seidel.", "Full-thickness wound: open globe; rigid shield, nil by mouth, ophthalmologist immediately."] }
 });
})(G.OPH_EN.photos);

G.OPH_EN.quiz = G.OPH_EN.quiz || {};
Object.assign(G.OPH_EN.quiz, {
 "E-001": {
  stem: "A 34-year-old contact lens wearer: red, painful left eye since yesterday, photophobia. A small white spot is visible on the cornea. What do you do?",
  options: ["Topical antibiotic, then review in a week", "Ophthalmologist immediately, lens removed", "Corticosteroid drops to calm the inflammation", "Anesthetic drops for the night, review tomorrow"],
  explain: "Contact lenses, pain, photophobia and a white spot: bacterial keratitis until proven otherwise. Remove the lens, ophthalmologist immediately for scraping and intensive antibiotics.",
  deep: "**What it is:** probable bacterial keratitis; in contact lens wearers, Pseudomonas is the organism to fear, and it can perforate the cornea quickly. **Why immediately:** the ophthalmologist scrapes the infiltrate for culture and starts intensive antibiotics (Bacterial keratitis topic). **Traps:** a corticosteroid or take-home anesthetic drops worsen the infection; keep the lens and its case for culture.",
  why: ["A week lets a Pseudomonas ulcer progress; the drug and dose belong to the ophthalmologist.", "Correct: keratitis until proven otherwise; scraping and intensive antibiotics immediately.", "A corticosteroid without a slit lamp worsens infectious keratitis.", "Take-home anesthetic drops hide worsening and damage the epithelium."]
 },
 "E-002": {
  stem: "A 70-year-old man on apixaban: a bright red, flat, sharply bordered patch on the sclera of the right eye since this morning. No pain or discharge, acuity 6/6, clear cornea. What do you do?",
  options: ["Ophthalmologist immediately, to be safe", "Topical antibiotic for 7 days", "Reassure and check the BP", "Stop apixaban until it clears"],
  explain: "Subconjunctival hemorrhage: benign, no red flag. Reassure and check the BP; it clears in 2 to 3 weeks without treatment.",
  deep: "**What it is:** blood under the conjunctiva, often after straining, coughing or on an anticoagulant. **Why reassure:** normal vision, no pain, clear cornea, normal pupil: no red flag. **What to check:** BP; INR on warfarin; a coagulation work-up if episodes recur. After trauma, a bulging patch all around the cornea calls for a search for an open globe.",
  why: ["No red flag: no need for an urgent ophthalmologist.", "There is no infection: an antibiotic is useless.", "Correct: benign; the BP is worth checking, and recurrence deserves a work-up.", "The risk of stopping the anticoagulant far outweighs that of a subconjunctival hemorrhage."]
 },
 "E-003": {
  stem: "A 41-year-old man: red right eye for 3 days, pain, photophobia, vision 6/12. Fluorescein negative. The redness forms a ring around the cornea and the right pupil is smaller. A colleague suggests corticosteroid drops. Your answer?",
  options: ["Agreed: it is irritative conjunctivitis", "No: slit lamp first, immediately", "Agreed, with anesthetic drops as well", "No: antibiotic alone, review in a week"],
  explain: "Photophobia, ciliary injection, a small pupil: probable iritis. Steroids treat it, but only after a slit lamp exam rules out herpetic keratitis and measures the IOP.",
  deep: "**What it is:** probable anterior uveitis (iritis): a red ring at the limbus, photophobia, miosis, slightly reduced vision. **The trap:** steroids treat iritis, but given blind they can worsen herpetic or fungal keratitis and raise IOP. **What to do:** ophthalmologist immediately; slit lamp (cells in the anterior chamber), IOP, then steroid and cycloplegic drops prescribed and followed by them.",
  why: ["Conjunctivitis causes no limbal ring, photophobia or miosis.", "Correct: probable iritis; steroids come after the slit lamp, prescribed by the ophthalmologist.", "Take-home anesthetic drops are always a mistake.", "This is not a bacterial infection, and a week lets the inflammation settle in."]
 },
 "E-004": {
  stem: "A 38-year-old man was hammering a nail when something struck his right eye. Vision 6/24, pupil peaked toward 4 o’clock. What is the initial management?",
  options: ["Pressure patch, then ophthalmologist the next morning", "Orbital MRI to locate the metal fragment", "Rigid shield, nil by mouth, CT; call ophthalmology", "Antibiotic ointment and a clinic visit tomorrow"],
  explain: "Hammering metal and a peaked pupil: open globe with a possible foreign body. Rigid shield without pressure, nil by mouth, antiemetic, tetanus, IV antibiotic, orbital CT, ophthalmologist immediately.",
  deep: "**What it is:** an open globe, probably from a metal fragment thrown at high speed; the pupil points to the wound. **What to do:** rigid shield resting on the bone, nothing under it; nil by mouth, analgesia, antiemetic, tetanus, IV antibiotic per the protocol; thin-slice orbital CT; ophthalmologist immediately for closure in the OR, usually within 24 h. **Traps:** pressure patch, ointment, MRI.",
  why: ["A pressure patch presses on the globe and can push its contents out; waiting until morning delays closure.", "MRI can move a metal fragment and tear the eye: CT only.", "Correct: protect without pressure, prepare for the OR and call without waiting for imaging.", "Nothing should enter an open globe before closure, and this is an immediate emergency."]
 },
 "E-005": {
  stem: "You have just placed a rigid shield over an eye with a corneal wound and prolapsing iris. The nurse suggests anesthetic drops and antibiotic ointment for comfort. What do you answer?",
  options: ["Yes to both, it is more comfortable", "Ointment only, to prevent infection", "Drops only, to examine the eye better", "Neither"],
  explain: "Nothing goes into an open globe before closure: ointment can enter the eye, and any handling risks pushing its contents out. Antibiotics IV, analgesia systemic.",
  deep: "**The trap:** trying to help with drops or ointment. **Why not:** ointment can enter the eye through the wound, and instilling drops means opening the lids, which presses on the globe. **What to do:** rigid shield, systemic analgesia and antiemetic, IV antibiotic per the protocol, ophthalmologist immediately.",
  why: ["Both mean handling the eye, and ointment can enter through the wound.", "Prophylaxis is given IV; ointment can get into the eye.", "The detailed exam belongs to the ophthalmologist; opening the lids presses on the globe.", "Correct: nothing in the eye before closure; analgesia and antibiotics systemically."]
 },
 "E-006": {
  stem: "An 81-year-old woman fell onto the corner of a table: left eye with a subconjunctival hemorrhage bulging all around the cornea; she sees only light. Round pupil, no visible wound. What do you fear?",
  options: ["A benign subconjunctival hemorrhage", "A scleral rupture hidden under the conjunctiva", "A viral hemorrhagic conjunctivitis", "A simple eyelid contusion"],
  explain: "A violent blow, 360° hemorrhagic chemosis and collapsed vision: hidden globe rupture until proven otherwise. Shield, nil by mouth, CT, ophthalmologist immediately.",
  deep: "**What it is:** a probable globe rupture. The blow bursts the sclera where it is thin (limbus, behind the muscles); the intact conjunctiva and the blood over it hide the wound. **Clues:** bulging 360° hemorrhagic chemosis, very low vision, abnormal chamber. **What to do:** rigid shield, nil by mouth, antiemetic, orbital CT, ophthalmologist immediately; no tonometry.",
  why: ["A benign hemorrhage is flat and limited, with no vision loss; everything here argues against it.", "Correct: the sclera bursts under an intact conjunctiva; the collapsed vision nearly confirms it.", "The setting is a direct blow, not an infection, and vision would not collapse.", "An eyelid contusion explains neither the 360° chemosis nor the vision loss."]
 },
 "E-007": {
  stem: "A 68-year-old hypertensive woman: yesterday, a black veil covered the vision of her left eye for 5 minutes, then everything came back. This morning, exam and fundus are normal. What do you do?",
  options: ["Reassure: vision and exam are normal", "Outpatient ophthalmology within a month", "Stroke work-up without delay; ESR and CRP", "Aspirin, then an outpatient MRI in a few weeks"],
  explain: "Amaurosis fugax: a TIA of the retina, with the same stroke risk in the following days. Stroke work-up without delay and, from age 50, ESR and CRP for arteritis.",
  deep: "**What it is:** amaurosis fugax, the TIA of the eye: an embolus (carotid, heart) briefly blocked the retinal artery. **Why without delay:** stroke risk is highest in the first days; the work-up (diffusion MRI, carotids, heart rhythm) is done as for a TIA. **From age 50:** ESR, CRP and platelets, because giant cell arteritis can also cause transient episodes.",
  why: ["Trap: a normal exam after a TIA does not remove the stroke risk of the following days.", "A month misses the period when stroke risk is highest.", "Correct: a TIA of the retina; stroke work-up without delay, and arteritis to rule out.", "A work-up in a few weeks comes after the window when stroke is most likely."]
 },
 "E-008": {
  stem: "A 66-year-old man: since this morning he bumps into things on his right. Acuity 6/6 in both eyes, normal pupils and fundus. On finger confrontation, the right half of the field is missing in both eyes. Where is the lesion?",
  options: ["The right optic nerve", "The optic chiasm", "The left visual pathway, behind the chiasm", "The nasal retina of both eyes"],
  explain: "The same half of the field lost in both eyes, with normal pupils and fundus: a lesion behind the chiasm, on the opposite side (left visual pathway). Sudden at 66: stroke until proven otherwise, neurological emergency.",
  deep: "**Rule:** in front of the chiasm, a lesion affects one eye; behind it, it affects the same half of the field in both eyes (homonymous hemianopia), on the side opposite the lesion. **Clues:** normal pupils and fundus, because the pathway is hit after the retina and nerve. **What to do:** stroke code, brain imaging without delay; the patient must not drive.",
  why: ["The right optic nerve would reduce vision in the right eye only, with an RAPD.", "The chiasm causes loss of both outer halves (bitemporal), not the same half.", "Correct: the same right half in both eyes = left visual pathway, behind the chiasm; stroke to fear.", "The nasal retina of both eyes matches both temporal fields, not the same half."]
 },
 "E-009": {
  stem: "A 58-year-old diabetic man: since this morning, the right eye only counts fingers. Dull red reflex, fundus not visible, no clear RAPD. What does the absence of an RAPD suggest?",
  options: ["Damage to the right optic nerve", "A media problem; the retina seems to work", "Central retinal artery occlusion", "A total detachment of the right retina"],
  explain: "A media problem, even dense (vitreous hemorrhage), gives little or no RAPD: the retina still receives enough light. B-scan and ophthalmologist immediately to see the retina behind the blood.",
  deep: "**Mechanism:** the RAPD measures how much signal the retina and nerve pass on. Blood in the vitreous scatters light without blocking it completely: little or no RAPD. **The trap:** severe loss without an RAPD is not optic nerve disease. A clear RAPD behind a hemorrhage would raise fear of a detached retina. **What to do:** B-scan, ophthalmologist immediately (tear, detachment, proliferative retinopathy).",
  why: ["Optic nerve damage gives a clear RAPD.", "Correct: cloudy media scatter light; the retina and nerve still transmit.", "CRAO gives an RAPD and a white retina, with a red reflex often preserved.", "A total detachment gives a clear RAPD; that is exactly what the B-scan looks for."]
 },
 "E-010": {
  stem: "A 78-year-old man on apixaban fell on his face 1 h ago: left eye proptotic, hard lids, vision 6/60, left RAPD, IOP 54 mmHg. No sign of an open globe. Next step?",
  options: ["Orbital CT first, then decide from the image", "Canthotomy and cantholysis, now", "IV mannitol, then reassess in two hours", "Pressure patch to stop the bleeding"],
  explain: "Tense proptosis, RAPD, very high IOP and falling vision: orbital compartment syndrome. Lateral canthotomy and inferior cantholysis now; CT comes after.",
  deep: "**What it is:** a retrobulbar hemorrhage, favoured by the anticoagulant, in an orbit that cannot expand. **Why now:** the optic nerve is already suffering (RAPD, 6/60); the useful window is counted in hours, and the diagnosis is clinical. **What to do:** lateral canthotomy and inferior cantholysis at the bedside, then CT; acetazolamide only as an adjunct; ophthalmologist immediately.",
  why: ["Waiting for the image lets the optic nerve deteriorate; the diagnosis is clinical.", "Correct: bedside decompression; CT will come after.", "Medical treatment never replaces decompression, and two hours is too long.", "A pressure patch raises the orbital pressure even more."]
 },
 "E-011": {
  stem: "During canthotomy for a retrobulbar hemorrhage, which structure must be cut to free the lid and decompress the orbit?",
  options: ["The inferior crus of the lateral canthal tendon", "The medial canthal tendon, near the tear ducts", "The lateral rectus, close to the globe", "The septum of the upper lid"],
  explain: "You cut the lateral canthus, then the inferior crus of the lateral canthal tendon: the lower lid becomes free and the orbit decompresses.",
  deep: "**Anatomy:** the canthal tendons attach the lids to the orbital rim; while they hold, the lid blocks the eye pushed forward. **The procedure:** a 1 to 2 cm incision of the lateral canthus, then cutting the inferior crus of the tendon, aiming down toward the rim. **Check:** the lower lid must become free; if the pressure stays high, cut the superior crus.",
  why: ["Correct: the lower lid becomes free and the pressure drops.", "The medial tendon is far from the procedure and close to the tear ducts, which would be damaged.", "Cutting a rectus muscle does not open the orbit and damages motility.", "The septum is not what holds the eye; the procedure targets the lateral canthal tendon."]
 },
 "E-012": {
  stem: "After a fall, a man has tense proptosis of the right eye, a peaked pupil and a hyphema. IOP not measured. A colleague is preparing a canthotomy. What do you do?",
  options: ["Help: proptosis demands decompression", "Stop it: shield, ophthalmologist", "Measure the IOP first with applanation", "Order an urgent orbital MRI first"],
  explain: "A peaked pupil and hyphema after a blow: probable open globe. Canthotomy is then contraindicated; rigid shield, nil by mouth, CT, ophthalmologist immediately.",
  deep: "**The trap:** seeing the proptosis and forgetting to look for an open globe. **Why not:** on an open globe, canthotomy is an absolute contraindication; handling the orbit can push the eye’s contents out. **What to do:** rigid shield without pressure, nil by mouth, antiemetic, orbital CT (never MRI if metal is possible), ophthalmologist immediately.",
  why: ["A peaked pupil and hyphema raise fear of an open globe: absolute contraindication.", "Correct: probable open globe; protect, do not decompress.", "Tonometry presses on a possibly open globe.", "MRI is forbidden while a metallic foreign body is possible, and it delays care."]
 },
 "E-013": {
  stem: "A 12-year-old boy kneed in the face at soccer: the right eye is white, without bruising, but no longer looks up; nausea, vomiting, pulse 48. What do you do?",
  options: ["Ice and review in 2 weeks if diplopia persists", "CT and orbital surgeon immediately", "Antiemetic and discharge: simple concussion", "Brain MRI for a central cause of the vomiting"],
  explain: "A white eye, elevation impossible, nausea and bradycardia in a child: trapdoor floor fracture with an entrapped muscle. CT and urgent surgery, ideally within 24 to 48 h.",
  deep: "**What it is:** a trapdoor fracture: the child’s pliable bone opens, then snaps shut on the inferior rectus. **Why it misleads:** few external signs (white eye) and a CT that can look almost normal; nausea, vomiting and bradycardia come from the oculocardiac reflex. **What to do:** thin-slice orbital CT and orbital surgeon immediately; releasing the muscle early prevents fibrosis and permanent diplopia.",
  why: ["Waiting lets the pinched muscle suffer: the trapdoor is an emergency.", "Correct: trapdoor with an entrapped muscle; urgent surgery.", "Trap: the vomiting and bradycardia come from the pinched muscle, not a concussion.", "The cause is in the orbit; MRI delays care and does not show the trapdoor better."]
 },
 "E-014": {
  stem: "After a punch to the left eye, a man has a numb cheek, side of the nose and upper lip. Which structure is injured?",
  options: ["The infraorbital nerve, a branch of V2", "The facial nerve within the parotid gland", "The optic nerve, compressed at the orbital apex", "The oculomotor nerve, in the cavernous sinus"],
  explain: "The infraorbital nerve (V2) runs in the orbital floor: a floor fracture stretches or compresses it and numbs the cheek, side of the nose and upper lip.",
  deep: "**Anatomy:** the orbital floor is the roof of the maxillary sinus; the infraorbital nerve, a branch of the maxillary nerve (V2), runs there before exiting below the orbit. **What it means:** cheek hypoesthesia after a blow strongly suggests a floor fracture. **What to do:** full eye exam, orbital CT, no nose blowing.",
  why: ["Correct: the infraorbital nerve crosses the floor; the cheek goes numb.", "The facial nerve is motor to the face; it does not give cheek sensation.", "The optic nerve carries vision, not cheek sensation.", "The third nerve is motor to the eye and lid; it does not give cheek sensation."]
 },
 "E-015": {
  stem: "A 35-year-old man: right orbital floor fracture on CT after a punch. Numb cheek, no double vision even with the lid lifted, acuity 6/6, normal pupils. What do you advise?",
  options: ["Blow his nose often to clear the sinus", "No nose blowing for 4 to 6 weeks", "Surgery within 24 h for every floor fracture", "No follow-up: vision is normal"],
  explain: "No urgent criterion (no diplopia with the lid lifted, acuity better than 6/12, no entrapment): no nose blowing for 4 to 6 weeks, ophthalmology visit in 1 to 2 weeks. Surgery only if disabling diplopia or enophthalmos persists.",
  deep: "**What it is:** an adult floor fracture without an urgent criterion. **Why wait:** the swelling settles; operating at once adds nothing. **What to do:** no nose blowing, avoid straining for 4 to 6 weeks; outpatient ophthalmology in 1 to 2 weeks; surgery if disabling diplopia or enophthalmos persists 2 to 3 weeks after the injury.",
  why: ["Nose blowing pushes sinus air into the orbit.", "Correct: sinus precautions, then outpatient ophthalmology in 1 to 2 weeks.", "Urgent surgery is for a trapdoor and severe entrapment, not every fracture.", "Motility and enophthalmos must be reviewed: they decide on surgery."]
 },
 "E-016": {
  stem: "A 14-year-old boy hit in the right eye by a hockey puck 1 h ago: blurred vision, blood level in the lower third of the anterior chamber, round pupil, no Seidel. What do you do?",
  options: ["NSAID for the pain, then a clinic review in a week", "Shield, head up; ophthalmologist immediately", "Pressure patch and bed rest lying flat", "Reassure: the blood always clears on its own"],
  explain: "Traumatic hyphema: rigid shield, head up, rest, analgesia without aspirin or NSAIDs, IOP and sickle cell screening; ophthalmologist immediately, then close reviews over the first 5 days.",
  deep: "**What it is:** a grade I hyphema, closed globe (round pupil, Seidel negative). **The dangers:** rebleeding, mostly within the first 5 days, and a rising IOP when blood clogs the meshwork. **What to do:** shield, head raised 45° or more, rest, acetaminophen; IOP, sickle cell; ophthalmologist immediately.",
  why: ["NSAIDs promote rebleeding, and a week leaves IOP and rebleeding unwatched.", "Correct: protect, let the blood settle, and have the eye seen without delay.", "A pressure patch presses on the eye, and lying flat lets the blood cover the pupil.", "The blood often clears, but rebleeding and IOP can cost the eye."]
 },
 "E-017": {
  stem: "A 22-year-old woman with sickle cell trait: small hyphema after an elbow to the eye, IOP 32 mmHg. Which drug must be avoided?",
  options: ["Topical timolol", "Acetazolamide", "Oral acetaminophen", "Topical cycloplegic"],
  explain: "In sickle cell disease or trait, carbonic anhydrase inhibitors (acetazolamide, dorzolamide) acidify the aqueous and promote sickling. Topical beta-blocker first; surgery earlier if IOP stays > 25 mmHg for over 24 h.",
  deep: "**The trap:** the reflex “acetazolamide” for a high IOP. **Why not:** it acidifies the aqueous; sickled cells clog the meshwork even more, and the optic nerve tolerates IOP poorly. Hyperosmotic agents are also to be avoided. **What to do:** topical beta-blocker, ophthalmologist immediately; chamber washout if IOP exceeds 25 mmHg for over 24 h.",
  why: ["A topical beta-blocker is the first choice to lower the IOP.", "Correct: acetazolamide promotes sickling in the eye.", "Acetaminophen is the analgesic to prefer (no aspirin or NSAIDs).", "A cycloplegic eases spasm and photophobia; it does not worsen sickling."]
 },
 "E-018": {
  stem: "After a traumatic hyphema, when does rebleeding most often happen?",
  options: ["Within the first 5 days", "Only during the first few hours", "After 3 to 4 weeks, on return to sport", "Once the blood has fully cleared"],
  explain: "Rebleeding happens mostly within the first 5 days and is often worse than the first bleed: rest, head up and close reviews during that period.",
  deep: "**Mechanism:** the clot plugging the torn vessel retracts and dissolves over the following days; the vessel can then bleed again. **What it changes:** relative rest, head up, no aspirin or NSAIDs, and close reviews over the first 5 days; come back immediately if vision drops again.",
  why: ["Correct: mostly within the first 5 days, often worse than the first bleed.", "The risk lasts several days, not just a few hours.", "The main risk comes much earlier.", "Once the blood has cleared, the main risk becomes angle-recession glaucoma."]
 },
 "E-019": {
  stem: "A 42-year-old man was grinding without glasses yesterday; since then, a gritty feeling in the right eye. Seidel negative, round pupil. What does the photo show and what do you do?",
  options: ["Subconjunctival hemorrhage: reassure, artificial tears", "Dendritic ulcer: antiviral and ophthalmologist", "Corneal iron fragment: removal at the slit lamp", "Irritated pinguecula: lubricant and routine follow-up"],
  explain: "A black dot on the cornea after grinding, Seidel negative: a superficial metallic foreign body. Removal with a cotton bud or a needle at the slit lamp, then a topical antibiotic; the rust ring is removed too.",
  deep: "**What it is:** an iron fragment lodged in the epithelium, with early rust. **Why this step:** with no high-speed projectile and no Seidel, the particle is superficial: a trained physician removes it at the slit lamp; otherwise, ophthalmologist within 24 h. **Trap:** never take-home anesthetic drops.",
  why: ["The redness is not the sign to retain: there is a black dot on the cornea.", "A dendrite is a branching green figure on fluorescein, not a black dot after grinding.", "Correct: superficial foreign body, removal then topical antibiotic.", "A pinguecula is a yellowish bump of the conjunctiva, not a black dot on the cornea."]
 },
 "E-020": {
  stem: "A 30-year-old woman: grit in the left eye since a gust of wind on a building site. Fluorescein gives the image below; no particle on the cornea. What do you do?",
  options: ["Evert the upper eyelid", "Prescribe anesthetic drops", "Apply a pressure patch for 24 h", "Order an orbital MRI"],
  explain: "Fine vertical scratches: a particle hidden under the upper lid scratches the cornea with every blink. Evert the lid and sweep the fornix with a moist cotton bud.",
  deep: "**What it is:** vertical fluorescein streaks, typical of a foreign body under the lid. **Why:** the particle is not on the cornea, it is stuck to the inner surface of the lid. **Afterwards:** a topical antibiotic until healed; review if the pain persists.",
  why: ["Correct: the particle is under the upper lid.", "Anesthetic drops are for examining, never to take home.", "A pressure patch does not help healing and leaves the particle in place.", "MRI has no role here, and it is dangerous if metal is possible."]
 },
 "E-021": {
  stem: "A 51-year-old man was striking a cold chisel with a hammer and felt a small impact to the right eye. Little pain, vision 6/9, a tiny corneal wound that barely takes up fluorescein. What do you do?",
  options: ["Topical antibiotic and review in 48 h", "Orbital MRI to locate the metal", "Search for and remove the particle with a needle at the slit lamp", "Rigid shield, orbital CT, ophthalmologist immediately"],
  explain: "Hammer on metal: a very fast fragment can cross the cornea through a tiny wound and stay inside the eye. Rigid shield, thin-slice orbital CT, ophthalmologist immediately; never MRI.",
  deep: "**The trap:** little pain and a small wound are falsely reassuring. **Why CT:** it shows a metallic foreign body inside the eye; MRI can move it and tear the eye. **Next:** closure and removal in the OR, antibiotic prophylaxis per protocol, tetanus.",
  why: ["Treating the surface without looking for a foreign body inside the eye lets endophthalmitis through.", "MRI can move a metal fragment: contraindicated.", "Probing a possibly penetrating wound risks opening the globe: CT first.", "Correct: a foreign body inside the eye until proven otherwise."]
 },
 "E-022": {
  stem: "A 72-year-old man: red, painful right eye for 3 days, blurred vision. Which sign dominates this photo, and what follows from it?",
  options: ["Redness of the fornices: viral conjunctivitis, compresses and artificial tears", "Ciliary injection: slit lamp and ophthalmologist immediately", "Subconjunctival patch: reassure and check the BP", "Red episcleral sector: oral NSAID and review in 3 weeks"],
  explain: "A tight red ring around the cornea, a dull cornea, fibrin in the chamber: ciliary injection. The inflammation is inside the eye: slit lamp, IOP and ophthalmologist immediately.",
  deep: "**What it is:** ciliary injection, a sign that the cornea, iris or ciliary body is involved. **Here:** neovascular glaucoma from ocular ischemia, but iritis, keratitis and angle closure give the same ring. **Why immediately:** blurred vision and pain are two red flags.",
  why: ["Conjunctivitis reddens mostly the periphery and fornices, not a ring at the limbus.", "Correct: a limbal ring, blurred vision, pain: the eye itself is involved.", "There is no flat sheet of blood, and the pain takes this out of the benign group.", "Episcleritis affects a sector, with no vision loss or fibrin in the chamber."]
 },
 "E-023": {
  stem: "A 28-year-old teacher: red right eye for 2 days, tearing, sandy feeling, preauricular node; the left eye is starting. Vision 6/6, clear cornea. For how long is she contagious?",
  options: ["About 24 h after starting antibiotic drops", "Only while the discharge is purulent", "She is not contagious if vision is normal", "About 10 to 14 days from symptom onset"],
  explain: "Adenoviral conjunctivitis: highly contagious, for about 10 to 14 days from onset. Hand hygiene, a separate towel, avoid close contact; an antibiotic is useless.",
  deep: "**What it is:** viral conjunctivitis (tearing, sandy feeling, preauricular node, the other eye following). **Why no antibiotic:** it shortens neither the illness nor the contagious period. **When to review:** no better in 7 to 10 days, vision dropping, pain or photophobia (corneal infiltrates).",
  why: ["Antibiotics change nothing in an adenovirus infection.", "Viral conjunctivitis has a watery discharge: contagion does not depend on pus.", "Normal vision does not prevent transmission.", "Correct: about 10 to 14 days; hand hygiene and no close contact."]
 },
 "E-024": {
  stem: "A 63-year-old man: 4 days ago, a black curtain over the left eye for 10 minutes. Seen in clinic today: normal exam, normal ESR and CRP. Where do you send him?",
  options: ["Stroke prevention clinic, as soon as possible", "No follow-up: the episode was more than 48 h ago", "Outpatient ophthalmologist within 3 months, not urgent", "Neurologist on the usual waiting list"],
  explain: "Amaurosis fugax more than 48 h ago: the stroke risk is still high. Assessment by a stroke prevention team as soon as possible: CT angiography of head and neck, ECG, secondary prevention.",
  deep: "**Why not the emergency department:** Canadian guidelines send TIAs within 48 h to the emergency department; beyond that, assessment remains a priority, by a stroke expert. **Why not reassure:** an operable carotid stenosis or atrial fibrillation may be the cause. **Normal ESR and CRP:** GCA becomes less likely.",
  why: ["Correct: a retinal TIA more than 48 h old, priority assessment.", "The stroke risk does not vanish after 48 h: the work-up is needed.", "Three months is too late to prevent a stroke.", "The usual waiting list delays a work-up that must be a priority."]
 },
 "E-025": {
  stem: "A 33-year-old man: corneal wound from a rusty fence wire. Primary vaccination complete; last tetanus booster 7 years ago. What do you do for tetanus?",
  options: ["Nothing: the booster was under 10 years ago", "Immune globulin alone, no vaccine", "Vaccine booster, no immune globulin", "Vaccine and tetanus immune globulin"],
  explain: "A dirty wound in a fully vaccinated patient: booster if the last one was more than 5 years ago. Immune globulin is reserved for incomplete (fewer than 3 doses) or unknown vaccination.",
  deep: "**The rule (Canadian Immunization Guide):** clean minor wound, booster after 10 years; any other wound, booster after 5 years. **Immune globulin:** only with fewer than 3 doses or unknown status, for a wound that is not clean and minor. **The rest:** rigid shield, nil by mouth, IV antibiotic, CT, ophthalmologist immediately.",
  why: ["The 10-year threshold applies to a clean minor wound, not a rusty wire.", "Immune globulin is only for incomplete or unknown primary vaccination.", "Correct: dirty wound, last booster more than 5 years ago.", "Immune globulin is useless in a patient who has had 3 doses."]
 },
 "E-026": {
  stem: "After a fall on his face, this man on an anticoagulant has the left eye shown: hard lids that cannot be opened, vision 6/60, left RAPD. No sign of an open globe. What is the first step?",
  options: ["Orbital CT, then decide from the image", "Lateral canthotomy and inferior cantholysis", "Cold compresses and review in 2 hours", "Pressure patch to stop the bleeding"],
  explain: "Tense lids, hemorrhagic chemosis, vision loss and an RAPD: orbital compartment syndrome. Canthotomy and cantholysis now, before the CT: the optic nerve is lost within hours.",
  deep: "**What it is:** a retrobulbar hemorrhage compressing the optic nerve in a closed orbit. **Why before CT:** the diagnosis is clinical; act ideally within 2 hours. **Threshold:** vision loss, RAPD, or IOP above 40 mmHg with proptosis. **Contraindication:** a possible open globe.",
  why: ["Waiting for the CT loses the time that saves the optic nerve.", "Correct: immediate decompression at the bedside.", "Two hours of waiting can cost the vision.", "A pressure patch adds pressure to an already full orbit."]
 },
 "E-027": {
  stem: "A 29-year-old man punched in the left eye: double vision on upgaze, numb left cheek. Here is his coronal CT. What instruction do you give right away?",
  options: ["Massage the eye to reduce the swelling", "Wear a rigid shield day and night", "Do upgaze exercises several times a day", "No nose blowing for several weeks"],
  explain: "Left orbital floor fracture: the orbit now communicates with the maxillary sinus. Nose blowing pushes air and germs into it: sinus precautions for 4 to 6 weeks. Diplopia on upgaze also calls for urgent ophthalmology referral.",
  deep: "**What the CT shows:** the left orbital floor broken and pushed down toward the maxillary sinus. **Why no nose blowing:** orbital emphysema and risk of infection. **Next:** full eye exam; diplopia on upgaze calls for urgent ophthalmology referral (without an urgent criterion: a visit in 1 to 2 weeks); surgery if disabling diplopia persists after 2 to 3 weeks or if enophthalmos is troublesome.",
  why: ["Massaging the eye has no role and can be dangerous after trauma.", "The shield is for an open globe, not for a floor fracture.", "Exercises do not free a trapped muscle and have no role here.", "Correct: sinus precautions for 4 to 6 weeks."]
 },
 "E-028": {
  stem: "A 16-year-old boy, grade I traumatic hyphema since yesterday, IOP 22 mmHg; parents from Haiti, sickle cell status unknown. What do you do before choosing an IOP treatment?",
  options: ["Check the INR and the activated partial thromboplastin time", "Order a sickle cell screen", "Do a B-scan ultrasound of the injured eye", "Do gonioscopy the same day"],
  explain: "African or Caribbean origin and unknown status: screen for sickle cell disease. In sickle cell disease or trait, carbonic anhydrase inhibitors and hyperosmotics are avoided, and IOP thresholds are lower.",
  deep: "**Why:** sickled red cells block the trabecular meshwork faster and the optic nerve tolerates IOP less well. **Consequences:** no acetazolamide or dorzolamide; surgery if the IOP stays above 25 mmHg for more than 24 h. **Why not gonioscopy now:** it presses on the eye and can trigger a rebleed; it comes later.",
  why: ["A coagulation work-up may help, but it does not change the choice of IOP treatment.", "Correct: sickle cell status guides treatment and thresholds.", "A B-scan does not help choose the IOP treatment.", "Gonioscopy comes after the blood clears: it can trigger a rebleed."]
 },
 "E-029": {
  stem: "A 32-year-old man punched in the left eye yesterday. Acuity 6/6. When the swollen lid is lifted, he sees double looking up. Here is the coronal CT. What do you do?",
  options: ["Urgent ophthalmology referral, without waiting", "No nose blowing and see ophthalmology in 1 to 2 weeks", "Wait 3 weeks before any opinion", "Reassure: the acuity is normal"],
  explain: "Binocular diplopia when the lid is lifted (upgaze) with periocular edema: a criterion for urgent referral, even with normal acuity. The CT shows herniation into the maxillary sinus.",
  deep: "**What the CT shows:** a broken orbital floor, fat and muscle herniated into the sinus. **Why urgent:** binocular diplopia with the lid lifted can signal muscle entrapment. **The other criteria:** possible ruptured globe, acuity of 6/12 (20/40) or worse, entrapment on CT. **In every case:** no nose blowing for 4 to 6 weeks.",
  why: ["Correct: binocular diplopia with the lid lifted and edema = urgent referral.", "An outpatient visit in 1 to 2 weeks is for a fracture with no urgent criterion; here there is one.", "Waiting without an opinion risks leaving a muscle entrapped.", "Normal acuity does not rule out entrapment: the diplopia decides."]
 },
 "E-030": {
  stem: "A 28-year-old woman hit in the right eye by a soccer ball yesterday: CT with a floor fracture and no visible herniation, quiet eye, no diplopia. Acuity 6/15 right, 6/6 left. What do you do?",
  options: ["Outpatient ophthalmology in 1 to 2 weeks", "No nose blowing and review if needed", "Oral prednisone and a check in 4 weeks", "Urgent referral: acuity of 6/12 or worse"],
  explain: "An acuity of 6/12 (20/40) or worse after a floor fracture is a criterion for urgent referral: rule out an open globe, hyphema, detachment or optic neuropathy.",
  deep: "**Why urgent:** the fracture alone does not explain reduced acuity; the globe or optic nerve must be examined. **The other criteria:** possible ruptured globe, binocular diplopia with the lid lifted and edema, entrapment on CT. **Otherwise:** outpatient visit in 1 to 2 weeks, no nose blowing.",
  why: ["The 1 to 2 week delay applies without an urgent criterion; here the acuity is one.", "Sinus precautions help but do not address the reduced acuity.", "A steroid neither explains nor treats unexplained reduced acuity.", "Correct: acuity of 6/12 or worse = urgent referral."]
 },
 "E-031": {
  stem: "A 40-year-old man: a superficial iron fragment removed from the cornea, off the visual axis, rust ring included; Seidel negative, no contact lenses. Which prescription is most appropriate?",
  options: ["Pressure patch for 24 h", "Broad-spectrum topical antibiotic, then review at 24 h", "Cycloplegic and topical steroid straight away", "Anesthetic drops to use as needed"],
  explain: "After removal: broad-spectrum topical antibiotic, oral analgesic, tetanus if indicated, and reassessment at 24 h. Patching, topical NSAIDs, steroids and cycloplegics improve neither pain nor healing.",
  deep: "**What helps:** the antibiotic may prevent superinfection (antipseudomonal cover in a contact lens wearer); the 24 h reassessment catches a poor course. **What does not help:** patch, topical NSAID, steroid, cycloplegic. **Trap:** take-home anesthetic masks pain and slows healing.",
  why: ["The patch improves neither pain nor healing.", "Correct: topical antibiotic, oral analgesic, recheck at 24 h.", "A steroid and a cycloplegic do not improve healing in this situation.", "Take-home anesthetic masks keratitis and stops the epithelium healing."]
 },
 "E-033": {
  stem: "A 30-year-old man was punched: a 1 cm wound of the right lower lid, medial to the punctum, with tearing since the blow. Acuity 6/6, round pupil. What is the best plan?",
  options: ["Suture it now with 6-0 thread and review in 5 days", "Ophthalmologist within 24 h: probable canalicular laceration", "Antibiotic ointment and review in 2 weeks", "Orbital MRI before any decision"],
  explain: "A wound medial to the punctum with tearing: canalicular laceration until proven otherwise. The ophthalmologist probes it and repairs it over a stent, ideally within 24 h.",
  deep: "**What it is:** the canaliculus runs in the lid, medial to the punctum; cut and not repaired, it leaves permanent tearing. **Why 24 h:** the repair is precise and done in the OR; the eye itself was examined first (normal here). **Traps:** a skin suture alone closes over the cut canaliculus; if a foreign body is possible, CT, never MRI.",
  why: ["A skin suture alone leaves the canaliculus cut: permanent tearing.", "Correct: wound medial to the punctum plus tearing = canaliculus; ophthalmologist within 24 h.", "Local care suits only a simple superficial wound with the margin and canaliculus spared.", "MRI is not indicated; if a foreign body is possible, CT is the imaging of choice."]
 },
 "E-034": {
  stem: "A 55-year-old man fell onto a branch: a small lid wound looks minor, but he reports blurred vision and the pupil is slightly oval. What do you do first?",
  options: ["Suture the lid wound, then examine the eye", "Local care, review in 1 week", "Rigid shield, CT, ophthalmologist immediately: possible open globe", "Antibiotic ointment and a pressure patch"],
  explain: "A lid wound with reduced vision and an irregular pupil: open globe until proven otherwise. Examine the eye before the lid; shield, CT, ophthalmologist immediately.",
  deep: "**Why the eye first:** a lid wound can hide a penetrating injury or a foreign body. **What to do:** rigid shield without pressure, nil by mouth, CT of the orbits (never MRI), ophthalmologist immediately. **Trap:** a pressure patch or manipulation of the globe.",
  why: ["Suturing first delays the diagnosis of an open globe.", "Local care and a week's delay are unsafe with reduced vision and an irregular pupil.", "Correct: examine the eye before the lid; shield, CT, ophthalmologist immediately.", "A pressure patch can push intraocular contents out through the wound."]
 },
 "E-035": {
  stem: "A 29-year-old man: right eye red and painful for 2 days, he squints in the light, vision slightly blurred. Tight redness around the cornea, smaller right pupil, no discharge. What is the most likely diagnosis?",
  options: ["Anterior uveitis (iritis)", "Early viral conjunctivitis", "Acute angle closure", "Subconjunctival hemorrhage"],
  explain: "Pain, photophobia, a red ring at the limbus (ciliary injection) and a small pupil: the inflammation is inside the eye, this is iritis. The slit lamp confirms it: cells and flare in the anterior chamber.",
  deep: "**What it is:** inflammation of the iris and ciliary body; sphincter spasm narrows the pupil, ciliary muscle spasm hurts. **What sets it apart:** conjunctivitis is reddest toward the fornices and spares the pupil; angle closure gives a fixed mid-dilated pupil and a hazy cornea. **What to do:** ophthalmologist immediately, with no steroid drop before.",
  why: ["Correct: pain, photophobia, ciliary injection and a small pupil mean iritis.", "Conjunctivitis is reddest at the periphery, with discharge, without real pain or an abnormal pupil.", "Angle closure gives a fixed mid-dilated pupil, a hazy cornea and a very high IOP.", "A subconjunctival hemorrhage is a flat, painless red patch with a normal pupil."]
 },
 "E-036": {
  stem: "A 41-year-old woman at a walk-in clinic: left eye red and painful since yesterday, photophobia, a red ring at the limbus, smaller left pupil. No fluorescein uptake; no slit lamp on site. What do you do?",
  options: ["Prednisolone 1% drops and review in 1 week", "Ophthalmologist immediately, no steroid before", "Topical antibiotic, review if not better in 7 days", "Oral anti-inflammatory, sunglasses, routine follow-up"],
  explain: "Probable iritis: diagnosis and treatment happen at the slit lamp, with the ophthalmologist, immediately. A steroid drop given blind can worsen herpetic or fungal keratitis and raise IOP.",
  deep: "**Why no steroid:** without a slit lamp, you see neither the cells of uveitis nor a keratitis that steroids worsen; they also raise IOP. **What the ophthalmologist will do:** a tapering topical steroid and a cycloplegic, IOP and fundus. **Trap:** an antibiotic for “conjunctivitis” delays the diagnosis.",
  why: ["Trap: a steroid given blind worsens herpetic or fungal keratitis and raises IOP.", "Correct: probable iritis, slit lamp first; no steroid drop before.", "An antibiotic does not treat iritis and delays the diagnosis by a week.", "An oral anti-inflammatory does not replace the slit-lamp exam; the delay is dangerous."]
 },
 "E-037": {
  stem: "In anterior uveitis, the ophthalmologist prescribes a cycloplegic as well as the topical steroid. What is it mainly for?",
  options: ["To lower IOP by opening the meshwork", "To replace the steroid if IOP rises", "To ease the spasm and prevent synechiae", "To treat an associated herpes virus infection"],
  explain: "The cycloplegic relaxes the ciliary muscle (less pain and photophobia) and dilates the pupil: the iris no longer sticks to the lens, and recent synechiae can break.",
  deep: "**Mechanism:** in iritis, the ciliary muscle and the iris sphincter contract: pain and a small pupil; the inflamed iris sticks to the lens (posterior synechiae). **The cycloplegic** paralyses these muscles: relief and a dilated pupil. **Caution:** it is given once angle closure is ruled out.",
  why: ["It does not lower IOP; it can even trigger an attack in a narrow angle.", "It does not replace the steroid, the only one that puts out the inflammation.", "Correct: relaxing the ciliary muscle and dilating the pupil, against pain and synechiae.", "Herpetic uveitis is treated with an oral antiviral, not with the cycloplegic."]
 },
 "E-038": {
  stem: "A 46-year-old woman: third uveitis in the left eye in 2 years, always the same eye. IOP 38 mmHg during the attack, patchy iris atrophy, reduced corneal sensation. Which cause do you fear first?",
  options: ["HLA-B27 uveitis", "Sarcoid uveitis", "Pigment dispersion", "Herpetic uveitis"],
  explain: "Uveitis in one eye only, recurrent, with high IOP, patchy iris atrophy and reduced corneal sensation: herpes is the cause to fear. The ophthalmologist adds an oral antiviral to the topical steroid.",
  deep: "**Clues:** herpetic uveitis affects one eye, often raises IOP a lot and leaves patches of iris atrophy; corneal sensation is reduced. **Treatment:** an oral antiviral (valacyclovir 1 g three times a day) with the topical steroid; an IOP-lowering drop if IOP is high. **Trap:** a steroid alone, without the antiviral.",
  why: ["HLA-B27 uveitis often switches from one eye to the other, with a rather low IOP and no patchy atrophy.", "Sarcoidosis rather gives a granulomatous uveitis in both eyes.", "Pigment dispersion raises IOP without recurrent uveitis or reduced corneal sensation.", "Correct: one eye, high IOP, patchy iris atrophy, reduced corneal sensation: herpes."]
 },
 "E-039": {
  stem: "A 34-year-old man: second iritis in a year, the other eye this time. For months, low back pain has woken him at night, and morning stiffness eases as he moves. Once the eye is treated, what is the next step?",
  options: ["HLA-B27, sacroiliac X-ray, rheumatology", "No work-up: iritis often recurs without any cause", "Brain MRI for multiple sclerosis", "Oral antibiotic for reactive arthritis"],
  explain: "Iritis recurring in one eye then the other, with inflammatory low back pain: HLA-B27 spondyloarthritis is likely. HLA-B27, sacroiliac X-ray and rheumatology; a disease-modifying treatment can reduce recurrences.",
  deep: "**Clues:** about half of acute anterior uveitis is HLA-B27 related; it affects young adults and often switches from one eye to the other. Night-time low back pain with morning stiffness that eases with movement suggests spondyloarthritis. **Next step:** HLA-B27, sacroiliac X-ray, rheumatology; syphilis is also looked for in recurrent uveitis.",
  why: ["Correct: recurrence and inflammatory back pain: look for HLA-B27 spondyloarthritis.", "Recurrent iritis deserves a work-up: a treatable systemic disease may be hiding.", "Nothing here suggests a neurological disease; a brain MRI is not indicated.", "Reactive arthritis is one of the HLA-B27 diseases; a blind antibiotic does not replace the work-up."]
 },
 "E-045": {
  stem: "A 40-year-old woman falls against a coffee table: a 2 cm wound of the upper lid, through the skin and wider than a quarter of the lid; lid margin intact, far from the punctum, no visible fat. Acuity 6/6, round pupil. What next?",
  options: ["Repair in the operating room by the ophthalmologist within 24 h", "CT of the orbits and facial bones right away", "Oral antibiotic for 10 days, without wound care", "Irrigation, debris removal, then a fine suture"],
  explain: "Intact lid margin, no fat, unharmed eye: a simple wound. Too large for glue or ointment alone: irrigation, debris removal, fine suture, stitches out at 5 to 7 days.",
  deep: "**Clues:** wound far from the punctum, lid margin intact, with no fat or ptosis; the eye is examined first and is normal. **What to do:** irrigation, debris removal, fine suture (glue or ointment is enough for a horizontal, superficial wound under a quarter of the lid); an oral antibiotic is given only if the wound is dirty or it is a bite.",
  why: ["Intact lid margin, no fat or ptosis: operating-room repair is kept for complex wounds.", "No severe trauma or sign of fracture or foreign body: CT is not needed.", "Oral antibiotics are kept for dirty wounds and bites; they do not replace wound care.", "Correct: simple wound, local care and a fine suture."]
 },
 "E-046": {
  stem: "A 45-year-old man, glass shard: a 2 cm wound of the left upper lid, with yellow fat visible in the wound. Acuity 6/6, round pupil. What does the fat mean and what do you do?",
  options: ["Normal fat under the skin, harmless: simple suture in the emergency room", "Orbital septum pierced: deep wound, ophthalmologist within 24 h", "Lid swelling: cold compresses, return in one week", "Canaliculus cut: probing and repair on site without an ophthalmologist"],
  explain: "Visible fat means a pierced orbital septum: a deep wound, with possible levator damage. Ophthalmologist within 24 h, after the eye has been examined.",
  deep: "**Clues:** the orbital septum holds back the fat; visible fat means a pierced septum. The lid levator may be involved: look for ptosis. **What to do:** examine the eye first, then ophthalmologist within 24 h; this is not a wound to suture lightly.",
  why: ["Trap: the fat is not harmless here, it shows the septum is pierced.", "Correct: visible fat, pierced septum, deep wound: ophthalmologist within 24 h.", "This is not swelling alone: the wound is open and deep.", "The canaliculus is sought near the punctum, not for visible fat; probing belongs to the ophthalmologist."]
 },
 "E-047": {
  stem: "A 74-year-old man with atrial fibrillation: painless loss of vision in the right eye for 3 hours. Right RAPD, pale retina with a cherry-red spot at the macula. Where do you send him?",
  options: ["Ophthalmology visit next week, then a cardiac work-up", "Ophthalmology clinic within 24 h, with ESR and CRP beforehand", "Pressure-lowering drops and return only if pain appears", "Emergency at a stroke center: MRI, carotids, heart rhythm"],
  explain: "Painless loss, RAPD, pale retina and a cherry-red spot: central retinal artery occlusion. It is treated like a stroke: emergency at a stroke center, immediately.",
  deep: "**Clues:** painless loss in one eye, RAPD, white retina with a cherry-red spot, atrial fibrillation as the source of emboli. **What to do:** immediate emergency referral to a stroke center (diffusion MRI, carotids, heart rhythm); the ophthalmologist is called in parallel.",
  why: ["Waiting a week loses the useful time: the central artery is treated like a stroke.", "ESR and CRP serve for arteritis after age 50, but do not replace the stroke pathway.", "Nothing suggests acute glaucoma: the eye is neither painful nor red.", "Correct: central artery occlusion, emergency at a stroke center."]
 },
 "E-048": {
  stem: "A 26-year-old woman: vision loss in the left eye for 2 days, with pain on eye movement. Acuity 6/24, left RAPD, normal fundus. What is the time frame for the ophthalmologist?",
  options: ["Within 24 h: probable optic neuritis", "Immediately, via the stroke center, like an arterial occlusion", "High-dose corticosteroids without delay, as for arteritis", "Regular ophthalmology follow-up, no particular urgency"],
  explain: "Young adult, pain on movement, RAPD and normal fundus: typical optic neuritis. Ophthalmologist within 24 h; arteritis and eye stroke point to other profiles.",
  deep: "**Clues:** optic neuritis affects young adults, with pain on eye movement; the disc is often normal. **What to do:** typical neuritis: ophthalmologist within 24 h; corticosteroids without delay are for arteritis after age 50, and the stroke pathway for painless loss with a pale retina.",
  why: ["Correct: typical optic neuritis, ophthalmologist within 24 h.", "Trap: the stroke pathway is for painless loss with a pale retina, not this painful picture.", "Giant cell arteritis is sought after age 50, with headache or jaw claudication.", "Sudden vision loss is not followed routinely: the time frame is 24 h."]
 }
});

G.OPH_EN.bonus = Object.assign(G.OPH_EN.bonus || {}, {
 E: [
  { title: "Eyelid laceration", en: "Eyelid laceration", clue: "A wound involving the lid margin or the inner corner (lacrimal canaliculus), or fat visible in the wound.", action: "Rule out an open globe first; lid margin, canaliculus or fat: repair by the ophthalmologist; tetanus." },
  { title: "Ultraviolet keratitis", en: "Ultraviolet keratitis", clue: "Severe pain in both eyes a few hours after welding without a mask or a sunny day on snow; fine punctate keratitis.", action: "Lubricants, oral analgesia; never take-home anesthetic drops; heals in 1 to 3 days, review if it does not." },
  { title: "Traumatic iritis", en: "Traumatic iritis", clue: "In the days after a blow: photophobia, pain, ciliary injection, cells in the anterior chamber.", action: "Ophthalmologist: cycloplegic and topical corticosteroid, IOP check." },
  { title: "Traumatic mydriasis", en: "Traumatic mydriasis", clue: "A larger, irregular pupil after a direct blow to the eye: torn iris sphincter.", action: "Before concluding, rule out a third nerve palsy (ptosis, diplopia, headache, head injury); otherwise no urgent treatment." },
  { title: "Commotio retinae", en: "Commotio retinae", clue: "After a blow: whitish retina at the posterior pole or periphery, with no visible tear; vision sometimes reduced.", action: "Full dilated exam to look for a tear or detachment; often recovers on its own within a few weeks." }
 ]
});
