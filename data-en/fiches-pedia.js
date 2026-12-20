// English overlay for module G (pediatrics and strabismus): fiches, high-yield layer, photos, quiz.
// Same keys as the French sources (data/fiches-pedia.js, data/hy-pedia.js, data/ext-pedia.js, data/quiz-g.js); arrays replace the French ones.
// One block per fiche, so that fiches can be added without touching the others.
var G = (typeof window !== 'undefined') ? window : globalThis;
G.OPH_EN = G.OPH_EN || {};
G.OPH_EN.fiches = G.OPH_EN.fiches || {};
G.OPH_EN.hy = G.OPH_EN.hy || {};
G.OPH_EN.quiz = G.OPH_EN.quiz || {};

/* ===== G1 · Leukocoria and retinoblastoma ===== */
Object.assign(G.OPH_EN.fiches, {
"p-leucocorie": {
 sources: [
  "Gallie BL et al., National Retinoblastoma Strategy: Canadian Guidelines for Care, Can J Ophthalmol 2009;44(Suppl 2)",
  "Canadian Paediatric Society, Vision screening in infants, children and youth (Amit M), Paediatr Child Health 2009;14:246-8",
  "AAP, Red reflex examination in neonates, infants, and children, Pediatrics 2008;122:1401-4",
  "EyeWiki: Retinoblastoma; Leukocoria"
 ],
 title: "Leukocoria and retinoblastoma",
 oneLiner: "A white pupillary reflex in a child: retinoblastoma until proven otherwise; ophthalmologist within 72 h, even if the child seems to see well.",
 definition: "Leukocoria is a white reflex in the pupil instead of the red reflex. In a child, it is retinoblastoma until proven otherwise: ophthalmologist within 72 h.",
 compare: {
  title: "The red reflex, at 1 m in dim light",
  normal: { caption: "Two equal red reflexes" },
  patho: { caption: "White reflex on the right", reveal: [
   "White right pupil: the light comes back from a white mass, not from the red fundus.",
   "Leukocoria: retinoblastoma until proven otherwise, ophthalmologist within 72 h.",
   "An absent or spotted reflex (cataract) is referred just as fast."
  ] }
 },
 anatomy: { text: "The red reflex is light returned by the retina and choroid through a clear cornea, lens and vitreous. Any opacity along this path (cataract, cloudy vitreous, tumor or detached retina) dims, spots or whitens it. Retinoblastoma arises from the immature retina, almost always before age 5, when a cell loses both copies of the RB1 gene." },
 causal: {
  title: "From red reflex to white reflex",
  steps: [
   { label: "Both RB1 copies lost", detail: "A cell of the immature retina loses both copies of the RB1 gene; in almost half of children, the first loss is in every cell: the hereditary form, often a new mutation.", kind: "cause" },
   { label: "White tumor in the retina", detail: "It grows into the vitreous or under the retina, often with calcifications.", kind: "lesion" },
   { label: "White reflex: leukocoria", detail: "The tumor sends back white light; parents often see it first on a flash photo.", kind: "signe" },
   { label: "Strabismus", detail: "A macular tumor prevents fixation: the eye drifts. It is the second way it is discovered.", kind: "signe" },
   { label: "Spread outside the eye", detail: "Untreated: optic nerve, orbit, brain. Caught early, retinoblastoma is cured in 98% of cases in Canada.", kind: "complication" }
  ],
  levers: [
   { at: 2, label: "Red reflex at every visit", detail: "From birth and at every well-child visit: a white, absent or asymmetric reflex is referred." },
   { at: 3, label: "Ophthalmologist within 72 h", detail: "Full dilated exam, often under anesthesia: confirms the tumor, its extent and the state of the other eye." },
   { at: 4, label: "Specialized center", detail: "Chemotherapy (intra-arterial, intravenous or intravitreal), laser, cryotherapy, brachytherapy or enucleation; genetic counselling." }
  ]
 },
 risk: [
  "Under 5, especially under 2",
  "Parent or sibling with retinoblastoma",
  "Retinoblastoma in one eye: the other eye is at risk if the form is hereditary",
  "13q deletion (developmental delay, dysmorphic features)"
 ],
 presentation: [
  "White pupil noticed by the parents, often on a flash photo",
  "New strabismus",
  "Absent or asymmetric red reflex at screening",
  "Advanced form: red, painful or enlarged eye, heterochromia",
  "The child plays normally: the other eye hides the vision loss"
 ],
 exam: {
  signs: [
   { sign: "White, absent or asymmetric reflex (Brückner)", why: "The alerting sign: refer it without waiting for a second exam to confirm it." },
   { sign: "Strabismus", why: "A macular tumor prevents fixation; every strabismus needs a red reflex check." },
   { sign: "Vascularized white mass, calcifications, vitreous seeds", why: "Seen on dilated fundus exam by the ophthalmologist, often under anesthesia." },
   { sign: "Heterochromia, hyphema, pseudo-hypopyon", why: "Advanced forms: a child’s red eye with an abnormal reflex is seen the same day." }
  ],
  tests: [
   { test: "Red reflex (Brückner test)", when: "At every well-child visit from birth, and for any strabismus", read: "Direct ophthalmoscope at about 1 m, dark room, both pupils in the beam: two equal red reflexes = normal." },
   { test: "Dilated fundus exam by the ophthalmologist", when: "Within 72 h for leukocoria", read: "Confirms the tumor, its extent and the state of the other eye." },
   { test: "B-scan, MRI of the orbits and brain", when: "By the specialized team", read: "Calcifications on ultrasound; MRI for the optic nerve and brain. CT is avoided: X-rays in a possible RB1 carrier." },
   { test: "Blood test for an RB1 mutation", when: "Every affected child, then the family", read: "Both eyes affected = almost certainly a carrier; guides screening of siblings." }
  ]
 },
 ddx: [
  { dx: "Congenital cataract", clue: "Opaque lens, absent or spotted reflex; a dense cataract is operated at about 4 to 8 weeks (Congenital cataract topic)." },
  { dx: "Coats disease", clue: "A boy, one eye: dilated retinal vessels and yellow exudates, no calcification." },
  { dx: "Advanced retinopathy of prematurity", clue: "Former very preterm infant: retina pulled or detached behind the lens." },
  { dx: "Ocular toxocariasis", clue: "Older child, contact with puppies: white granuloma, traction, inflammation." },
  { dx: "Persistent fetal vasculature", clue: "From birth: smaller eye, white membrane behind the lens." }
 ],
 redFlags: [
  "White reflex, on a photo or on exam: ophthalmologist within 72 h",
  "Absent or asymmetric reflex, or strabismus with an abnormal reflex: same delay",
  "Parent or sibling with retinoblastoma: specialized screening from birth"
 ],
 cat: {
  vignette: "A 14-month-old: on flash photos, the left pupil is white. He plays normally.",
  algo: [
   { q: "White reflex, on a photo or on exam?", yes: { t: "Rule out retinoblastoma: ophthalmologist within 72 h.", urgent: true }, no: "", noGo: 1 },
   { q: "Absent, dull or asymmetric reflex?", yes: { t: "Possible cataract or tumor: ophthalmologist within 72 h.", urgent: true }, no: "", noGo: 2 },
   { q: "Strabismus or nystagmus?", yes: "Refer to ophthalmology this week: rule out an organic cause.", no: "", noGo: 3 },
   { q: "Parent or sibling with retinoblastoma?", yes: "Refer this week: specialized screening from birth.", no: "Normal: routine follow-up, red reflex at every visit." }
  ],
  phases: [
   { phase: "medical", items: ["Intra-arterial, intravenous or intravitreal chemotherapy depending on stage, in a specialized center"] },
   { phase: "laser", items: ["Laser or cryotherapy for small tumors, often after chemotherapy"] },
   { phase: "chirurgie", items: ["Enucleation of an eye with no visual hope, to save the child’s life; plaque brachytherapy for a medium tumor"] },
   { phase: "suivi", items: ["Close exams under anesthesia; screening of siblings according to RB1", "RB1 carrier: risk of a second cancer (sarcomas); avoid unnecessary X-rays"] }
  ],
  local: "In Quebec, an optometrist’s eye exam is covered by the RAMQ under 18: the optometrist can do the first dilated exam and refer urgently. Retinoblastoma is treated in a tertiary pediatric center with an ocular oncology team."
 },
 treatments: [
  { name: "Intra-arterial chemotherapy", how: "A catheter advanced to the ophthalmic artery delivers chemotherapy straight to the eye.", why: "Tumor in one eye, advanced but still salvageable.", pros: "High doses in the eye, little systemic toxicity.", cons: "Interventional radiology, expert centers only.", cx: "Vascular occlusion of the eye, skin changes on the forehead." },
  { name: "Intravenous chemotherapy", how: "Several IV cycles, then local treatment of the shrunken tumors.", why: "Both eyes affected, or risk of spread outside the eye.", pros: "Treats both eyes and the risk of spread.", cons: "Systemic toxicity.", cx: "Neutropenia, infections, hearing loss." },
  { name: "Local treatments", how: "Laser or cryotherapy for small tumors; a radioactive plaque sutured to the sclera (brachytherapy) for a medium tumor.", why: "Small tumors, or consolidation after chemotherapy.", pros: "Keep the eye and often vision.", cons: "Several sessions under anesthesia.", cx: "Retinal scars, cataract." },
  { name: "Enucleation", how: "Removal of the eye with an orbital implant, then a prosthesis.", why: "Eye with no visual hope, or signs of risk of spread.", pros: "Cures most tumors confined to the eye; the optic nerve can be examined.", cons: "Loss of the eye.", cx: "Implant exposure or migration." }
 ],
 pearls: [
  { q: "A mother shows a flash photo where her child’s pupil is white. Your exam is normal. Do you reassure her?", a: "No. A white reflex on a photo is taken seriously: the tumor only whitens the pupil at certain angles. Refer for a dilated exam within 72 h." },
  { q: "Why can a child with retinoblastoma seem to see well?", a: "The other eye sees normally, and a toddler does not complain about one eye failing. Leukocoria and strabismus raise the alarm, not vision." },
  { q: "Retinoblastoma in both eyes: what does it mean for the family?", a: "The child almost always carries an RB1 mutation: each of their future children has a 50% risk of inheriting it. Genetic testing, then screening of siblings from birth." }
 ],
 mnemonic: { title: "“Red, relax; white, rush”", text: "**Red** and equal: normal. **White**, absent or asymmetric: ophthalmologist within **72 h**." },
 treatment: {
  first: [
   "**You**: red reflex of both eyes at 1 m, in dim light; ask to see the photo. White, absent or asymmetric reflex: phone ophthalmology, not just a letter.",
   "**Ophthalmologist**: dilated fundus exam, often under anesthesia; imaging and treatment in a specialized center."
  ],
  refer: "Refer to ophthalmology: within 24 h, by direct phone call, for an exam within 72 h at the latest; this week for strabismus, nystagmus or a family history; caught early, retinoblastoma is cured in 98% of cases.",
  pitfall: [
   "**Flash photo** dismissed because your exam is normal: the tumor only whitens the pupil at certain angles.",
   "**Strabismus** referred without checking the red reflex: it is the second way retinoblastoma presents."
  ],
  qc: ["Leukocoria: phone ophthalmology directly, no detour through a letter or another appointment.", "Treatment in a tertiary pediatric center with ocular oncology."]
 }
}
});
Object.assign(G.OPH_EN.hy, {
 "p-leucocorie": {
  essentials: [
   "**White reflex** in a child: **retinoblastoma** until proven otherwise.",
   "Ophthalmologist **within 72 h**; a flash photo is enough.",
   "**Brückner** at every visit: two equal red reflexes.",
   "**Strabismus**: always check the red reflex."
  ],
  cloze: [
   "The [[Brückner|Bruckner]] test compares the two red reflexes at about 1 m.",
   "Retinoblastoma arises from the loss of both copies of the [[RB1]] gene.",
   "White reflex in a child: ophthalmologist within [[72 h|72 hours|3 days]].",
   "After leukocoria, the second way retinoblastoma presents is [[strabismus]].",
   "For retinoblastoma imaging, [[MRI]] is preferred to CT."
  ],
  triage: [
   { s: "An 18-month-old boy: his mother saw a white pupil on Christmas photos. He plays normally.", u: "urgent", why: "Leukocoria: rule out retinoblastoma; phone ophthalmology directly, exam within 72 h." },
   { s: "A 2-month-old: absent red reflex on the right in the office; he fixes poorly with that eye.", u: "urgent", why: "Congenital cataract or tumor: refer without delay; a dense cataract is operated in the first weeks." },
   { s: "A 4-year-old girl: equal red reflexes, centered corneal reflexes, acuity 6/9 in both eyes.", u: "routine", why: "Normal exam for age: continue screening at the usual visits." }
  ],
  cues: ["White pupil on a flash photo", "Absent or asymmetric red reflex on Brückner"]
 }
});
Object.assign(G.OPH_EN.quiz, {
 "G-001": {
  stem: "A 15-month-old girl: her parents show a flash photo where her right pupil is white. On your exam, the red reflexes look equal and she follows objects well. What do you do?",
  options: ["Reassure: a flash reflex is often misleading", "Ophthalmologist, dilated exam within 72 h", "Recheck the reflex at the next vaccination", "Order an orbital CT before referring"],
  explain: "A white reflex on a photo is taken seriously, even if your exam is normal: the tumor only whitens the pupil at certain angles. Phone ophthalmology directly, dilated exam within 72 h.",
  deep: "**What it is:** reported leukocoria, so retinoblastoma until proven otherwise. **Why not reassure:** your office reflex can be normal if the tumor is peripheral or the angle hides it; only a dilated fundus exam settles it. **Why not CT:** X-rays are avoided in a possible RB1 carrier; MRI is done in a specialized center, after the exam. **What to do:** phone ophthalmology, exam within 72 h (Canadian guidelines).",
  why: ["Trap: a normal office exam does not rule out a tumor the photo revealed.", "Correct: the photo is enough; dilated fundus exam by the ophthalmologist within 72 h.", "Waiting weeks lets a tumor grow and spread outside the eye.", "CT irradiates a child who may carry RB1 and delays the exam that settles it."]
 },
 "G-002": {
  stem: "A 3-year-old boy: his left eye has turned in for 2 months. On the Brückner test, the left reflex is white-yellow, the right one red. Which diagnosis must be ruled out first?",
  options: ["Accommodative esotropia", "Pseudostrabismus from epicanthus", "Left sixth nerve palsy", "Retinoblastoma of the left eye"],
  explain: "Strabismus with an abnormal reflex suggests an organic cause: a macular tumor prevents fixation and the eye drifts. Rule out retinoblastoma, ophthalmologist within 72 h.",
  deep: "**The reasoning:** a strabismus is only “functional” once the red reflex has been checked. Here the reflex of the deviated eye is abnormal: the eye drifts because it sees poorly. **What it is:** retinoblastoma until proven otherwise (strabismus is its second presentation), then cataract, Coats disease, toxocariasis. **What to do:** ophthalmologist within 72 h.",
  why: ["Accommodative esotropia does not explain a white-yellow reflex.", "Pseudostrabismus has normal, symmetric reflexes.", "A sixth nerve palsy does not change the color of the reflex.", "Correct: strabismus with an abnormal reflex = rule out retinoblastoma first."]
 },
 "G-003": {
  stem: "A 3-week-old newborn: absent red reflex on the left, normal on the right. Which cause is most likely at this age, and what is at stake?",
  options: ["Congenital cataract: operate in the first weeks", "Chemical conjunctivitis: it clears by itself in 48 h", "Retinopathy of prematurity: laser within the week", "Congenital glaucoma: drops and yearly follow-up"],
  explain: "An opaque lens blocks the reflex. A dense cataract deprives the retina of a sharp image during the critical period: profound amblyopia if it is not operated in the first weeks.",
  deep: "**What it is:** a congenital cataract, the most common cause of an absent reflex at birth (retinoblastoma must still be ruled out). **Why it is urgent:** the brain receives no sharp image from this eye; deprivation amblyopia is the deepest and fastest. **What to do:** ophthalmologist without delay; surgery for a dense cataract in the first weeks of life, then optical correction and patching.",
  why: ["Correct: dense cataract, deprivation amblyopia; surgery in the first weeks.", "Conjunctivitis reddens the eye but does not abolish the red reflex.", "A term baby does not have retinopathy of prematurity; it does not present this way.", "Congenital glaucoma gives a large cloudy cornea and tearing, not an isolated absent reflex; it is treated surgically."]
 }
});

/* ===== G2 · Childhood strabismus ===== */
Object.assign(G.OPH_EN.fiches, {
"p-strabisme": {
 sources: [
  "AAO Preferred Practice Pattern: Esotropia and Exotropia (Pediatric Ophthalmology/Strabismus Panel, 2022)",
  "Canadian Paediatric Society, Vision screening in infants, children and youth, Paediatr Child Health 2009;14:246-8",
  "EyeWiki: Infantile Esotropia; Pseudostrabismus; Accommodative Esotropia",
  "StatPearls: Strabismus; Hirschberg Test"
 ],
 title: "Childhood strabismus",
 oneLiner: "An eye that drifts: Hirschberg and the cover test confirm it; any constant strabismus is referred, an acute strabismus is an emergency.",
 definition: "Strabismus is a misalignment of the eyes: one eye fixes, the other turns in (esotropia), out (exotropia) or up. It threatens the vision of the deviated eye and can reveal a serious disease.",
 compare: {
  title: "Hirschberg: where does the light reflex fall?",
  normal: { caption: "Centered reflexes" },
  patho: { caption: "Reflex displaced on the right", reveal: [
   "Right eye turned in: the reflex falls outside the center of the pupil.",
   "Right esotropia: on the cover test, this eye would move outward to fixate.",
   "Pseudostrabismus: despite the look, the reflexes stay centered and symmetric."
  ] }
 },
 anatomy: { text: "Six muscles per eye, driven by cranial nerves III, IV and VI, align both visual axes on the same target; the brain then fuses the two images, which gives binocular vision and depth. This alignment develops in the first months: brief, variable deviations are common until 3 or 4 months, then the eyes stay aligned." },
 causal: {
  title: "From misalignment to amblyopia",
  steps: [
   { label: "Refraction, fusion or a lesion", detail: "High hyperopia (the effort to accommodate makes the eyes converge), immature fusion in infancy, an eye that sees poorly (cataract, tumor) or a nerve palsy.", kind: "cause" },
   { label: "One eye drifts", detail: "In (esotropia), out (exotropia) or up; constantly or intermittently.", kind: "mecanisme" },
   { label: "Displaced corneal reflex", detail: "Displaced outward if the eye turns in; on the cover test, the deviated eye moves to fixate.", kind: "signe" },
   { label: "Image of the deviated eye suppressed", detail: "To avoid double vision, the brain ignores that eye: amblyopia and loss of depth.", kind: "complication" }
  ],
  levers: [
   { at: 0, label: "Glasses", detail: "Correcting hyperopia is often enough to straighten an accommodative esotropia." },
   { at: 3, label: "Treat the amblyopia", detail: "Patch or atropine on the good eye, while the child is young." },
   { at: 1, label: "Muscle surgery", detail: "Recess or shorten rectus muscles; infantile esotropia is often operated before age 2." }
  ]
 },
 risk: [
  "Prematurity, cerebral palsy, developmental delay",
  "High hyperopia or a difference in refraction between the eyes",
  "Parents or siblings with strabismus or amblyopia",
  "Genetic syndromes (trisomy 21), craniosynostosis",
  "An eye that sees poorly: cataract, retinoblastoma, scar"
 ],
 presentation: [
  "An eye that “turns”, noticed by the parents, especially when tired or looking up close",
  "Head tilt or turn",
  "One eye closed in sunlight (intermittent exotropia)",
  "Older child: double vision or headaches, to be treated as acquired"
 ],
 exam: {
  signs: [
   { sign: "Off-center Hirschberg", why: "Light held at 33 cm: reflex displaced outward = esotropia, inward = exotropia; each millimeter of displacement is about 7°." },
   { sign: "Refixation movement on the cover test", why: "Cover the fixing eye: if the other moves to fixate, it is a tropia; outward = esotropia, inward = exotropia." },
   { sign: "Epicanthus, broad nasal bridge", why: "Pseudostrabismus: the eye seems to turn in, but the reflexes are centered and nothing moves on the cover test." },
   { sign: "Limited movement, ptosis, abnormal pupil", why: "Paralytic strabismus (VI, III, IV): look for a neurological cause." },
   { sign: "Abnormal red reflex, swollen discs", why: "Strabismus revealing a retinoblastoma, a cataract or raised intracranial pressure." }
  ],
  tests: [
   { test: "Hirschberg and cover test", when: "At every visit from 6 months, and whenever a parent reports a deviation", read: "Centered reflexes and no movement = aligned eyes; any refixation movement = a tropia to refer." },
   { test: "Red reflex (Brückner)", when: "For every strabismus", read: "White, absent or asymmetric: ophthalmologist within 72 h." },
   { test: "Acuity of each eye", when: "From age 3, with an age-appropriate chart", read: "A difference of 2 lines or more between the eyes: amblyopia likely." },
   { test: "Cycloplegic refraction and fundus exam", when: "By the ophthalmologist or optometrist", read: "Reveals latent hyperopia; rules out an organic cause." }
  ]
 },
 ddx: [
  { dx: "Pseudostrabismus", clue: "Epicanthus or broad nose: centered reflexes, no movement on the cover test; reassure and recheck as needed." },
  { dx: "Transient infant misalignment", clue: "Before 3 or 4 months, brief and variable: normal. Constant, or still present after 4 months: refer." },
  { dx: "Accommodative esotropia", clue: "Around 2 to 3 years, hyperopic child: the deviation is corrected by glasses." },
  { dx: "Sixth nerve palsy", clue: "Esotropia that increases in side gaze, limited abduction: emergency if acute (see ocular motor palsies)." },
  { dx: "Intermittent exotropia", clue: "Eye drifting out at distance, when tired or in sunlight; follow-up, surgery if frequent." }
 ],
 redFlags: [
  "Acute or paralytic strabismus, or with headache, vomiting or swollen discs: emergency, immediately",
  "Strabismus with an abnormal red reflex: ophthalmologist within 72 h",
  "Constant strabismus, or still present after 4 months: refer"
 ],
 cat: {
  vignette: "A 7-month-old: for 3 months, the right eye has turned in all the time. Equal red reflexes.",
  algo: [
   { q: "Acute, paralytic, headache or vomiting?", yes: { t: "Emergency, immediately: neurological exam and imaging.", urgent: true }, no: "", noGo: 1 },
   { q: "Abnormal red reflex?", yes: { t: "Ophthalmologist within 72 h: tumor or cataract.", urgent: true }, no: "", noGo: 2 },
   { q: "Off-center Hirschberg or cover-test movement?", yes: "", yesGo: 3, no: "Likely pseudostrabismus: reassure, recheck at the next visit." },
   { q: "Constant, or still present after 4 months?", yes: "Refer this week: prevent amblyopia.", no: "Intermittent before 4 months: normal; recheck at 4 months." }
  ],
  phases: [
   { phase: "observation", items: ["Pseudostrabismus, transient misalignment before 4 months: recheck alignment at later visits"] },
   { phase: "medical", items: ["Glasses from the cycloplegic refraction; amblyopia treatment with patching or atropine"] },
   { phase: "chirurgie", items: ["Recession or shortening of rectus muscles; infantile esotropia often operated between 6 months and 2 years"] },
   { phase: "suivi", items: ["Until age 8 to 10: recurrence, amblyopia, binocular vision"] }
  ],
  local: "In Quebec, an optometrist’s exam is covered by the RAMQ under 18, and the RAMQ reimburses up to $300 of glasses per 24-month period under 18. Strabismus is managed by the ophthalmologist, often in a pediatric center."
 },
 treatments: [
  { name: "Glasses", how: "Full correction of the hyperopia measured after cycloplegic drops.", why: "Accommodative esotropia; refractive error that disturbs alignment or vision.", pros: "Simple; often straightens an accommodative esotropia on its own.", cons: "Constant wear to get accepted.", cx: "None; under-correction leaves the deviation." },
  { name: "Amblyopia treatment", how: "Patch on the good eye a few hours a day, or atropine 1% in the good eye.", why: "Deviated eye that sees less well.", pros: "Restores vision if started early.", cons: "Adherence is hard; close follow-up.", cx: "Transient drop in the good eye, monitored." },
  { name: "Extraocular muscle surgery", how: "Recession or shortening of one or more rectus muscles, under general anesthesia, as day surgery.", why: "Infantile esotropia, frequent exotropia, deviation persisting despite glasses.", pros: "Aligns the eyes; done early, a better chance of binocular vision.", cons: "Sometimes more than one operation.", cx: "Under- or overcorrection, infection, rarely scleral perforation." }
 ],
 pearls: [
  { q: "A 6-month-old whose eyes “turn in”, with a broad nasal bridge. True or pseudostrabismus?", a: "Centered, symmetric reflexes on Hirschberg and no movement on the cover test: pseudostrabismus (epicanthus). At the slightest doubt, or if the parents insist, refer: a true strabismus can coexist." },
  { q: "Why not “wait and see” with a constant strabismus?", a: "The brain suppresses the image of the deviated eye: in a young child, amblyopia sets in within weeks or months. A constant strabismus does not go away with growth." },
  { q: "A 5-year-old: esotropia that appeared within a week, morning headaches, vomiting. What do you fear?", a: "A sixth nerve palsy from raised intracranial pressure (posterior fossa tumor, hydrocephalus). Emergency, immediately: neurological exam, fundus exam and imaging." }
 ],
 mnemonic: { title: "The reflex goes the opposite way", text: "Eye turned **in**: reflex **out**. Eye turned **out**: reflex **in**." },
 treatment: {
  first: [
   "**You**: Hirschberg, cover test and red reflex; since when, constant or not, headache or vomiting.",
   "**Ophthalmologist**: cycloplegic refraction, fundus exam; glasses, amblyopia treatment, surgery as needed."
  ],
  refer: "Refer to ophthalmology: this week for any constant strabismus or one still present after 4 months; early referral prevents amblyopia; immediately if acute, paralytic or with headache and vomiting.",
  pitfall: [
   "**“He’ll grow out of it”**: a constant strabismus does not go away on its own, and amblyopia sets in.",
   "**Pseudostrabismus** concluded without Hirschberg or a cover test: a true strabismus is missed."
  ],
  qc: ["Optometrist covered by the RAMQ under 18.", "Glasses reimbursed by the RAMQ up to $300 per 24 months under 18."]
 }
}
});
Object.assign(G.OPH_EN.hy, {
 "p-strabisme": {
  essentials: [
   "**Hirschberg**: reflex displaced **outward** = esotropia; **inward** = exotropia.",
   "**Cover test**: the eye that moves to fixate is the deviated one.",
   "**Constant**, or still present **after 4 months**: refer.",
   "**Acute**, paralytic, headache or vomiting: **emergency, immediately**."
  ],
  cloze: [
   "Eye turned in: the corneal reflex is displaced [[outward|temporally|out]].",
   "On Hirschberg, 1 mm of reflex displacement is about [[7°|7 degrees|7 °]] of deviation.",
   "Wide skin folds at the inner corner, centered reflexes: [[pseudostrabismus|pseudo-strabismus|epicanthus]].",
   "Esotropia in a hyperopic child, corrected by glasses: [[accommodative]] esotropia.",
   "Acute esotropia with headache and vomiting: [[sixth|VI|abducens]] nerve palsy from raised intracranial pressure."
  ],
  triage: [
   { s: "A 4-year-old boy: left eye turned in for 5 days, morning headaches, vomiting.", u: "urgent", why: "Possible sixth nerve palsy from raised intracranial pressure: emergency, immediately; fundus exam and imaging." },
   { s: "A 7-month-old: right eye turned in all the time for 3 months, equal red reflexes.", u: "rapide", why: "Constant esotropia after 4 months: refer this week; prevent amblyopia, surgery often before age 2." },
   { s: "A 6-month-old with a broad nasal bridge: centered reflexes, no movement on the cover test.", u: "routine", why: "Pseudostrabismus: reassure, recheck alignment at later visits." }
  ],
  cues: ["Corneal reflex displaced outward in one eye", "Eye that moves to fixate when the other is covered"]
 }
});
Object.assign(G.OPH_EN.quiz, {
 "G-004": {
  stem: "An 8-month-old with a broad nasal bridge: the parents think the eyes “turn in”. On Hirschberg, the reflexes are centered and symmetric; on the cover test, neither eye moves. What is your conclusion?",
  options: ["Infantile esotropia: surgery before age 2", "Pseudostrabismus: reassure and recheck", "Sixth nerve palsy: imaging the same day", "Amblyopia: patch the right eye tonight"],
  explain: "Centered reflexes and no movement on the cover test: the eyes are aligned. Skin folds at the inner corner (epicanthus) hide the nasal sclera and create the illusion of strabismus.",
  deep: "**What it is:** pseudostrabismus, very common in infants with a broad nose. **How to decide:** Hirschberg (centered, symmetric reflexes) and the cover test (no refixation movement) are normal. **What to do:** reassure, recheck at later visits; refer at the slightest doubt, because a true strabismus can coexist.",
  why: ["Infantile esotropia displaces the reflex and makes the eye move on the cover test.", "Correct: normal exam, an illusion created by epicanthus.", "A sixth nerve palsy limits abduction and displaces the reflex.", "Nothing here suggests reduced vision in one eye."]
 },
 "G-005": {
  stem: "A 3-year-old fixing a small picture. You cover the left eye: the right eye moves outward to fixate. What do you conclude?",
  options: ["Right exotropia", "Aligned eyes, normal exam", "Right esotropia", "Left hypertropia"],
  explain: "An eye that moves to take up fixation when the other is covered is a deviated eye (tropia). If it moves outward, it was turned in: right esotropia.",
  deep: "**The cover-test rule:** cover the fixing eye and watch the other one. No movement = no tropia. Outward movement = the eye was turned in (esotropia); inward = it was turned out (exotropia); downward = it was up (hypertropia). **Next:** refer to ophthalmology and look for amblyopia of the right eye.",
  why: ["An exotropic eye would move inward to fixate.", "A refixation movement proves a deviation.", "Correct: the right eye was turned in.", "The movement is horizontal and involves the right eye, not a vertical deviation of the left."]
 },
 "G-006": {
  stem: "A 4-year-old boy: his left eye has turned in for 5 days. He has morning headaches and has vomited twice. The left eye moves poorly outward. What do you do?",
  options: ["Glasses after a cycloplegic refraction", "Patch the right eye 2 h a day, then review", "Emergency, immediately: fundus exam and imaging", "Refer to ophthalmology within the month"],
  explain: "Acute esotropia with limited abduction, morning headaches and vomiting: sixth nerve palsy from raised intracranial pressure until proven otherwise. Emergency, immediately.",
  deep: "**The trap:** treating it like an ordinary childhood strabismus. **What it is:** the sixth nerve, with its long intracranial course, is the nerve most often affected by raised intracranial pressure (posterior fossa tumor, hydrocephalus). **What to do:** emergency, immediately: neurological exam, fundus exam (papilledema) and brain imaging.",
  why: ["Glasses treat accommodative esotropia, not an acute palsy.", "Trap: patching delays the diagnosis of an intracranial cause.", "Correct: acute paralytic strabismus with signs of raised intracranial pressure.", "A month’s delay is dangerous with these neurological signs."]
 }
});

/* ===== G3 · Amblyopia ===== */
Object.assign(G.OPH_EN.fiches, {
"p-amblyopie": {
 sources: [
  "AAO Preferred Practice Pattern: Amblyopia (Pediatric Ophthalmology/Strabismus Panel, 2022)",
  "PEDIG: Ophthalmology 2006 (glasses alone); Arch Ophthalmol 2003 (2 h patching = 6 h); Ophthalmology 2003 (6 h = full time); Ophthalmology 2004 (atropine); Arch Ophthalmol 2005 (ages 7 to 17)",
  "Canadian Paediatric Society, Vision screening in infants, children and youth, Paediatr Child Health 2009;14:246-8",
  "EyeWiki: Amblyopia; StatPearls: Amblyopia"
 ],
 title: "Amblyopia",
 oneLiner: "A healthy eye that sees poorly: the brain ignored it during childhood; screen early, glasses first, then patching or atropine, ideally before age 7.",
 definition: "Amblyopia is reduced vision in a healthy eye, because no sharp image reached the brain during childhood. It is prevented and treated early: glasses, then patching or atropine.",
 compare: {
  title: "What the brain receives",
  normal: { caption: "Two sharp images" },
  patho: { caption: "Blurred image suppressed", reveal: [
   "The left eye sends a blurred image (anisometropia): the brain suppresses it.",
   "Untreated, that eye’s vision fails to develop, even though the eye is healthy.",
   "Glasses make the image sharp; patching or atropine force the brain to use it."
  ] }
 },
 anatomy: { text: "The connections between each eye and the visual cortex are built during the first years, provided both eyes send a sharp, aligned image: this is the critical period, very sensitive before age 7. If one eye sends a blurred, misaligned or absent image, its connections weaken in favor of the other eye." },
 causal: {
  title: "From a blurred image to a neglected eye",
  steps: [
   { label: "Strabismus, anisometropia or deprivation", detail: "A deviated eye; a refractive error stronger on one side; or a blocked image (cataract, complete ptosis, corneal opacity).", kind: "cause" },
   { label: "Blurred or misaligned image", detail: "The cortex receives a less sharp or misaligned image from that eye.", kind: "mecanisme" },
   { label: "The brain suppresses that eye", detail: "Its cortical connections regress during the critical period.", kind: "mecanisme" },
   { label: "Healthy eye that sees poorly", detail: "A difference of at least 2 lines of acuity between the eyes, with no lesion to explain it; reduced depth perception.", kind: "signe" },
   { label: "Less gain with age", detail: "The later the treatment, the less it recovers; an amblyopic adult loses a lot if the good eye is injured.", kind: "complication" }
  ],
  levers: [
   { at: 0, label: "Remove the deprivation", detail: "Dense congenital cataract: surgery at about 4 to 6 weeks (one eye) or 6 to 8 weeks (both eyes); complete ptosis: early surgery." },
   { at: 1, label: "Glasses first", detail: "Worn full-time, they bring 2 or more lines to about 3 children in 4 with anisometropic amblyopia." },
   { at: 2, label: "Patching or atropine", detail: "On the good eye: patch 2 h a day for moderate amblyopia, or atropine 1%; the amblyopic eye has to work." }
  ]
 },
 risk: [
  "Strabismus",
  "Anisometropia: different refraction between the eyes",
  "High hyperopia or astigmatism in both eyes",
  "Congenital cataract, ptosis, corneal opacity",
  "Prematurity, developmental delay, family history"
 ],
 presentation: [
  "Often no complaint: the child sees well with the other eye",
  "Failed acuity screening between ages 3 and 5",
  "The child refuses to have the good eye covered (cries, pushes the hand away)",
  "Strabismus or an asymmetric red reflex"
 ],
 exam: {
  signs: [
   { sign: "Acuity difference of at least 2 lines", why: "Likely amblyopia once refraction is corrected and the eye examined." },
   { sign: "Objection to covering one eye", why: "In a child who cannot read yet: they tolerate covering of the weak eye, not the good one." },
   { sign: "Strabismus, asymmetric red reflex", why: "Causes to look for; an abnormal reflex is referred within 72 h." },
   { sign: "Normal eye on examination", why: "Amblyopia is a diagnosis of exclusion: nothing organic explains the loss." }
  ],
  tests: [
   { test: "Acuity of each eye", when: "At least once between ages 3 and 5, then at school age", read: "Age-appropriate chart (pictures, HOTV letters, E), one eye covered at a time." },
   { test: "Hirschberg, cover test, red reflex", when: "At every visit from 6 months", read: "Detect the strabismus and opacities that cause amblyopia." },
   { test: "Cycloplegic refraction and fundus exam", when: "By the optometrist or ophthalmologist", read: "Measures anisometropia and latent hyperopia; rules out a lesion." }
  ]
 },
 ddx: [
  { dx: "Missed organic lesion", clue: "Retinoblastoma, cataract, optic nerve disease: dilated fundus exam before calling it amblyopia." },
  { dx: "Uncorrected refractive error", clue: "Vision becomes normal with glasses: no amblyopia." },
  { dx: "Functional vision loss", clue: "School-age child, normal exam, acuity inconsistent from one test to another." }
 ],
 redFlags: [
  "Absent or white red reflex in an infant: deprivation, ophthalmologist without delay",
  "Ptosis covering the pupil in an infant: refer without delay",
  "Reduced acuity with an abnormal fundus or pain: this is not amblyopia"
 ],
 cat: {
  vignette: "A 4-year-old girl: 6/6 right, 6/18 left at screening. Straight eyes, equal red reflexes.",
  algo: [
   { q: "Abnormal reflex or ptosis covering the pupil?", yes: { t: "Deprivation: ophthalmologist without delay.", urgent: true }, no: "", noGo: 1 },
   { q: "At least 2 lines between the eyes?", yes: "Likely amblyopia: refer this week, cycloplegic refraction.", no: "", noGo: 2 },
   { q: "Both eyes below the norm?", yes: "Refer this week: refractive error in both eyes.", no: "Normal: routine follow-up at the usual visits." }
  ],
  phases: [
   { phase: "medical", items: ["Full-time glasses, then reassessment after a few months", "Patch on the good eye 2 h a day (6 h if severe) or atropine 1% in the good eye"] },
   { phase: "chirurgie", items: ["Dense congenital cataract: at about 4 to 6 weeks (one eye) or 6 to 8 weeks (both eyes); complete ptosis: early surgery; strabismus: as the ophthalmologist decides"] },
   { phase: "suivi", items: ["Visits every 6 to 12 weeks during treatment; taper gradually, as recurrence is common", "Deep amblyopia: polycarbonate protective glasses for the good eye"] }
  ],
  local: "In Quebec, an optometrist’s exam is covered by the RAMQ under 18, and the RAMQ reimburses up to $300 of glasses per 24-month period. Atropine 1% drops require a prescription."
 },
 treatments: [
  { name: "Glasses", how: "Full correction of the refraction measured under cycloplegia, worn full-time.", why: "First step for any anisometropic or strabismic amblyopia.", pros: "Improves vision on its own in most children within a few months.", cons: "Constant wear to get accepted.", cx: "None." },
  { name: "Occlusion (patching)", how: "Adhesive patch on the good eye: 2 h a day for moderate amblyopia, 6 h if severe.", why: "Amblyopia persisting despite glasses.", pros: "Effective and inexpensive.", cons: "Adherence is hard, skin irritation.", cx: "Transient drop in the good eye, monitored; recurrence when stopped." },
  { name: "Atropine 1% (penalization)", how: "One drop in the good eye, daily or on weekends: its near vision becomes blurred.", why: "Moderate amblyopia, or refusal of the patch.", pros: "As effective as patching for moderate amblyopia; often better accepted.", cons: "Glare, blurred near vision in the good eye.", cx: "Rare systemic effects (facial flushing, fever); transient drop in the good eye." }
 ],
 pearls: [
  { q: "A 4-year-old girl: 6/18 on the left, left eye normal on exam. Why start with glasses?", a: "If anisometropia is the cause, a sharp image often restarts vision: about 3 children in 4 gain at least 2 lines with glasses alone. Patching comes next if vision plateaus." },
  { q: "Up to what age can amblyopia be treated?", a: "The gain is greatest before age 7. Between 7 and 12, adding patching or atropine to glasses still improves about half of children (versus 1 in 4 with glasses alone); in adolescence, mainly if the amblyopia was never treated." },
  { q: "Why is a dense congenital cataract an emergency, but not anisometropia?", a: "No sharp image reaches the retina: deprivation amblyopia is the deepest and fastest. A dense cataract is operated at about 4 to 6 weeks (one eye) or 6 to 8 weeks (both eyes); anisometropia is corrected with glasses, without urgency." }
 ],
 mnemonic: { title: "Three causes: “deviated, blurred, blocked”", text: "**Deviated** (strabismus), **blurred** (anisometropia), **blocked** (deprivation, the most urgent)." },
 treatment: {
  first: [
   "**You**: acuity of each eye from age 3, Hirschberg, cover test, red reflex; only call it amblyopia if the eye is healthy on exam.",
   "**Optometrist or ophthalmologist**: cycloplegic refraction and glasses; the ophthalmologist adds patching or atropine and follows vision."
  ],
  refer: "Refer to optometry or ophthalmology: this week for an acuity difference of at least 2 lines or a strabismus; every month counts during the critical period; without delay for deprivation in an infant (absent reflex, complete ptosis).",
  pitfall: [
   "**Patching without glasses**: correct the refraction first, otherwise the amblyopic eye stays blurred.",
   "**“Too old to treat”** at 8: between 7 and 12, half of children still improve."
  ],
  qc: ["Optometrist covered by the RAMQ under 18; glasses reimbursed up to $300 per 24 months.", "Atropine 1% on prescription."]
 }
}
});
Object.assign(G.OPH_EN.hy, {
 "p-amblyopie": {
  essentials: [
   "**Amblyopia**: a healthy eye that sees poorly, deprived of a sharp image.",
   "Causes: **strabismus**, **anisometropia**, **deprivation** (the most urgent).",
   "**Glasses first**, then **patching** or **atropine** on the good eye.",
   "Greatest gain **before age 7**; still worthwhile up to 12."
  ],
  cloze: [
   "A difference in refraction between the two eyes: [[anisometropia]].",
   "Moderate amblyopia: a patch [[2 h|2 hours|two hours]] a day works as well as 6 h.",
   "Atropine 1% goes in the [[good eye|better eye|healthy eye]].",
   "Dense congenital cataract: [[deprivation]] amblyopia.",
   "Amblyopia means a difference of at least [[2 lines|two lines]] of acuity, with no lesion."
  ],
  triage: [
   { s: "A 6-week-old: complete left ptosis covering the pupil since birth.", u: "urgent", why: "Deprivation: fast, deep amblyopia; ophthalmologist without delay." },
   { s: "A 4-year-old boy: 6/6 right, 6/15 left at screening, straight eyes, equal reflexes.", u: "rapide", why: "Likely amblyopia: refer this week for cycloplegic refraction and glasses." },
   { s: "A 9-year-old girl: treated amblyopia, acuity stable at 6/9 for 2 years.", u: "routine", why: "Routine follow-up; protect the good eye during risky sports." }
  ],
  cues: ["2-line acuity difference, healthy eye", "Refuses to have the good eye covered"]
 }
});

/* ===== G4 · Retinopathy of prematurity ===== */
Object.assign(G.OPH_EN.fiches, {
"p-rop": {
 sources: [
  "Canadian Paediatric Society, Retinopathy of prematurity: Strategies to optimize screening and management (Fetus and Newborn Committee, October 2026)",
  "ICROP3: International Classification of Retinopathy of Prematurity, Third Edition, Ophthalmology 2021;128:e51-e68",
  "ETROP Cooperative Group, Arch Ophthalmol 2003;121:1684-94 (definition of type 1)",
  "EyeWiki: Retinopathy of Prematurity"
 ],
 title: "Retinopathy of prematurity (ROP)",
 oneLiner: "Very preterm infant: poorly vascularized peripheral retina. Screen from admission; treat type 1 ROP within 48 to 72 h.",
 definition: "Retinopathy of prematurity (ROP) is abnormal growth of the vessels of an immature retina. Screened and treated in time, it rarely blinds anymore; missed, it detaches the retina.",
 compare: {
  title: "Preterm retina, seen en face",
  normal: { caption: "Vessels out to the edge" },
  patho: { caption: "Ridge and plus disease", reveal: [
   "The vessels stop at a ridge: beyond it, the retina has no vessels.",
   "New vessels on the ridge (stage 3); dilated, tortuous vessels at the posterior pole (plus disease).",
   "Type 1 ROP: laser or anti-VEGF within 48 to 72 h."
  ] }
 },
 anatomy: { text: "Retinal vessels grow from the disc toward the periphery during pregnancy and only reach the edge (ora serrata) around term. In a very preterm infant, the periphery has no vessels yet. The ICROP3 classification describes ROP by its zone (I to III, centered on the disc), its stage (1 to 5) and the presence of plus disease." },
 causal: {
  title: "From an unfinished retina to detachment",
  steps: [
   { label: "Born too early", detail: "The retina has not finished vascularizing: the earlier the birth, the larger the area of retina without vessels.", kind: "cause" },
   { label: "Hyperoxia, then VEGF", detail: "Relative oxygen first slows vessel growth; the maturing retina then lacks oxygen and releases VEGF.", kind: "mecanisme" },
   { label: "Ridge, then new vessels", detail: "Demarcation line (stage 1), ridge (stage 2), then new vessels growing out of the retina (stage 3).", kind: "lesion" },
   { label: "Plus disease", detail: "Dilated, tortuous vessels at the posterior pole: the disease is active.", kind: "signe" },
   { label: "Traction and detachment", detail: "Stage 4 (partial) or 5 (total): vision gravely threatened, even with surgery.", kind: "complication" }
  ],
  levers: [
   { at: 0, label: "Whom to screen", detail: "Under 1,200 g or under 30 weeks, and some at-risk infants of 30 to 31 weeks; first exam at 31 weeks postmenstrual age or 4 weeks of life, whichever comes later." },
   { at: 3, label: "Type 1: treat within 48–72 h", detail: "Laser to the retina without vessels, or an anti-VEGF injection into the vitreous." },
   { at: 4, label: "Follow up after discharge", detail: "Full exam at 6 to 9 months corrected age (myopia, strabismus, amblyopia); prolonged follow-up after anti-VEGF." }
  ]
 },
 risk: [
  "Gestational age under 30 weeks",
  "Birth weight under 1,200 g",
  "Prolonged or fluctuating oxygen",
  "Poor weight gain, sepsis, transfusions",
  "Unstable course (vasopressors)"
 ],
 presentation: [
  "No visible sign from outside: only screening finds it",
  "Found on dilated fundus exam in the neonatal unit",
  "Missed form: leukocoria, nystagmus, strabismus"
 ],
 exam: {
  signs: [
   { sign: "Demarcation line, then ridge", why: "Stages 1 and 2: the border between vascularized retina and retina without vessels." },
   { sign: "New vessels on the ridge", why: "Stage 3: proliferation growing out of the retina." },
   { sign: "Dilated, tortuous posterior vessels", why: "Plus disease: activity, a treatment criterion." },
   { sign: "Detached retina", why: "Stages 4 and 5: surgery in a specialized center." }
  ],
  tests: [
   { test: "Dilated fundus exam with the indirect ophthalmoscope", when: "First exam at 31 weeks postmenstrual age or 4 weeks of life, whichever comes later, then as the ophthalmologist decides", read: "Zone, stage, plus disease (ICROP3); sets the date of the next exam." },
   { test: "Wide-field imaging", when: "Depending on the center, sometimes by telemedicine", read: "Documents progression; does not replace the ophthalmologist." },
   { test: "Full eye exam", when: "At 6 to 9 months corrected age, for every infant who met the criteria", read: "Myopia, strabismus, amblyopia, sequelae." }
  ]
 },
 ddx: [
  { dx: "Immature retina without ROP", clue: "Incomplete vascularization without a line or ridge: exams until vascularization is complete." },
  { dx: "Retinal hemorrhages of the newborn", clue: "Common after vaginal delivery; they clear within weeks, with no ridge." },
  { dx: "Familial exudative vitreoretinopathy", clue: "Term infant, family history: similar periphery without vessels." }
 ],
 redFlags: [
  "Preterm infant meeting the criteria with no first exam planned: plan it today",
  "Transfer or discharge before screening is complete: written appointment and a named person responsible",
  "Type 1 ROP: treatment within 48 to 72 h"
 ],
 cat: {
  vignette: "Born at 27 weeks, 940 g, now 4 weeks old. No fundus exam has been planned.",
  algo: [
   { q: "< 30 weeks or < 1,200 g?", yes: "", yesGo: 2, no: "", noGo: 1 },
   { q: "30 to 31 weeks with a risk factor?", yes: "", yesGo: 2, no: "No ROP screening." },
   { q: "First fundus exam planned?", yes: "", yesGo: 3, no: { t: "Plan it today with the ophthalmologist.", urgent: true } },
   { q: "Type 1 ROP on exam?", yes: { t: "Laser or anti-VEGF within 48 to 72 h.", urgent: true }, no: "Repeat exams as the ophthalmologist decides, until maturity." }
  ],
  phases: [
   { phase: "observation", items: ["Repeat exams every 1 to 3 weeks depending on zone and stage, until full vascularization or 50 weeks postmenstrual age"] },
   { phase: "medical", items: ["Intravitreal anti-VEGF (bevacizumab, ranibizumab), mainly in zone I; prolonged follow-up: reactivation possible"] },
   { phase: "laser", items: ["Near-confluent photocoagulation of the retina without vessels, often under general anesthesia"] },
   { phase: "chirurgie", items: ["Detachment (stages 4 and 5): vitrectomy or scleral buckle in a specialized center"] },
   { phase: "suivi", items: ["Full exam at 6 to 9 months corrected age, then myopia, strabismus, amblyopia, late detachment"] }
  ],
  local: "In Quebec, screening is done in the neonatal unit by an ophthalmologist trained in ROP, and treatment in a tertiary center. On transfer or discharge, responsibility for follow-up is formally handed to an ophthalmologist with that expertise, with a written appointment."
 },
 treatments: [
  { name: "Laser to the retina without vessels", how: "Near-confluent photocoagulation of the whole periphery without vessels, at the bedside or in the operating room.", why: "Type 1 ROP, especially in zone II.", pros: "Highly effective, permanent effect.", cons: "Often under general anesthesia with intubation; sacrifices the peripheral retina.", cx: "High myopia, cataract, rarely bleeding." },
  { name: "Intravitreal anti-VEGF", how: "Injection of bevacizumab or ranibizumab into the eye.", why: "Type 1 ROP in zone I, aggressive ROP.", pros: "Fast; the retina can keep vascularizing; less myopia.", cons: "Late reactivation possible; limited long-term systemic safety data.", cx: "Endophthalmitis, reactivation, periphery left without vessels." },
  { name: "Detachment surgery", how: "Lens-sparing vitrectomy, or a scleral buckle.", why: "Stages 4 and 5.", pros: "Can save useful vision at stage 4A (fovea still attached).", cons: "Poor results at advanced stages.", cx: "Cataract, glaucoma, failure." }
 ],
 pearls: [
  { q: "Born at 29 weeks, 1,350 g, uneventful course: should he be screened?", a: "Yes: under 30 weeks is enough, whatever the weight (CPS, 2026). First exam at 33 weeks postmenstrual age, that is at 4 weeks of life." },
  { q: "Why does an infant treated with anti-VEGF need prolonged follow-up?", a: "Anti-VEGF switches the disease off, but the retina finishes vascularizing slowly: ROP can reactivate weeks later. Follow-up stays with an ophthalmologist who has ROP expertise." },
  { q: "A 2-year-old former preterm infant has never seen the ophthalmologist again. What do you fear?", a: "High myopia, strabismus, amblyopia, even late detachment. Every infant who met screening criteria should have a full exam around 6 to 9 months corrected age." }
 ],
 mnemonic: { title: "ICROP: “Where, what stage, plus?”", text: "**Where**: zones I to III. **Stage**: 1 to 5. **Plus**: dilated, tortuous vessels." },
 treatment: {
  first: [
   "**You (neonatal unit)**: from admission, identify every infant who meets the criteria and plan the first exam; on discharge or transfer, pass on the appointment.",
   "**Ophthalmologist**: repeated dilated exams; laser or anti-VEGF within 48 to 72 h for type 1 ROP."
  ],
  refer: "Refer to ophthalmology: within 24 h of admission, to plan the first exam (31 weeks postmenstrual age or 4 weeks of life, whichever comes later).",
  pitfall: [
   "**Discharge or transfer** without an ROP appointment: the missed exam is the main cause of preventable blindness.",
   "**Over 1,200 g** judged outside the criteria: under 30 weeks is enough, and some at-risk infants of 30 to 31 weeks are screened too."
  ],
  qc: ["Screening in the neonatal unit; treatment in a tertiary center.", "On transfer, follow-up handed in writing to an ophthalmologist trained in ROP."]
 }
}
});
Object.assign(G.OPH_EN.hy, {
 "p-rop": {
  essentials: [
   "Screen if **< 30 weeks** or **< 1,200 g**.",
   "First exam: **31 weeks** postmenstrual age or **4 weeks** of life, whichever comes later.",
   "**Type 1**: laser or anti-VEGF **within 48 to 72 h**.",
   "Discharge or transfer: **written appointment**, named person responsible."
  ],
  cloze: [
   "Dilated, tortuous vessels at the posterior pole: [[plus|“plus”]] disease.",
   "Zone I is a circle centered on the [[disc|optic disc]], with a radius of twice the disc–fovea distance.",
   "New vessels growing out of the retina on the ridge: stage [[3|three]].",
   "The growth factor driving ROP: [[VEGF]].",
   "Every screened infant sees the ophthalmologist again at [[6 to 9 months|6-9 months]] corrected age."
  ],
  triage: [
   { s: "Born at 26 weeks, now 3 weeks old, stable on oxygen; no fundus exam planned.", u: "rapide", why: "Meets the criteria: plan the first exam now, at 31 weeks postmenstrual age." },
   { s: "Fundus exam of a preterm infant: zone II, stage 3, with plus disease.", u: "urgent", why: "Type 1 ROP: laser or anti-VEGF within 48 to 72 h." },
   { s: "Born at 34 weeks, 2,100 g, uneventful course.", u: "routine", why: "Outside the criteria: no ROP screening; usual pediatric follow-up." }
  ],
  cues: ["Ridge at the border of the retina without vessels", "Dilated, tortuous posterior vessels"]
 }
});

/* ===== G5 · Neonatal conjunctivitis ===== */
Object.assign(G.OPH_EN.fiches, {
"p-conjonctivite-nn": {
 sources: [
  "Canadian Paediatric Society, Reducing perinatal infection risk in newborns of mothers who received inadequate prenatal care (2023, updated 2024)",
  "MSSS, Prevention of neonatal conjunctivitis (position of June 28, 2017)",
  "CDC, Sexually Transmitted Infections Treatment Guidelines 2021: gonococcal and chlamydial infections among neonates",
  "EyeWiki: Ophthalmia Neonatorum; StatPearls: Ophthalmia Neonatorum"
 ],
 title: "Neonatal conjunctivitis (ophthalmia neonatorum)",
 oneLiner: "A discharging eye in the first month: the day of onset guides you. Copious pus on D2–D5: gonococcus, emergency; D5–D14: chlamydia, oral treatment.",
 definition: "Neonatal conjunctivitis occurs in the first 4 weeks of life. Gonococcus can perforate the cornea within 1 to 2 days: any copious pus is sampled and treated the same day.",
 compare: {
  title: "A newborn’s eye: normal or purulent?",
  normal: { caption: "Normal eye" },
  patho: { caption: "Copious pus, tense lids", reveal: [
   "Copious pus that returns as soon as it is wiped away, swollen, tense lids.",
   "Between D2 and D5: gonococcus until proven otherwise, emergency, immediately.",
   "Gram stain, culture and NAAT of the discharge, then ceftriaxone without waiting for results."
  ] }
 },
 anatomy: { text: "The newborn is contaminated while passing through the birth canal: gonococcus, Chlamydia trachomatis, herpes. The lids are often slightly puffy and tears scarce in the first weeks, but a true purulent discharge is never normal. Gonococcus crosses an intact corneal epithelium, hence the risk of rapid perforation." },
 causal: {
  title: "From the birth canal to the cornea",
  steps: [
   { label: "Contamination at delivery", detail: "Gonococcus or chlamydia in the mother’s cervix, not screened or not treated during pregnancy.", kind: "cause" },
   { label: "D2–D5: gonococcus", detail: "Copious pus that returns as soon as it is wiped, tense lids, chemosis.", kind: "signe" },
   { label: "Cornea perforated in 24–48 h", detail: "Gonococcus crosses an intact epithelium: ulcer, perforation, blindness.", kind: "complication" },
   { label: "D5–D14: chlamydia", detail: "Mucopurulent discharge, swollen lids; carriage in the nose and throat, possible pneumonia around 4 to 12 weeks.", kind: "signe" }
  ],
  levers: [
   { at: 0, label: "Screen and treat the mother", detail: "Gonorrhea and chlamydia at the prenatal visit, repeated if at risk: this is the real prevention." },
   { at: 1, label: "Ceftriaxone the same day", detail: "25 to 50 mg/kg IV or IM, single dose, saline irrigation, admission; cefotaxime if hyperbilirubinemia or IV calcium." },
   { at: 3, label: "Oral antibiotic for chlamydia", detail: "Azithromycin 20 mg/kg/day for 3 days, or erythromycin 50 mg/kg/day in 4 doses for 14 days." }
  ]
 },
 risk: [
  "Mother without prenatal screening, or untreated infection",
  "Sexually transmitted infection in the mother or her partner",
  "Prolonged rupture of membranes",
  "No ocular prophylaxis at birth"
 ],
 presentation: [
  "D0–D1: red eye, slight discharge after the ointment (chemical irritation)",
  "D2–D5: copious pus, swollen, tense lids (gonococcus)",
  "D5–D14: mucopurulent discharge, swollen lids (chlamydia)",
  "Around D6–D14: lid vesicles, corneal involvement (herpes)"
 ],
 exam: {
  signs: [
   { sign: "Copious pus that returns as soon as it is wiped", why: "Gonococcus until proven otherwise: samples and ceftriaxone the same day." },
   { sign: "Cloudy or ulcerated cornea", why: "Threatened perforation: ophthalmologist immediately." },
   { sign: "Lid vesicles, keratitis", why: "Neonatal herpes: IV acyclovir and a search for systemic disease." },
   { sign: "Cough, fast breathing in a 1- to 3-month-old", why: "Chlamydial pneumonia: treatment must be systemic." }
  ],
  tests: [
   { test: "Gram stain and culture of the discharge", when: "Any purulent conjunctivitis in the first month, before antibiotics", read: "Intracellular Gram-negative diplococci = gonococcus." },
   { test: "Gonococcus and chlamydia NAAT on a conjunctival sample", when: "At the same time", read: "For chlamydia, scrape the conjunctiva: the organism lives in the cells, not only in the pus." },
   { test: "Herpes PCR and systemic work-up", when: "Vesicles, keratitis, a lethargic infant", read: "Neonatal herpes: a pediatric emergency." },
   { test: "Screening of the mother and her partner", when: "Any confirmed infection", read: "Treating the parents prevents reinfection of the baby." }
  ]
 },
 ddx: [
  { dx: "Chemical conjunctivitis", clue: "Within the first 24 hours after the ointment; mild, it clears in 24 to 48 h." },
  { dx: "Nasolacrimal duct obstruction", clue: "Tearing and sticky discharge, white eye; massage of the sac." },
  { dx: "Congenital glaucoma", clue: "Tearing, photophobia, large cloudy cornea: emergency (see congenital glaucoma)." },
  { dx: "Dacryocystitis", clue: "Red swelling below the inner corner of the eye: IV antibiotics, emergency." }
 ],
 redFlags: [
  "Copious pus in the first days: gonococcus, emergency, immediately",
  "Cloudy or ulcerated cornea: ophthalmologist immediately",
  "Vesicles, fever or a lethargic infant: herpes or systemic infection"
 ],
 cat: {
  vignette: "A 4-day-old: copious yellow pus in both eyes, tense lids. No prenatal screening.",
  algo: [
   { q: "Copious pus, or a cloudy cornea?", yes: { t: "Gram, culture, ceftriaxone; ophthalmologist immediately.", urgent: true }, no: "", noGo: 1 },
   { q: "Vesicles, fever or lethargic infant?", yes: { t: "Herpes or sepsis: pediatrics immediately, IV acyclovir.", urgent: true }, no: "", noGo: 2 },
   { q: "Onset D5 to D14, mucopurulent discharge?", yes: "Chlamydia NAAT; oral antibiotic if positive.", no: "", noGo: 3 },
   { q: "Within 24 h after the ointment?", yes: "Chemical irritation: observe, clears within 48 h.", no: "Sample and treat by organism; review in 24 h." }
  ],
  phases: [
   { phase: "medical", items: ["Gonococcus: ceftriaxone 25 to 50 mg/kg IV or IM, single dose, admission, repeated saline irrigation; hyperbilirubinemia or IV calcium: cefotaxime 100 mg/kg instead", "Chlamydia: azithromycin 20 mg/kg/day for 3 days, or erythromycin 50 mg/kg/day in 4 doses for 14 days", "Herpes: IV acyclovir with pediatrics"] },
   { phase: "suivi", items: ["Treat the mother and her partner; recheck the cornea", "Macrolide before 6 weeks: watch for pyloric stenosis (projectile vomiting)"] }
  ],
  local: "In Quebec, erythromycin 0.5% ointment is still offered to every newborn at birth, but it has no longer been mandatory since 2017 (MSSS). The prevention that matters is screening and treating the mother during pregnancy."
 },
 treatments: [
  { name: "Ceftriaxone (gonococcus)", how: "25 to 50 mg/kg IV or IM as a single dose, with pediatrics, and repeated saline irrigation until the pus clears.", why: "Proven or suspected gonococcal conjunctivitis (copious pus, diplococci on Gram stain).", pros: "A single dose is enough for the eye.", cons: "Admission; look for disseminated infection.", cx: "Caution with hyperbilirubinemia, especially in preterm infants; cefotaxime 100 mg/kg IV or IM instead, particularly if IV calcium is given." },
  { name: "Oral macrolide (chlamydia)", how: "Azithromycin 20 mg/kg once daily for 3 days, or erythromycin 50 mg/kg/day in 4 doses for 14 days.", why: "Confirmed chlamydial conjunctivitis.", pros: "Also treats carriage in the nose and throat and prevents pneumonia.", cons: "Failure possible: review the baby.", cx: "Infantile hypertrophic pyloric stenosis before 6 weeks." },
  { name: "Prophylaxis at birth", how: "Erythromycin 0.5% ointment: a ribbon in each lower fornix, at birth.", why: "Offered to every newborn in Quebec.", pros: "Simple.", cons: "Debated efficacy, especially against chlamydia; does not replace maternal screening.", cx: "Mild, brief chemical irritation." },
  { name: "IV acyclovir (herpes)", how: "Intravenously with pediatrics, plus corneal treatment by the ophthalmologist.", why: "Vesicles, herpetic keratitis, neonatal herpes.", pros: "Limits systemic disease.", cons: "Prolonged admission.", cx: "Renal toxicity, neutropenia." }
 ],
 pearls: [
  { q: "A 4-day-old with copious pus: why not simple antibiotic drops?", a: "Gonococcus can perforate the cornea within 24 to 48 h and disseminate: systemic ceftriaxone the same day, in hospital, with irrigation. Drops alone are not enough." },
  { q: "Chlamydia at 10 days of life: why oral treatment?", a: "The organism also colonizes the nose and throat: pneumonia can follow around 4 to 12 weeks. An oral macrolide treats both; drops leave the reservoir." },
  { q: "Does erythromycin ointment at birth protect well?", a: "Imperfectly: it prevents chlamydia poorly. The real prevention is screening and treating the mother during pregnancy; in Quebec, the ointment is still offered to all." }
 ],
 mnemonic: { title: "The rule of days", text: "**D1**: chemical. **D2–D5**: gonococcus, emergency. **D5–D14**: chlamydia, oral treatment." },
 treatment: {
  first: [
   "**You**: day of onset, amount of pus, look of the cornea, mother’s prenatal screening; Gram stain, culture and NAAT before antibiotics.",
   "**Pediatrics and ophthalmology**: ceftriaxone and admission for gonococcus; oral macrolide for chlamydia; corneal exam."
  ],
  refer: "Refer to ophthalmology: immediately for copious pus in the first days or a cloudy cornea; gonococcus perforates the cornea within 24 to 48 h; within 24 h for other purulent conjunctivitis in the first month.",
  pitfall: [
   "**Antibiotic drops alone** for copious pus on D3: untreated gonococcus, perforated cornea.",
   "**Mother and partner** neither screened nor treated: the baby is reinfected."
  ],
  qc: ["Erythromycin 0.5% ointment offered to every newborn, not mandatory since 2017.", "Gonorrhea and chlamydia are notifiable: public health reaches the partners."]
 }
}
});
Object.assign(G.OPH_EN.hy, {
 "p-conjonctivite-nn": {
  essentials: [
   "**D1** chemical, **D2–D5** gonococcus, **D5–D14** chlamydia.",
   "Copious pus: **gonococcus**, ceftriaxone and admission **the same day**.",
   "Chlamydia: **oral macrolide** (pneumonia possible), never drops alone.",
   "Prevention: **screen and treat the mother** during pregnancy."
  ],
  cloze: [
   "Intracellular Gram-[[negative]] diplococci: gonococcus.",
   "Gonococcal conjunctivitis of the newborn: [[ceftriaxone]] 25 to 50 mg/kg, single dose.",
   "Neonatal chlamydia: azithromycin 20 mg/kg/day for [[3 days|three days]].",
   "Oral erythromycin before 6 weeks: risk of [[pyloric]] stenosis.",
   "In Quebec, ocular prophylaxis uses [[erythromycin]] 0.5% ointment."
  ],
  triage: [
   { s: "A 3-day-old: yellow pus that returns as soon as it is wiped, very swollen lids.", u: "urgent", why: "Probable gonococcus: Gram stain, culture, ceftriaxone and admission the same day; examine the cornea." },
   { s: "A 10-day-old: mucopurulent discharge from one eye, feeding well, no fever.", u: "rapide", why: "Possible chlamydia: NAAT, oral antibiotic if positive; screen the parents." },
   { s: "A 3-week-old: white eye, tearing and sticky morning discharge since birth.", u: "routine", why: "Probable nasolacrimal duct obstruction: massage, cleaning, review at follow-up." }
  ],
  cues: ["Copious pus on D3, tense lids", "Mucopurulent discharge around D10"]
 }
});

Object.assign(G.OPH_EN.quiz, {
 "G-007": {
  stem: "A 4-year-old girl: 6/6 right, 6/18 left. Straight eyes, equal red reflexes, normal fundus. Cycloplegic refraction shows +4.00 on the left, +0.50 on the right. What is the first step of treatment?",
  options: ["Patch the right eye 6 h a day", "Glasses worn full-time", "Atropine 1% in the left eye", "Surgery on the left eye muscles"],
  explain: "Anisometropic amblyopia: start with full-time glasses. About 3 children in 4 gain at least 2 lines with glasses alone; patching comes next if vision plateaus.",
  deep: "**What it is:** amblyopia of the left eye, which has always sent a blurred image (hyperopia of +4.00, versus +0.50 on the right). **Why not patch first:** without optical correction, the amblyopic eye stays blurred even when forced to work. **What to do:** full-time glasses, reassessment after a few months, then a patch 2 h a day or atropine 1% in the good eye if acuity plateaus (PEDIG).",
  why: ["Trap: patching comes after glasses, not before; and 2 h is enough for moderate amblyopia.", "Correct: optical correction first, often sufficient.", "Atropine goes in the good eye, not the amblyopic one.", "The eyes are straight: no indication for surgery."]
 },
 "G-008": {
  stem: "An 8-year-old boy: never-treated left amblyopia, 6/24 despite 4 months of well-worn glasses. His parents ask whether it is too late. What do you answer?",
  options: ["Yes: after age 7, vision no longer changes", "No: surgery corrects amblyopia at any age of life", "No: add patching or atropine on the good eye", "Yes: protecting the right eye is enough"],
  explain: "Between 7 and 12, adding patching or atropine to glasses still improves about half of children (versus 1 in 4 with glasses alone). The gain is smaller than before 7, but real.",
  deep: "**What the trials show:** in the 2005 PEDIG trial (ages 7 to 17), 53% of 7- to 12-year-olds gained at least 2 lines with patching, atropine and near activities, versus 25% with glasses alone; in teenagers, the benefit was mainly in those never treated. **What to do:** patch the right eye a few hours a day or atropine 1%, close follow-up.",
  why: ["Wrong: the gain decreases after 7 but remains possible, especially if the amblyopia was never treated.", "Surgery aligns the eyes; it does not treat amblyopia.", "Correct: treatment on top of glasses still improves half of 7- to 12-year-olds.", "Protecting the good eye is useful, but it is not a treatment."]
 },
 "G-009": {
  stem: "Born at 28 weeks, 1,300 g, stable course in the neonatal unit. Should retinopathy of prematurity be screened for, and when?",
  options: ["No: his weight is above 1,200 g", "Yes: first exam at 32 weeks postmenstrual age", "Yes: exam in the first week of life, in the neonatal unit", "Only if he received oxygen"],
  explain: "Under 30 weeks is enough, whatever the weight. First exam at 31 weeks postmenstrual age or 4 weeks of life, whichever comes later: here, 32 weeks.",
  deep: "**CPS criteria (2026):** birth weight under 1,200 g, or gestational age under 30 weeks, whatever the other criterion; some at-risk infants of 30 to 31 weeks (poor weight gain, unstable course, ventriculomegaly). **When:** at 31 weeks postmenstrual age or 4 weeks of life, whichever is later; born at 28 weeks, he reaches 4 weeks of life at 32 weeks.",
  why: ["Trap: one criterion is enough; under 30 weeks qualifies him.", "Correct: 4 weeks of life falls at 32 weeks postmenstrual age.", "Too early: ROP does not appear for several weeks.", "Oxygen is a risk factor, not a required criterion."]
 },
 "G-010": {
  stem: "On the fundus exam of a former 26-week preterm infant, the ophthalmologist finds ROP in zone II, stage 3, with plus disease. What is the management?",
  options: ["Re-examine in 2 weeks, then decide on treatment", "Vitrectomy within the day", "Laser or anti-VEGF within 48 to 72 h", "Corticosteroid drops and review"],
  explain: "Stage 3 in zone II with plus disease: type 1 ROP. Laser to the retina without vessels, or anti-VEGF, within 48 to 72 h.",
  deep: "**Type 1 (ETROP):** any ROP in zone I with plus disease; stage 3 in zone I without plus; stage 2 or 3 in zone II with plus. **What to do:** near-confluent laser or anti-VEGF within 48 to 72 h (CPS 2026). **Why not wait:** plus disease signals activity that leads to detachment.",
  why: ["Two weeks lets it progress to detachment.", "Vitrectomy treats a detachment (stages 4 and 5), not stage 3.", "Correct: type 1 ROP, treatment within 48 to 72 h.", "Corticosteroids have no role in ROP."]
 },
 "G-011": {
  stem: "A 4-day-old: copious yellow pus in both eyes that returns as soon as it is wiped; tense lids. The mother had no prenatal screening. What do you do?",
  options: ["Tobramycin drops and review in 48 h", "Samples and ceftriaxone the same day, in hospital", "Lacrimal sac massage and warm compresses", "Oral erythromycin for 14 days at home, without samples"],
  explain: "Copious pus between D2 and D5: gonococcus until proven otherwise. Gram stain, culture and NAAT, then ceftriaxone the same day, admission and a corneal exam.",
  deep: "**What it is:** probable gonococcal conjunctivitis (timing, amount of pus, no maternal screening). **Why it is urgent:** gonococcus crosses an intact corneal epithelium and can perforate the cornea within 24 to 48 h; it can also disseminate. **What to do:** samples, ceftriaxone 25 to 50 mg/kg IV or IM as a single dose (cefotaxime if hyperbilirubinemia or IV calcium), irrigation, testing for chlamydia, treatment of the parents.",
  why: ["Trap: drops alone do not treat gonococcus, and 48 h is enough to perforate the cornea.", "Correct: emergency, systemic treatment the same day.", "Massage is for nasolacrimal duct obstruction, with a white eye.", "Oral erythromycin treats chlamydia, not gonococcus."]
 },
 "G-012": {
  stem: "An 11-day-old: mucopurulent discharge from the right eye, slightly swollen lids, no fever. The conjunctival NAAT is positive for Chlamydia trachomatis. Which treatment?",
  options: ["Erythromycin ointment for 14 days", "Single-dose IM ceftriaxone", "Oral azithromycin for 3 days", "None: spontaneous recovery is usual"],
  explain: "Chlamydia also colonizes the nose and throat, with a risk of pneumonia: oral treatment (azithromycin 20 mg/kg/day for 3 days, or erythromycin 50 mg/kg/day for 14 days), and treatment of the parents.",
  deep: "**Why by mouth:** local treatment leaves the nasopharyngeal reservoir, the source of pneumonia around 4 to 12 weeks. **Which one:** azithromycin 20 mg/kg once daily for 3 days, or erythromycin 50 mg/kg/day in 4 doses for 14 days (CPS); before 6 weeks, watch for pyloric stenosis. **Around it:** screen and treat the mother and her partner.",
  why: ["An ointment does not treat nasopharyngeal carriage or pneumonia.", "Ceftriaxone targets gonococcus, not chlamydia.", "Correct: oral macrolide, and treatment of the parents.", "Untreated, chlamydia persists and can cause pneumonia."]
 }
});

/* ===== G6 · Tearing in infants ===== */
Object.assign(G.OPH_EN.fiches, {
"p-larmoiement-bebe": {
 sources: [
  "Sathiamoorthi S et al., Spontaneous resolution and timing of intervention in congenital nasolacrimal duct obstruction, JAMA Ophthalmol 2018;136:1281-6",
  "EyeWiki: Congenital Nasolacrimal Duct Obstruction; Primary Congenital Glaucoma",
  "StatPearls: Nasolacrimal Duct Obstruction"
 ],
 title: "Tearing in infants (congenital nasolacrimal duct obstruction)",
 oneLiner: "A tearing baby with a white eye: nasolacrimal duct obstruction, which most often clears by itself; photophobia or a large cornea: congenital glaucoma.",
 definition: "In a baby, tearing with sticky discharge and a white eye most often comes from a membrane left closed at the bottom of the nasolacrimal duct. Most clear by themselves before age 1; otherwise, probing opens the duct.",
 compare: {
  title: "A baby’s tear drainage",
  normal: { caption: "Open duct" },
  patho: { caption: "Duct closed at the bottom", reveal: [
   "The membrane at the bottom of the duct (valve of Hasner) stayed closed: tears pool and overflow.",
   "Sticky discharge in the morning, but a white eye and a clear cornea.",
   "Tearing with photophobia or a large cornea: congenital glaucoma, on-call ophthalmologist within 24 h."
  ] }
 },
 anatomy: { text: "Tears enter through the puncta, follow the canaliculi to the lacrimal sac, then drain down the nasolacrimal duct under the inferior turbinate of the nose. At birth, a thin membrane (valve of Hasner) sometimes closes the bottom of the duct: this is congenital obstruction, common, which most often opens by itself in the first months." },
 causal: {
  title: "From a closed membrane to probing",
  steps: [
   { label: "Valve of Hasner closed", detail: "The bottom of the nasolacrimal duct did not open at birth.", kind: "cause" },
   { label: "Tears and mucus pool", detail: "Tearing, sticky morning discharge, crusts on the lashes; white eye.", kind: "signe" },
   { label: "Spontaneous opening", detail: "Most ducts open by themselves within the first year.", kind: "mecanisme" },
   { label: "Infected sac", detail: "Rarely, dacryocystitis: red, painful swelling below the inner corner, fever.", kind: "complication" }
  ],
  levers: [
   { at: 1, label: "Sac massage", detail: "Firm finger pressure over the sac, sliding downward, several times a day; clean the discharge." },
   { at: 2, label: "Probing around 12 months", detail: "If tearing persists: a probe passed down the duct opens the membrane." },
   { at: 3, label: "IV antibiotics", detail: "Infant dacryocystitis: admission, then probing." }
  ]
 },
 risk: [
  "Common in newborns, with no particular risk factor",
  "Trisomy 21, facial clefts, craniofacial anomalies",
  "Family history of lacrimal obstruction"
 ],
 presentation: [
  "Tearing of one or both eyes since the first weeks",
  "Sticky discharge, lashes stuck together in the morning",
  "White eye, clear cornea, no photophobia",
  "Mucus refluxing from the puncta when the sac is pressed"
 ],
 exam: {
  signs: [
   { sign: "Pool of tears, stuck lashes, white eye", why: "Typical picture of duct obstruction." },
   { sign: "Mucus reflux on pressing the sac", why: "Confirms an obstruction below the sac." },
   { sign: "Photophobia, large or cloudy cornea", why: "Congenital glaucoma, not a lacrimal obstruction: on-call ophthalmologist within 24 h." },
   { sign: "Red, warm swelling below the inner corner", why: "Dacryocystitis: IV antibiotics, emergency." }
  ],
  tests: [
   { test: "Look at the corneas and their size", when: "Every tearing baby", read: "Clear cornea of normal size; large or cloudy: congenital glaucoma." },
   { test: "Pressure over the lacrimal sac", when: "During the exam", read: "Mucus refluxing from the puncta: duct obstruction." },
   { test: "Fluorescein dye disappearance test", when: "By the ophthalmologist, if needed", read: "Dye still present after 5 minutes: slowed drainage." }
  ]
 },
 ddx: [
  { dx: "Congenital glaucoma", clue: "Tearing, photophobia, blepharospasm, large cloudy cornea: ophthalmologist within 24 h (see congenital glaucoma)." },
  { dx: "Neonatal conjunctivitis", clue: "Copious pus, red eye, in the first month: samples and treatment." },
  { dx: "Dacryocystocele", clue: "From birth, a bluish mass below the inner corner: refer promptly (infection, breathing difficulty)." },
  { dx: "Foreign body, abrasion, trichiasis", clue: "Acute tearing of one eye, red eye: fluorescein exam." }
 ],
 redFlags: [
  "Tearing with photophobia, a large or cloudy cornea: congenital glaucoma, on-call ophthalmologist within 24 h",
  "Red, painful swelling at the inner corner, fever: dacryocystitis, emergency",
  "Bluish mass at the inner corner from birth: dacryocystocele, refer without delay"
 ],
 cat: {
  vignette: "A 3-month-old: tearing of the left eye since birth, lashes stuck in the morning. White eye.",
  algo: [
   { q: "Photophobia, large or cloudy cornea?", yes: { t: "Congenital glaucoma: call the on-call ophthalmologist directly, within 24 h.", urgent: true }, no: "", noGo: 1 },
   { q: "Red swelling of the sac, fever?", yes: { t: "Dacryocystitis: IV antibiotics, ophthalmologist immediately.", urgent: true }, no: "", noGo: 2 },
   { q: "White eye, sticky discharge, reflux on massage?", yes: "", yesGo: 3, no: "Another cause: exam within 24 h." },
   { q: "Still present around 12 months?", yes: "Refer, routine follow-up: probing of the duct.", no: "Routine follow-up: massage, cleaning, patience." }
  ],
  phases: [
   { phase: "observation", items: ["Sac massage several times a day, lid cleaning; most clear before age 1"] },
   { phase: "medical", items: ["Antibiotic drops only for purulent discharge; dacryocystitis: IV antibiotics"] },
   { phase: "chirurgie", items: ["Probing around 12 months (often between 9 and 15 months); failure: repeat probing with a silicone tube or balloon dilation"] },
   { phase: "suivi", items: ["Review after probing; recurrence is rare"] }
  ],
  local: "In Quebec, probing is done in pediatric ophthalmology, often under brief general anesthesia as day surgery. An optometrist, covered by the RAMQ under 18, can check the cornea and refer to the ophthalmologist."
 },
 treatments: [
  { name: "Lacrimal sac massage", how: "The finger presses on the sac at the inner corner, then slides downward, a few times a day.", why: "Any uncomplicated congenital obstruction.", pros: "Simple, risk-free; can open the membrane.", cons: "Modest effect compared with the natural course.", cx: "None." },
  { name: "Nasolacrimal duct probing", how: "A fine probe passes through the punctum down to the nose and opens the membrane, under brief anesthesia.", why: "Tearing persisting around 12 months.", pros: "Cures about 9 children in 10 before 15 months.", cons: "Less effective after 15 months.", cx: "False passage, mild nosebleed, failure." },
  { name: "Silicone intubation or balloon dilation", how: "A tube left in the tear drainage for a few weeks, or a balloon inflated in the duct.", why: "Failed probing.", pros: "Rescues most failures.", cons: "General anesthesia; tube removal.", cx: "Tube displacement, irritation." }
 ],
 pearls: [
  { q: "A 2-month-old who tears and avoids light, corneas slightly cloudy. Lacrimal obstruction?", a: "No. Photophobia and a cloudy or large cornea suggest congenital glaucoma: call the on-call ophthalmologist directly, within 24 h; treatment is surgical. Lacrimal obstruction leaves a white eye, a clear cornea and a baby comfortable in the light." },
  { q: "Tearing since birth, a 4-month-old, white eye: do you refer for probing?", a: "Not yet. Most ducts open by themselves before age 1: massage, cleaning, and probing around 12 months if tearing persists." },
  { q: "Why not wait 2 or 3 years before probing?", a: "Probing succeeds in about 9 cases in 10 between 12 and 15 months, less well afterwards: past 15 months, failures and heavier procedures increase." }
 ],
 mnemonic: { title: "White eye or cloudy cornea?", text: "**White eye**, clear cornea: blocked duct, patience. **Photophobia, large cornea**: congenital glaucoma, 24 h." },
 treatment: {
  first: [
   "**You**: look at the corneas (clear, normal size?) and the light (photophobia?); show the parents the sac massage.",
   "**Ophthalmologist**: probing around 12 months if tearing persists; within 24 h for congenital glaucoma, immediately for dacryocystitis."
  ],
  refer: "Refer to ophthalmology: routine follow-up, probing around 12 months; within 24 h, by direct call, for photophobia or an abnormal cornea; immediately for dacryocystitis (orbital cellulitis, sepsis).",
  pitfall: [
   "**Congenital glaucoma** mistaken for a blocked duct: always check the size and clarity of the corneas.",
   "**Continuous antibiotic drops** for a blocked duct: useless without pus, they open nothing."
  ],
  qc: ["Probing in pediatric ophthalmology, often as day surgery.", "Optometrist covered by the RAMQ under 18."]
 }
}
});
Object.assign(G.OPH_EN.hy, {
 "p-larmoiement-bebe": {
  essentials: [
   "Tearing, **white eye**, stuck lashes: blocked nasolacrimal duct.",
   "Most clear **by themselves before age 1**: massage and cleaning.",
   "Still present **around 12 months**: probing.",
   "**Photophobia, large cornea**: congenital glaucoma, **refer within 24 h**."
  ],
  cloze: [
   "The membrane closing the bottom of the nasolacrimal duct is the valve of [[Hasner]].",
   "Probing for a persistent obstruction is done around [[12 months|1 year|one year]].",
   "Red, painful swelling below the inner corner in a baby: [[dacryocystitis]].",
   "Tearing, photophobia and a large cloudy cornea: [[congenital]] glaucoma.",
   "Sac massage presses, then slides [[downward|down]]."
  ],
  triage: [
   { s: "A 2-month-old: tearing of both eyes, avoids light, large and slightly cloudy corneas.", u: "urgent", why: "Congenital glaucoma: within 24 h, by direct call to the on-call ophthalmologist; surgical treatment." },
   { s: "A 5-week-old: red, warm, firm swelling below the left inner corner, fever.", u: "urgent", why: "Infant dacryocystitis: IV antibiotics and ophthalmology the same day." },
   { s: "A 4-month-old: tearing of the right eye since birth, lashes stuck in the morning, white eye.", u: "routine", why: "Duct obstruction: massage, cleaning; probing around 12 months if it persists." }
  ],
  cues: ["White eye, stuck lashes, overflowing tears", "Mucus reflux when the sac is pressed"]
 }
});
Object.assign(G.OPH_EN.quiz, {
 "G-013": {
  stem: "A 2-month-old: the eyes have been tearing for a few weeks. He shuts his eyes in the light and his corneas look large and slightly cloudy. Which diagnosis do you fear?",
  options: ["Congenital nasolacrimal duct obstruction", "Congenital glaucoma", "Neonatal chlamydial conjunctivitis", "Bacterial keratitis after an abrasion"],
  explain: "Tearing, photophobia and large, cloudy corneas: congenital glaucoma. The pressure stretches the baby’s eye and makes the cornea edematous. Within 24 h, by direct call to the on-call ophthalmologist: treatment is surgical.",
  deep: "**The trap:** calling it a blocked duct because the baby tears. **What sets it apart:** lacrimal obstruction leaves a white eye and a clear cornea of normal size, without photophobia. Here, the triad of tearing, photophobia and blepharospasm, with large cloudy corneas, means congenital glaucoma. **What to do:** within 24 h, by direct call to the on-call ophthalmologist (see the congenital glaucoma topic).",
  why: ["Trap: a blocked duct causes neither photophobia nor a cloudy or large cornea.", "Correct: the congenital glaucoma triad with large cloudy corneas.", "Chlamydia gives a mucopurulent discharge, not a large cornea.", "Keratitis gives a red, painful eye on one side, not two large corneas."]
 },
 "G-014": {
  stem: "A 4-month-old: tearing of the right eye since birth, lashes stuck in the morning. White eye, clear cornea, mucus reflux when pressing at the inner corner. What do you do?",
  options: ["Probe the duct this week", "Antibiotic drops for a month, then review as needed", "Sac massage, cleaning, review around 12 months", "Ultrasound of the tear drainage"],
  explain: "Uncomplicated congenital nasolacrimal duct obstruction: most clear by themselves before age 1. Sac massage and cleaning; probing around 12 months if tearing persists.",
  deep: "**What it is:** a membrane left closed at the bottom of the duct (valve of Hasner). **Why wait:** about two thirds clear by 6 months and most before age 1; probing works best between 12 and 15 months. **When to worry:** photophobia or a large cornea (congenital glaucoma), red swelling of the sac (dacryocystitis).",
  why: ["Too early: most clear by themselves; probing is around 12 months.", "Without pus, antibiotic drops open nothing.", "Correct: massage, cleaning, probing around 12 months if needed.", "No imaging is useful for this typical picture."]
 }
});

/* ===== G7 · Congenital cataract (16 Dec 2026) ===== */
Object.assign(G.OPH_EN.fiches, {
"p-cataracte-congenitale": {
 sources: [
  "EyeWiki (AAO): Cataracts in Children, Congenital and Acquired (accessed Dec 16, 2026)",
  "Infant Aphakia Treatment Study Group (Lambert SR et al.), JAMA Ophthalmol 2014;132:676-82 (4.5-year results)",
  "Canadian Paediatric Society, Vision screening in infants, children and youth, Paediatr Child Health 2009;14:246-8"
 ],
 title: "Congenital cataract",
 oneLiner: "Absent or dull red reflex in an infant: cataract until proven otherwise; a dense cataract is operated at about 4 to 8 weeks.",
 definition: "The lens is opaque from birth and deprives the retina of a sharp image. When dense, the cataract causes the deepest amblyopia: it is operated in the first weeks.",
 compare: {
  title: "The red reflex, at 1 m in dim light",
  normal: { caption: "Two equal red reflexes" },
  patho: { caption: "Abnormal reflex on the right", reveal: ["Right pupil without a red reflex: something blocks the light between the cornea and the retina.", "In an infant, a dense cataract makes the pupil dull, gray or white.", "Absent, dull or white reflex: ophthalmologist within 24 h, by direct phone call."] }
 },
 anatomy: { text: "The lens, a clear lens behind the iris, focuses the image on the retina. During the first two months, the visual cortex needs a sharp image to wire itself: this is the most sensitive period. A dense central opacity that hides the fundus deprives the retina of any sharp image." },
 causal: {
  title: "From an opaque lens to amblyopia",
  steps: [
   { label: "Opaque lens", detail: "Inherited, infection during pregnancy (rubella, toxoplasmosis), galactosemia, a genetic syndrome, or no cause found.", kind: "cause" },
   { label: "Image blocked", detail: "A dense central opacity stops any sharp image from reaching the retina.", kind: "mecanisme" },
   { label: "Absent or dull red reflex", detail: "On the Brückner test: absent, spotted, gray or white reflex; unequal if only one eye is affected.", kind: "signe" },
   { label: "Deprivation amblyopia", detail: "The visual cortex does not wire itself for this eye: the deepest and fastest amblyopia.", kind: "lesion" },
   { label: "Nystagmus, strabismus", detail: "Dense bilateral cataract not operated early: nystagmus; one eye: strabismus. Vision stays low.", kind: "complication" }
  ],
  levers: [
   { at: 2, label: "Red reflex at every visit", detail: "From birth, then at every well-baby visit: an absent, dull or unequal reflex is referred." },
   { at: 1, label: "Surgery within weeks", detail: "Dense cataract in one eye at about 4 to 6 weeks; in both eyes at about 6 to 8 weeks, one eye at a time." },
   { at: 3, label: "Correct, then rehabilitate", detail: "Aphakic contact lens or glasses, then patching of the good eye if only one eye was operated." }
  ]
 },
 risk: [
  "Parent with childhood cataract",
  "Infection during pregnancy (rubella, toxoplasmosis, cytomegalovirus, herpes, syphilis)",
  "Trisomy 21 and other genetic syndromes",
  "Galactosemia and other metabolic diseases",
  "Prematurity"
 ],
 presentation: [
  "Absent, dull or white red reflex on newborn screening",
  "A gray or white pupil noticed by the parents",
  "A baby who does not fix on or follow a face by 6 to 8 weeks",
  "Nystagmus or strabismus that appears"
 ],
 exam: {
  signs: [
   { sign: "Absent, dull or unequal red reflex (Brückner)", why: "The warning sign: it is referred without waiting for a second visit." },
   { sign: "Opacity visible in the pupil", why: "White, gray or star-shaped; sometimes visible only against the reflex." },
   { sign: "No fixing and following", why: "Dense bilateral cataract: the baby does not fix by 6 to 8 weeks." },
   { sign: "Nystagmus", why: "It means bilateral deprivation is already established: treat without delay." },
   { sign: "Smaller eye, or a large cloudy cornea", why: "Persistent fetal vasculature (smaller eye); congenital glaucoma (large cloudy cornea)." }
  ],
  tests: [
   { test: "Red reflex (Brückner test)", when: "At birth and at every well-baby visit", read: "Direct ophthalmoscope at about 1 m, dark room: two equal red reflexes = normal." },
   { test: "Dilated exam by the ophthalmologist", when: "Within 72 h at the latest for an abnormal reflex", read: "Density, size and site of the opacity; fundus, or B-scan ultrasound if it cannot be seen." },
   { test: "Work-up if both eyes are affected", when: "No family history", read: "TORCH and syphilis serology, urine reducing substances (galactosemia), calcium, phosphate, glucose; genetics if dysmorphic features." }
  ]
 },
 ddx: [
  { dx: "Retinoblastoma", clue: "White reflex, white mass on fundoscopy: Leukocoria topic." },
  { dx: "Persistent fetal vasculature", clue: "One eye, smaller, a white membrane behind the lens from birth." },
  { dx: "Congenital glaucoma", clue: "Tearing, photophobia, large cloudy cornea: see congenital glaucoma." },
  { dx: "Advanced retinopathy of prematurity", clue: "Former very preterm baby: retina detached behind the lens." }
 ],
 redFlags: [
  "Absent, dull or white red reflex: ophthalmologist within 24 h, by direct phone call",
  "Nystagmus in an infant who fixes poorly: bilateral deprivation, same delay",
  "Bilateral cataract with no family history: infectious and metabolic work-up"
 ],
 cat: {
  vignette: "A 3-week-old: on screening, the right red reflex is absent and the left is normal. Uneventful pregnancy and birth.",
  algo: [
   { q: "Absent, dull, white or unequal reflex?", yes: { t: "Ophthalmologist within 24 h, by direct phone call.", urgent: true }, yesGo: 1, no: "Normal: repeat the reflex at every visit." },
   { q: "Dense opacity, fundus not visible?", yes: "", yesGo: 2, no: "Partial opacity: glasses, patching, close follow-up." },
   { q: "Only one eye affected?", yes: { t: "Surgery at about 4 to 6 weeks, then contact lens and patching.", urgent: true }, no: "", noGo: 3 },
   { q: "Family history of cataract?", yes: { t: "Surgery at about 6 to 8 weeks, one eye at a time.", urgent: true }, no: { t: "TORCH and metabolic work-up; surgery at about 6 to 8 weeks.", urgent: true } }
  ],
  phases: [
   { phase: "observation", items: ["Small or peripheral opacity with a visible reflex around it: close follow-up of vision; glasses and patching as needed"] },
   { phase: "chirurgie", items: ["Dense cataract in one eye: at about 4 to 6 weeks; in both eyes: at about 6 to 8 weeks, a week apart", "Intraocular lens mostly after age 1; before 6 months, more complications (IATS trial)"] },
   { phase: "suivi", items: ["Aphakic contact lens or glasses from surgery; patching of the good eye if only one eye was operated", "Lifelong IOP checks: about 1 in 5 operated children develops glaucoma", "Amblyopia, strabismus, opacity of the visual axis: follow-up into adulthood"] }
  ],
  local: "In Quebec, the red reflex is part of the newborn exam and of well-baby visits. Surgery is done in a tertiary pediatric center; the RAMQ reimburses glasses under 18, up to $300 per 24-month period."
 },
 treatments: [
  { name: "Cataract surgery", how: "Removal of the lens, with opening of the posterior capsule and anterior vitrectomy, under general anesthesia.", why: "Dense or central cataract that blocks the image.", pros: "Removes the deprivation during the critical period.", cons: "General anesthesia; sometimes several operations.", cx: "Glaucoma (about 1 child in 5), opacity of the axis, retinal detachment later." },
  { name: "Optical correction of aphakia", how: "Aphakic contact lens, or glasses if both eyes are operated; intraocular lens mostly after age 1.", why: "The operated eye without an implant no longer has a lens to focus.", pros: "Sharp image within days; power adjustable with growth.", cons: "A lens to insert every day, frequent losses.", cx: "Contact lens keratitis." },
  { name: "Amblyopia treatment", how: "Patching of the good eye several hours a day after surgery on one eye.", why: "Deprivation amblyopia that persists after surgery.", pros: "Essential for visual gain.", cons: "Hard adherence, for years.", cx: "Transient drop in the good eye, monitored." }
 ],
 pearls: [
  { q: "Why is a dense cataract urgent in an infant?", a: "During the first two months, the visual cortex must receive a sharp image to wire itself. Operated at about 4 to 6 weeks (one eye) or 6 to 8 weeks (both eyes), vision can develop; later, amblyopia and nystagmus set in." },
  { q: "Should a 2-month-old baby receive an intraocular lens?", a: "Usually not. In the IATS trial, a lens implanted in the first months did not give better vision than a contact lens, and caused more complications and reoperations. Implants are mostly placed after age 1." },
  { q: "After surgery, is the child cured?", a: "No. Aphakia must be corrected, amblyopia treated with patching and the IOP checked for life: about 1 operated child in 5 develops glaucoma." }
 ],
 treatment: {
  first: [
   "**You**: red reflex of both eyes at 1 m, in dim light, at every visit; fixing and following. Abnormal reflex: phone ophthalmology the same day.",
   "**Ophthalmologist**: dilated exam within 72 h at the latest; surgery in the first weeks, optical correction, patching, IOP follow-up."
  ],
  refer: "Refer to ophthalmology: within 24 h, by direct phone call, for an exam within 72 h at the latest; a dense cataract is operated at about 4 to 6 weeks (one eye) or 6 to 8 weeks (both eyes).",
  pitfall: [
   "**A “slightly dull” reflex** rechecked at the next visit: lost weeks cannot be made up.",
   "**Surgery without rehabilitation**: without a contact lens and patching, the operated eye stays amblyopic."
  ],
  qc: ["Surgery in a tertiary pediatric center.", "Glasses reimbursed by the RAMQ under 18, up to $300 per 24 months."]
 }
}
});
Object.assign(G.OPH_EN.hy, {
 "p-cataracte-congenitale": {
  essentials: [
    "**Absent or dull** red reflex in an infant: ophthalmologist **within 24 h**.",
    "Dense in one eye: surgery at about **4 to 6 weeks**; both eyes, at about 6 to 8.",
    "Both eyes with no family history: **TORCH** and **galactosemia** work-up.",
    "After surgery: **contact lens**, **patching** and **lifelong IOP** checks."
  ],
  cloze: [
   "The [[Brückner|Bruckner]] test compares the two red reflexes at about 1 m.",
   "A dense cataract in one eye is operated at about [[4 to 6|4-6]] weeks of life.",
   "Without an implant, the operated eye is [[aphakic]]: contact lens or glasses.",
   "About 1 operated child in 5 develops [[glaucoma]].",
   "Bilateral cataract not operated early: [[nystagmus]] appears."
  ],
  triage: [
   { s: "A 3-week-old: absent red reflex on the right on screening, normal on the left.", u: "urgent", why: "Possible dense cataract: phone ophthalmology directly, exam within 72 h at the latest." },
   { s: "A 4-month-old: new nystagmus, does not fix, gray pupils in both eyes.", u: "urgent", why: "Bilateral deprivation already established: ophthalmologist without delay." },
   { s: "A 6-year-old operated on for cataract at 2 months, wears the contact lens, stable vision.", u: "routine", why: "Routine follow-up: IOP, amblyopia, refraction, for life." }
  ],
  cues: ["Red reflex absent at birth", "Gray pupil, nystagmus in an infant"]
 }
});

/* ===== Quiz G-015 to G-028 (16 Dec 2026) ===== */
Object.assign(G.OPH_EN.quiz, {
 "G-015": {
  stem: "A 3-week-old: on screening, the red reflex is absent on the right and normal on the left. Uneventful pregnancy and birth. What do you do?",
  options: ["Phone ophthalmology directly, exam within 72 h", "Repeat the reflex test at the 2-month vaccination visit", "Screening cranial ultrasound", "Antibiotic drops and review in 1 week"],
  explain: "An absent reflex in an infant: a dense cataract or a tumor must be ruled out. Phone ophthalmology within 24 h for an exam within 72 h at the latest; a dense cataract in one eye is operated at about 4 to 6 weeks.",
  deep: "**What it is:** probably a unilateral congenital cataract; retinoblastoma must also be excluded. **Why fast:** during the first two months the visual cortex wires itself; every lost week worsens deprivation amblyopia. **Next:** surgery, contact lens, patching.",
  why: ["Correct: direct call, exam within 72 h.", "Waiting 2 months misses the best surgical window.", "The problem is in the eye: the ophthalmologist examines it.", "There is no infection: the absent reflex comes from an opacity."]
 },
 "G-016": {
  stem: "A 5-week-old: dense cataract in both eyes confirmed by the ophthalmologist. No family history, normal general exam. Which work-up is indicated?",
  options: ["None: a bilateral cataract is always inherited", "Karyotype only", "TORCH and syphilis serology, urine reducing substances", "Brain MRI before surgery"],
  explain: "Bilateral cataract with no family history: look for congenital infection (TORCH, syphilis) and galactosemia (urine reducing substances), with calcium, phosphate and glucose; genetics if dysmorphic features.",
  deep: "**Why:** some causes are treatable or change general care (galactosemia: galactose-free diet). **One eye only:** a general work-up is rarely useful. **Meanwhile:** surgery does not wait, at about 6 to 8 weeks.",
  why: ["Many bilateral cataracts have an infectious, metabolic or syndromic cause.", "A karyotype looks for neither infection nor metabolic disease.", "Correct: infectious and metabolic work-up.", "MRI is not a routine test for an isolated cataract."]
 },
 "G-017": {
  stem: "The parents of a 2-month-old operated on for a right cataract ask why no implant was placed, as it was for their grandmother. Which answer is right?",
  options: ["Intraocular lenses are banned in children in Canada", "Before 6 months, more complications and no better vision", "An implant would prevent later amblyopia treatment by patching", "A growing child’s eye can never receive an implant"],
  explain: "In the IATS trial, an implant placed in the first months did not give better vision than a contact lens, with more complications and reoperations. Implants are mostly placed after age 1.",
  deep: "**Why:** the infant eye is small, reacts strongly with inflammation and grows fast; the useful power changes a lot. **What is done:** an aphakic contact lens, or glasses if both eyes are operated, then patching of the good eye. **For life:** monitor the IOP; about 1 child in 5 develops glaucoma.",
  why: ["It is not banned: implants are often placed after age 1.", "Correct: this is the result of the IATS trial.", "Patching is also done with an implant.", "Older children often receive an implant."]
 },
 "G-018": {
  stem: "A 5-year-old boy: right anisometropic amblyopia, 6/24 at first, 6/15 after 16 weeks of well-worn glasses, then no further gain. What is the next step?",
  options: ["Stop the glasses, they no longer help", "Laser refractive surgery", "Wait 6 more months with glasses alone", "Patch the left eye 2 h a day, or atropine"],
  explain: "Once vision has plateaued with glasses, the good eye is penalized: patching 2 h a day for moderate amblyopia, or atropine 1% in the good eye, which works as well.",
  deep: "**The order:** glasses first, until vision plateaus, then patching or atropine. **Why 2 h:** for moderate amblyopia, 2 h a day works as well as 6 h (PEDIG). **Follow-up:** every 6 to 12 weeks; taper gradually, since recurrence is common.",
  why: ["Glasses are still needed: without them the image blurs again.", "Refractive surgery has no place here.", "Vision has plateaued: waiting wastes the sensitive period.", "Correct: penalize the good eye, keep the glasses."]
 },
 "G-019": {
  stem: "A 4-year-old girl: 6/18 in the left eye on screening. Straight eyes, nearly equal refraction. On dilated fundoscopy, the left disc is pale. What is the most accurate diagnosis?",
  options: ["Optic nerve disease to investigate, not amblyopia", "Anisometropic amblyopia, to treat with patching and glasses", "Strabismic amblyopia", "Deprivation amblyopia"],
  explain: "Amblyopia is a diagnosis of exclusion: the eye must be healthy. A pale disc means optic nerve disease: examination by the ophthalmologist and imaging as they advise.",
  deep: "**The trap:** calling any one-eye vision loss in a child amblyopia. **Here:** equal refraction, straight eyes, a pale disc: nothing explains amblyopia. **Timing:** ophthalmologist promptly; MRI as they advise (compression, optic nerve glioma).",
  why: ["Correct: an abnormal eye rules out amblyopia.", "Refraction is nearly equal: no anisometropia.", "The eyes are straight: no strabismus.", "Nothing blocks the image: no deprivation."]
 },
 "G-020": {
  stem: "Born at 27 weeks, now at 35 weeks postmenstrual age: the ophthalmologist compares two preterm fundus images. What does panel B show?",
  options: ["A normal retina, vascularized out to the ora serrata", "Retinal hemorrhages from birth", "Plus disease: dilated, tortuous vessels", "Total retinal detachment (stage 5)"],
  explain: "Dilated veins and tortuous arteries at the posterior pole: plus disease, a sign of active, severe ROP. With stage 2 or 3 in zone II, it is type 1 ROP: treatment within 48 to 72 h.",
  deep: "**What it is:** plus disease in the ICROP3 classification. **Why it matters:** it turns ROP into type 1 (ETROP), treated by laser or anti-VEGF within 48 to 72 h. **Panel A:** thin, regular vessels.",
  why: ["Panel B shows abnormal vessels, not a normal retina.", "Birth hemorrhages are red blots, not tortuous vessels.", "Correct: plus disease.", "No detached retina is visible."]
 },
 "G-021": {
  stem: "Born at 26 weeks, under ROP screening (zone II, stage 2, no plus disease), he is transferred tomorrow to his regional hospital. What must you do before the transfer?",
  options: ["Nothing: the regional hospital will resume screening if needed", "Hand follow-up to a trained ophthalmologist, written appointment", "Stop screening: there is no plus disease", "Laser treatment before leaving, as a precaution"],
  explain: "Transfer is when exams get lost. Responsibility for screening is formally handed to an ophthalmologist trained in ROP, with the date of the next exam in writing.",
  deep: "**The trap:** assuming screening will follow by itself. **Why:** type 1 ROP must be treated within 48 to 72 h; a missed exam can cost vision. **Here:** zone II, stage 2, no plus: no treatment, but close follow-up (CPS 2026).",
  why: ["Leaving screening to chance is the main cause of avoidable blindness from ROP.", "Correct: a named responsible clinician and a written appointment.", "Screening continues until full vascularization or 50 weeks postmenstrual age.", "Stage 2 ROP in zone II without plus is not treated: it is followed."]
 },
 "G-022": {
  stem: "A 3-week-old on oral erythromycin for chlamydial conjunctivitis: projectile vomiting after every feed for 2 days. What do you fear?",
  options: ["Hypertrophic pyloric stenosis", "An allergy to erythromycin", "Chlamydial meningitis", "Ordinary infant gastro-esophageal reflux"],
  explain: "A macrolide, especially erythromycin, given before 6 weeks of age raises the risk of pyloric stenosis: projectile vomiting. Pediatric assessment and ultrasound the same day.",
  deep: "**What it is:** hypertrophic pyloric stenosis, a known complication of macrolides in young infants. **Why it matters:** dehydration and alkalosis are possible. **Remember:** the risk exists with macrolides before 6 weeks; warn the parents when prescribing.",
  why: ["Correct: a complication of macrolides before 6 weeks.", "An allergy causes a rash rather than projectile vomiting.", "Chlamydia causes pneumonia, not meningitis.", "Worsening projectile vomiting is not ordinary reflux."]
 },
 "G-023": {
  stem: "A 1-day-old: slight clear discharge and mildly red eyes, 12 h after erythromycin ointment. Feeding well, no fever. What is the most likely diagnosis?",
  options: ["Gonococcal conjunctivitis", "Chlamydial conjunctivitis", "Neonatal herpetic keratitis", "Chemical conjunctivitis"],
  explain: "Within the first 24 hours after the ointment, mild irritation is chemical conjunctivitis: it clears in 24 to 48 h. Gonococcus appears rather between day 2 and day 5, with copious pus.",
  deep: "**The rule of days:** day 1, chemical; days 2–5, gonococcus; days 5–14, chlamydia; herpes around days 6–14, with vesicles. **What reassures:** a light, clear discharge in a well baby. **Review if:** the pus becomes copious or the cornea clouds.",
  why: ["Gonococcus causes copious pus, rather between day 2 and day 5.", "Chlamydia appears rather between day 5 and day 14.", "Herpes causes vesicles and appears later.", "Correct: irritation from the ointment, clears in 24 to 48 h."]
 },
 "G-024": {
  stem: "A 5-week-old: a red, warm, firm swelling below the inner corner of the left eye, fever of 38.6 °C, feeding less. What do you do?",
  options: ["Sac massage and warm compresses at home", "Admission, IV antibiotics, ophthalmologist immediately", "Antibiotic drops and review in 1 week", "Nasolacrimal duct probing in the outpatient clinic next week"],
  explain: "Acute dacryocystitis in an infant: infection of the lacrimal sac can reach the orbit or spread. Admission, IV antibiotics and ophthalmologist immediately; probing comes after the acute phase.",
  deep: "**What it is:** an infection of the lacrimal sac on a blocked duct. **Why IV:** in an infant, the infection can reach the orbit or spread. **The trap:** massage and drops, useful or enough for simple obstruction, do not treat an infected sac.",
  why: ["Massage treats simple obstruction, not an infected sac with fever.", "Correct: infant dacryocystitis, IV treatment.", "Drops alone do not treat an infected sac.", "Probing comes after the acute phase, not instead of treatment."]
 },
 "G-025": {
  stem: "Hirschberg test in a 2-year-old, light held at 33 cm: you see the reflexes below. What do you conclude?",
  options: ["Right exotropia", "Normal reflexes: pseudostrabismus", "Right esotropia", "Right hypertropia"],
  explain: "The right corneal reflex falls outside the center of the pupil: the eye is turned in, right esotropia. Confirm with the cover test; constant strabismus is referred this week.",
  deep: "**The rule:** the reflex moves opposite to the deviation. **Eye turned in:** reflex displaced out; **eye turned out:** reflex displaced in; **eye up:** reflex displaced down. **Always:** check the red reflex, since strabismus can reveal retinoblastoma or a cataract.",
  why: ["Exotropia would move the reflex toward the nose.", "The reflexes are not centered and symmetric.", "Correct: reflex displaced outward, eye turned in.", "Hypertropia would move the reflex down."]
 },
 "G-026": {
  stem: "A 3-year-old boy, +4.00 hyperopic in both eyes: for 2 months his eyes “turn in”, especially when he looks at pictures up close. Equal red reflexes, no neurological sign. What is the first treatment?",
  options: ["Glasses with the full cycloplegic correction", "Surgery on the medial rectus muscles", "Patch the deviating eye", "Botulinum toxin in both medial rectus muscles"],
  explain: "Accommodative esotropia: the effort to see clearly despite hyperopia makes the eyes converge. Glasses with the full correction, measured under cycloplegia, often straighten the eyes.",
  deep: "**What it is:** accommodative esotropia, around age 2 to 3 in a hyperopic child. **Why glasses:** they remove the accommodative effort, and so the convergence. **Next:** treat any associated amblyopia; surgery only if a deviation persists despite glasses.",
  why: ["Correct: correcting the hyperopia often straightens the eyes.", "Surgery comes only if the deviation persists with glasses.", "The good eye is patched, not the deviating one, and only for amblyopia.", "Toxin is not the treatment for accommodative esotropia."]
 },
 "G-027": {
  stem: "A 6-year-old boy: leukocoria of the right eye noticed on photos. Here is the fundus. Which diagnosis does this image mainly suggest?",
  options: ["Calcified retinoblastoma", "Coats disease", "Ocular toxocariasis", "Retinopathy of prematurity"],
  explain: "A large area of yellow exudates around abnormal vessels, in a boy, in one eye: Coats disease. It also causes leukocoria and is referred with the same urgency as retinoblastoma.",
  deep: "**What sets them apart:** retinoblastoma is a creamy-white mass, often calcified; Coats disease is yellow and exudative, with dilated vessels. **Why the same urgency:** only the ophthalmologist can decide, sometimes with ultrasound and MRI. **Typical patient:** more often a boy, one eye.",
  why: ["Retinoblastoma is a creamy-white mass, not a sheet of yellow exudates.", "Correct: yellow exudates and abnormal vessels.", "Toxocariasis gives a white granuloma with traction.", "ROP affects former very preterm babies, in the periphery."]
 },
 "G-028": {
  stem: "A 4-month-old brought in for drowsiness and vomiting; the history is vague. On dilated fundoscopy: numerous retinal hemorrhages, in several layers, out to the periphery. What must you do besides urgent care?",
  options: ["Review in 2 weeks to check they clear", "Attribute the hemorrhages to the delivery", "Report the situation to the DYP, as the law requires", "Wait for imaging to confirm before acting"],
  explain: "Numerous, multilayered retinal hemorrhages out to the periphery in a drowsy infant: think of abusive head trauma. Any professional with reasonable grounds to believe a child is in danger must report it to the Director of Youth Protection (DYP).",
  deep: "**What points to it:** number, several layers, extension to the periphery; birth hemorrhages clear within weeks. **The duty:** Quebec Youth Protection Act, s. 39: report without delay, even without certainty. **Meanwhile:** brain imaging, pediatric work-up, fundus photos.",
  why: ["Waiting for them to clear loses evidence and leaves the child exposed.", "At 4 months, birth hemorrhages have long cleared.", "Correct: mandatory report, without waiting for certainty.", "The law requires a report without delay, on reasonable grounds."]
 },
 "G-029": {
  stem: "A 5-month-old: tearing and sticky lashes since birth, white eye. The parents note he dislikes light and that the right cornea looks larger. What is the course of action?",
  options: ["Sac massage and review at 12 months", "Direct call to the on-call ophthalmologist, within 24 h", "Continuous antibiotic drops until it clears", "Nasolacrimal duct probing this week"],
  explain: "Photophobia and a large cornea: congenital glaucoma until proven otherwise, not a blocked duct. Direct call to the on-call ophthalmologist, exam within 24 h.",
  deep: "**What changes everything:** photophobia and a larger cornea take this tearing out of the blocked duct category: it is congenital glaucoma. **Why it is urgent:** pressure damages the child's optic nerve. **What to do:** direct call to the on-call ophthalmologist, within 24 h; massage and probing around 12 months are for a simple blocked duct.",
  why: ["Trap: massage and waiting suit a simple blocked duct, not an abnormal cornea.", "Correct: possible congenital glaucoma, direct call within 24 h.", "Continuous antibiotic drops are useless without pus and do not fix glaucoma.", "Probing is discussed around 12 months for a blocked duct; it does not treat glaucoma."]
 },
 "G-030": {
  stem: "A 3-day-old newborn: abundant pus in both eyes, swollen lids, slightly cloudy cornea. What is the course of action?",
  options: ["Antibiotic drops and review in 48 h", "Observe: chemical irritation after the ointment", "Oral macrolide only, because chlamydia is the most likely cause", "Gram stain, culture, ceftriaxone and ophthalmologist immediately"],
  explain: "Abundant pus on day 3 with the cornea involved: gonococcus until proven otherwise, which perforates the cornea in 24 to 48 h. Samples, ceftriaxone, admission and ophthalmologist immediately.",
  deep: "**The timeline:** day 1 chemical, days 2 to 5 gonococcus, days 5 to 14 chlamydia. On day 3, abundant pus suggests gonococcus. **Why it is urgent:** it perforates the cornea in 24 to 48 h. **What to do:** Gram stain, culture, ceftriaxone and admission the same day, ophthalmologist immediately; screen and treat the mother.",
  why: ["Trap: drops alone leave a gonococcus untreated and the cornea perforates.", "Chemical irritation appears within 24 h of the ointment, not on day 3 with abundant pus.", "Chlamydia comes later, between days 5 and 14, and abundant pus on day 3 is not its picture.", "Correct: probable gonococcus, ceftriaxone and ophthalmologist immediately."]
 },
 "G-031": {
  stem: "An 8-year-old boy, amblyopia of the left eye found today: acuity 6/24 on the left, 6/6 on the right. His parents think it is too late. What do you say?",
  options: ["Not too late: half of children still improve between 7 and 12", "Too late: after 7, the visual brain no longer responds enough", "Start with a patch on the right eye, glasses afterwards", "Only strabismus surgery can still improve acuity"],
  explain: "The gain is greatest before age 7, but between 7 and 12 half of children still improve. Correct the refraction first (glasses), then patch or atropine on the good eye.",
  deep: "**What it is:** amblyopia, an eye that sees poorly for lack of a clear image in childhood. **The trap:** “too old to treat”: between 7 and 12, half of children still improve. **What to do:** cycloplegic refraction and glasses first, then patching or atropine on the good eye; refer this week.",
  why: ["Correct: half of children still improve between 7 and 12.", "Trap: the gain is greatest before 7, but it remains possible afterwards.", "Patching without glasses leaves the amblyopic eye blurry: correct the refraction first.", "Amblyopia is treated with glasses, patching or atropine; surgery does not treat it."]
 }
});

/* ===== Module G · “Also recognize” ===== */
G.OPH_EN.bonus = Object.assign(G.OPH_EN.bonus || {}, {
 G: [
  { title: "Congenital glaucoma", en: "Congenital glaucoma", clue: "Tearing, photophobia, blepharospasm; large, cloudy cornea.", action: "Within 24 h, by direct call to the on-call ophthalmologist: surgical treatment (see congenital glaucoma)." },
  { title: "Infantile nystagmus", en: "Infantile nystagmus", clue: "Oscillating eyes appearing in the first months; the baby fixes poorly.", action: "Refer to ophthalmology: look for a cause of poor vision (cataract, retina, optic nerve)." },
  { title: "Periocular infantile hemangioma", en: "Periocular infantile hemangioma", clue: "A red or bluish mass that grows in the first months and closes the eye or distorts the cornea.", action: "Refer promptly: risk of amblyopia; oral propranolol as the team decides." },
  { title: "Abusive head trauma", en: "Abusive head trauma", clue: "Drowsy or irritable infant: numerous retinal hemorrhages in several layers.", action: "Emergency: dilated exam, imaging; mandatory report to youth protection (DPJ)." }
 ]
});

/* ===== Photos (EN) ===== */
G.OPH_EN.photos = G.OPH_EN.photos || {};
(function (P) {
 var add = function (key, o) { P[key] = P[key] || {}; Object.keys(o).forEach(function (id) { P[key][id] = Object.assign(P[key][id] || {}, o[id]); }); };
 add("p-rop", {
  "IMG3-121": { caption: "Preterm fundus: (A) healthy retina; (B) retinopathy of prematurity with plus disease", look: "Compare the vessels around the disc in the two panels.", reveal: ["Panel B: around the disc, dilated veins and tortuous arteries: plus disease.", "Plus disease signals active ROP: with stage 2 or 3 in zone II, it is type 1 ROP, to be treated within 48 to 72 h.", "Panel A: thin, straight vessels of a healthy retina."] }
 });
 add("p-leucocorie", {
  "IMG3-132": { caption: "Retinoblastoma in a 5-month-old: (a) before treatment; (b) the same eye after intra-arterial chemotherapy", look: "On panel a, look for what would send back a white reflex.", reveal: ["Panel a: a large, elevated white mass near the disc, and a second white focus lower down: retinoblastoma.", "This white mass sends the light back and whitens the pupil: leukocoria.", "Panel b: the same eye 13 months after starting intra-arterial chemotherapy; the tumors have regressed."] },
  "IMG3-080": { caption: "Retinoblastoma: elevated creamy-white mass in the superior retina", look: "Look at the top of the image, then at the disc and macula lower down.", reveal: ["A round, elevated, creamy-white mass at the top: retinoblastoma.", "Lower down, the disc and macula: the tumor is off-center, so central vision may seem good.", "Such a mass sends back a white reflex at certain angles: leukocoria."] },
  "IMG3-081": { caption: "Coats disease: yellow exudates under the retina (differential diagnosis)", look: "Compare the color of this lesion with the chalky white of a retinoblastoma.", reveal: ["A large yellow area of exudates around abnormal vessels: Coats disease.", "Yellow and exudative, with no calcified white mass: the opposite of retinoblastoma.", "Usually a boy and one eye; it also causes leukocoria and is referred with the same urgency."] }
 });
})(G.OPH_EN.photos);
