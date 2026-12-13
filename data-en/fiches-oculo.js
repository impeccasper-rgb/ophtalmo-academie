// English overlay for module H (oculoplastics): fiches, high-yield layer, photos, quiz, "also recognize" list.
// Same keys as the French sources (data/fiches-oculo.js, data/hy-oculo.js, data/ext-oculo.js, data/quiz-h.js); arrays replace the French ones.
var G = (typeof window !== 'undefined') ? window : globalThis;
G.OPH_EN = G.OPH_EN || {};

G.OPH_EN.fiches = Object.assign(G.OPH_EN.fiches || {}, {
"o-cellulite": {
 title: "Preseptal or orbital cellulitis",
 oneLiner: "Red, swollen eyelid: white, mobile eye and normal vision = preseptal; proptosis, pain on eye movement or vision loss = orbital, an emergency.",
 definition: "An eyelid infection either stays in front of the orbital septum (preseptal) or crosses it into the orbit (orbital). The orbital form threatens sight and can reach the brain.",
 anatomy: { text: "The orbital septum, a membrane running from the bony rim to the tarsus, separates the eyelid (skin, orbicularis muscle) from the orbital contents: fat, muscles, optic nerve. Medially, the lamina papyracea, a very thin wall, separates the orbit from the ethmoid air cells. Orbital veins have no valves and drain to the cavernous sinus." },
 causal: {
  title: "From the eyelid to the apex",
  steps: [
   { label: "Orbital septum", detail: "Running from the bony rim to the tarsus, it separates the eyelid (preseptal) from the orbit (postseptal) and slows infection.", kind: "cause" },
   { label: "Preseptal cellulitis", detail: "Insect bite, wound, stye, impetigo or sinusitis: infection in front of the septum. White, mobile eye, normal vision.", kind: "lesion" },
   { label: "Ethmoid sinusitis", detail: "The commonest cause of orbital cellulitis, especially in children: infection crosses the lamina papyracea.", kind: "mecanisme" },
   { label: "Subperiosteal abscess", detail: "Pus between bone and periosteum, medially: the globe is pushed forward and outward, and eye movements hurt.", kind: "complication" },
   { label: "Apex and cavernous sinus", detail: "Optic nerve compression (vision loss, RAPD); cavernous sinus thrombosis, meningitis, brain abscess.", kind: "complication" }
  ],
  levers: [
   { at: 1, label: "Oral antibiotic", detail: "Preseptal cellulitis in a well patient: oral antibiotic, review in 24 to 48 h." },
   { at: 2, label: "IV antibiotics and CT", detail: "Any orbital sign: admission, IV antibiotics, contrast CT of the orbits and sinuses, ENT and ophthalmology." },
   { at: 3, label: "Surgical drainage", detail: "Large abscess, vision at risk or no improvement on IV therapy: drainage by ENT or the ophthalmologist." }
  ]
 },
 risk: [
  "Children under 5 (preseptal); school-age children with sinusitis (orbital)",
  "Eyelid wound, insect bite, impetigo or stye",
  "Incomplete Haemophilus influenzae type b vaccination",
  "Diabetes, immunosuppression; dental infection in adults",
  "Recent sinus, orbital or eyelid surgery"
 ],
 presentation: [
  "Red, warm, swollen eyelid, almost always on one side",
  "Fever and runny nose are common in children",
  "Orbital: pain on eye movement, double vision, a forward-pushed eye, chemosis",
  "Severe orbital: vision loss, RAPD, headache, systemic illness"
 ],
 exam: {
  signs: [
   { sign: "Acuity, pupils (RAPD), colour vision", why: "Open the lid if needed: optic nerve involvement makes it an emergency." },
   { sign: "Eye movements and pain on movement", why: "Normal in preseptal cellulitis; restricted or painful in orbital cellulitis." },
   { sign: "Proptosis, displaced globe, chemosis", why: "Mean the process lies behind the septum; an abscess is possible." },
   { sign: "Fever, neck stiffness, level of consciousness, both eyes involved", why: "Look for meningitis or cavernous sinus thrombosis." }
  ],
  tests: [
   { test: "Contrast CT of the orbits and sinuses", when: "Any orbital sign or an exam that cannot be done; at once for vision loss, RAPD, neurological signs or a toxic child", read: "Sinusitis, orbital cellulitis, subperiosteal or orbital abscess; MRI if intracranial spread is suspected." },
   { test: "CBC, CRP, blood cultures", when: "Orbital cellulitis or a febrile child", read: "In children, CRP > 120 mg/L or WBC > 20 × 10⁹/L: higher risk of an abscess needing surgery." },
   { test: "Culture of pus", when: "Purulent wound, drained abscess", read: "Guides the antibiotic (Staphylococcus aureus including MRSA, streptococci)." }
  ]
 },
 ddx: [
  { dx: "Allergic swelling or insect bite", clue: "Itch, pale and soft lid, little pain, no fever." },
  { dx: "Inflamed chalazion or stye", clue: "A localised lid nodule; can be complicated by preseptal cellulitis." },
  { dx: "Acute dacryocystitis", clue: "Red swelling below the medial canthus, tearing, pus on pressure." },
  { dx: "Thyroid eye disease, orbital inflammation or tumour", clue: "No fever, slower course; rhabdomyosarcoma in children." },
  { dx: "Orbital fracture or haematoma", clue: "After trauma: see the Emergencies and trauma module." }
 ],
 redFlags: [
  "Proptosis, pain on eye movement, ophthalmoplegia or chemosis: orbital, an emergency immediately",
  "Vision loss or RAPD: optic nerve at risk, an emergency immediately",
  "Infant, toxic-looking child or neurological signs: admit, IV antibiotics"
 ],
 cat: {
  vignette: "A 7-year-old boy with a 5-day cold: red, swollen left eyelid, fever, pain when he looks sideways.",
  algo: [
   { q: "Proptosis, painful movements, abnormal vision or RAPD?", yes: { t: "Orbital: emergency, IV antibiotics, CT of orbits and sinuses.", urgent: true }, yesGo: 2, no: "", noGo: 1 },
   { q: "Infant, toxic-looking or follow-up impossible?", yes: { t: "Admit: IV antibiotics, re-examine the orbit.", urgent: true }, no: "Preseptal: oral antibiotic, review in 24 to 48 h." },
   { q: "Abscess on CT or vision at risk?", yes: { t: "ENT and ophthalmology without delay: consider drainage.", urgent: true }, no: "Continue IV; switch to oral once clearly better." }
  ],
  phases: [
   { phase: "medical", items: ["Preseptal: oral antibiotic for 5 to 7 days in children (longer in adults, depending on progress); review in 24 to 48 h", "Orbital: IV antibiotics then oral step-down, 10 to 14 days in total without an abscess in children"] },
   { phase: "chirurgie", items: ["Large abscess, vision at risk or no improvement on IV therapy: drainage (ENT, ophthalmology); many small subperiosteal abscesses in children settle on IV antibiotics"] },
   { phase: "suivi", items: ["In hospital: acuity, pupils and eye movements several times a day", "Preseptal at home: come back at once for pain on eye movement, a forward-pushed eye or falling vision"] }
  ],
  local: "In children, the Canadian Paediatric Society (2026) suggests cephalexin after a wound, amoxicillin when preseptal cellulitis comes from sinusitis, and admission for any orbital cellulitis. The final choice follows the local antibiogram and immunisation status."
 },
 treatments: [
  { name: "Oral antibiotic (preseptal)", how: "Covers staphylococci and streptococci; in adults, amoxicillin-clavulanate 875/125 mg twice daily or cephalexin 500 mg four times daily.", why: "Preseptal cellulitis in a well patient who can be reviewed in 24 to 48 h.", pros: "At home.", cons: "MRSA possible: add trimethoprim-sulfamethoxazole for a purulent wound or known colonisation.", cx: "Failure: the cellulitis becomes orbital." },
  { name: "IV antibiotics (orbital)", how: "Ceftriaxone or cefotaxime; vancomycin if MRSA is suspected; metronidazole for severe disease or intracranial spread.", why: "Orbital cellulitis, severe preseptal cellulitis, infant, toxic child.", pros: "Covers sinusitis and staphylococci; oral step-down once better.", cons: "Admission.", cx: "Allergy, Clostridioides difficile diarrhoea." },
  { name: "Surgical drainage", how: "Opening of the subperiosteal or orbital abscess, often with the sinuses, by ENT or the ophthalmologist.", why: "Large abscess, vision loss or RAPD, no improvement on IV therapy.", pros: "Decompresses the orbit, provides a culture.", cons: "General anaesthesia.", cx: "Bleeding, transient diplopia." }
 ],
 pearls: [
  { q: "The lid is so swollen that you cannot see the eye: what do you do?", a: "You open it (retractor, an assistant) to check acuity, pupils and eye movements. If the exam is still impossible, treat it as orbital: IV antibiotics and CT." },
  { q: "Why does ethmoid sinusitis cause orbital cellulitis?", a: "The lamina papyracea, the medial orbital wall, is thin and pierced by vessels: infection passes under the periosteum and forms a medial subperiosteal abscess." },
  { q: "Which complication do you fear if the other eye becomes involved too?", a: "Cavernous sinus thrombosis: both sides involved, ocular motor palsies, headache, a sick patient. The valveless orbital veins drain into this sinus." }
 ],
 treatment: {
  first: [
   "**You**: open the lid; acuity, pupils, eye movements, proptosis. Preseptal in a well patient: oral antibiotic, review in 24 to 48 h.",
   "**Any orbital sign**: emergency department, IV antibiotics, contrast CT of the orbits and sinuses; ENT and ophthalmology."
  ],
  refer: "Refer to ophthalmology: immediately, with ENT, for any orbital sign; within 24 h if preseptal cellulitis is not improving after 24 to 48 h of oral antibiotics.",
  pitfall: [
   "**Oral antibiotic** for a “preseptal” cellulitis with pain on eye movement or proptosis: it is orbital.",
   "**Preseptal cellulitis not improving within 24 to 48 h** kept on oral therapy: switch to IV and get the CT."
  ],
  qc: ["Children: Canadian Paediatric Society guidance (2026).", "Check Haemophilus influenzae type b vaccination."]
 }
},
"o-chalazion": {
 title: "Chalazion and stye",
 oneLiner: "Painless lump within the lid = chalazion; painful pustule at the lid margin = stye. Heat and massage first; biopsy if it recurs in the same place.",
 definition: "A chalazion is a painless granuloma that forms when a blocked meibomian gland leaks its oily secretion into the tarsus. A stye is an acute, painful infection of an eyelid gland.",
 anatomy: { text: "Each eyelid holds, within its tarsus, a row of meibomian glands that secrete the lipid layer of the tear film through openings at the lid margin, behind the lashes. The glands of Zeis (sebaceous) and Moll (sweat) open at the base of the lashes." },
 causal: {
  title: "From a blocked gland to a lump",
  steps: [
   { label: "Meibomian gland", detail: "It secretes tear lipid through an opening at the lid margin, behind the lashes.", kind: "cause" },
   { label: "Blocked opening", detail: "Blepharitis, rosacea, meibomian gland dysfunction: the thickened secretion no longer flows and builds up.", kind: "mecanisme" },
   { label: "Chalazion: painless granuloma", detail: "The secretion leaks into the tarsus and triggers a chronic, sterile inflammatory reaction: a firm, barely tender lump.", kind: "lesion" },
   { label: "Stye: infected gland", detail: "Acute infection, mostly Staphylococcus aureus: a gland of Zeis or Moll at the margin (external) or a meibomian gland (internal). Red and painful.", kind: "lesion" },
   { label: "Persistence or recurrence", detail: "A long-standing chalazion can distort the cornea; if it recurs in the same place in an older adult, think of sebaceous carcinoma.", kind: "complication" }
  ],
  levers: [
   { at: 1, label: "Heat, massage, lid hygiene", detail: "Warm compresses for 10 to 15 min, 2 to 4 times a day, massage towards the lid margin, lid cleaning: the thinned secretion drains." },
   { at: 2, label: "Incision or triamcinolone", detail: "Chalazion persisting after 4 to 6 weeks: incision and curettage through the conjunctiva, or a triamcinolone injection." },
   { at: 4, label: "Biopsy", detail: "Recurrence in the same place, lost lashes, distorted lid margin: send the tissue to pathology." }
  ]
 },
 risk: [
  "Posterior blepharitis, meibomian gland dysfunction",
  "Rosacea, seborrhoeic dermatitis",
  "Previous chalazion or stye",
  "Eye rubbing, poorly removed make-up, contact lenses",
  "Diabetes, pregnancy (more frequent episodes)"
 ],
 presentation: [
  "Chalazion: a round, firm, barely tender lump away from the lid margin, growing over weeks",
  "Stye: a red, painful spot at the lid margin, often with a point of pus at the base of a lash",
  "Surrounding lid sometimes swollen; normal vision",
  "Large upper-lid chalazion: blurred vision from astigmatism"
 ],
 exam: {
  signs: [
   { sign: "Firm, painless lump within the tarsus", why: "Chalazion; everting the lid often shows a red or grey area on the conjunctival side." },
   { sign: "Painful pustule at the lid margin, centred on a lash", why: "External stye (gland of Zeis or Moll)." },
   { sign: "Blocked meibomian openings, thick secretion on pressure", why: "Meibomian gland dysfunction: the ground for recurrences." },
   { sign: "Lash loss, ulceration, distorted margin, yellow nodule", why: "Signs of malignancy: an atypical chalazion gets a biopsy." }
  ],
  tests: [
   { test: "Lid eversion", when: "Any upper-lid lump", read: "Granuloma visible on the conjunctival side: chalazion; the route for incision." },
   { test: "Pathology of the curetted tissue", when: "Recurrence in the same place, older adult, atypical look", read: "Rules out sebaceous carcinoma, which mimics a chalazion." }
  ]
 },
 ddx: [
  { dx: "Sebaceous carcinoma", clue: "Older adult, upper lid: a “chalazion” that keeps recurring, lost lashes, thickened margin, one-sided conjunctivitis that does not heal." },
  { dx: "Basal cell carcinoma", clue: "Pearly nodule with telangiectasias, often ulcerated, lower lid; it is not fluctuant." },
  { dx: "Preseptal cellulitis", clue: "The whole lid red, warm and swollen; fever possible." },
  { dx: "Cyst of Moll or inclusion cyst", clue: "Small translucent blister or smooth white nodule at the lid margin." }
 ],
 redFlags: [
  "Chalazion recurring in the same place in an older adult: biopsy, rule out sebaceous carcinoma",
  "Lost lashes, ulceration or a distorted margin: suspicious lesion, ophthalmology this week",
  "Whole lid red and swollen, fever: cellulitis, see the Cellulitis fiche"
 ],
 cat: {
  vignette: "A 34-year-old woman: a firm, barely tender lump in the middle of the upper lid for 3 weeks; normal vision.",
  algo: [
   { q: "Whole lid red, warm, with fever?", yes: "Cellulitis: see the Cellulitis fiche (preseptal or orbital).", no: "", noGo: 1 },
   { q: "Recurring in the same place, or lashes lost?", yes: "Biopsy: ophthalmology this week.", no: "", noGo: 2 },
   { q: "Painful pustule at the lid margin?", yes: "Stye: heat 2 to 4 times a day, heals on its own.", no: "", noGo: 3 },
   { q: "Chalazion present for over 4 to 6 weeks?", yes: "Ophthalmology: incision and curettage, or triamcinolone.", no: "Heat, massage, lid hygiene; review in 4 weeks." }
  ],
  phases: [
   { phase: "observation", items: ["Warm compresses for 10 to 15 min, 2 to 4 times a day, then massage towards the lid margin", "Daily lid hygiene; treat blepharitis and rosacea to prevent recurrences"] },
   { phase: "medical", items: ["Oral antibiotics are useless without cellulitis", "Repeated recurrences with rosacea: long-term low-dose oral doxycycline for its anti-inflammatory effect"] },
   { phase: "chirurgie", items: ["Persistent chalazion: incision and curettage through the conjunctiva, or triamcinolone injection", "Any tissue from a recurrent or atypical chalazion goes to pathology"] }
  ],
  local: "Incision and curettage are done in the ophthalmologist’s office under local anaesthesia. In a child who cannot cooperate they sometimes need a general anaesthetic: you wait longer if the visual axis stays clear."
 },
 treatments: [
  { name: "Warm compresses and massage", how: "Heat thins the secretion; massage towards the lid margin helps it out through the opening.", why: "First treatment of every chalazion and every stye.", pros: "Simple, no risk; many chalazia resolve within weeks to months.", cons: "Needs persistence.", cx: "Burn if the compress is too hot." },
  { name: "Incision and curettage", how: "Lid everted, chalazion clamp, vertical incision on the conjunctival side and curettage of the contents.", why: "Chalazion persisting after 4 to 6 weeks or bothersome.", pros: "Quick result; provides tissue for pathology.", cons: "Office procedure; bruising for a few days.", cx: "Recurrence, bleeding, rarely a notch in the lid margin." },
  { name: "Triamcinolone injection", how: "A small dose of corticosteroid injected into the granuloma, preferably from the conjunctival side.", why: "Persistent chalazion, near the tear ducts, or a patient who declines incision.", pros: "Quick, no incision.", cons: "Sometimes a second injection.", cx: "Skin depigmentation or atrophy, especially on darker skin." }
 ],
 pearls: [
  { q: "What is the difference between a chalazion and a stye?", a: "A chalazion is a sterile, painless granuloma within the tarsus. A stye is an acute, painful infection of a gland at the lid margin (Zeis, Moll) or of a meibomian gland." },
  { q: "Do you prescribe an oral antibiotic for a stye?", a: "No. Heat and massage are enough; it heals within one to two weeks. A systemic antibiotic is only for surrounding cellulitis." },
  { q: "Why biopsy a chalazion that comes back in the same place?", a: "Sebaceous carcinoma mimics a chalazion, especially on the upper lid of an older adult. Delaying its diagnosis raises the risk of metastasis." }
 ],
 mnemonic: { title: "A chalazion that keeps coming back", text: "**Same place, older age, upper lid**: biopsy before the third curettage." },
 treatment: {
  first: [
   "**You**: warm compresses for 10 to 15 min, 2 to 4 times a day, massage, lid hygiene. No oral antibiotic without cellulitis.",
   "**Ophthalmologist**: incision and curettage or triamcinolone if the chalazion persists; biopsy if it recurs."
  ],
  refer: "Refer to ophthalmology: this week for recurrence in the same place, lost lashes or a distorted margin (biopsy); regular follow-up, as a non-urgent appointment, for a chalazion persisting after 4 to 6 weeks.",
  pitfall: [
   "**Repeated curettage without pathology** of a recurring “chalazion” in an older adult: missed sebaceous carcinoma.",
   "**Oral antibiotic** for a stye or a chalazion without cellulitis: useless."
  ],
  qc: ["Incision and curettage in the ophthalmologist’s office.", "Children: a general anaesthetic is sometimes needed; you wait if the visual axis is clear."]
 }
},
"o-ptosis": {
 title: "Ptosis",
 oneLiner: "A low lid: look at the pupil. Big = CN III, small = Horner; variable ptosis = myasthenia; high crease, good function = aponeurosis.",
 definition: "Ptosis is an upper eyelid that sits too low, covering more than the top of the cornea. Often the levator aponeurosis has slipped with age; sometimes a nerve or the neuromuscular junction fails.",
 anatomy: { text: "Two muscles lift the lid: the levator, supplied by CN III, inserts on the tarsus through its aponeurosis and does most of the work; Müller muscle, under sympathetic control, adds 1 to 2 mm. The lid margin normally covers 1 to 2 mm of the top of the cornea; the lid crease lies 7 to 12 mm above the lashes." },
 causal: {
  title: "Which motor is failing?",
  steps: [
   { label: "Two motors", detail: "The levator (CN III) lifts the lid; Müller muscle (sympathetic) adds 1 to 2 mm.", kind: "cause" },
   { label: "Disinserted aponeurosis", detail: "With age, rigid contact lenses or eye surgery, the aponeurosis slips off the tarsus: ptosis, high crease, levator function preserved.", kind: "lesion" },
   { label: "Müller without drive: Horner", detail: "A lesion of the sympathetic pathway: 1 to 2 mm of ptosis and a small pupil on the same side.", kind: "signe" },
   { label: "Levator without drive: CN III", detail: "CN III palsy: marked ptosis, eye down and out; dilated pupil if an aneurysm compresses the nerve.", kind: "signe" },
   { label: "Fatigable junction: myasthenia", detail: "Antibodies block the neuromuscular junction: variable ptosis, worse in the evening, improved by ice.", kind: "mecanisme" }
  ],
  levers: [
   { at: 1, label: "Levator surgery", detail: "Advancement of the aponeurosis onto the tarsus, or Müller muscle resection: the lid rises." },
   { at: 3, label: "Immediate imaging", detail: "Ptosis with a dilated pupil: CT or MR angiography at once, looking for an aneurysm." },
   { at: 4, label: "Myasthenia treatment", detail: "Pyridostigmine and immune therapy with neurology; emergency department if swallowing or breathing weakens." }
  ]
 },
 risk: [
  "Age; long-term contact lens wear, especially rigid lenses",
  "Eye surgery (cataract, injections), eyelid trauma",
  "Myasthenia, autoimmune disease, thymoma",
  "Diabetes, hypertension: microvascular CN III palsy",
  "Ptosis present at birth (poorly developed levator)"
 ],
 presentation: [
  "A drooping lid, upper visual field cut off, forehead wrinkled and chin up to see",
  "Aponeurotic: slow onset, high lid crease, thinned lid above the tarsus",
  "Myasthenia: ptosis that varies during the day, worse in the evening, intermittent double vision",
  "CN III or Horner: associated pupil and eye movement signs (Neuro-ophthalmology module)"
 ],
 exam: {
  signs: [
   { sign: "MRD1: from the corneal light reflex to the lid margin", why: "Normal around 4 to 5 mm; quantifies the ptosis and tracks it." },
   { sign: "Levator function: lid excursion with the brow held", why: "Good (over 8 mm) in aponeurotic ptosis; poor (4 mm or less) in congenital ptosis or CN III palsy." },
   { sign: "Pupils and eye movements", why: "Mydriasis or diplopia: CN III; miosis: Horner; movements that tire: myasthenia." },
   { sign: "Fatigability, ice test", why: "Myasthenia: the ptosis worsens with sustained upgaze and rises after 2 min of ice." }
  ],
  tests: [
   { test: "Ice test", when: "Variable ptosis", read: "Lid raised by at least 2 mm after 2 min of ice: myasthenia likely." },
   { test: "Acetylcholine receptor antibodies", when: "Suspected myasthenia", read: "Often negative in purely ocular disease: a negative result does not rule it out." },
   { test: "Brain CT or MR angiography", when: "Ptosis with a dilated pupil or diplopia; painful Horner", read: "Aneurysm, carotid dissection: the same day." },
   { test: "Visual field", when: "Before functional surgery", read: "Documents the loss of the upper field." }
  ]
 },
 ddx: [
  { dx: "Dermatochalasis", clue: "Excess skin hanging over the lashes; lid margin in place, normal MRD1." },
  { dx: "Retraction of the other lid (thyroid)", clue: "The “normal” lid sits too high: sclera visible above the limbus." },
  { dx: "Enophthalmos or hypotropia", clue: "The globe sits back or lower: a false impression of ptosis." },
  { dx: "Blepharospasm, hemifacial spasm", clue: "Active closure, twitches; the levator is not weak." }
 ],
 redFlags: [
  "Ptosis with a dilated pupil or diplopia: CN III, possible aneurysm, an emergency immediately",
  "Mild ptosis, small pupil, neck or head pain: Horner, carotid dissection, an emergency immediately",
  "Variable ptosis with trouble swallowing, speaking or breathing: myasthenia, emergency department immediately"
 ],
 cat: {
  vignette: "A 72-year-old woman, rigid contact lenses for 30 years: right lid low for a year, high lid crease, equal pupils.",
  algo: [
   { q: "Dilated pupil or diplopia?", yes: { t: "CN III: emergency immediately, CT or MR angiography.", urgent: true }, no: "", noGo: 1 },
   { q: "Smaller pupil on the same side?", yes: { t: "Horner: emergency if painful or of recent onset.", urgent: true }, no: "", noGo: 2 },
   { q: "Ptosis that varies, worse at night?", yes: "Myasthenia: ice test, neurology; emergency if bulbar signs.", no: "", noGo: 3 },
   { q: "Child: does the lid cover the pupil?", yes: "Amblyopia risk: ophthalmology this week.", no: "Probably aponeurotic: MRD1, levator; surgery if the field is affected." }
  ],
  phases: [
   { phase: "observation", items: ["Mild ptosis without bother: observation; MRD1 and photos to follow it"] },
   { phase: "medical", items: ["Myasthenia: pyridostigmine and immune therapy with neurology"] },
   { phase: "chirurgie", items: ["Aponeurotic: advancement of the levator aponeurosis, or Müller muscle resection if phenylephrine lifts the lid", "Poor levator function (congenital, CN III): frontalis sling"] },
   { phase: "suivi", items: ["Children: refraction and amblyopia screening until surgery, and after"] }
  ],
  local: "In Quebec, ptosis surgery is done in ophthalmology (oculoplastics); a visual field documents the functional impairment. Myasthenia is followed with neurology."
 },
 treatments: [
  { name: "Levator aponeurosis advancement", how: "Through an incision in the crease, the aponeurosis is reattached and advanced onto the tarsus.", why: "Aponeurotic ptosis with good levator function.", pros: "Precise adjustment, crease rebuilt.", cons: "Possible asymmetry, sometimes a revision.", cx: "Under- or overcorrection, incomplete closure." },
  { name: "Müller muscle resection", how: "Through the inner surface of the lid, Müller muscle and conjunctiva are shortened.", why: "Mild to moderate ptosis that rises with the phenylephrine test.", pros: "No skin scar, predictable result.", cons: "Only for mild to moderate ptosis.", cx: "Dryness, undercorrection." },
  { name: "Frontalis sling", how: "A sling (silicone, fascia) links the lid to the forehead: the brow lifts the lid.", why: "Poor levator function: congenital ptosis, CN III palsy, myopathies.", pros: "Clears a child’s visual axis.", cons: "The lid lowers poorly in downgaze.", cx: "Exposure keratopathy, sling extrusion." }
 ],
 pearls: [
  { q: "Which two numbers do you record for a ptosis?", a: "The MRD1, from the corneal light reflex to the lid margin (normal around 4 to 5 mm), and levator function: lid excursion from downgaze to upgaze with the brow held." },
  { q: "Ptosis and a dilated pupil on the same side: why the emergency?", a: "It is a CN III palsy involving the pupil: a posterior communicating artery aneurysm may bleed. CT or MR angiography immediately (Neuro-ophthalmology module)." },
  { q: "Why is congenital ptosis that covers the pupil pressing?", a: "The child’s brain does not learn to see with that eye: deprivation amblyopia, sometimes astigmatism too. Ophthalmology this week, early surgery if the visual axis stays covered." }
 ],
 compare: { title: "Normal vs aponeurotic ptosis", normal: { caption: "MRD1 of 4 to 5 mm, crease in place" }, patho: { caption: "Low lid margin, high crease", reveal: ["Lid margin over the top of the pupil: MRD1 reduced, about 2 mm.", "Higher lid crease: the aponeurosis has slipped.", "Normal pupil size: neither CN III nor Horner."] } },
 treatment: {
  first: [
   "**You**: MRD1, levator function, pupils, eye movements, fatigability. Ptosis with mydriasis or a painful Horner: emergency department.",
   "**Ophthalmologist**: levator or Müller surgery; in children, amblyopia prevention."
  ],
  refer: "Refer to ophthalmology: immediately (emergency department) for ptosis with a dilated pupil or diplopia, a painful Horner or myasthenia with bulbar signs; this week if congenital ptosis covers the pupil; regular follow-up for aponeurotic ptosis.",
  pitfall: [
   "**“Age-related” ptosis without looking at the pupils**: a compressive CN III palsy or a Horner missed.",
   "**Negative antibodies** taken as ruling out myasthenia: they are often absent in the ocular form."
  ],
  qc: ["Myasthenia: neurology; emergency department if swallowing or breathing weakens.", "Horner and CN III: Neuro-ophthalmology module."]
 }
},
"o-orbitopathie-thyroidienne": {
 title: "Thyroid eye disease",
 oneLiner: "Staring look, eyes pushed forward, double vision: Graves orbitopathy. Falling vision or colours = a compressed optic nerve, an emergency.",
 definition: "An autoimmune inflammation of the orbit, mostly in Graves disease, makes the orbital fat and eye muscles swell. The lids retract, the eyes push forward and the optic nerve can be compressed.",
 anatomy: { text: "The orbit is a rigid bony box, open only at the front. The rectus muscles arise at the apex, around the optic nerve, and attach to the globe by thin tendons. Anything that swells in the orbit pushes the globe forward or compresses the nerve at the apex." },
 causal: {
  title: "From antibody to compressed nerve",
  steps: [
   { label: "Autoimmunity", detail: "TSH-receptor antibodies switch on orbital fibroblasts.", kind: "cause" },
   { label: "Fat and muscles swell", detail: "The orbital contents grow inside a rigid box: the globe moves forward (proptosis).", kind: "mecanisme" },
   { label: "Stiff muscles", detail: "Thickened, then fibrosed muscles no longer stretch: restrictive diplopia, often from the inferior rectus.", kind: "lesion" },
   { label: "Exposed cornea", detail: "Retracted lid and forward globe: the cornea dries and can ulcerate.", kind: "complication" },
   { label: "Compressive optic neuropathy", detail: "At the apex, the enlarged muscles crush the nerve: acuity and colours fall, RAPD. An emergency.", kind: "complication" }
  ],
  levers: [
   { at: 0, label: "Stop smoking, euthyroidism", detail: "Smoking worsens and prolongs the disease; a stable thyroid calms it." },
   { at: 3, label: "Lubrication, protection", detail: "Tears by day, gel at night, glasses; surgery if the cornea ulcerates." },
   { at: 4, label: "IV steroids, decompression", detail: "Neuropathy: high-dose IV methylprednisolone, then orbital decompression if vision does not recover within 1 to 2 weeks." }
  ]
 },
 risk: [
  "Graves disease (sometimes Hashimoto or a normal thyroid)",
  "Smoking: the strongest modifiable factor",
  "Women; severe forms more frequent in older men",
  "Radioactive iodine, especially in smokers with high antibodies",
  "Uncorrected hypothyroidism after thyroid treatment"
 ],
 presentation: [
  "Staring look: retracted lid, sclera visible above the limbus",
  "Eyes pushed forward, puffy lids, red conjunctiva",
  "Gritty eyes, tearing, light sensitivity",
  "Double vision, mostly on looking up"
 ],
 exam: {
  signs: [
   { sign: "Lid retraction, lid lag on downgaze", why: "The commonest sign; it points to the thyroid in any proptosis." },
   { sign: "Proptosis (Hertel exophthalmometer)", why: "Quantifies the protrusion and tracks it; often asymmetric." },
   { sign: "Acuity, colour vision, RAPD, visual field", why: "A drop means compressive optic neuropathy: an emergency." },
   { sign: "Lid closure, fluorescein", why: "Incomplete closure and exposure keratopathy: the cornea is at risk." },
   { sign: "Eye movements", why: "Limited elevation (inferior rectus), limited abduction (medial rectus): restriction." }
  ],
  tests: [
   { test: "TSH, free T4, T3, TSH-receptor antibodies", when: "Any suspected orbitopathy", read: "Confirms Graves disease; the orbitopathy can precede hyperthyroidism." },
   { test: "CT or MRI of the orbits", when: "One-sided disease, diagnostic doubt, suspected neuropathy, before surgery", read: "Enlarged muscle bellies, spared tendons; crowded apex." },
   { test: "Clinical activity score (CAS)", when: "At every ophthalmology visit", read: "3 out of 7 or more: active disease, which responds to anti-inflammatory treatment." }
  ]
 },
 ddx: [
  { dx: "Orbital cellulitis", clue: "Acute, febrile, painful, one-sided." },
  { dx: "Idiopathic orbital inflammation (myositis)", clue: "Sudden pain; the muscle is enlarged along with its tendon." },
  { dx: "Orbital tumour or lymphoma", clue: "One-sided, progressive proptosis, without lid retraction." },
  { dx: "Carotid-cavernous fistula", clue: "Corkscrew conjunctival vessels, a bruit, raised IOP." }
 ],
 redFlags: [
  "Falling acuity or colours, RAPD: compressive optic neuropathy, an emergency immediately",
  "Corneal ulcer under lids that close poorly: severe exposure, an emergency immediately",
  "Recent diplopia or progressing inflammation: active disease, ophthalmology this week"
 ],
 cat: {
  vignette: "A 45-year-old smoker with treated Graves disease: eyes pushed forward, staring look, double vision on looking up.",
  algo: [
   { q: "Abnormal acuity, colours or RAPD?", yes: { t: "Compressive neuropathy: ophthalmology immediately, IV steroids.", urgent: true }, no: "", noGo: 1 },
   { q: "Lids close poorly, cornea stains?", yes: "Tears, gel at night; ophthalmology within 24 h.", no: "", noGo: 2 },
   { q: "Diplopia or inflammation getting worse?", yes: "Active disease: ophthalmology this week, IV steroids to discuss.", no: "Mild disease: smoking, euthyroidism, tears; regular follow-up." }
  ],
  phases: [
   { phase: "observation", items: ["Mild disease: tears by day, gel at night, sunglasses; monitor acuity, colours and eye movements"] },
   { phase: "medical", items: ["Every form: stop smoking, stable euthyroidism", "Mild, active, recent disease: selenium for 6 months (EUGOGO 2021)", "Active moderate-to-severe disease: IV methylprednisolone 0.5 g weekly for 6 weeks then 0.25 g for 6 weeks, with mycophenolate; teprotumumab among second-line options", "Neuropathy: IV methylprednisolone 0.5 to 1 g daily, 3 days in a row"] },
   { phase: "chirurgie", items: ["Neuropathy not responding within 1 to 2 weeks: urgent orbital decompression", "Inactive disease: decompression, then squint surgery, then eyelid surgery, in that order"] },
   { phase: "suivi", items: ["Radioactive iodine in an at-risk patient: oral prednisone cover, tapered over 6 weeks to 3 months"] }
  ],
  local: "In Quebec, the orbitopathy is followed in ophthalmology with endocrinology; active moderate-to-severe disease goes to a centre experienced with the orbit. Teprotumumab is approved in Canada; its public coverage remains to be checked."
 },
 treatments: [
  { name: "Basic measures", how: "Stop smoking, stable euthyroidism, artificial tears by day and gel at night.", why: "Every form.", pros: "Stopping smoking limits worsening and improves the response to treatment.", cons: "Does not treat the inflammation.", cx: "None." },
  { name: "IV methylprednisolone", how: "Weekly pulses over 12 weeks (active disease), or a high dose 3 days in a row (neuropathy).", why: "Active moderate-to-severe disease; compressive neuropathy.", pros: "Acts quickly on inflammation and compression.", cons: "Does not reverse proptosis that is already fibrotic.", cx: "Liver injury (monitor enzymes), hyperglycaemia, hypertension." },
  { name: "Orbital decompression", how: "One or more bony walls, sometimes fat, are removed: the orbit decompresses.", why: "Neuropathy not responding to steroids; bothersome proptosis once the disease is inactive.", pros: "Saves the optic nerve; moves the globe back.", cons: "General anaesthesia.", cx: "New diplopia, numb cheek." },
  { name: "Teprotumumab or selenium", how: "Teprotumumab: an anti-IGF-1R antibody given by infusion; selenium: a supplement for 6 months.", why: "Teprotumumab: active moderate-to-severe disease (second line); selenium: mild active disease.", pros: "Teprotumumab reduces proptosis and diplopia.", cons: "Teprotumumab is costly, coverage to be checked; selenium helps mostly in deficient regions.", cx: "Teprotumumab: hearing impairment, hyperglycaemia." }
 ],
 pearls: [
  { q: "Which sign do you look for in eyes that seem to stare?", a: "Upper lid retraction: the sclera shows above the limbus. It is the commonest sign of thyroid eye disease." },
  { q: "Why test colour vision at every visit?", a: "It drops early in compressive optic neuropathy, sometimes before acuity. Washed-out colours or an RAPD: ophthalmology immediately." },
  { q: "What do you tell a patient who smokes?", a: "Smoking worsens the orbitopathy, prolongs it and blunts the treatments: stopping is the first treatment." }
 ],
 compare: { title: "Normal vs lid retraction", normal: { caption: "The lid covers the top of the limbus" }, patho: { caption: "Sclera visible above the limbus", reveal: ["A band of sclera between the limbus and the lid: retraction, the commonest sign.", "Staring look: also look for proptosis and diplopia.", "Check acuity and colours at every visit."] } },
 treatment: {
  first: [
   "**You**: acuity, colours, RAPD, lid closure. Stop smoking, euthyroidism, tears by day and gel at night.",
   "**Ophthalmologist**: activity and severity; IV steroids, decompression if the nerve is compressed."
  ],
  refer: "Refer to ophthalmology: immediately for abnormal acuity, colours or RAPD, or a corneal ulcer; within 24 h if the cornea stains under lids that close poorly; this week for recent diplopia or progressing disease; regular follow-up for mild disease.",
  pitfall: [
   "**Radioactive iodine** in a smoker with active orbitopathy, without prednisone cover: worsening.",
   "**Compressive neuropathy** taken for “dry eye”: acuity and colours not checked."
  ],
  qc: ["Joint follow-up by ophthalmology and endocrinology.", "Smoking cessation programme: offer it at every visit."]
 }
},
"o-tumeurs-paupiere": {
 title: "Malignant eyelid tumours",
 oneLiner: "Lost lashes, ulceration, a pearly edge or a distorted lid margin: malignant until proven otherwise. Biopsy, then excision with controlled margins.",
 definition: "Eyelid skin is heavily exposed to the sun: basal cell carcinoma is by far the commonest tumour there. A lesion that destroys the lid margin gets a biopsy, because squamous cell carcinoma, sebaceous carcinoma and melanoma can spread.",
 anatomy: { text: "The lid margin carries the lashes in front, the grey line in the middle and the meibomian gland openings behind. A malignant tumour destroys this architecture: lost lashes (madarosis), effaced openings, a notch. At the medial canthus, a tumour can follow deep planes towards the orbit and the tear ducts." },
 causal: {
  title: "From sunlight to tumour",
  steps: [
   { label: "Sun and age", detail: "Cumulative UV damages skin cells; the lower lid and the medial canthus are the most exposed.", kind: "cause" },
   { label: "Nodular basal cell carcinoma", detail: "About 9 in 10 malignant tumours: a pearly nodule with telangiectasias, mostly on the lower lid and at the medial canthus.", kind: "lesion" },
   { label: "Ulceration and madarosis", detail: "It ulcerates in the centre, its edges roll, and it destroys the follicles: the lashes fall out.", kind: "signe" },
   { label: "Sebaceous carcinoma", detail: "Arising from the meibomian glands, mostly on the upper lid of older people: a recurring “chalazion”, one-sided conjunctivitis.", kind: "lesion" },
   { label: "Spread", detail: "Basal cell carcinoma invades locally, sometimes into the orbit; squamous, sebaceous carcinoma and melanoma can reach the lymph nodes.", kind: "complication" }
  ],
  levers: [
   { at: 0, label: "Sun protection", detail: "Hat, sunglasses, sunscreen; skin check at every visit." },
   { at: 2, label: "Biopsy", detail: "Any suspicious lesion: biopsy before definitive treatment." },
   { at: 4, label: "Excision with controlled margins", detail: "Mohs surgery or margin control during the operation, then eyelid reconstruction." }
  ]
 },
 risk: [
  "Cumulative sun exposure, fair skin, age",
  "Previous skin cancer",
  "Immunosuppression, organ transplant: squamous cell carcinoma more frequent",
  "Previous radiotherapy to the area",
  "Inherited syndromes (Gorlin, Muir-Torre)"
 ],
 presentation: [
  "A nodule or plaque on the lid that grows slowly, without pain",
  "A crust or ulcer that bleeds and does not heal",
  "Localised lash loss, a notched lid margin",
  "Thickened upper lid, one-sided conjunctivitis that does not heal (sebaceous)"
 ],
 exam: {
  signs: [
   { sign: "Pearly edge, telangiectasias", why: "Typical of nodular basal cell carcinoma." },
   { sign: "Madarosis, notch, effaced meibomian openings", why: "The tumour destroys the margin architecture: a sign of malignancy." },
   { sign: "Central ulcer with rolled edges, a bleeding crust", why: "Ulcerated basal cell or squamous cell carcinoma." },
   { sign: "Preauricular and submandibular nodes", why: "Spread of a squamous, sebaceous carcinoma or a melanoma." },
   { sign: "Eye movements, globe position", why: "A medial canthal lesion that tethers the eye: orbital invasion." }
  ],
  tests: [
   { test: "Biopsy (incisional or excisional)", when: "Any suspicious lesion", read: "Type and subtype: guide the margin and the technique." },
   { test: "Full-thickness biopsy and conjunctival biopsies", when: "Suspected sebaceous carcinoma", read: "Look for spread into the conjunctiva, frequent in sebaceous carcinoma." },
   { test: "CT or MRI of the orbit, lymph node work-up", when: "Medial canthus, recurrence, aggressive tumour", read: "Spread to the orbit or beyond." }
  ]
 },
 ddx: [
  { dx: "Chalazion", clue: "A firm lump that settles with heat; lashes and lid margin intact." },
  { dx: "Seborrhoeic keratosis, papilloma", clue: "A warty lesion “stuck on” the skin; lid margin intact." },
  { dx: "Keratoacanthoma", clue: "Rapid growth over a few weeks, a central keratin crater; treated like squamous cell carcinoma." },
  { dx: "Naevus", clue: "Pigmented, stable, lashes grow through it; any change leads to a biopsy." }
 ],
 redFlags: [
  "Lost lashes, ulceration, a pearly edge or a distorted margin: probable malignancy, ophthalmology this week",
  "A “chalazion” that recurs in the same place: rule out sebaceous carcinoma, biopsy",
  "Medial canthal lesion, diplopia or a tethered eye: possible spread into the orbit"
 ],
 cat: {
  vignette: "A 70-year-old farmer: a pearly nodule on the left lower lid for a year, a central crust, no lashes over it.",
  algo: [
   { q: "Lost lashes, ulcer, pearly or distorted margin?", yes: "Suspicious lesion: biopsy, ophthalmology this week.", yesGo: 2, no: "", noGo: 1 },
   { q: "A “chalazion” recurring in the same place?", yes: "Possible sebaceous carcinoma: biopsy, ophthalmology this week.", yesGo: 2, no: "Probably benign: photograph it, review if it changes." },
   { q: "Biopsy: carcinoma confirmed?", yes: "Excision with controlled margins (Mohs), then reconstruction.", no: "Simple excision or observation depending on the look." }
  ],
  phases: [
   { phase: "chirurgie", items: ["Basal cell and squamous cell carcinoma: excision with controlled margins (Mohs surgery or frozen sections), then reconstruction", "Sebaceous carcinoma: wide excision, conjunctival biopsies, sometimes sentinel node biopsy"] },
   { phase: "suivi", items: ["Regular skin and eyelid checks: recurrence and new lesions; sun protection", "Sebaceous carcinoma: look for Muir-Torre syndrome (colorectal cancer)"] },
   { phase: "escalade", items: ["Advanced or inoperable tumour: radiotherapy, systemic therapy (a Hedgehog pathway inhibitor for advanced basal cell carcinoma) in oncology"] }
  ],
  local: "In Quebec, Mohs surgery is mostly done in dermatology at designated centres; eyelid reconstruction falls to the oculoplastic ophthalmologist."
 },
 treatments: [
  { name: "Biopsy", how: "Removal of part (incisional) or all (excisional) of the lesion, under local anaesthesia.", why: "Any suspicious lesion before definitive treatment.", pros: "Precise, quick diagnosis.", cons: "A biopsy that is too superficial can miss sebaceous carcinoma.", cx: "Bleeding, minimal scar." },
  { name: "Mohs surgery", how: "Excision in layers; each margin is examined in full under the microscope during the procedure.", why: "Basal cell and squamous cell carcinoma, especially at the medial canthus or when recurrent.", pros: "Lowest recurrence rate, spares the most eyelid.", cons: "Lengthy; available in some centres.", cx: "A defect to reconstruct, lid malposition." },
  { name: "Excision with frozen sections and reconstruction", how: "Pentagonal or wider excision, margins checked during the operation, then eyelid reconstruction.", why: "Lid-margin tumours when Mohs is not available.", pros: "A single operation.", cons: "Margin control less complete than Mohs.", cx: "Notch, entropion or ectropion, tearing." }
 ],
 pearls: [
  { q: "What is the commonest eyelid cancer, and where does it occur?", a: "Basal cell carcinoma, about 9 cases in 10: mostly on the lower lid, then the medial canthus. It rarely spreads but destroys locally." },
  { q: "Why is the medial canthus worrying?", a: "There the tumour follows deep planes towards the orbit and the tear ducts; it is harder to remove completely." },
  { q: "Why Mohs surgery?", a: "All the margins are examined during the procedure: the whole tumour is removed while keeping as much eyelid as possible, with the lowest recurrence rate." }
 ],
 compare: { title: "Normal lid margin vs basal cell carcinoma", normal: { caption: "Lashes in line, openings in a row" }, patho: { caption: "Ulcerated pearly nodule, lost lashes", reveal: ["Pearly nodule with telangiectasias: basal cell carcinoma.", "Central ulcer and missing lashes: the tumour destroys the lid margin.", "Biopsy, then excision with controlled margins."] } },
 treatment: {
  first: [
   "**You**: look for madarosis, ulceration, a pearly edge, telangiectasias, a distorted margin; take a photo, feel the lymph nodes.",
   "**Ophthalmologist**: biopsy, then excision with controlled margins (Mohs) and reconstruction."
  ],
  refer: "Refer to ophthalmology: this week for any suspicious eyelid lesion (biopsy), especially if it grows fast, bleeds or involves the medial canthus; regular skin follow-up after treatment.",
  pitfall: [
   "**Cream or antibiotic** for a one-sided “blepharitis” that does not heal: missed sebaceous carcinoma.",
   "**Excision without margin control** at the medial canthus: deep recurrence towards the orbit."
  ],
  qc: ["Mohs: mostly in dermatology, reconstruction in oculoplastics.", "Sun protection and a skin check at every visit."]
 }
},
"o-larmoiement": {
 title: "Adult tearing and dacryocystitis",
 oneLiner: "A watering eye: most often a dry eye with reflex tearing. One-sided, think obstruction; a red, painful sac = dacryocystitis.",
 definition: "Tearing comes from excess reflex tears (dry eye, blepharitis) or poor drainage: a malpositioned lid or blocked tear ducts. When the blocked lacrimal sac becomes infected, it is dacryocystitis.",
 anatomy: { text: "Tears enter the puncta, at the inner corner of the lids, then pass through the canaliculi, the lacrimal sac (below the medial canthal tendon) and the nasolacrimal duct into the nose, under the inferior turbinate. Blinking drives this pump." },
 causal: {
  title: "Too many tears or too little drainage",
  steps: [
   { label: "Normal drainage", detail: "Tears pass through the puncta, the canaliculi, the sac, then the nasolacrimal duct into the nose.", kind: "cause" },
   { label: "Reflex tearing", detail: "Dry eye, blepharitis, irritation: the gland overproduces, the ducts are open. The commonest cause.", kind: "mecanisme" },
   { label: "Malpositioned lid", detail: "Ectropion or a lax lid: the punctum no longer dips into the tear lake.", kind: "lesion" },
   { label: "Blocked duct", detail: "Nasolacrimal duct obstruction, mostly in older women: tears and mucus pool in the sac.", kind: "lesion" },
   { label: "Dacryocystitis", detail: "The stagnant sac becomes infected: a red, painful swelling below the canthal tendon; risk of cellulitis.", kind: "complication" }
  ],
  levers: [
   { at: 1, label: "Treat the surface", detail: "Artificial tears, lid hygiene: reflex tearing settles." },
   { at: 3, label: "Dacryocystorhinostomy", detail: "A new passage between the sac and the nose: treats the obstruction and prevents recurrences." },
   { at: 4, label: "Antibiotic", detail: "Oral antibiotic (IV if cellulitis), warm compresses; no probing in the acute phase." }
  ]
 },
 risk: [
  "Age, female sex (nasolacrimal duct obstruction)",
  "Dry eye, blepharitis, rosacea",
  "Lax lids, facial palsy",
  "Chronic sinusitis, nasal trauma or surgery",
  "Some drugs (docetaxel), radiotherapy to the area"
 ],
 presentation: [
  "Tears running down the cheek, worse in wind and cold",
  "Mucus at the inner corner, lids stuck in the morning (obstruction)",
  "Dacryocystitis: a red, warm, painful swelling at the inner corner, pus on pressure",
  "Blurred vision that clears with blinking"
 ],
 exam: {
  signs: [
   { sign: "Position of the lids and puncta", why: "Ectropion, an everted or narrowed punctum: ineffective drainage." },
   { sign: "Tear film, fluorescein, lid margins", why: "Punctate keratitis, blepharitis: reflex tearing." },
   { sign: "Reflux of mucus or pus on pressing the sac", why: "Nasolacrimal duct obstruction; pus = dacryocystitis." },
   { sign: "Mass above the medial canthal tendon, bloody tears", why: "Prompts a search for a sac tumour: imaging." }
  ],
  tests: [
   { test: "Fluorescein dye disappearance test", when: "One-sided tearing", read: "Dye still present after 5 min: slowed drainage on that side." },
   { test: "Lacrimal irrigation (ophthalmologist)", when: "Suspected obstruction, outside the acute phase", read: "Reflux through the other punctum: blocked duct; free flow: a functional cause." },
   { test: "CT of the orbits and sinuses", when: "Dacryocystitis with orbital signs; a mass above the tendon", read: "Cellulitis, abscess, sac tumour." }
  ]
 },
 ddx: [
  { dx: "Conjunctivitis", clue: "Red eye, discharge, often both sides; normal drainage." },
  { dx: "Canaliculitis", clue: "A red, pouting punctum, yellow concretions on pressure (Actinomyces)." },
  { dx: "Preseptal cellulitis", clue: "The whole lid is red; the swelling is not centred on the sac." },
  { dx: "Lacrimal sac tumour", clue: "A firm mass above the canthal tendon, bloody tears." }
 ],
 redFlags: [
  "Dacryocystitis with proptosis, pain on eye movement or vision loss: orbital cellulitis, an emergency immediately",
  "A red, painful swelling of the sac: dacryocystitis, antibiotic and ophthalmology within 24 h",
  "A mass above the canthal tendon or bloody tears: rule out a tumour, ophthalmology this week"
 ],
 cat: {
  vignette: "A 68-year-old woman: left tearing for a year, then a red, painful swelling at the inner corner for 2 days.",
  algo: [
   { q: "Proptosis, painful movements or falling vision?", yes: { t: "Orbital cellulitis: emergency immediately, IV and CT.", urgent: true }, no: "", noGo: 1 },
   { q: "Red, painful swelling of the sac?", yes: "Dacryocystitis: oral antibiotic, ophthalmology within 24 h.", no: "", noGo: 2 },
   { q: "One-sided tearing, mucus on reflux?", yes: "Probable obstruction: regular ophthalmology follow-up for irrigation.", no: "Reflex or lid cause: artificial tears, lid hygiene." }
  ],
  phases: [
   { phase: "medical", items: ["Reflex tearing: artificial tears, lid hygiene", "Dacryocystitis: oral antibiotic active on staphylococci and streptococci, warm compresses; IV if cellulitis; no probing in the acute phase"] },
   { phase: "chirurgie", items: ["Sac abscess: incision and drainage", "Duct obstruction or recurrent dacryocystitis: dacryocystorhinostomy once the infection has settled", "Ectropion: lid tightening"] },
   { phase: "suivi", items: ["Dacryocystitis treated orally: review in 48 h"] }
  ],
  local: "In Quebec, dacryocystorhinostomy is done by the oculoplastic ophthalmologist or by ENT. Congenital obstruction in infants is covered in the Paediatrics module."
 },
 treatments: [
  { name: "Artificial tears and lid hygiene", how: "Stabilise the tear film and calm the irritation that triggers the reflex.", why: "Reflex tearing from dry eye or blepharitis.", pros: "Simple, no risk.", cons: "Does not fix an obstruction.", cx: "None." },
  { name: "Antibiotic (dacryocystitis)", how: "Oral, active on staphylococci and streptococci (amoxicillin-clavulanate or cephalexin in adults); IV if cellulitis.", why: "Acute dacryocystitis.", pros: "Cures the acute episode.", cons: "Recurs while the duct stays blocked.", cx: "Allergy, diarrhoea." },
  { name: "Dacryocystorhinostomy", how: "A passage is made between the sac and the nose, through the skin or through the nose (endoscopic).", why: "Nasolacrimal duct obstruction, recurrent dacryocystitis.", pros: "High success, prevents recurrences.", cons: "Surgery under anaesthesia.", cx: "Nosebleed, closure of the passage." }
 ],
 pearls: [
  { q: "What is the commonest cause of a watering eye in adults?", a: "Dry eye or blepharitis: the irritated surface triggers reflex tearing. The ducts are open; you treat the surface." },
  { q: "Do you probe or irrigate an acute dacryocystitis?", a: "No. The inflamed tissue is fragile: false passages and spread of infection. Antibiotic first; irrigation and surgery come later." },
  { q: "Why is a mass above the canthal tendon worrying?", a: "Dacryocystitis swells below the tendon. A mass above it, or bloody tears, prompts a search for a sac tumour: imaging and ophthalmology." }
 ],
 compare: { title: "Normal drainage vs dacryocystitis", normal: { caption: "Tears drain into the nose through the sac" }, patho: { caption: "Blocked, infected, swollen sac", reveal: ["Blocked nasolacrimal duct: tears pool in the sac.", "Red, swollen sac below the canthal tendon: dacryocystitis.", "Oral antibiotic, ophthalmology within 24 h; no probing."] } },
 treatment: {
  first: [
   "**You**: lid position, fluorescein, pressure on the sac. Dry eye: tears. Dacryocystitis: oral antibiotic, warm compresses.",
   "**Ophthalmologist**: irrigation, then dacryocystorhinostomy if the duct is blocked."
  ],
  refer: "Refer to ophthalmology: immediately if dacryocystitis comes with orbital signs; within 24 h for dacryocystitis; this week for a mass above the canthal tendon or bloody tears; regular follow-up for chronic tearing.",
  pitfall: [
   "**Probing or irrigating** an acute dacryocystitis: false passage, spread of infection.",
   "**Antibiotic drops alone** for dacryocystitis: they do not reach the sac."
  ],
  qc: ["Dacryocystorhinostomy in oculoplastics or ENT.", "Congenital obstruction in infants: Paediatrics module."]
 }
}
});

G.OPH_EN.hy = Object.assign(G.OPH_EN.hy || {}, {
 "o-cellulite": {
  essentials: [
   "The **orbital septum** separates preseptal (eyelid) from orbital (behind it) cellulitis.",
   "**Proptosis, pain on eye movement, vision loss, RAPD**: orbital, an emergency **immediately**.",
   "Commonest cause of orbital cellulitis: **ethmoid sinusitis**, especially in children.",
   "Orbital: **IV antibiotics**, **contrast CT of the orbits and sinuses**, ENT and ophthalmology.",
   "Preseptal in a well patient: **oral antibiotic**, review in 24 to 48 h."
  ],
  cloze: [
   "The very thin medial wall of the orbit is called the lamina [[papyracea]].",
   "The commonest cause of orbital cellulitis in children is [[ethmoid]] sinusitis.",
   "Pus between the bone and the periosteum of the orbit: a [[subperiosteal]] abscess.",
   "Both eyes involved, ocular motor palsies and headache: [[cavernous]] sinus thrombosis.",
   "Orbital cellulitis: contrast CT of the orbits and the [[sinuses|sinus]]."
  ],
  triage: [
   { s: "A 35-year-old woman: red, warm upper eyelid after an insect bite; white, mobile eye, vision 6/6.", u: "rapide", why: "Preseptal: oral antibiotic and review in 24 to 48 h; come back for pain on eye movement or a forward-pushed eye." },
   { s: "A 6-year-old boy with sinusitis: swollen eyelid, pain when he looks up, an eye that pushes forward.", u: "urgent", why: "Orbital cellulitis: emergency department immediately, IV antibiotics, CT, ENT and ophthalmology." },
   { s: "A 50-year-old man: slightly puffy, itchy eyelids on waking, no redness or pain.", u: "routine", why: "Probable allergic swelling: cold compresses, antihistamine; come back for redness, fever or pain." }
  ],
  cues: ["Red eyelid, proptosis, pain on eye movement", "Ethmoid sinusitis in a child"]
 },
 "o-chalazion": {
  essentials: [
   "**Chalazion**: a **painless** lump within the tarsus, a blocked meibomian gland; **stye**: a **painful** pustule at the lid margin.",
   "First **warm compresses** for 10 to 15 min, 2 to 4 times a day, massage and lid hygiene.",
   "**No oral antibiotic** without surrounding cellulitis.",
   "Persisting after 4 to 6 weeks: **incision and curettage** or **triamcinolone**.",
   "Recurring in the same place in an older adult: **biopsy**, rule out sebaceous carcinoma."
  ],
  cloze: [
   "A chalazion arises from a blocked [[meibomian]] gland.",
   "An external stye involves a gland of [[Zeis|Moll]] at the base of a lash.",
   "A “chalazion” that recurs in the same place should suggest [[sebaceous]] carcinoma.",
   "Persistent chalazion: incision and [[curettage]] through the conjunctiva.",
   "Triamcinolone injection on darker skin: risk of [[depigmentation]]."
  ],
  triage: [
   { s: "A 30-year-old woman: a red, painful spot on the lower lid margin for 2 days, centred on a lash.", u: "routine", why: "Stye: warm compresses; heals on its own, no oral antibiotic." },
   { s: "A 72-year-old man: a third “chalazion” in the same place on the upper lid within a year, no lashes over it.", u: "rapide", why: "Rule out sebaceous carcinoma: ophthalmology this week for a biopsy." },
   { s: "A 40-year-old woman: a firm, painless upper-lid lump for 2 months despite compresses.", u: "routine", why: "Persistent chalazion: non-urgent ophthalmology appointment for incision and curettage or triamcinolone." }
  ],
  cues: ["Firm, painless eyelid lump", "Painful pustule at the lid margin"]
 },
 "o-ptosis": {
  essentials: [
   "Look at the **pupil** first: dilated = **CN III**, small = **Horner**.",
   "Measure the **MRD1** (normal 4 to 5 mm) and **levator function**.",
   "The commonest: **aponeurotic**, high crease, good function.",
   "**Myasthenia**: variable ptosis, worse in the evening, improved by **ice**.",
   "A child with a covered pupil: **amblyopia**, ophthalmology this week."
  ],
  cloze: [
   "Distance from the corneal light reflex to the upper lid margin: [[MRD1]].",
   "Aponeurotic ptosis: [[high|higher]] lid crease, levator function preserved.",
   "Mild ptosis and miosis on the same side: [[Horner]] syndrome.",
   "Ptosis that rises after 2 min of cold: the [[ice]] test, myasthenia likely.",
   "Poor levator function in a child: [[frontalis]] sling."
  ],
  triage: [
   { s: "A 58-year-old diabetic man: right ptosis and double vision since this morning, dilated right pupil, headache.", u: "urgent", why: "CN III with mydriasis: rule out an aneurysm, emergency department immediately for CT or MR angiography." },
   { s: "A 75-year-old woman: left lid lower for 2 years, high crease, equal pupils, no diplopia.", u: "routine", why: "Aponeurotic ptosis: regular ophthalmology follow-up, surgery if the field is affected." },
   { s: "A 3-month-old baby: right lid covering the pupil since birth.", u: "rapide", why: "Congenital ptosis covering the axis: amblyopia risk, ophthalmology this week." }
  ],
  cues: ["Low lid, high crease, equal pupils", "Ptosis and a dilated pupil on the same side"]
 },
 "o-orbitopathie-thyroidienne": {
  essentials: [
   "Commonest sign: **lid retraction**; then **proptosis** and diplopia.",
   "For everyone: **stop smoking**, **euthyroidism**, **tears** by day and gel at night.",
   "Abnormal acuity, **colours** or **RAPD**: compressive neuropathy, **immediately**.",
   "Exposure: a cornea that **ulcerates** = immediately; one that stains = **within 24 h**.",
   "**Radioactive iodine**: risk of worsening, prednisone cover if at risk."
  ],
  cloze: [
   "Sclera visible above the limbus: lid [[retraction]].",
   "The strongest modifiable risk factor for the orbitopathy is [[smoking|tobacco]].",
   "Most often involved muscle: the [[inferior]] rectus, hence limited elevation.",
   "Enlarged muscle belly, spared tendon: [[thyroid]] eye disease.",
   "Neuropathy not responding to IV steroids: orbital [[decompression]]."
  ],
  triage: [
   { s: "A 50-year-old woman with Graves: right vision 6/15 for a week, washed-out colours, right RAPD.", u: "urgent", why: "Compressive optic neuropathy: ophthalmology immediately, high-dose IV steroids." },
   { s: "A 44-year-old man with stable Graves: slightly prominent eyes, gritty in the evening, normal vision and colours.", u: "routine", why: "Mild disease: stop smoking, tears, gel at night; regular ophthalmology follow-up." },
   { s: "A 39-year-old woman: diplopia for 10 days, red and puffy lids, recent Graves.", u: "rapide", why: "Active disease getting worse: ophthalmology this week to assess activity and treat." }
  ],
  cues: ["Staring look, sclera above the limbus", "Washed-out colours in a patient with Graves"]
 },
 "o-tumeurs-paupiere": {
  essentials: [
   "**Basal cell carcinoma**: about 9 eyelid cancers in 10, mostly the **lower lid** and the **medial canthus**.",
   "Signs of malignancy: **madarosis**, **ulceration**, a **pearly** edge, telangiectasias, a **distorted margin**.",
   "A “chalazion” recurring in the same place: **sebaceous carcinoma**, biopsy.",
   "Suspicious lesion: **biopsy**, ophthalmology **this week**.",
   "Treatment: excision with **controlled margins** (Mohs), then reconstruction."
  ],
  cloze: [
   "The commonest eyelid cancer is [[basal cell|basal-cell]] carcinoma.",
   "Lash loss over an eyelid lesion: [[madarosis]], a sign of malignancy.",
   "Surgery that examines every margin during the excision: [[Mohs]] surgery.",
   "Sebaceous carcinoma and colorectal cancer: [[Muir-Torre]] syndrome.",
   "The commonest site of basal cell carcinoma: the [[lower]] lid."
  ],
  triage: [
   { s: "A 72-year-old man: a pearly lower-lid nodule with a central crust and no lashes, for a year.", u: "rapide", why: "Probable basal cell carcinoma: ophthalmology this week for a biopsy, then excision with controlled margins." },
   { s: "A 45-year-old woman: a small, flat brown lesion, stable for 10 years, lashes intact through it.", u: "routine", why: "Probable naevus: photograph it, review if it changes (size, colour, edge)." },
   { s: "A 78-year-old woman: thickened, red upper lid, lashes lost, one-sided “conjunctivitis” for 6 months.", u: "rapide", why: "Rule out sebaceous carcinoma: biopsy, ophthalmology this week." }
  ],
  cues: ["Pearly nodule, telangiectasias, lost lashes", "A false chalazion of the upper lid"]
 },
 "o-larmoiement": {
  essentials: [
   "Commonest cause: **dry eye** or blepharitis, **reflex** tearing.",
   "One-sided with mucus on reflux: nasolacrimal duct **obstruction**.",
   "**Dacryocystitis**: a red, painful sac below the tendon; **oral antibiotic**, within 24 h.",
   "**No probing** or irrigation in the acute phase.",
   "A mass **above** the tendon or bloody tears: rule out a tumour."
  ],
  cloze: [
   "Tears pass from the lacrimal sac to the nose through the [[nasolacrimal]] duct.",
   "Operation that creates a passage between the sac and the nose: [[dacryocystorhinostomy|DCR]].",
   "Dacryocystitis swells [[below|under]] the medial canthal tendon.",
   "A pouting punctum with yellow concretions: [[canaliculitis]].",
   "An everted, watering lower lid: [[ectropion]]."
  ],
  triage: [
   { s: "A 70-year-old woman: red, warm, painful swelling at the left inner corner, pus on pressure; normal vision and eye movements.", u: "rapide", why: "Dacryocystitis: oral antibiotic, warm compresses, ophthalmology within 24 h; no probing." },
   { s: "A 66-year-old man: both eyes water in the wind, gritty feeling, red lid margins.", u: "routine", why: "Reflex tearing from dry eye and blepharitis: tears, lid hygiene." },
   { s: "A 72-year-old woman: dacryocystitis for 3 days, now a swollen lid, pain on eye movement, a forward-pushed eye.", u: "urgent", why: "Orbital cellulitis: emergency department immediately, IV antibiotics, CT." }
  ],
  cues: ["Red swelling below the inner corner", "One-sided tearing, mucus on reflux"]
 }
});

G.OPH_EN.photos = G.OPH_EN.photos || {};
(function (P) {
 var add = function (key, o) { P[key] = P[key] || {}; Object.keys(o).forEach(function (id) { P[key][id] = Object.assign(P[key][id] || {}, o[id]); }); };
 add("o-chalazion", {
  "OPH-018": { caption: "Meibomian gland dysfunction: thick secretion expressed from an opening at the lid margin", look: "Look at the edge of the lower lid, between the lashes and the eye.", reveal: ["White secretion, thick like paste, expressed from a meibomian opening on pressure: the oil no longer flows.", "This is the ground for a chalazion: when the opening blocks, the secretion leaks into the tarsus and forms a granuloma.", "Preventing recurrences: heat, massage, lid hygiene, treating rosacea."] }
 });
 add("o-tumeurs-paupiere", {
  "IMG3-104": { caption: "Basal cell carcinoma of the lower lid margin", look: "Look at the edge of the lower lid, below the iris.", reveal: ["A pink, translucent, pearly nodule crossed by fine vessels (telangiectasias) on the lower lid margin: basal cell carcinoma.", "It distorts the lid margin; also look for lash loss and ulceration.", "Biopsy, then excision with controlled margins."] }
 });
 add("o-ptosis", {
  "IMG3-137": { caption: "Acquired ptosis of one eye: lid low over the upper iris (authors’ MRD1 marks)", look: "Look where the upper lid margin falls relative to the pupil.", reveal: ["The upper lid margin covers the top of the iris and comes close to the centre of the pupil: a markedly reduced MRD1.", "The marks drawn by the authors measure this distance (MRD1) at several points.", "Also check the pupil, eye movements and fatigability: rule out CN III, Horner or myasthenia."] }
 });
 add("o-orbitopathie-thyroidienne", {
  "IMG3-106": { caption: "Axial CT: enlarged rectus muscles, spared tendons, crowded apex (left orbit)", look: "Compare the muscles of both orbits, then look at the apex of the left orbit (right of the image).", reveal: ["Thickened left medial and lateral recti (yellow arrows) with thin, spared tendons: thyroid eye disease.", "At the apex, the enlarged muscles crowd the orbit and compress the optic nerve (red arrow): compressive neuropathy.", "Emergency: high-dose IV steroids, decompression if vision does not recover."] }
 });
 add("o-cellulite", {
  "IMG3-057": { caption: "Axial contrast CT: orbital abscess lateral to the right globe", look: "Compare the tissues around both globes, then look lateral to the right globe (on the left of the image).", reveal: ["Rim-enhancing collection lateral to the right globe (arrowheads): an orbital abscess.", "Thickened soft tissue in front of and lateral to the right globe: the eyelid is involved too.", "Orbital abscess: admission, IV antibiotics, ENT and ophthalmology opinion for drainage."] }
 });
})(G.OPH_EN.photos);

G.OPH_EN.quiz = G.OPH_EN.quiz || {};
Object.assign(G.OPH_EN.quiz, {
 "H-001": {
  stem: "A 6-year-old boy with a week-long cold: red, swollen left eyelid since yesterday, fever of 38.9 °C. It hurts when he looks sideways and the left eye pushes forward a little. What do you do?",
  options: ["Oral amoxicillin-clavulanate at home and review in 48 h", "Emergency: IV antibiotics, CT of the orbits and sinuses", "Warm compresses and an oral antihistamine", "Oral corticosteroid to reduce the swelling"],
  explain: "Pain on eye movement and proptosis: the cellulitis is orbital, not preseptal. Emergency department immediately: IV antibiotics, contrast CT of the orbits and sinuses, ENT and ophthalmology.",
  deep: "**What it is:** orbital cellulitis, most often from ethmoid sinusitis in children. **Why not oral:** pain on eye movement and proptosis mean the process lies behind the septum; a subperiosteal abscess can compress the optic nerve. **What to do:** admit, IV antibiotics, contrast CT of the orbits and sinuses, ENT and ophthalmology opinion; monitor acuity and pupils.",
  why: ["Trap: oral therapy suits preseptal cellulitis; here, orbital signs call for IV.", "Correct: an orbital sign = admission, IV antibiotics, imaging, ENT and ophthalmology.", "Warm compresses treat a stye, not an orbital infection.", "A corticosteroid does not replace the antibiotic; routine use is not recommended."]
 },
 "H-002": {
  stem: "In children, through which wall does sinus infection most often reach the orbit?",
  options: ["The floor, above the maxillary sinus", "The medial wall, or lamina papyracea", "The roof, below the frontal sinus", "The lateral wall, on the temple side"],
  explain: "The paper-thin lamina papyracea separates the orbit from the ethmoid air cells. Ethmoid sinusitis is the leading cause of orbital cellulitis, often with a medial subperiosteal abscess.",
  deep: "**Anatomy:** the medial orbital wall (lamina papyracea of the ethmoid) is very thin and pierced by vessels. **Consequence:** ethmoiditis spreads under the periosteum and forms a medial subperiosteal abscess, which pushes the globe forward and outward. **What to do:** contrast CT of the orbits and sinuses as soon as an orbital sign appears.",
  why: ["Maxillary sinusitis can involve the floor, but much less often.", "Correct: the lamina papyracea separates the orbit from the ethmoid, the commonest source.", "The frontal sinus develops late; it involves the roof mainly in teenagers.", "The thick lateral wall borders no sinus."]
 },
 "H-003": {
  stem: "A 45-year-old woman: red, warm, swollen right upper eyelid for 2 days after an insect bite. White eye, vision 6/6, normal pupils, full and painless eye movements. What do you do?",
  options: ["Antibiotic drops and warm compresses", "Admission and IV antibiotics from the start, to be safe", "Oral cephalexin, review in 24 to 48 h", "Urgent CT of the orbits before the antibiotic"],
  explain: "No orbital sign: preseptal cellulitis. An oral antibiotic covering staphylococci and streptococci, and review in 24 to 48 h; IV and CT if it does not improve.",
  deep: "**What it is:** preseptal cellulitis after an insect bite; normal vision, pupils and eye movements rule out orbital cellulitis. **The trap:** drops do not reach the eyelid tissues. **What to do:** oral antibiotic (cephalexin, or amoxicillin-clavulanate); add MRSA cover if the wound is purulent; review in 24 to 48 h and switch to IV with CT if nothing improves.",
  why: ["Trap: drops do not treat an infection of the eyelid skin and tissue.", "Without an orbital sign or a toxic look, oral therapy with close review is enough.", "Correct: preseptal = oral antibiotic and reassessment within 24 to 48 h.", "CT is not useful without an orbital sign; it must not delay the antibiotic."]
 },
 "H-004": {
  stem: "A 28-year-old woman: a red, painful spot on the lower lid margin for 2 days, with a yellow point at the base of a lash. Little swelling around it, no fever. What do you suggest?",
  options: ["Warm compresses, 2 to 4 times a day", "Oral cephalexin for 7 days", "Incision and curettage this week", "Triamcinolone injection into the lesion"],
  explain: "External stye: an acute infection of a gland at the base of a lash. Warm compresses and massage; it heals on its own within one to two weeks. No oral antibiotic without cellulitis.",
  deep: "**What it is:** an external stye, an acute infection (often Staphylococcus aureus) of a gland of Zeis or Moll. **What to do:** warm compresses for 10 to 15 min, 2 to 4 times a day, lid hygiene; it drains and heals on its own. **When to do more:** a systemic antibiotic only if cellulitis spreads around it; ophthalmology if a lump persists for weeks.",
  why: ["Correct: heat thins the contents and helps them drain.", "Trap: an oral antibiotic does not help a stye without surrounding cellulitis.", "Incision is for a persistent chalazion, not a 2-day-old stye.", "Triamcinolone is for a chronic chalazion, not an acute infection."]
 },
 "H-005": {
  stem: "A 74-year-old man: a third “chalazion” within a year in the same place on the left upper lid, already curetted twice. The lashes are missing over it and the conjunctiva of that eye stays red. What is the next step?",
  options: ["Another curettage and warm compresses", "Oral doxycycline for 3 months", "Triamcinolone injection into the lesion", "Biopsy sent to pathology"],
  explain: "Recurrence in the same place in an older adult, lost lashes, a red eye on one side: sebaceous carcinoma until proven otherwise. Biopsy, ophthalmology this week.",
  deep: "**The trap:** sebaceous carcinoma mimics a chalazion or a chronic one-sided conjunctivitis, especially on the upper lid of an older person. **Warning signs:** recurrence in the same place, madarosis, thickened margin, redness that does not heal. **What to do:** biopsy (often full-thickness, sometimes conjunctival biopsies), ophthalmology this week; delay raises the risk of metastasis.",
  why: ["Trap: a third curettage without pathology delays the diagnosis of a cancer.", "Doxycycline prevents chalazia with rosacea; it diagnoses nothing here.", "A corticosteroid can temporarily mask a tumour.", "Correct: recurrence in the same place and madarosis = biopsy to rule out sebaceous carcinoma."]
 },
 "H-006": {
  stem: "Which gland is involved in a chalazion?",
  options: ["The main lacrimal gland", "A gland of Moll, the lash sweat gland", "A meibomian gland of the tarsus", "The goblet cells of the conjunctiva"],
  explain: "A chalazion arises from a blocked meibomian gland: its secretion leaks into the tarsus and causes a painless granuloma.",
  deep: "**Mechanism:** the meibomian glands, within the tarsus, secrete the lipid layer of the tears through openings at the lid margin. When the opening blocks (blepharitis, rosacea), the secretion builds up and leaks into the tarsus: a sterile lipogranulomatous reaction, the chalazion. **Remember:** a stye is an acute infection of a gland of Zeis or Moll (external) or of a meibomian gland (internal).",
  why: ["The main lacrimal gland, in the orbit, secretes the watery part of the tears.", "The gland of Moll is involved in an external stye, not a chalazion.", "Correct: a blocked meibomian gland whose secretion leaks into the tarsus.", "Goblet cells secrete the mucus of the tears; they do not form a lump."]
 },
 "H-007": {
  stem: "A 62-year-old diabetic man: left lid drooping since this morning, double vision and headache. The left pupil is larger than the right and reacts poorly. What do you do?",
  options: ["Microvascular palsy: glucose and a check in 1 month", "Emergency: CT or MR angiography of the brain immediately", "Ice test and acetylcholine receptor antibodies", "Aponeurotic ptosis: elective levator surgery"],
  explain: "Ptosis, diplopia and a dilated pupil: CN III palsy involving the pupil. A posterior communicating artery aneurysm may bleed: vascular imaging immediately.",
  deep: "**What it is:** a CN III palsy involving the pupil. The pupillary fibres run on the surface of the nerve: an aneurysm compressing the nerve hits them early. **The trap:** diabetes points to a microvascular cause, which usually spares the pupil; here, the mydriasis means an aneurysm must be ruled out. **What to do:** emergency department immediately, CT or MR angiography; see the Neuro-ophthalmology module.",
  why: ["Trap: mydriasis is not explained by a microvascular cause until an aneurysm is ruled out.", "Correct: CN III with a dilated pupil = vascular imaging immediately.", "Myasthenia never affects the pupil.", "The aponeurosis causes neither diplopia nor mydriasis."]
 },
 "H-008": {
  stem: "A 76-year-old woman, rigid contact lenses for 30 years: right lid low for 2 years. MRD1 1 mm on the right, 4 mm on the left; very high right lid crease; levator function 14 mm on both sides; equal pupils. What is the diagnosis?",
  options: ["Myogenic ptosis from a myopathy", "Right Horner syndrome", "Right aponeurotic ptosis", "Partial right CN III palsy"],
  explain: "High crease, good levator function, equal pupils, age and rigid lenses: the levator aponeurosis has slipped off the tarsus. It is the commonest cause of acquired ptosis.",
  deep: "**The clues:** a high lid crease (the aponeurosis that forms it has slipped), good levator function (the muscle is fine), equal pupils, risk factors (age, rigid lenses). **What to do:** regular ophthalmology follow-up; surgery (aponeurosis advancement) if the visual field is affected.",
  why: ["A myopathy gives poor levator function, often on both sides.", "Horner gives 1 to 2 mm of ptosis with miosis: the pupils are equal here.", "Correct: high crease and good levator function = disinserted aponeurosis.", "A CN III palsy reduces levator function and eye movements; here they are normal."]
 },
 "H-009": {
  stem: "A 34-year-old woman: left ptosis and double vision that appear at the end of the day. After 2 minutes of ice on the lid, it rises by 3 mm. What mechanism explains this ptosis?",
  options: ["Levator aponeurosis detached from the tarsus", "Interrupted sympathetic supply to Müller muscle", "CN III compressed by an aneurysm", "Antibodies against the neuromuscular junction"],
  explain: "Ptosis that tires and rises with cold: myasthenia. Antibodies block the neuromuscular junction; cold slows the breakdown of acetylcholine and improves transmission.",
  deep: "**Mechanism:** in myasthenia, antibodies (often against the acetylcholine receptor) reduce neuromuscular transmission; repeated effort exhausts it, hence a ptosis that is worse in the evening. **The test:** cold improves transmission; a lid that rises by at least 2 mm after 2 minutes of ice makes myasthenia likely. **What to do:** neurology; emergency department if swallowing, speech or breathing weakens.",
  why: ["A disinserted aponeurosis gives a stable ptosis, with no fatigability or diplopia.", "Horner gives a mild, fixed ptosis with miosis, without diplopia.", "A compressive CN III palsy gives a dilated pupil and a stable ptosis.", "Correct: fatigability and a positive ice test = a blocked neuromuscular junction."]
 },
 "H-010": {
  stem: "A 48-year-old woman with Graves disease and proptosis for 6 months. For a week, vision in the right eye has dropped to 6/12 and colours look washed out; right RAPD. What do you do?",
  options: ["Artificial tears and a check in 3 months", "Oral selenium for 6 months", "Ophthalmology immediately, IV steroids", "Radioactive iodine to control the thyroid better"],
  explain: "Falling acuity, washed-out colours and an RAPD: compressive optic neuropathy. Ophthalmology immediately: high-dose IV methylprednisolone, decompression if vision does not recover.",
  deep: "**What it is:** the enlarged muscles compress the optic nerve at the apex. **Why the emergency:** the vision loss can become permanent. **What to do:** IV methylprednisolone 0.5 to 1 g daily, 3 days in a row; urgent orbital decompression if the response is absent or poor within 1 to 2 weeks (EUGOGO 2021).",
  why: ["Trap: tears treat the surface, not a compressed nerve.", "Selenium is for mild disease; it does not treat a neuropathy.", "Correct: compressive neuropathy = high-dose IV steroids without delay.", "Radioactive iodine can worsen the orbitopathy."]
 },
 "H-011": {
  stem: "A 52-year-old smoker with Graves disease and mild, active orbitopathy (slightly puffy lids, retraction). Radioactive iodine treatment is planned. What do you advise?",
  options: ["No precaution: iodine acts only on the thyroid", "Stop smoking and oral prednisone cover", "Orbital decompression before the iodine", "Sunglasses only, nothing else"],
  explain: "Radioactive iodine can worsen an orbitopathy, especially in a smoker with active disease. Stop smoking and give oral prednisone cover, tapered over a few weeks to 3 months.",
  deep: "**The trap:** believing iodine spares the orbit. **The facts:** radioactive iodine can trigger or worsen the orbitopathy, especially in smokers, with active disease or high antibodies. **What to do:** stop smoking; oral prednisone cover (EUGOGO 2021: 0.3 to 0.5 mg/kg to start in at-risk patients, stopped after 3 months); in active moderate-to-severe disease, other thyroid treatments are preferred.",
  why: ["Trap: radioactive iodine can worsen the orbitopathy.", "Correct: stopping smoking and prednisone cover limit the worsening.", "Decompression is for a neuropathy or inactive proptosis, not for prevention.", "Glasses protect the surface but do not prevent worsening."]
 },
 "H-012": {
  stem: "What is the commonest sign of thyroid eye disease?",
  options: ["Upper lid retraction", "Abducens nerve (CN VI) palsy", "Ptosis of both upper lids", "Bilateral reactive miosis"],
  explain: "Upper lid retraction, with sclera visible above the limbus, is the commonest sign; proptosis and restrictive diplopia follow.",
  deep: "**The sign:** a retracted upper lid, a staring look, lid lag on downgaze. **Why:** inflammation and fibrosis of the levator and Müller muscle, and sympathetic stimulation. **Remember:** proptosis with lid retraction points to the thyroid; one-sided proptosis without retraction calls for a search for a tumour.",
  why: ["Correct: lid retraction is the commonest sign.", "The diplopia of thyroid eye disease is restrictive (inferior and medial recti), not a CN VI palsy.", "The orbitopathy retracts the lids; ptosis calls for another cause, including associated myasthenia.", "The orbitopathy does not affect the pupil."]
 },
 "H-013": {
  stem: "A 71-year-old former roofer: a nodule on the right lower lid for a year, a pearly edge, small surface vessels, a central crust; the lashes are missing over it. What is the most likely diagnosis?",
  options: ["Basal cell carcinoma", "Chronic chalazion of the eyelid", "Seborrhoeic keratosis", "Infected external stye"],
  explain: "A pearly edge, telangiectasias, a crusted ulcer and madarosis in a sun-exposed adult: basal cell carcinoma, the commonest eyelid cancer. Biopsy, ophthalmology this week.",
  deep: "**The clues:** a pearly nodule with telangiectasias, a central ulcer (rolled edges), lash loss (the tumour destroys the follicles), lower lid, sun exposure. **What to do:** biopsy, then excision with controlled margins (Mohs surgery) and reconstruction. **Remember:** it rarely spreads but destroys locally, especially at the medial canthus.",
  why: ["Correct: a pearly edge, telangiectasias and madarosis = basal cell carcinoma.", "A chalazion does not destroy lashes and has no pearly telangiectasias.", "Seborrhoeic keratosis is “stuck on” the skin and spares the lid margin.", "A stye is acute and painful; it does not last a year."]
 },
 "H-014": {
  stem: "A 79-year-old woman: “conjunctivitis” of the left eye for 6 months despite three courses of drops. The left upper lid is thickened, yellowish in places, and the lashes there are sparse. What do you do?",
  options: ["A new antibiotic-steroid drop for 2 weeks", "Warm compresses and lid hygiene", "Eyelid biopsy, ophthalmology this week", "Conjunctival culture and review in 3 months"],
  explain: "One-sided inflammation that does not heal, a thickened upper lid and lost lashes in an older person: sebaceous carcinoma until proven otherwise. Full-thickness and conjunctival biopsy.",
  deep: "**The trap:** sebaceous carcinoma mimics a chronic one-sided blepharoconjunctivitis or a recurring chalazion. **Why it is serious:** it spreads within the conjunctiva and can reach the lymph nodes; diagnostic delay worsens the outlook. **What to do:** ophthalmology this week; full-thickness and conjunctival biopsies; look for Muir-Torre syndrome.",
  why: ["Trap: another course of drops delays the diagnosis of a cancer further.", "Heat soothes blepharitis, not a tumour.", "Correct: chronic one-sided inflammation and madarosis = biopsy to rule out sebaceous carcinoma.", "Waiting three months lets the tumour spread."]
 },
 "H-015": {
  stem: "A 70-year-old woman: for 2 days, a red, warm, very painful swelling below the inner corner of the left eye, which has watered for months. Pus comes out on pressure. Normal vision and eye movements. What do you do?",
  options: ["Probing and irrigation of the tear ducts today", "Oral antibiotic; ophthalmology within 24 h", "Antibiotic drops alone for 7 days", "Emergency dacryocystorhinostomy tonight"],
  explain: "Acute dacryocystitis without orbital signs: oral antibiotic active on staphylococci and streptococci, warm compresses, ophthalmology within 24 h. No probing in the acute phase.",
  deep: "**What it is:** an infection of the lacrimal sac upstream of a blocked nasolacrimal duct. **The trap:** probing or irrigating inflamed tissue creates false passages and spreads the infection. **What to do:** oral antibiotic (IV if cellulitis), warm compresses, drainage of an abscess if needed; dacryocystorhinostomy once the infection has settled to prevent recurrences.",
  why: ["Trap: probing in the acute phase creates false passages and spreads the infection.", "Correct: oral antibiotic and ophthalmology within 24 h; IV if orbital signs.", "Drops do not reach the infected lacrimal sac.", "Dacryocystorhinostomy is done once the infection has settled."]
 },
 "H-016": {
  stem: "A 66-year-old man: both eyes water, mostly in the wind and when reading; gritty feeling, red lid margins. Irrigation shows open tear ducts. Most likely cause?",
  options: ["Dry eye and blepharitis: reflex tearing", "Acquired obstruction of both nasolacrimal ducts", "Chronic dacryocystitis on both sides", "Facial palsy on both sides"],
  explain: "Open ducts, a gritty feeling, red lid margins, tears in the wind: dry eye and blepharitis trigger reflex tearing. Treat the surface: artificial tears, lid hygiene.",
  deep: "**The reasoning:** tearing comes from overproduction or poor drainage; here drainage is free. **The cause:** the irritated surface (dry eye, blepharitis) triggers reflex secretion by the lacrimal gland. **What to do:** artificial tears, warm compresses, lid hygiene; no lacrimal surgery.",
  why: ["Correct: free drainage and an irritated surface = reflex tearing.", "Irrigation is open: there is no obstruction.", "Dacryocystitis gives a swollen sac and pus on reflux.", "Facial palsy prevents closure; it would be obvious on examination."]
 },
 "H-017": {
  stem: "Contrast CT of the orbits in a febrile patient whose right eyelid is red and swollen. What do the arrowheads show, lateral to the right globe?",
  options: ["Preseptal cellulitis alone", "A rim-enhancing orbital abscess", "A lateral wall fracture", "A traumatic subperiosteal haematoma"],
  explain: "A rim-enhancing collection lateral to the right globe: an orbital abscess. Admission, IV antibiotics, ENT and ophthalmology opinion for drainage.",
  deep: "**Reading:** a fluid collection surrounded by an enhancing wall, behind the septum and against the globe: an abscess. The soft tissue in front of the right globe is thickened too (eyelid involvement). **What to do:** IV antibiotics, ENT and ophthalmology without delay; monitor acuity, pupils and eye movements; drainage depending on size and vision.",
  why: ["Preseptal cellulitis stays in front of the septum, with no collection against the globe.", "Correct: a rim-enhancing collection against the globe = orbital abscess.", "A fracture is read on the bone; here the arrowheads point to a soft-tissue collection.", "Without trauma or dense blood, a haematoma does not explain an enhancing wall."]
 }
});

G.OPH_EN.bonus = Object.assign(G.OPH_EN.bonus || {}, {
 H: [
  { title: "Xanthelasma", en: "Xanthelasma", clue: "Soft, flat yellow plaques at the inner corners of the eyelids, on both sides.", action: "Check lipids; excision or laser for cosmetic reasons only." },
  { title: "Entropion", en: "Entropion", clue: "Lower lid margin turned in towards the eye in an older person: lashes rub the cornea, red and watery eye.", action: "Lubricant and tape in the meantime; eyelid surgery to protect the cornea." },
  { title: "Ectropion", en: "Ectropion", clue: "Lax, everted lower lid: tearing, exposed red conjunctiva, sometimes after facial palsy.", action: "Lubricant; tightening surgery if bothersome or with exposure keratopathy." },
  { title: "Trichiasis", en: "Trichiasis", clue: "Misdirected lashes rubbing the cornea on an otherwise normal lid; punctate keratitis underneath.", action: "Epilation in the office (regrowth within weeks); electrolysis or surgery if chronic." },
  { title: "Lagophthalmos in facial palsy", en: "Lagophthalmos in facial palsy", clue: "Bell palsy: the lid no longer closes, Bell phenomenon visible, the lower cornea dries out.", action: "Artificial tears by day, gel and taping at night; ophthalmology for keratitis or a numb cornea." },
  { title: "Benign essential blepharospasm", en: "Benign essential blepharospasm", clue: "Involuntary, forceful closure of both eyelids, worse with light and stress, after age 50.", action: "Botulinum toxin injections every 3 to 4 months; treat any dryness or irritation that drives it." }
 ]
});
