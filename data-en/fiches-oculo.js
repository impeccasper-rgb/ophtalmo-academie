// English overlay for module H (oculoplastics): fiches, high-yield layer, photos, quiz, "also recognize" list.
// Same keys as the French sources (data/fiches-oculo.js, data/hy-oculo.js, data/ext-oculo.js, data/quiz-h.js); arrays replace the French ones.
var G = (typeof window !== 'undefined') ? window : globalThis;
G.OPH_EN = G.OPH_EN || {};

G.OPH_EN.fiches = Object.assign(G.OPH_EN.fiches || {}, {
"o-cellulite": {
 sources: [
  "Canadian Paediatric Society, Preseptal and orbital cellulitis, Paediatr Child Health 2026;31(6):670-5",
  "EyeWiki: Preseptal Cellulitis; Orbital Cellulitis (2026)",
  "StatPearls: Orbital Cellulitis; Periorbital Cellulitis",
  "EyeWiki: Rhino-Orbital-Cerebral Mucormycosis (2026)",
  "AAO, Basic and Clinical Science Course, section 7: Oculofacial Plastic and Orbital Surgery",
  "MSSS, form AH-745 “Consultation en ophtalmologie” (prioritized access to specialist services)"
 ],
 title: "Preseptal or orbital cellulitis",
 oneLiner: "Red, swollen eyelid: white, mobile eye and normal vision = preseptal; proptosis, pain on eye movement or vision loss = orbital, an emergency.",
 definition: "An eyelid infection either stays in front of the orbital septum (preseptal) or crosses it into the orbit (orbital). The orbital form threatens sight and can reach the brain.",
 anatomy: { text: "The orbital septum, a membrane running from the bony rim to the tarsus, separates the eyelid (skin, orbicularis muscle) from the orbital contents: fat, muscles, optic nerve. Medially, the lamina papyracea, a very thin wall, separates the orbit from the ethmoid air cells. Orbital veins have no valves and drain to the cavernous sinus." },
 causal: {
  title: "From the eyelid to the apex",
  steps: [
   { label: "Orbital septum", detail: "Running from the bony rim to the tarsus, it separates the eyelid (preseptal) from the orbit (postseptal) and slows infection.", kind: "cause" },
   { label: "Preseptal cellulitis", detail: "Insect bite, wound, stye, impetigo or sinusitis: infection in front of the septum. White, mobile eye, normal vision.", kind: "lesion" },
   { label: "Ethmoid sinusitis", detail: "The most common cause of orbital cellulitis, especially in children: infection crosses the lamina papyracea.", kind: "mecanisme" },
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
   { sign: "Acuity, pupils (RAPD), color vision", why: "Open the lid if needed: optic nerve involvement makes it an emergency." },
   { sign: "Eye movements and pain on movement", why: "Normal in preseptal cellulitis; restricted or painful in orbital cellulitis." },
   { sign: "Proptosis, displaced globe, chemosis", why: "Mean the process lies behind the septum; an abscess is possible." },
   { sign: "Fever, neck stiffness, level of consciousness, both eyes involved", why: "Look for meningitis or cavernous sinus thrombosis." }
  ],
  tests: [
   { test: "Contrast CT of the orbits and sinuses", when: "Any orbital sign or an exam that cannot be done; at once for vision loss, RAPD, neurological signs or a toxic child", read: "Chandler stages: preseptal edema, orbital cellulitis, subperiosteal abscess, orbital abscess, cavernous sinus thrombosis. MRI if intracranial spread is suspected." },
   { test: "CBC, CRP, blood cultures", when: "Orbital cellulitis or a febrile child", read: "In children, CRP > 120 mg/L or WBC > 20 × 10⁹/L: higher risk of an abscess needing surgery." },
   { test: "Culture of pus", when: "Purulent wound, drained abscess", read: "Guides the antibiotic (Staphylococcus aureus including MRSA, streptococci)." }
  ]
 },
 ddx: [
  { dx: "Allergic swelling or insect bite", clue: "Itch, pale and soft lid, little pain, no fever." },
  { dx: "Inflamed chalazion or stye", clue: "A localized lid nodule; can be complicated by preseptal cellulitis." },
  { dx: "Acute dacryocystitis", clue: "Red swelling below the medial canthus, tearing, pus on pressure." },
  { dx: "Thyroid eye disease, orbital inflammation or tumor", clue: "No fever, slower course; rhabdomyosarcoma in children." },
  { dx: "Orbital fracture or hematoma", clue: "After trauma: see the Emergencies and trauma module." },
  { dx: "Rhino-orbital mucormycosis", clue: "Diabetic ketoacidosis or immunosuppression: black eschar in the nose or on the palate, ophthalmoplegia, little fever." }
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
  local: "In children, the Canadian Paediatric Society (2026) suggests cephalexin after a wound, amoxicillin when preseptal cellulitis comes from sinusitis, and admission for any orbital cellulitis. In Quebec, orbital cellulitis does not go through the CRDS (Quebec's specialist referral center): call the on-call ophthalmologist directly (priority A on the provincial form) or send to the emergency department."
 },
 treatments: [
  { name: "Oral antibiotic (preseptal)", how: "Covers staphylococci and streptococci. Adults: amoxicillin-clavulanate 875/125 mg twice daily after sinusitis or with no entry point; cephalexin 500 mg four times daily after a wound or an insect bite.", why: "Preseptal cellulitis in a well patient who can be reviewed in 24 to 48 h.", pros: "At home.", cons: "MRSA possible: add trimethoprim-sulfamethoxazole for a purulent wound or known colonization.", cx: "Failure: the cellulitis becomes orbital." },
  { name: "IV antibiotics (orbital)", how: "Ceftriaxone or cefotaxime; vancomycin if MRSA is suspected; metronidazole for severe disease or intracranial spread.", why: "Orbital cellulitis, severe preseptal cellulitis, infant, toxic child.", pros: "Covers sinusitis and staphylococci; oral step-down once better.", cons: "Admission.", cx: "Allergy, Clostridioides difficile diarrhea." },
  { name: "Surgical drainage", how: "Opening of the subperiosteal or orbital abscess, often with the sinuses, by ENT or the ophthalmologist.", why: "Large abscess, vision loss or RAPD, no improvement on IV therapy.", pros: "Decompresses the orbit, provides a culture.", cons: "General anesthesia.", cx: "Bleeding, transient diplopia." }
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
  qc: ["Any orbital sign: call the on-call ophthalmologist directly, no CRDS referral needed.", "Children: Canadian Paediatric Society guidance (2026); check Haemophilus influenzae type b vaccination."]
 }
},
"o-chalazion": {
 sources: [
  "EyeWiki: Chalazion (revised September 2026); Hordeolum; Sebaceous Gland Carcinoma",
  "StatPearls: Chalazion; Hordeolum",
  "AAO, Basic and Clinical Science Course, section 7: Oculofacial Plastic and Orbital Surgery",
  "MSSS, form AH-745 “Consultation en ophtalmologie” (prioritized access to specialist services)"
 ],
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
   { at: 1, label: "Heat, massage, lid hygiene", detail: "Warm compresses for 10 to 15 min, 2 to 4 times a day, massage toward the lid margin, lid cleaning: the thinned secretion drains." },
   { at: 2, label: "Incision or triamcinolone", detail: "Chalazion persisting after 4 to 6 weeks: incision and curettage through the conjunctiva, or a triamcinolone injection." },
   { at: 4, label: "Biopsy", detail: "Recurrence in the same place, lost lashes, distorted lid margin: send the tissue to pathology." }
  ]
 },
 risk: [
  "Posterior blepharitis, meibomian gland dysfunction, Demodex mites in the lashes",
  "Rosacea",
  "Previous chalazion or stye",
  "Smoking",
  "Eye rubbing, poorly removed make-up, contact lenses"
 ],
 presentation: [
  "Chalazion: a round, firm, barely tender lump away from the lid margin, growing over weeks",
  "Stye: a red, painful spot at the lid margin, often with a point of pus at the base of a lash",
  "Surrounding lid sometimes swollen; normal vision",
  "Large upper-lid chalazion: blurred vision from astigmatism"
 ],
 exam: {
  signs: [
   { sign: "Firm, painless lump within the tarsus", why: "Chalazion; everting the lid often shows a red or gray area on the conjunctival side." },
   { sign: "Painful pustule at the lid margin, centered on a lash", why: "External stye (gland of Zeis or Moll)." },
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
  "Chalazion recurring in the same place in an older adult: biopsy within a few weeks, rule out sebaceous carcinoma",
  "Lost lashes, ulceration or a distorted margin: malignant-looking lesion, biopsy (Malignant tumors topic)",
  "Whole lid red and swollen, fever: cellulitis, see the Cellulitis topic"
 ],
 cat: {
  vignette: "A 34-year-old woman: a firm, barely tender lump in the middle of the upper lid for 3 weeks; normal vision.",
  algo: [
   { q: "Whole lid red, warm, with fever?", yes: "Cellulitis: see the Cellulitis topic (preseptal or orbital).", no: "", noGo: 1 },
   { q: "Recurring in the same place, or lashes lost?", yes: "Biopsy: ophthalmology within a few weeks.", no: "", noGo: 2 },
   { q: "Painful pustule at the lid margin?", yes: "Stye: heat 2 to 4 times a day, heals on its own.", no: "", noGo: 3 },
   { q: "Chalazion persisting despite treatment?", yes: "Ophthalmology request: incision and curettage, or triamcinolone.", no: "Heat, massage, lid hygiene; review in 4 weeks." }
  ],
  phases: [
   { phase: "observation", items: ["Warm compresses for 10 to 15 min, 2 to 4 times a day, then massage toward the lid margin", "Daily lid hygiene; treat blepharitis and rosacea to prevent recurrences"] },
   { phase: "medical", items: ["Oral antibiotics are useless without cellulitis", "Repeated recurrences with rosacea: long-term low-dose oral doxycycline for its anti-inflammatory effect"] },
   { phase: "chirurgie", items: ["Persistent chalazion: incision and curettage through the conjunctiva, or triamcinolone injection", "Any tissue from a recurrent or atypical chalazion goes to pathology"] }
  ],
  local: "In Quebec, the request goes through the CRDS (Quebec's specialist referral center; ophthalmology form): a chalazion persisting after 3 months of treatment is priority E (within 12 months); a malignant-looking lesion is priority D (within 3 months). Incision is done in the office under local anesthesia; in children, sometimes under general anesthesia."
 },
 treatments: [
  { name: "Warm compresses and massage", how: "Heat thins the secretion; massage toward the lid margin helps it out through the opening.", why: "First treatment of every chalazion and every stye.", pros: "Simple, no risk; many chalazia resolve within weeks to months.", cons: "Needs persistence.", cx: "Burn if the compress is too hot." },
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
  refer: "Refer to ophthalmology: routine follow-up, through the CRDS (Quebec’s specialist referral center), for a chalazion persisting despite treatment; within a few weeks (biopsy) if it recurs in the same place, lashes are missing or the lid margin is distorted.",
  pitfall: [
   "**Repeated curettage without pathology** of a recurring “chalazion” in an older adult: missed sebaceous carcinoma.",
   "**Oral antibiotic** for a stye or a chalazion without cellulitis: useless."
  ],
  qc: ["CRDS: persistent chalazion priority E; malignant-looking lesion priority D.", "Children: a general anesthetic is sometimes needed; you wait if the visual axis is clear."]
 }
},
"o-ptosis": {
 sources: [
  "EyeWiki: Blepharoptosis (revised September 2026); Aponeurotic Ptosis; Ocular Myasthenia Gravis",
  "Morris CL, Chesnutt DA, Acquired ptosis: evaluation and management, AAO EyeNet 2005",
  "AAO, Basic and Clinical Science Course, sections 5 (neuro-ophthalmology) and 7 (oculoplastics)"
 ],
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
   { test: "Phenylephrine test (ophthalmologist)", when: "Aponeurotic ptosis, before choosing the operation", read: "The lid rises after the drop: Müller muscle resection will work well." },
   { test: "Visual field", when: "Before functional surgery", read: "Documents the loss of the upper field." }
  ]
 },
 ddx: [
  { dx: "Dermatochalasis", clue: "Excess skin hanging over the lashes; lid margin in place, normal MRD1." },
  { dx: "Mechanical ptosis", clue: "A chalazion, tumor or swollen lid that weighs the margin down: feel the lid." },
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
   { q: "Dilated pupil or diplopia?", yes: { t: "Possible CN III: emergency immediately, CT or MR angiography.", urgent: true }, no: "", noGo: 1 },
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
  local: "In Quebec, diplopia with pupil involvement is priority A on the provincial form: call the on-call ophthalmologist directly or send to the emergency department, no request to the CRDS (Quebec's specialist referral center). Ptosis surgery is done in oculoplastics; a visual field documents the functional impairment."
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
  refer: "Refer to ophthalmology: immediately (emergency department) for ptosis with a dilated pupil or diplopia, a painful Horner or myasthenia with bulbar signs; this week if congenital ptosis covers the pupil; routine follow-up for aponeurotic ptosis.",
  pitfall: [
   "**“Age-related” ptosis without looking at the pupils**: a compressive CN III palsy or a Horner missed.",
   "**Negative antibodies** taken as ruling out myasthenia: they are often absent in the ocular form."
  ],
  qc: ["Myasthenia: neurology; emergency department if swallowing or breathing weakens.", "Horner and CN III: Neuro-ophthalmology module."]
 }
},
"o-orbitopathie-thyroidienne": {
 sources: [
  "Bartalena L et al., The 2021 EUGOGO clinical practice guidelines for the medical management of Graves’ orbitopathy, Eur J Endocrinol 2021;185:G43-G67",
  "EyeWiki: Thyroid Eye Disease; Dysthyroid Optic Neuropathy",
  "AAO, Basic and Clinical Science Course, section 7: Oculofacial Plastic and Orbital Surgery",
  "Thyroid Foundation of Canada: Health Canada approval of Tepezza (teprotumumab)"
 ],
 title: "Thyroid eye disease",
 oneLiner: "Staring look, eyes pushed forward, double vision: Graves orbitopathy. Falling vision or colors = a compressed optic nerve, an emergency.",
 definition: "An autoimmune inflammation of the orbit, mostly in Graves disease, makes the orbital fat and eye muscles swell. The lids retract, the eyes push forward and the optic nerve can be compressed.",
 anatomy: { text: "The orbit is a rigid bony box, open only at the front. The rectus muscles arise at the apex, around the optic nerve, and attach to the globe by thin tendons. Anything that swells in the orbit pushes the globe forward or compresses the nerve at the apex." },
 causal: {
  title: "From antibody to compressed nerve",
  steps: [
   { label: "Autoimmunity", detail: "TSH-receptor antibodies switch on orbital fibroblasts.", kind: "cause" },
   { label: "Fat and muscles swell", detail: "The orbital contents grow inside a rigid box: the globe moves forward (proptosis).", kind: "mecanisme" },
   { label: "Stiff muscles", detail: "Thickened, then fibrosed muscles no longer stretch: restrictive diplopia, often from the inferior rectus.", kind: "lesion" },
   { label: "Exposed cornea", detail: "Retracted lid and forward globe: the cornea dries and can ulcerate.", kind: "complication" },
   { label: "Compressive optic neuropathy", detail: "At the apex, the enlarged muscles crush the nerve: acuity and colors fall, RAPD. An emergency.", kind: "complication" }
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
   { sign: "Lid retraction, lid lag on downgaze", why: "The most common sign; it points to the thyroid in any proptosis." },
   { sign: "Proptosis (Hertel exophthalmometer)", why: "Quantifies the protrusion and tracks it; often asymmetric." },
   { sign: "Acuity, color vision, RAPD, visual field", why: "A drop means compressive optic neuropathy, sometimes without much proptosis: an emergency." },
   { sign: "Lid closure, fluorescein", why: "Incomplete closure and exposure keratopathy: the cornea is at risk." },
   { sign: "Eye movements", why: "Limited elevation (inferior rectus), limited abduction (medial rectus): restriction." }
  ],
  tests: [
   { test: "TSH, free T4, T3, TSH-receptor antibodies", when: "Any suspected orbitopathy", read: "Confirms Graves disease; the orbitopathy can precede hyperthyroidism." },
   { test: "CT or MRI of the orbits", when: "One-sided disease, diagnostic doubt, suspected neuropathy, before surgery", read: "Enlarged muscle bellies, spared tendons; crowded apex." },
   { test: "Clinical activity score (CAS) and severity", when: "At every ophthalmology visit", read: "CAS of 3 out of 7 or more: active disease, which responds to anti-inflammatory treatment. Severity: mild, moderate-to-severe, or sight-threatening." }
  ]
 },
 ddx: [
  { dx: "Orbital cellulitis", clue: "Acute, febrile, painful, one-sided." },
  { dx: "Idiopathic orbital inflammation (myositis)", clue: "Sudden pain; the muscle is enlarged along with its tendon." },
  { dx: "Orbital tumor or lymphoma", clue: "One-sided, progressive proptosis, without lid retraction." },
  { dx: "Carotid-cavernous fistula", clue: "Corkscrew conjunctival vessels, a bruit, raised IOP." }
 ],
 redFlags: [
  "Falling acuity or colors, RAPD: compressive optic neuropathy, an emergency immediately",
  "Corneal ulcer under lids that close poorly: severe exposure, an emergency immediately",
  "Recent diplopia or progressing inflammation: active disease, ophthalmology this week"
 ],
 cat: {
  vignette: "A 45-year-old smoker with treated Graves disease: eyes pushed forward, staring look, double vision on looking up.",
  algo: [
   { q: "Abnormal acuity, colors or RAPD?", yes: { t: "Compressive neuropathy: ophthalmology immediately, IV steroids.", urgent: true }, no: "", noGo: 1 },
   { q: "Lids close poorly, cornea stains?", yes: "Tears, gel at night; ophthalmology within 24 h.", no: "", noGo: 2 },
   { q: "Diplopia or inflammation getting worse?", yes: "Active disease: ophthalmology this week, IV steroids to discuss.", no: "Mild disease: smoking, euthyroidism, tears; routine follow-up." }
  ],
  phases: [
   { phase: "observation", items: ["Mild disease: tears by day, gel at night, sunglasses; monitor acuity, colors and eye movements"] },
   { phase: "medical", items: ["Every form: stop smoking, stable euthyroidism", "Mild, active, recent disease: selenium for 6 months (EUGOGO 2021)", "Active moderate-to-severe disease: IV methylprednisolone 0.5 g weekly for 6 weeks then 0.25 g for 6 weeks, with mycophenolate; teprotumumab among second-line options", "Neuropathy: IV methylprednisolone 0.5 to 1 g daily, 3 days in a row"] },
   { phase: "chirurgie", items: ["Neuropathy not responding within 1 to 2 weeks: urgent orbital decompression", "Inactive disease: decompression, then squint surgery, then eyelid surgery, in that order"] },
   { phase: "suivi", items: ["Radioactive iodine in an at-risk patient: oral prednisone cover, tapered over 6 weeks to 3 months"] }
  ],
  local: "In Quebec, the orbitopathy is followed in ophthalmology with endocrinology; active moderate-to-severe disease goes to a center experienced with the orbit. Teprotumumab is approved in Canada; public coverage is not secured (in Quebec, the assessment belongs to INESSS)."
 },
 treatments: [
  { name: "Basic measures", how: "Stop smoking, stable euthyroidism, artificial tears by day and gel at night.", why: "Every form.", pros: "Stopping smoking limits worsening and improves the response to treatment.", cons: "Does not treat the inflammation.", cx: "None." },
  { name: "IV methylprednisolone", how: "Weekly pulses over 12 weeks (active disease), or a high dose 3 days in a row (neuropathy).", why: "Active moderate-to-severe disease; compressive neuropathy.", pros: "Acts quickly on inflammation and compression.", cons: "Does not reverse proptosis that is already fibrotic.", cx: "Liver injury (monitor enzymes), hyperglycemia, hypertension." },
  { name: "Orbital decompression", how: "One or more bony walls, sometimes fat, are removed: the orbit decompresses.", why: "Neuropathy not responding to steroids; bothersome proptosis once the disease is inactive.", pros: "Saves the optic nerve; moves the globe back.", cons: "General anesthesia.", cx: "New diplopia, numb cheek." },
  { name: "Teprotumumab or selenium", how: "Teprotumumab: an anti-IGF-1R antibody given by infusion; selenium: a supplement for 6 months.", why: "Teprotumumab: active moderate-to-severe disease (second line); selenium: mild active disease.", pros: "Teprotumumab reduces proptosis and diplopia.", cons: "Teprotumumab is costly, coverage to be checked; selenium helps mostly in deficient regions.", cx: "Teprotumumab: hearing impairment, hyperglycemia." }
 ],
 pearls: [
  { q: "Which sign do you look for in eyes that seem to stare?", a: "Upper lid retraction: the sclera shows above the limbus. It is the most common sign of thyroid eye disease." },
  { q: "Why test color vision at every visit?", a: "It drops early in compressive optic neuropathy, sometimes before acuity, and even when the eye barely protrudes: a tight orbit squeezes the apex more. Washed-out colors or an RAPD: ophthalmology immediately." },
  { q: "What do you tell a patient who smokes?", a: "Smoking worsens the orbitopathy, prolongs it and blunts the treatments: stopping is the first treatment." }
 ],
 compare: { title: "Normal vs lid retraction", normal: { caption: "The lid covers the top of the limbus" }, patho: { caption: "Sclera visible above the limbus", reveal: ["A band of sclera between the limbus and the lid: retraction, the most common sign.", "Staring look: also look for proptosis and diplopia.", "Check acuity and colors at every visit."] } },
 treatment: {
  first: [
   "**You**: acuity, colors, RAPD, lid closure. Stop smoking, euthyroidism, tears by day and gel at night.",
   "**Ophthalmologist**: activity and severity; IV steroids, decompression if the nerve is compressed."
  ],
  refer: "Refer to ophthalmology: immediately for abnormal acuity, colors or RAPD, or a corneal ulcer; within 24 h if the cornea stains under lids that close poorly; this week for recent diplopia or progressing disease; routine follow-up for mild disease.",
  pitfall: [
   "**Radioactive iodine** in a smoker with active orbitopathy, without prednisone cover: worsening.",
   "**Compressive neuropathy** taken for “dry eye”: acuity and colors not checked."
  ],
  qc: ["Joint follow-up by ophthalmology and endocrinology.", "Smoking cessation program: offer it at every visit."]
 }
},
"o-tumeurs-paupiere": {
 title: "Malignant eyelid tumors",
 sources: [
  "EyeWiki: Basal Cell Carcinoma (revised September 2026); Squamous Cell Carcinoma of the Eyelid; Sebaceous Gland Carcinoma",
  "Canadian Journal of Ophthalmology 2025;60(4):e589-e597 (doi 10.1016/j.jcjo.2025.01.008)",
  "StatPearls: Basal Cell Carcinoma; Sebaceous Carcinoma",
  "AAO, Basic and Clinical Science Course, section 7: Oculofacial Plastic and Orbital Surgery",
  "MSSS, form AH-745 “Consultation en ophtalmologie” (prioritized access to specialist services)"
 ],
 oneLiner: "Lost lashes, ulceration, a pearly or distorted edge, a “chalazion” that recurs: malignant until proven otherwise. Biopsy, then controlled margins.",
 definition: "Eyelid skin is heavily exposed to the sun: basal cell carcinoma is by far the most common tumor there. A lesion that destroys the lid margin gets a biopsy, because squamous cell carcinoma, sebaceous carcinoma and melanoma can spread.",
 anatomy: { text: "The lid margin carries the lashes in front, the gray line in the middle and the meibomian gland openings behind. A malignant tumor destroys this architecture: lost lashes (madarosis), effaced openings, a notch. At the medial canthus, a tumor can follow deep planes toward the orbit and the tear ducts." },
 causal: {
  title: "From sunlight to tumor",
  steps: [
   { label: "Sun and age", detail: "Cumulative UV damages skin cells; the lower lid and the medial canthus are the most exposed.", kind: "cause" },
   { label: "Nodular basal cell carcinoma", detail: "About 9 in 10 malignant tumors: a pearly nodule with telangiectasias, mostly on the lower lid and at the medial canthus.", kind: "lesion" },
   { label: "Ulceration and madarosis", detail: "It ulcerates in the center, its edges roll, and it destroys the follicles: the lashes fall out.", kind: "signe" },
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
  "Localized lash loss, a notched lid margin",
  "Thickened upper lid, one-sided conjunctivitis that does not heal (sebaceous)"
 ],
 exam: {
  signs: [
   { sign: "Pearly edge, telangiectasias", why: "Typical of nodular basal cell carcinoma." },
   { sign: "Madarosis, notch, effaced meibomian openings", why: "The tumor destroys the margin architecture: a sign of malignancy." },
   { sign: "Central ulcer with rolled edges, a bleeding crust", why: "Ulcerated basal cell or squamous cell carcinoma." },
   { sign: "Flat, firm, ill-defined, scar-like plaque", why: "Morpheaform basal cell carcinoma: it extends further than it looks and recurs more often." },
   { sign: "Preauricular and submandibular nodes", why: "Spread of a squamous, sebaceous carcinoma or a melanoma." },
   { sign: "Eye movements, globe position", why: "A medial canthal lesion that tethers the eye: orbital invasion." }
  ],
  tests: [
   { test: "Biopsy (incisional or excisional)", when: "Any suspicious lesion", read: "Type and subtype: guide the margin and the technique." },
   { test: "Full-thickness biopsy and conjunctival biopsies", when: "Suspected sebaceous carcinoma", read: "Look for spread into the conjunctiva, frequent in sebaceous carcinoma." },
   { test: "CT or MRI of the orbit, lymph node work-up", when: "Medial canthus, recurrence, aggressive tumor", read: "Spread to the orbit or beyond." }
  ]
 },
 ddx: [
  { dx: "Chalazion", clue: "A firm lump that settles with heat; lashes and lid margin intact." },
  { dx: "Seborrhoeic keratosis, papilloma", clue: "A warty lesion “stuck on” the skin; lid margin intact." },
  { dx: "Keratoacanthoma", clue: "Rapid growth over a few weeks, a central keratin crater; treated like squamous cell carcinoma." },
  { dx: "Nevus", clue: "Pigmented, stable, lashes grow through it; any change leads to a biopsy." }
 ],
 redFlags: [
  "Lost lashes, ulceration, a pearly edge or a distorted margin: probable malignancy, biopsy within a few weeks",
  "A “chalazion” that recurs in the same place: rule out sebaceous carcinoma, biopsy",
  "Diplopia, a tethered eye or a growing medial canthal mass: possible spread into the orbit, ophthalmology this week"
 ],
 cat: {
  vignette: "A 70-year-old farmer: a pearly nodule on the left lower lid for a year, a central crust, no lashes over it.",
  algo: [
   { q: "Lost lashes, ulcer, pearly edge, telangiectasias, distorted margin?", yes: "Suspicious lesion: biopsy; CRDS (Quebec's specialist referral center) request, priority D.", yesGo: 2, no: "", noGo: 1 },
   { q: "A “chalazion” recurring in the same place?", yes: "Possible sebaceous carcinoma: biopsy, same request.", yesGo: 2, no: "Probably benign: photograph it, review if it changes." },
   { q: "Diplopia, tethered eye or invaded medial canthus?", yes: "Possible spread: ophthalmology this week, orbital imaging.", yesGo: 3, no: "", noGo: 3 },
   { q: "Biopsy: carcinoma confirmed?", yes: "Excision with controlled margins (Mohs), then reconstruction.", no: "Simple excision or observation, depending on appearance." }
  ],
  phases: [
   { phase: "chirurgie", items: ["Basal cell and squamous cell carcinoma: excision with controlled margins (Mohs surgery or frozen sections), then reconstruction", "Sebaceous carcinoma: wide excision, conjunctival biopsies, sometimes sentinel node biopsy"] },
   { phase: "suivi", items: ["Regular skin and eyelid checks: recurrence and new lesions; sun protection", "Sebaceous carcinoma: look for Muir-Torre syndrome (colorectal cancer)"] },
   { phase: "escalade", items: ["Advanced or inoperable tumor: radiotherapy, systemic therapy (a Hedgehog pathway inhibitor for advanced basal cell carcinoma) in oncology"] }
  ],
  local: "In Quebec, the request goes through the CRDS (ophthalmology form): a malignant-looking lesion is priority D (within 3 months), a benign-looking one priority E. Mohs surgery is mostly done in dermatology; eyelid reconstruction falls to the oculoplastic surgeon."
 },
 treatments: [
  { name: "Biopsy", how: "Removal of part (incisional) or all (excisional) of the lesion, under local anesthesia.", why: "Any suspicious lesion before definitive treatment.", pros: "Precise, quick diagnosis.", cons: "A biopsy that is too superficial can miss sebaceous carcinoma.", cx: "Bleeding, minimal scar." },
  { name: "Mohs surgery", how: "Excision in layers; each margin is examined in full under the microscope during the procedure.", why: "Basal cell and squamous cell carcinoma, especially at the medial canthus or when recurrent.", pros: "Lowest recurrence rate, spares the most eyelid.", cons: "Lengthy; available in some centers.", cx: "A defect to reconstruct, lid malposition." },
  { name: "Excision with frozen sections and reconstruction", how: "Pentagonal or wider excision, margins checked during the operation, then eyelid reconstruction.", why: "Lid-margin tumors when Mohs is not available.", pros: "A single operation.", cons: "Margin control less complete than Mohs.", cx: "Notch, entropion or ectropion, tearing." }
 ],
 pearls: [
  { q: "What is the most common eyelid cancer, and where does it occur?", a: "Basal cell carcinoma, about 9 cases in 10: mostly on the lower lid, then the medial canthus. It rarely spreads but destroys locally." },
  { q: "Why is the medial canthus worrying?", a: "There the tumor follows deep planes toward the orbit and the tear ducts; it is harder to remove completely." },
  { q: "Why Mohs surgery?", a: "All the margins are examined during the procedure: the whole tumor is removed while keeping as much eyelid as possible, with the lowest recurrence rate." }
 ],
 mnemonic: { title: "Five malignancy signs: one is enough", text: "**Lost lashes**, **ulcer**, **pearly edge** with telangiectasias, **distorted margin**, **recurrence** in the same place (a “chalazion”): biopsy." },
 compare: { title: "Normal lid margin vs basal cell carcinoma", normal: { caption: "Lashes in line, openings in a row" }, patho: { caption: "Ulcerated pearly nodule, lost lashes", reveal: ["Pearly nodule with telangiectasias: basal cell carcinoma.", "Central ulcer and missing lashes: the tumor destroys the lid margin.", "Biopsy, then excision with controlled margins."] } },
 treatment: {
  first: [
   "**You**: look for madarosis, ulceration, a pearly edge, telangiectasias, a distorted margin; take a photo, feel the lymph nodes.",
   "**Ophthalmologist**: biopsy, then excision with controlled margins (Mohs) and reconstruction."
  ],
  refer: "Refer to ophthalmology: within a few weeks for any malignant-looking lesion (biopsy; Quebec’s specialist referral center, the CRDS, priority D); this week for diplopia, a tethered eye or a fast-growing medial canthal mass.",
  pitfall: [
   "**Trusting the appearance**: in a Montreal series of 1,935 tumors, 2.32% of cases had been wrongly taken for benign in clinic: histology was malignant.",
   "**Cream or antibiotic** for a one-sided “blepharitis” that does not heal: missed sebaceous carcinoma.",
   "**Excision without margin control** at the medial canthus: deep recurrence toward the orbit."
  ],
  qc: ["CRDS: malignant-looking lesion priority D, benign-looking priority E.", "Mohs mostly in dermatology, reconstruction in oculoplastics; sun protection."]
 }
},
"o-larmoiement": {
 sources: [
  "EyeWiki: Dacryocystitis (2026); Nasolacrimal Duct Obstruction",
  "StatPearls: Dacryocystitis; Epiphora",
  "AAO, Basic and Clinical Science Course, section 7: Oculofacial Plastic and Orbital Surgery",
  "MSSS, form AH-745 “Consultation en ophtalmologie” (prioritized access to specialist services)"
 ],
 title: "Adult tearing and dacryocystitis",
 oneLiner: "A watering eye: most often a dry eye with reflex tearing. One-sided, think obstruction; a red, painful sac = dacryocystitis.",
 definition: "Tearing comes from excess reflex tears (dry eye, blepharitis) or poor drainage: a malpositioned lid or blocked tear ducts. When the blocked lacrimal sac becomes infected, it is dacryocystitis.",
 anatomy: { text: "Tears enter the puncta, at the inner corner of the lids, then pass through the canaliculi, the lacrimal sac (below the medial canthal tendon) and the nasolacrimal duct into the nose, under the inferior turbinate. Blinking drives this pump." },
 causal: {
  title: "Too many tears or too little drainage",
  steps: [
   { label: "Normal drainage", detail: "Tears pass through the puncta, the canaliculi, the sac, then the nasolacrimal duct into the nose.", kind: "cause" },
   { label: "Reflex tearing", detail: "Dry eye, blepharitis, irritation: the gland overproduces, the ducts are open. The most common cause.", kind: "mecanisme" },
   { label: "Malpositioned lid", detail: "Ectropion or a lax lid: the punctum no longer dips into the tear lake.", kind: "lesion" },
   { label: "Blocked duct", detail: "Nasolacrimal duct obstruction, mostly in older women: tears and mucus pool in the sac.", kind: "lesion" },
   { label: "Dacryocystitis", detail: "The stagnant sac becomes infected: a red, painful swelling below the canthal tendon. The sac lies in front of the septum: the cellulitis is preseptal at first.", kind: "complication" }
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
   { sign: "Mass above the medial canthal tendon, bloody tears", why: "Prompts a search for a sac tumor: imaging." }
  ],
  tests: [
   { test: "Fluorescein dye disappearance test", when: "One-sided tearing", read: "Dye still present after 5 min: slowed drainage on that side." },
   { test: "Lacrimal irrigation (ophthalmologist)", when: "Suspected obstruction, outside the acute phase", read: "Reflux through the other punctum: blocked duct; free flow: a functional cause." },
   { test: "CT of the orbits and sinuses", when: "Dacryocystitis with orbital signs; a mass above the tendon", read: "Cellulitis, abscess, sac tumor." }
  ]
 },
 ddx: [
  { dx: "Conjunctivitis", clue: "Red eye, discharge, often both sides; normal drainage." },
  { dx: "Canaliculitis", clue: "A red, pouting punctum, yellow concretions on pressure (Actinomyces)." },
  { dx: "Preseptal cellulitis", clue: "The whole lid is red; the swelling is not centered on the sac." },
  { dx: "Lacrimal sac tumor", clue: "A firm mass above the canthal tendon, bloody tears." }
 ],
 redFlags: [
  "Dacryocystitis with proptosis, pain on eye movement or vision loss: orbital cellulitis, an emergency immediately",
  "A red, painful swelling of the sac: dacryocystitis, antibiotic and ophthalmology within 24 h",
  "A mass above the canthal tendon or bloody tears: rule out a tumor, ophthalmology this week"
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
  local: "In Quebec, chronic tearing in adults is priority E on the CRDS (Quebec's specialist referral center) ophthalmology form (within 12 months). Dacryocystorhinostomy is done by the oculoplastic surgeon or by ENT. Congenital obstruction in infants is covered in the Pediatrics module."
 },
 treatments: [
  { name: "Artificial tears and lid hygiene", how: "Stabilize the tear film and calm the irritation that triggers the reflex.", why: "Reflex tearing from dry eye or blepharitis.", pros: "Simple, no risk.", cons: "Does not fix an obstruction.", cx: "None." },
  { name: "Antibiotic (dacryocystitis)", how: "Oral, active on staphylococci and streptococci (amoxicillin-clavulanate or cephalexin in adults); IV if cellulitis.", why: "Acute dacryocystitis.", pros: "Cures the acute episode.", cons: "Recurs while the duct stays blocked.", cx: "Allergy, diarrhea." },
  { name: "Dacryocystorhinostomy", how: "A passage is made between the sac and the nose, through the skin or through the nose (endoscopic).", why: "Nasolacrimal duct obstruction, recurrent dacryocystitis.", pros: "High success, prevents recurrences.", cons: "Surgery under anesthesia.", cx: "Nosebleed, closure of the passage." }
 ],
 pearls: [
  { q: "What is the most common cause of a watering eye in adults?", a: "Dry eye or blepharitis: the irritated surface triggers reflex tearing. The ducts are open; you treat the surface." },
  { q: "Do you probe or irrigate an acute dacryocystitis?", a: "No. The inflamed tissue is fragile: false passages and spread of infection. Antibiotic first; irrigation and surgery come later." },
  { q: "Why is a mass above the canthal tendon worrying?", a: "Dacryocystitis swells below the tendon. A mass above it, or bloody tears, prompts a search for a sac tumor: imaging and ophthalmology." }
 ],
 compare: { title: "Normal drainage vs dacryocystitis", normal: { caption: "Tears drain into the nose through the sac" }, patho: { caption: "Blocked, infected, swollen sac", reveal: ["Blocked nasolacrimal duct: tears pool in the sac.", "Red, swollen sac below the canthal tendon: dacryocystitis.", "Oral antibiotic, ophthalmology within 24 h; no probing."] } },
 treatment: {
  first: [
   "**You**: lid position, fluorescein, pressure on the sac. Dry eye: tears. Dacryocystitis: oral antibiotic, warm compresses.",
   "**Ophthalmologist**: irrigation, then dacryocystorhinostomy if the duct is blocked."
  ],
  refer: "Refer to ophthalmology: within 24 h for dacryocystitis; immediately if it comes with orbital signs; this week for a mass above the canthal tendon or bloody tears; routine follow-up (CRDS, priority E) for chronic tearing.",
  pitfall: [
   "**Probing or irrigating** an acute dacryocystitis: false passage, spread of infection.",
   "**Antibiotic drops alone** for dacryocystitis: they do not reach the sac."
  ],
  qc: ["Chronic tearing: CRDS, priority E; dacryocystorhinostomy in oculoplastics or ENT.", "Congenital obstruction in infants: Pediatrics module."]
 }
},
"o-malpositions": {
 sources: [
  "EyeWiki: Entropion (2026); Ectropion; Trichiasis (revised October 2026)",
  "AAO, Basic and Clinical Science Course, section 7: Oculofacial Plastic and Orbital Surgery"
 ],
 title: "Entropion, ectropion and trichiasis",
 oneLiner: "Older patient with a red, watering eye: look at the lid margin. Turned in = entropion; turned out = ectropion; a few misdirected lashes = trichiasis.",
 definition: "With age, the lower lid becomes lax: it rolls in toward the eye (entropion) or away from it (ectropion). In trichiasis, the lid is in place but misdirected lashes rub the cornea.",
 anatomy: { text: "The lid has two lamellae: skin and orbicularis in front, tarsus and conjunctiva behind. The lower tarsus is held horizontally by the medial and lateral canthal tendons and held down by the retractors. When these attachments loosen or a lamella contracts, the lid margin tips over." },
 causal: {
  title: "From a lax lid to the cornea",
  steps: [
   { label: "Lid margin in place", detail: "Taut canthal tendons, retractors attached to the tarsus: the margin rests on the globe and the lashes point forward.", kind: "cause" },
   { label: "Laxity with age", detail: "The canthal tendons stretch: when pinched, the lid pulls away from the globe and snaps back slowly.", kind: "mecanisme" },
   { label: "Entropion: margin turned in", detail: "Disinserted retractors and preseptal orbicularis overriding the tarsus: the margin rolls in and the lashes rub the cornea.", kind: "lesion" },
   { label: "Ectropion: margin turned out", detail: "Lax lid, contracted skin (sun damage, scar) or paralyzed orbicularis (CN VII): the margin everts and the punctum leaves the tear lake.", kind: "lesion" },
   { label: "Trichiasis: misdirected lashes", detail: "The lid is in place, but some lashes grow toward the globe: chronic blepharitis, scarring, burns, pemphigoid, trachoma.", kind: "lesion" },
   { label: "A suffering cornea", detail: "Rubbing lashes or an exposed cornea: punctate fluorescein staining, abrasion, then ulcer, especially if corneal sensation is poor.", kind: "complication" }
  ],
  levers: [
   { at: 1, label: "Tighten the lid", detail: "Lateral tarsal strip: the tarsus is shortened and refixed to the orbital rim, and the laxity is gone." },
   { at: 2, label: "Tape and lubricant", detail: "While waiting for surgery: tape pulling the skin toward the cheek, tears by day, ointment at night; everting sutures in the office." },
   { at: 4, label: "Epilation, electrolysis", detail: "Pull the misdirected lashes with forceps; destroy the follicle (electrolysis, radiofrequency) if they grow back." }
  ]
 },
 risk: [
  "Age: canthal tendon laxity",
  "Sun-damaged skin, surgery or skin cancer of the cheek (cicatricial ectropion)",
  "Facial palsy (paralytic ectropion)",
  "Chronic blepharitis, burns, shingles, mucous membrane pemphigoid, Stevens-Johnson (trichiasis, cicatricial entropion)",
  "Long-term glaucoma drops (conjunctival scarring)"
 ],
 presentation: [
  "Red eye, gritty or foreign-body feeling, tearing",
  "Entropion: lashes not visible, turned in against the eye; relief when the lid is pulled down",
  "Ectropion: everted lower lid, exposed red conjunctiva, tears running down the cheek",
  "Trichiasis: a few lashes touching the cornea; pain on blinking"
 ],
 exam: {
  signs: [
   { sign: "Lid margin at rest, then after forced closure", why: "Forced closure unmasks an intermittent entropion." },
   { sign: "Lid pinch (distraction, snap-back)", why: "A lid that pulls well away from the globe or returns slowly: horizontal laxity." },
   { sign: "Fluorescein", why: "Punctate staining or abrasion where the lashes rub; a white infiltrate = ulcer, an emergency." },
   { sign: "Tarsal conjunctiva and fornices", why: "Scarring, bands or shortened fornices: cicatricial entropion, look for a systemic disease." },
   { sign: "Mass, ulcer or missing lashes at the margin", why: "A tumor can pull or push the lid: mechanical malposition, biopsy." }
  ],
  tests: [
   { test: "Fluorescein under blue light", when: "Any red eye with a malposition or misdirected lashes", read: "Punctate staining = rubbing or exposure; white infiltrate or ulcer: ophthalmology immediately." },
   { test: "Lid eversion, examination of the fornices", when: "Upper-lid entropion, both eyes involved or a young patient", read: "Scarring: mucous membrane pemphigoid, Stevens-Johnson, trachoma, burn." }
  ]
 },
 ddx: [
  { dx: "Distichiasis", clue: "An extra row of lashes emerging from the meibomian openings; often congenital." },
  { dx: "Epiblepharon in children", clue: "A skin fold pushing the lashes toward the eye; often improves with growth." },
  { dx: "Dry eye, conjunctivitis", clue: "Lid margin in place, normal lashes; the tearing is reflex." },
  { dx: "Lid-margin tumor", clue: "A mass, ulcer or lost lashes distorting the margin: biopsy (Malignant tumors topic)." },
  { dx: "Facial palsy", clue: "Ectropion with incomplete closure and a forehead that does not wrinkle: Facial palsy topic." }
 ],
 redFlags: [
  "White infiltrate or corneal ulcer under rubbing lashes: ophthalmology immediately",
  "Cornea staining under the lashes or an everted lid: tape, ointment, ophthalmology this week",
  "Cicatricial entropion, shortened fornices: pemphigoid or another systemic disease, ophthalmology this week"
 ],
 cat: {
  vignette: "An 81-year-old woman: red, itchy, watering left eye for 2 months. The lower lashes are no longer visible: they rub against the eye.",
  algo: [
   { q: "White infiltrate or ulcer with fluorescein?", yes: { t: "Ulcer: ophthalmology immediately.", urgent: true }, no: "", noGo: 1 },
   { q: "Lid margin turned in or out?", yes: "", yesGo: 2, no: "Misdirected lashes only: trichiasis, epilation; electrolysis if they regrow." },
   { q: "Scarring of the fornices?", yes: "Cicatricial entropion: ophthalmology this week, look for the cause.", no: "", noGo: 3 },
   { q: "Does the cornea stain opposite?", yes: "Tape and ointment; ophthalmology this week.", no: "Lubricant; eyelid surgery as routine follow-up." }
  ],
  phases: [
   { phase: "observation", items: ["Mild malposition without corneal involvement: lubricant, fluorescein at every visit"] },
   { phase: "medical", items: ["Tears by day, ointment at night; tape that puts the margin back in place", "Trichiasis: epilation with forceps in the office; the lashes grow back within weeks"] },
   { phase: "chirurgie", items: ["Entropion or ectropion from laxity: lateral tarsal strip, with retractor reinsertion for entropion", "Everting sutures in the office for a frail patient: quick, but recurrence is common", "Localized trichiasis: electrolysis or radiofrequency; cicatricial ectropion: skin graft"] },
   { phase: "suivi", items: ["Fluorescein after surgery; recurrence is possible years later"] }
  ],
  local: "In Quebec, malposition surgery is done in oculoplastics under local anesthesia. Meanwhile, primary care protects the cornea: tape, lubricant, prompt return for pain or falling vision."
 },
 treatments: [
  { name: "Lubricant and tape", how: "Tears and ointment protect the cornea; tape on the skin puts the margin back in place.", why: "While waiting for surgery; patient who cannot be operated on.", pros: "Simple, immediate.", cons: "Temporary; tape irritates the skin.", cx: "Abrasion if the tape leaves the eye open." },
  { name: "Lateral tarsal strip", how: "The tarsus is shortened and refixed to the lateral orbital rim: the lid is tightened against the globe.", why: "Entropion and ectropion from horizontal laxity.", pros: "Corrects the common cause; local anesthesia.", cons: "On its own, does not fix retractor disinsertion or skin that is too short.", cx: "Overcorrection, rounded lateral canthus, recurrence." },
  { name: "Everting sutures", how: "Two or three sutures passed through the lid pull the margin outwards.", why: "Involutional entropion in a frail patient; a quick office fix.", pros: "A few minutes, under local anesthesia.", cons: "Frequent recurrence.", cx: "Overcorrection into ectropion." },
  { name: "Epilation and electrolysis", how: "Pull the lashes with forceps; destroy the follicle by electrolysis, radiofrequency or laser.", why: "Trichiasis of a few lashes.", pros: "In the office, no incision.", cons: "After epilation, the lashes grow back.", cx: "Lashes regrowing even more misdirected, lid-margin scarring." }
 ],
 pearls: [
  { q: "Older patient, one red eye for weeks: what do you do before prescribing drops?", a: "You look at the lid margins, at rest and after forced closure. An entropion or misdirected lashes are visible to the naked eye; no drop fixes lashes that rub." },
  { q: "Why does ectropion cause tearing?", a: "The punctum no longer dips into the tear lake and the blink pump loses efficiency: tears run down the cheek. The exposed conjunctiva is irritated too." },
  { q: "When should trichiasis worry you beyond the eye?", a: "When it affects both eyes with scarring of the fornices: mucous membrane pemphigoid, Stevens-Johnson, trachoma. Trichiasis can also reveal a lid-margin tumor." }
 ],
 compare: { title: "Normal cornea vs rubbing keratopathy", normal: { caption: "The cornea does not take up fluorescein" }, patho: { caption: "Inferior staining where the lashes rub", reveal: ["Punctate fluorescein staining in the lower third: the lower-lid lashes rub the cornea.", "Look at the lid margin: turned in (entropion) or misdirected lashes (trichiasis).", "White infiltrate or ulcer: ophthalmology immediately."] } },
 treatment: {
  first: [
   "**You**: lid margin, lashes, fluorescein. Tears by day, ointment at night, tape that puts the lid back in place.",
   "**Ophthalmologist**: lateral tarsal strip or everting sutures; electrolysis for recurrent trichiasis."
  ],
  refer: "Refer to ophthalmology: routine follow-up for a malposition without corneal involvement (eyelid surgery); this week if the cornea stains or the fornices are scarred; immediately for an infiltrate or ulcer.",
  pitfall: [
   "**Repeated courses of antibiotic drops** for a red eye that lashes are rubbing: the cause remains.",
   "**Repeated epilation** without asking why the lashes are misdirected: entropion, scarring or a lid-margin tumor missed."
  ],
  qc: ["Malposition surgery in oculoplastics, under local anesthesia.", "Entropion or trichiasis of both eyes with scarring: think of pemphigoid."]
 }
},
"o-paralysie-faciale": {
 sources: [
  "de Almeida JR et al., Management of Bell palsy: clinical practice guideline, CMAJ 2014;186(12):917-22",
  "Baugh RF et al., Clinical practice guideline: Bell’s palsy, Otolaryngol Head Neck Surg 2013;149(3 Suppl):S1-27",
  "EyeWiki: Exposure Keratopathy (2026)",
  "AAO, Basic and Clinical Science Course, section 7: Oculofacial Plastic and Orbital Surgery"
 ],
 title: "Facial palsy: protecting the eye",
 oneLiner: "Facial palsy: the eye no longer closes. Tears by day, ointment and closure at night; a staining, numb or ulcerated cornea = ophthalmology.",
 definition: "When the facial nerve (CN VII) is paralyzed, the orbicularis no longer closes the lid: this is lagophthalmos. The exposed cornea dries, especially at night, and can ulcerate.",
 anatomy: { text: "The orbicularis, supplied by CN VII, closes the lid and pumps tears toward the lacrimal sac; the levator (CN III) opens it. On closure, the eye rolls up (Bell phenomenon) and hides the cornea under the upper lid. Corneal sensation (V1) triggers the blink." },
 causal: {
  title: "From a lid that no longer closes to an ulcer",
  steps: [
   { label: "Paralyzed facial nerve", detail: "Most often Bell palsy; also shingles (Ramsay Hunt), Lyme disease, a parotid or cerebellopontine angle tumor, trauma, surgery.", kind: "cause" },
   { label: "Inert orbicularis", detail: "The lid no longer closes and the blink is weak: tears spread poorly and evaporate.", kind: "mecanisme" },
   { label: "Cornea exposed at night", detail: "The lower third of the cornea dries first: punctate fluorescein staining, grittiness, reflex tearing.", kind: "lesion" },
   { label: "Paralytic ectropion", detail: "The lower lid sags and everts: the punctum leaves the tear lake, the eye waters and is even more exposed.", kind: "lesion" },
   { label: "Ulcer, perforation", detail: "Major risk if the Bell phenomenon is weak or the cornea is numb (CN V and VII involved): ulcer, infection, perforation.", kind: "complication" }
  ],
  levers: [
   { at: 0, label: "Prednisone within 72 h", detail: "Bell palsy in adults: oral corticosteroid within 72 h; an antiviral is added only for severe or complete palsy." },
   { at: 2, label: "Tears, ointment, closure", detail: "Preservative-free tears by day; ointment and a closed lid at night (tape, moisture chamber)." },
   { at: 4, label: "Cover the cornea", detail: "Protective ptosis with botulinum toxin, tarsorrhaphy or a gold weight in the upper lid." }
  ]
 },
 risk: [
  "Bell palsy, the most common cause",
  "Geniculate zoster (Ramsay Hunt), Lyme disease",
  "Parotid or acoustic neuroma surgery, temporal bone trauma",
  "Weak Bell phenomenon, poor corneal sensation, pre-existing dry eye",
  "Sedated patient in intensive care: incomplete closure"
 ],
 presentation: [
  "Asymmetric face: forehead that does not wrinkle, drooping mouth, eye that does not close",
  "Gritty, watering, red eye, worse in the morning",
  "Blurred vision that clears with blinking",
  "Low lower lid, tears on the cheek"
 ],
 exam: {
  signs: [
   { sign: "Gentle then forced closure (gap in mm)", why: "Measures the lagophthalmos; tracked at every visit." },
   { sign: "Bell phenomenon", why: "Weak or absent: the cornea stays uncovered on closure and the ulcer risk is high." },
   { sign: "Corneal sensation (wisp of cotton)", why: "A numb cornea in an eye that does not close: the most dangerous combination." },
   { sign: "Fluorescein", why: "Lower-third punctate staining = exposure; infiltrate or ulcer = emergency." },
   { sign: "Forehead, other cranial nerves, ear", why: "Spared forehead = central lesion; vesicles in the ear = Ramsay Hunt; other nerves involved: not Bell palsy." }
  ],
  tests: [
   { test: "Fluorescein under blue light", when: "Any facial palsy, at every visit", read: "Inferior staining: more lubrication, closure at night; ulcer: ophthalmology immediately." },
   { test: "MRI (or CT) of the facial nerve course", when: "Palsy that progresses, does not recover, recurs or comes with other deficits", read: "Looks for a tumor (parotid, cerebellopontine angle). No routine imaging or blood tests in typical Bell palsy." }
  ]
 },
 ddx: [
  { dx: "Stroke (central facial palsy)", clue: "Spared forehead, other neurological deficits: emergency department immediately." },
  { dx: "Ramsay Hunt syndrome", clue: "Ear pain, vesicles in the canal, sometimes deafness or vertigo: antiviral and corticosteroid." },
  { dx: "Parotid or cerebellopontine angle tumor", clue: "Slow onset over weeks, recurrence on the same side or twitching: imaging." },
  { dx: "Lyme disease", clue: "Tick bite, erythema migrans, palsy sometimes on both sides: serology." },
  { dx: "Thyroid eye disease", clue: "Incomplete closure from proptosis and retraction, with no facial weakness." }
 ],
 redFlags: [
  "White infiltrate or corneal ulcer, falling vision: ophthalmology immediately",
  "Spared forehead or other neurological deficits: possible stroke, emergency department immediately",
  "Cornea staining despite treatment, numb, or absent Bell phenomenon: ophthalmology within 24 h"
 ],
 cat: {
  vignette: "A 52-year-old man: right side of the face paralyzed since yesterday, forehead included. The right eye does not close; it is gritty and watering.",
  algo: [
   { q: "Spared forehead or other neurological deficits?", yes: { t: "Possible stroke: emergency department immediately.", urgent: true }, no: "", noGo: 1 },
   { q: "Infiltrate, ulcer or falling vision?", yes: { t: "Ophthalmology immediately.", urgent: true }, no: "", noGo: 2 },
   { q: "Cornea staining, numb, or Bell absent?", yes: "Frequent ointment, closure at night; ophthalmology within 24 h.", yesGo: 3, no: "Tears by day, ointment and tape at night.", noGo: 3 },
   { q: "Bell palsy seen within 72 h?", yes: "Oral prednisone; add an antiviral if the palsy is complete.", no: "Protect the eye; specialist if no recovery at 3 months." }
  ],
  phases: [
   { phase: "medical", items: ["Bell palsy seen within 72 h: oral prednisone, for example 50 mg daily for 10 days; add valacyclovir 1 g three times daily for severe or complete palsy", "Eye: preservative-free tears by day, ointment at night; closure with tape or a moisture chamber"] },
   { phase: "chirurgie", items: ["Protective ptosis with botulinum toxin (about 3 months), temporary or permanent tarsorrhaphy", "Long-lasting palsy: gold weight in the upper lid, lower-lid tightening"] },
   { phase: "suivi", items: ["Fluorescein at every visit while the eye does not close", "No recovery at 3 months, worsening or recurrence: imaging and a facial nerve specialist"] }
  ],
  local: "In Quebec, Bell palsy is mostly seen in primary care and the emergency department; ophthalmology steps in for the eye at risk. After a tick bite in an at-risk area, think of Lyme disease."
 },
 treatments: [
  { name: "Lubrication and night-time closure", how: "Preservative-free tears up to hourly, ointment at night, lid closed with tape or a moisture chamber.", why: "Any incomplete closure.", pros: "Simple, effective when done well.", cons: "Blurred vision with ointment.", cx: "Abrasion if the tape leaves the eye half open." },
  { name: "Oral prednisone (± valacyclovir)", how: "Corticosteroid within 72 h; an antiviral is added only for severe or complete palsy.", why: "Bell palsy in adults.", pros: "Increases complete recovery.", cons: "Never an antiviral alone.", cx: "Hyperglycemia, insomnia, mood changes." },
  { name: "Protective ptosis or tarsorrhaphy", how: "Botulinum toxin in the levator (ptosis lasting about 3 months), or the lids partly sutured together.", why: "Keratopathy persisting despite lubrication; numb cornea.", pros: "Covers the cornea quickly.", cons: "Reduced visual field, appearance.", cx: "Transient diplopia after the toxin." },
  { name: "Gold weight", how: "A small weight placed in the upper lid: gravity helps closure.", why: "Lasting palsy with lagophthalmos.", pros: "Reversible, discreet.", cons: "Surgery.", cx: "Extrusion, ptosis." }
 ],
 pearls: [
  { q: "Bell palsy: what really threatens vision?", a: "The cornea drying because the eye does not close, especially at night. Protect the eye from day one: tears, ointment, closure." },
  { q: "Why test the Bell phenomenon and corneal sensation?", a: "If the eye does not roll up on closure or the cornea is numb, nothing protects it: an ulcer comes quickly. This patient sees ophthalmology within 24 h." },
  { q: "The forehead moves on the paralyzed side: what do you conclude?", a: "The forehead receives input from both hemispheres: when it is spared, think of a central lesion (stroke), not Bell palsy. Emergency department immediately." }
 ],
 compare: { title: "Normal cornea vs exposure keratopathy", normal: { caption: "The cornea does not take up fluorescein" }, patho: { caption: "Lower-third staining: exposure", reveal: ["Punctate fluorescein staining in the lower third: the area left uncovered at night.", "Measure closure, look for the Bell phenomenon and test corneal sensation.", "Ointment and closure at night; ulcer: ophthalmology immediately."] } },
 treatment: {
  first: [
   "**You**: closure, Bell phenomenon, fluorescein, forehead and other nerves. Bell palsy within 72 h: prednisone. Eye: tears by day, ointment and tape at night.",
   "**Ophthalmologist**: persistent keratopathy, numb cornea: botulinum toxin, tarsorrhaphy, gold weight."
  ],
  refer: "Refer to ophthalmology: within 24 h if the cornea stains despite treatment, is numb or the Bell phenomenon is absent; immediately for an ulcer or falling vision; routine follow-up while the eye does not close.",
  pitfall: [
   "**Eye left open at night** without ointment or closure: exposure ulcer within days.",
   "**Antiviral alone** for Bell palsy: ineffective; the corticosteroid is the treatment."
  ],
  qc: ["Prednisone from primary care, within 72 h.", "Tick bite in an at-risk area: Lyme serology."]
 }
}
});

G.OPH_EN.hy = Object.assign(G.OPH_EN.hy || {}, {
 "o-cellulite": {
  essentials: [
   "The **orbital septum** separates preseptal (eyelid) from orbital (behind it) cellulitis.",
   "**Proptosis, pain on eye movement, vision loss, RAPD**: orbital, an emergency **immediately**.",
   "Most common cause of orbital cellulitis: **ethmoid sinusitis**, especially in children.",
   "Orbital: **IV antibiotics**, **contrast CT of the orbits and sinuses**, ENT and ophthalmology.",
   "Preseptal in a well patient: **oral antibiotic**, review in 24 to 48 h."
  ],
  cloze: [
   "The very thin medial wall of the orbit is called the lamina [[papyracea]].",
   "The most common cause of orbital cellulitis in children is [[ethmoid]] sinusitis.",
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
   { s: "A 30-year-old woman: a red, painful spot on the lower lid margin for 2 days, centered on a lash.", u: "routine", why: "Stye: warm compresses; heals on its own, no oral antibiotic." },
   { s: "A 72-year-old man: a third “chalazion” in the same place on the upper lid within a year, no lashes over it.", u: "rapide", why: "Rule out sebaceous carcinoma: ophthalmology this week for a biopsy." },
   { s: "A 40-year-old woman: a firm, painless upper-lid lump for 2 months despite compresses.", u: "routine", why: "Persistent chalazion: non-urgent ophthalmology appointment for incision and curettage or triamcinolone." }
  ],
  cues: ["Firm, painless eyelid lump", "Painful pustule at the lid margin"]
 },
 "o-ptosis": {
  essentials: [
   "Look at the **pupil** first: dilated = **CN III**, small = **Horner**.",
   "Measure the **MRD1** (normal 4 to 5 mm) and **levator function**.",
   "The most common: **aponeurotic**, high crease, good function.",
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
   "Most common sign: **lid retraction**; then **proptosis** and diplopia.",
   "For everyone: **stop smoking**, **euthyroidism**, **tears** by day and gel at night.",
   "Abnormal acuity, **colors** or **RAPD**: compressive neuropathy, **immediately**.",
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
   { s: "A 50-year-old woman with Graves: right vision 6/15 for a week, washed-out colors, right RAPD.", u: "urgent", why: "Compressive optic neuropathy: ophthalmology immediately, high-dose IV steroids." },
   { s: "A 44-year-old man with stable Graves: slightly prominent eyes, gritty in the evening, normal vision and colors.", u: "routine", why: "Mild disease: stop smoking, tears, gel at night; regular ophthalmology follow-up." },
   { s: "A 39-year-old woman: diplopia for 10 days, red and puffy lids, recent Graves.", u: "rapide", why: "Active disease getting worse: ophthalmology this week to assess activity and treat." }
  ],
  cues: ["Staring look, sclera above the limbus", "Washed-out colors in a patient with Graves"]
 },
 "o-tumeurs-paupiere": {
  essentials: [
   "**Basal cell carcinoma**: about 9 eyelid cancers in 10, mostly the **lower lid** and the **medial canthus**.",
   "Five signs: **lost lashes**, **ulcer**, **pearly edge** with telangiectasias, **distorted margin**, **recurrence** (a “chalazion” in the same place).",
   "One sign is enough: **biopsy**, even if the lesion looks benign.",
   "**Sebaceous carcinoma**: upper lid, older person, a false chalazion or one-sided “conjunctivitis”.",
   "Treatment: excision with **controlled margins** (Mohs), then reconstruction."
  ],
  cloze: [
   "The most common eyelid cancer is [[basal cell|basal-cell]] carcinoma.",
   "Lash loss over an eyelid lesion: [[madarosis]], a sign of malignancy.",
   "Surgery that examines every margin during the excision: [[Mohs]] surgery.",
   "Sebaceous carcinoma and colorectal cancer: [[Muir-Torre]] syndrome.",
   "The most common site of basal cell carcinoma: the [[lower]] lid."
  ],
  triage: [
   { s: "A 72-year-old man: a pearly lower-lid nodule with a central crust and no lashes, for a year.", u: "rapide", why: "Probable basal cell carcinoma: biopsy (CRDS request, priority D), then excision with controlled margins." },
   { s: "A 45-year-old woman: a small, flat brown lesion, stable for 10 years, lashes intact through it.", u: "routine", why: "Probable nevus: photograph it, review if it changes (size, color, edge)." },
   { s: "A 78-year-old woman: thickened, red upper lid, lashes lost, one-sided “conjunctivitis” for 6 months.", u: "rapide", why: "Rule out sebaceous carcinoma: full-thickness biopsy, CRDS request, priority D." }
  ],
  cues: ["Pearly nodule, telangiectasias, lost lashes", "A false chalazion of the upper lid"]
 },
 "o-larmoiement": {
  essentials: [
   "Most common cause: **dry eye** or blepharitis, **reflex** tearing.",
   "One-sided with mucus on reflux: nasolacrimal duct **obstruction**.",
   "**Dacryocystitis**: a red, painful sac below the tendon; **oral antibiotic**, within 24 h.",
   "**No probing** or irrigation in the acute phase.",
   "A mass **above** the tendon or bloody tears: rule out a tumor."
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
 },
 "o-malpositions": {
  essentials: [
   "Chronic red eye in an older person: look at the **lid margin** and the **lashes**.",
   "**Entropion**: margin turned in; **ectropion**: margin turned out; **trichiasis**: misdirected lashes only.",
   "Common cause: **horizontal laxity**; surgery: **lateral tarsal strip**.",
   "Meanwhile: **tape**, tears by day, **ointment** at night.",
   "**Infiltrate or ulcer** under rubbing lashes: ophthalmology **immediately**."
  ],
  cloze: [
   "Lower lid turned in, lashes rubbing: [[entropion]].",
   "Everted lower lid, tears on the cheek: [[ectropion]].",
   "Misdirected lashes on a well-placed lid: [[trichiasis]].",
   "Surgery that corrects horizontal laxity: lateral [[tarsal]] strip.",
   "Entropion of both eyes with shortened fornices: think of mucous membrane [[pemphigoid]]."
  ],
  triage: [
   { s: "An 80-year-old woman: lower lashes turned in against the eye, punctate staining, no infiltrate.", u: "rapide", why: "Entropion with corneal involvement: tape, ointment, ophthalmology this week." },
   { s: "A 76-year-old man: everted lower lid, tears on the cheek, clear cornea.", u: "routine", why: "Ectropion without keratopathy: lubricant, eyelid surgery as routine follow-up." },
   { s: "An 85-year-old woman with known entropion: very painful eye, white spot on the cornea.", u: "urgent", why: "Corneal ulcer: ophthalmology immediately." }
  ],
  cues: ["Lashes turned in against the cornea", "Everted lower lid, tears on the cheek"]
 },
 "o-paralysie-faciale": {
  essentials: [
   "Facial palsy: the threat to the eye is a **drying cornea**, especially at night.",
   "For everyone: **tears** by day, **ointment** and **closure** at night.",
   "Absent **Bell phenomenon** or **numb** cornea: ulcer risk, ophthalmology within 24 h.",
   "**Spared forehead**: central lesion, possible stroke, emergency department **immediately**.",
   "Bell palsy: **prednisone** within **72 h**; never an antiviral alone."
  ],
  cloze: [
   "Incomplete eyelid closure: [[lagophthalmos]].",
   "The eye rolling up on closure: the [[Bell]] phenomenon.",
   "Facial palsy with vesicles in the ear: [[Ramsay Hunt]] syndrome.",
   "Bell palsy: oral corticosteroid within [[72]] hours.",
   "Lasting palsy: a small [[gold]] weight placed in the upper lid."
  ],
  triage: [
   { s: "A 45-year-old man: left facial palsy since yesterday, forehead included; clear cornea, Bell phenomenon present.", u: "routine", why: "Bell palsy: prednisone today, tears and ointment; regular ophthalmology follow-up while the eye does not close." },
   { s: "A 60-year-old woman after acoustic neuroma surgery: the eye does not close, numb cornea, inferior staining.", u: "rapide", why: "Numb, exposed cornea: ophthalmology within 24 h to cover it." },
   { s: "A 70-year-old man: mouth drooping on the right for 1 h, normal forehead, weak right arm.", u: "urgent", why: "Central facial palsy: possible stroke, emergency department immediately." }
  ],
  cues: ["Eye that does not close, still forehead", "Inferior staining, eye that does not roll up"]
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
  "IMG3-137": { caption: "Acquired ptosis of one eye: lid low over the upper iris (authors’ MRD1 marks)", look: "Look where the upper lid margin falls relative to the pupil.", reveal: ["The upper lid margin covers the top of the iris and comes close to the center of the pupil: a markedly reduced MRD1.", "The marks drawn by the authors measure this distance (MRD1) at several points.", "Also check the pupil, eye movements and fatigability: rule out CN III, Horner or myasthenia."] }
 });
 add("o-orbitopathie-thyroidienne", {
  "IMG3-106": { caption: "Axial CT: enlarged rectus muscles, spared tendons, crowded apex (left orbit)", look: "Compare the muscles of both orbits, then look at the apex of the left orbit (right of the image).", reveal: ["Thickened left medial and lateral recti (yellow arrows) with thin, spared tendons: thyroid eye disease.", "At the apex, the enlarged muscles crowd the orbit and compress the optic nerve (red arrow): compressive neuropathy.", "Emergency: high-dose IV steroids, decompression if vision does not recover."] }
 });
 add("o-cellulite", {
  "IMG3-057": { caption: "Axial contrast CT: orbital abscess lateral to the right globe", look: "Compare the tissues around both globes, then look lateral to the right globe (on the left of the image).", reveal: ["Rim-enhancing collection lateral to the right globe (arrowheads): an orbital abscess.", "Thickened soft tissue in front of and lateral to the right globe: the eyelid is involved too.", "Orbital abscess: admission, IV antibiotics, ENT and ophthalmology opinion for drainage."] }
 });
 add("o-tumeurs-paupiere", {
  "IMG3-112": { caption: "Sebaceous carcinoma: everted upper lid, yellowish tarsal nodule", look: "The upper lid is turned over: look at its inner surface, above the cornea.", reveal: ["An irregular yellowish nodule on the conjunctival surface of the tarsus, top center: the typical look of sebaceous carcinoma.", "The surrounding conjunctiva is red and thickened: this is the one-sided “conjunctivitis” that does not heal.", "A recurring false chalazion: full-thickness biopsy and conjunctival biopsies."] }
 });
 add("o-orbitopathie-thyroidienne", {
  "IMG3-138": { caption: "Active orbitopathy: swollen lids, red and edematous conjunctiva", look: "Look at the upper lid, then at the conjunctiva below the cornea.", reveal: ["Swollen, red upper lid (white arrow, top right): a sign of activity.", "Injected, edematous conjunctiva, or chemosis (gray arrow, bottom right): another activity sign of the CAS.", "Active disease: ophthalmology this week; acuity, colors and RAPD at every visit."] }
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
  why: ["Maxillary sinusitis can involve the floor, but much less often.", "Correct: the lamina papyracea separates the orbit from the ethmoid, the most common source.", "The frontal sinus develops late; it involves the roof mainly in teenagers.", "The thick lateral wall borders no sinus."]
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
  why: ["Trap: a third curettage without pathology delays the diagnosis of a cancer.", "Doxycycline prevents chalazia with rosacea; it diagnoses nothing here.", "A corticosteroid can temporarily mask a tumor.", "Correct: recurrence in the same place and madarosis = biopsy to rule out sebaceous carcinoma."]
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
  deep: "**What it is:** a CN III palsy involving the pupil. The pupillary fibers run on the surface of the nerve: an aneurysm compressing the nerve hits them early. **The trap:** diabetes points to a microvascular cause, which usually spares the pupil; here, the mydriasis means an aneurysm must be ruled out. **What to do:** emergency department immediately, CT or MR angiography; see the Neuro-ophthalmology module.",
  why: ["Trap: mydriasis is not explained by a microvascular cause until an aneurysm is ruled out.", "Correct: CN III with a dilated pupil = vascular imaging immediately.", "Myasthenia never affects the pupil.", "The aponeurosis causes neither diplopia nor mydriasis."]
 },
 "H-008": {
  stem: "A 76-year-old woman, rigid contact lenses for 30 years: right lid low for 2 years. MRD1 1 mm on the right, 4 mm on the left; very high right lid crease; levator function 14 mm on both sides; equal pupils. What is the diagnosis?",
  options: ["Myogenic ptosis from a myopathy", "Right Horner syndrome", "Right aponeurotic ptosis", "Partial right CN III palsy"],
  explain: "High crease, good levator function, equal pupils, age and rigid lenses: the levator aponeurosis has slipped off the tarsus. It is the most common cause of acquired ptosis.",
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
  stem: "A 48-year-old woman with Graves disease and proptosis for 6 months. For a week, vision in the right eye has dropped to 6/12 and colors look washed out; right RAPD. What do you do?",
  options: ["Artificial tears and a check in 3 months", "Oral selenium for 6 months", "Ophthalmology immediately, IV steroids", "Radioactive iodine to control the thyroid better"],
  explain: "Falling acuity, washed-out colors and an RAPD: compressive optic neuropathy. Ophthalmology immediately: high-dose IV methylprednisolone, decompression if vision does not recover.",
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
  stem: "What is the most common sign of thyroid eye disease?",
  options: ["Upper lid retraction", "Abducens nerve (CN VI) palsy", "Ptosis of both upper lids", "Bilateral reactive miosis"],
  explain: "Upper lid retraction, with sclera visible above the limbus, is the most common sign; proptosis and restrictive diplopia follow.",
  deep: "**The sign:** a retracted upper lid, a staring look, lid lag on downgaze. **Why:** inflammation and fibrosis of the levator and Müller muscle, and sympathetic stimulation. **Remember:** proptosis with lid retraction points to the thyroid; one-sided proptosis without retraction calls for a search for a tumor.",
  why: ["Correct: lid retraction is the most common sign.", "The diplopia of thyroid eye disease is restrictive (inferior and medial recti), not a CN VI palsy.", "The orbitopathy retracts the lids; ptosis calls for another cause, including associated myasthenia.", "The orbitopathy does not affect the pupil."]
 },
 "H-013": {
  stem: "A 71-year-old former roofer: a nodule on the right lower lid for a year, a pearly edge, small surface vessels, a central crust; the lashes are missing over it. What is the most likely diagnosis?",
  options: ["Basal cell carcinoma", "Chronic chalazion of the eyelid", "Seborrhoeic keratosis", "Infected external stye"],
  explain: "A pearly edge, telangiectasias, a crusted ulcer and madarosis in a sun-exposed adult: basal cell carcinoma, the most common eyelid cancer. Biopsy, ophthalmology this week.",
  deep: "**The clues:** a pearly nodule with telangiectasias, a central ulcer (rolled edges), lash loss (the tumor destroys the follicles), lower lid, sun exposure. **What to do:** biopsy, then excision with controlled margins (Mohs surgery) and reconstruction. **Remember:** it rarely spreads but destroys locally, especially at the medial canthus.",
  why: ["Correct: a pearly edge, telangiectasias and madarosis = basal cell carcinoma.", "A chalazion does not destroy lashes and has no pearly telangiectasias.", "Seborrhoeic keratosis is “stuck on” the skin and spares the lid margin.", "A stye is acute and painful; it does not last a year."]
 },
 "H-014": {
  stem: "A 79-year-old woman: “conjunctivitis” of the left eye for 6 months despite three courses of drops. The left upper lid is thickened, yellowish in places, and the lashes there are sparse. What do you do?",
  options: ["A new antibiotic-steroid drop for 2 weeks", "Warm compresses and lid hygiene", "Eyelid biopsy, ophthalmology this week", "Conjunctival culture and review in 3 months"],
  explain: "One-sided inflammation that does not heal, a thickened upper lid and lost lashes in an older person: sebaceous carcinoma until proven otherwise. Full-thickness and conjunctival biopsy.",
  deep: "**The trap:** sebaceous carcinoma mimics a chronic one-sided blepharoconjunctivitis or a recurring chalazion. **Why it is serious:** it spreads within the conjunctiva and can reach the lymph nodes; diagnostic delay worsens the outlook. **What to do:** ophthalmology this week; full-thickness and conjunctival biopsies; look for Muir-Torre syndrome.",
  why: ["Trap: another course of drops delays the diagnosis of a cancer further.", "Heat soothes blepharitis, not a tumor.", "Correct: chronic one-sided inflammation and madarosis = biopsy to rule out sebaceous carcinoma.", "Waiting three months lets the tumor spread."]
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
  stem: "Contrast CT of the orbits in a febrile patient whose right eyelid is red and swollen. What does the right orbit show, lateral to the globe?",
  options: ["Preseptal cellulitis alone", "A rim-enhancing orbital abscess", "A lateral wall fracture", "A traumatic subperiosteal hematoma"],
  explain: "A rim-enhancing collection lateral to the right globe: an orbital abscess. Admission, IV antibiotics, ENT and ophthalmology opinion for drainage.",
  deep: "**Reading:** a fluid collection surrounded by an enhancing wall, behind the septum and against the globe: an abscess. The soft tissue in front of the right globe is thickened too (eyelid involvement). **What to do:** IV antibiotics, ENT and ophthalmology without delay; monitor acuity, pupils and eye movements; drainage depending on size and vision.",
  why: ["Preseptal cellulitis stays in front of the septum, with no collection against the globe.", "Correct: a rim-enhancing collection against the globe = orbital abscess.", "A fracture is read on the bone; here the arrowheads point to a soft-tissue collection.", "Without trauma or dense blood, a hematoma does not explain an enhancing wall."]
 },
 "H-018": {
  stem: "An 82-year-old woman: red, watering right eye for 2 months, gritty feeling. The lower lashes are no longer visible and the lid margin is turned toward the eye; pulling the skin down toward the cheek relieves the discomfort. What is the diagnosis?",
  options: ["Involutional ectropion of the lower lid", "Chronic bacterial conjunctivitis", "Trichiasis on a well-placed lid", "Involutional entropion of the lower lid"],
  explain: "Lid margin turned toward the eye, rubbing lashes, relief when the lid is put back in place: involutional entropion, from laxity and retractor disinsertion.",
  deep: "**Mechanism:** with age, the canthal tendons stretch, the retractors disinsert and the preseptal orbicularis overrides the tarsus: the margin rolls toward the eye. **What to do:** fluorescein, tape and lubricant meanwhile; surgery (lateral tarsal strip and retractor reinsertion) as routine follow-up, this week if the cornea stains.",
  why: ["Ectropion turns the margin out; here it is turned in.", "Conjunctivitis neither hides the lashes nor tips the lid margin.", "In trichiasis the lid is in place; only a few lashes are misdirected.", "Correct: margin turned in, rubbing lashes, relief when the lid is pulled down."]
 },
 "H-019": {
  stem: "A 79-year-old man: everted left lower lid for a year, tears on the cheek, exposed red conjunctiva. When pinched, the lid pulls well away from the globe and returns slowly. Clear cornea with fluorescein. What do you do?",
  options: ["Lubricant; tightening surgery as routine follow-up", "Probing of the tear ducts for the tearing", "Antibiotic drops for 10 days", "Ophthalmology immediately for a tarsorrhaphy"],
  explain: "Involutional ectropion from horizontal laxity, without corneal involvement: lubricant and eyelid surgery (lateral tarsal strip) as routine follow-up.",
  deep: "**Why it waters:** the punctum no longer dips into the tear lake; the ducts are often open. **The key maneuver:** the pinch quantifies laxity; fluorescein shows whether the cornea is suffering. **What to do:** tears and ointment; lateral tarsal strip in oculoplastics; this week only if the cornea stains.",
  why: ["Correct: ectropion from laxity, intact cornea = lubricant and planned surgery.", "The tearing comes from the everted punctum, not a blocked duct.", "This is not an infection; an antibiotic changes nothing.", "Without keratopathy or ulcer nothing is pressing; tarsorrhaphy is not the treatment for ectropion."]
 },
 "H-020": {
  stem: "A 68-year-old woman: trichiasis and entropion of both upper lids, recurring after two epilations. On eversion: scarred conjunctiva, bands between lid and globe, shortened fornices. What mechanism and what approach?",
  options: ["Canthal tendon laxity: lateral tarsal strip", "Orbicularis spasm: botulinum toxin alone", "Contracted posterior lamella: look for pemphigoid", "Meibomian gland dysfunction: compresses and doxycycline"],
  explain: "Bilateral entropion with bands and shortened fornices: cicatricial entropion, the contracted conjunctiva rolls the margin toward the eye. Look for a systemic disease (mucous membrane pemphigoid, Stevens-Johnson) before operating.",
  deep: "**Mechanism:** the posterior lamella (tarsus and conjunctiva) contracts and rolls the margin toward the globe. **Causes:** mucous membrane pemphigoid, Stevens-Johnson, trachoma, burns, long-term drops. **What to do:** ophthalmology this week; conjunctival biopsy if pemphigoid is suspected; operating without controlling the inflammation worsens the scarring.",
  why: ["Laxity causes involutional entropion of the lower lid, without bands.", "A spasm can unmask entropion but does not explain the bands.", "Correct: bands and shortened fornices = cicatricial entropion, look for a systemic cause.", "Meibomian gland dysfunction creates neither bands nor shortened fornices."]
 },
 "H-021": {
  stem: "A 41-year-old man: since this morning, the whole left side of the face is paralyzed, forehead included. The left eye does not close completely but rolls up; clear cornea, normal sensation. No other deficit. What do you do?",
  options: ["Valacyclovir alone for 7 days", "Oral prednisone; tears by day, ointment and closure at night", "Urgent brain MRI before any treatment", "Tarsorrhaphy today to protect the cornea"],
  explain: "Typical Bell palsy seen early: prednisone within 72 h and eye protection. No routine imaging; tarsorrhaphy is for persistent keratopathy.",
  deep: "**Treatment:** oral corticosteroid within 72 h (for example prednisone 50 mg daily for 10 days); an antiviral only as an add-on for severe or complete palsy. **The eye:** tears by day, ointment and a closed lid at night; fluorescein at every visit. **When to refer:** cornea staining despite treatment, numb, or absent Bell phenomenon: ophthalmology within 24 h.",
  why: ["An antiviral alone is not recommended for Bell palsy.", "Correct: prednisone within 72 h and corneal protection.", "Without atypical features, imaging is not routine and must not delay treatment.", "Clear cornea and Bell phenomenon present: lubrication is enough for now."]
 },
 "H-022": {
  stem: "A 74-year-old woman with atrial fibrillation: for 1 hour, her mouth has drooped on the right and the right cheek is slack. She closes her eyes well and wrinkles both sides of the forehead normally. What is the most likely diagnosis?",
  options: ["Right Bell palsy", "Right Ramsay Hunt syndrome", "Right paralytic ectropion", "Stroke with central facial palsy"],
  explain: "Spared forehead, sudden onset, atrial fibrillation: central facial palsy, stroke until proven otherwise. Emergency department immediately.",
  deep: "**The trap:** not every facial palsy is Bell palsy. **Why the forehead matters:** it receives input from both hemispheres; a central lesion spares it, a nerve lesion (Bell) paralyses it. **What to do:** stroke code, emergency department immediately.",
  why: ["Trap: Bell palsy also paralyses the forehead and eye closure.", "Ramsay Hunt affects the nerve itself (forehead included), with vesicles in the ear.", "Paralytic ectropion is a consequence of a nerve lesion, not a cause.", "Correct: spared forehead and sudden onset = central lesion, rule out stroke."]
 },
 "H-023": {
  stem: "A 58-year-old man, 2 weeks after removal of a right acoustic neuroma: complete right facial palsy, the eye does not roll up on closure, cornea numb to cotton, inferior staining despite tears. What do you do?",
  options: ["Ophthalmology within 24 h to cover the cornea", "Artificial tears four times daily, review in 3 months", "Antibiotic drops and a tight occlusive patch", "Wait for the nerve to recover before any procedure"],
  explain: "CN V and VII involved, absent Bell phenomenon, keratopathy despite tears: risk of ulcer from exposure and a numb cornea. Ophthalmology within 24 h to cover the cornea (protective ptosis, tarsorrhaphy).",
  deep: "**Why it is serious:** a numb cornea no longer triggers blinking or warning pain, and without the Bell phenomenon it stays uncovered. **What to do:** frequent ointment, closure at night; protective ptosis with botulinum toxin or tarsorrhaphy, then a gold weight if the palsy persists. **Remember:** the ulcer can perforate painlessly.",
  why: ["Correct: numb cornea, absent Bell phenomenon and keratopathy = cover the cornea quickly.", "Too little, too late: the keratopathy is already progressing despite tears.", "A poorly placed patch rubs; antibiotics do not protect against exposure.", "If the nerve recovers, it will take months; the cornea cannot wait."]
 },
 "H-024": {
  stem: "A 50-year-old woman: red, painful swelling at the left inner corner, swollen lid; normal vision and eye movements. Contrast CT (coronal and axial slices). Which structure is distended at the left inner corner (on the right of the images)?",
  options: ["The medial rectus, enlarged by myositis", "A subperiosteal abscess of the medial wall", "The lacrimal sac, distended by infection", "The globe, deformed by a rupture"],
  explain: "A round collection at the inner corner, in front of the septum, with lid infiltration: distended lacrimal sac, acute dacryocystitis with preseptal cellulitis. Antibiotic, ophthalmology within 24 h; IV if orbital signs.",
  deep: "**Reading:** the lacrimal sac sits in its fossa at the inner corner, in front of the septum: its distension stays preseptal. **What to do:** oral antibiotic active on staphylococci and streptococci, warm compresses; no probing in the acute phase; dacryocystorhinostomy once it has settled. **Watch for:** pain on eye movement, proptosis, vision (orbital cellulitis).",
  why: ["The medial rectus runs along the wall, behind the septum; it is not at the superficial inner corner.", "A subperiosteal abscess forms a lens along the medial wall, behind the septum.", "Correct: distended lacrimal sac at the inner corner = dacryocystitis with preseptal cellulitis.", "No trauma; the globe keeps its shape."]
 },
 "H-025": {
  stem: "A 77-year-old woman: a “chalazion” of the left upper lid curetted twice in a year, and redness of that eye that does not heal. The lid is everted in the photo. What do you do?",
  options: ["A third curettage and warm compresses", "Antibiotic-steroid drop for 2 weeks", "Triamcinolone injection into the lesion", "Full-thickness and conjunctival biopsy"],
  explain: "A yellowish nodule on the conjunctival surface, recurrence in the same place, a red eye that does not heal in an older person: sebaceous carcinoma until proven otherwise. Full-thickness biopsy and conjunctival biopsies.",
  deep: "**Reading:** on the everted upper lid, a yellowish tarsal nodule; the yellow comes from the lipid of the sebaceous tumor. **Why biopsy:** sebaceous carcinoma mimics chalazion and chronic conjunctivitis and spreads within the conjunctiva. **What to do:** ophthalmology; full-thickness biopsy and conjunctival mapping biopsies; look for Muir-Torre syndrome.",
  why: ["A third curettage without pathology delays the diagnosis.", "Drops mask the inflammation and delay the diagnosis.", "A corticosteroid can shrink a tumor for a while.", "Correct: recurrence in the same place and a yellowish nodule = biopsy to rule out sebaceous carcinoma."]
 },
 "H-026": {
  stem: "A 66-year-old man: a flat, firm, whitish, ill-defined plaque at the right medial canthus for 2 years, scar-like, without ulceration; a few lashes are missing. Biopsy shows morpheaform basal cell carcinoma. What treatment?",
  options: ["Mohs surgery, then oculoplastic reconstruction", "Excision 2 mm beyond the visible lesion, without margin control", "Imiquimod cream for 6 weeks", "Photographic monitoring every 6 months"],
  explain: "Morpheaform basal cell carcinoma of the medial canthus: it extends beyond what is visible and recurs often. Excision with control of every margin (Mohs), then reconstruction.",
  deep: "**Why Mohs:** every margin is examined during the procedure; it has the lowest recurrence rate, especially at the medial canthus and for ill-defined forms. **The danger:** at the medial canthus, the tumor follows deep planes toward the orbit and the tear ducts. **In Quebec:** Mohs mostly in dermatology, reconstruction by the oculoplastic surgeon.",
  why: ["Correct: ill-defined form at the medial canthus = controlled margins (Mohs).", "A fixed margin without control often leaves tumor behind in this infiltrative form.", "Imiquimod is less effective than excision and unsuitable for this form.", "A proven tumor is not monitored: it progresses toward the orbit."]
 },
 "H-027": {
  stem: "A 55-year-old woman with Graves disease: left vision 6/15 and dull colors for 10 days. Axial contrast CT. What does the left orbit show (on the right of the image)?",
  options: ["An apical tumor invading the optic nerve", "Enlarged recti, spared tendons, crowded apex", "A subperiosteal abscess of the medial wall", "A retrobulbar hematoma tenting the globe"],
  explain: "Enlarged bellies of the left medial and lateral recti, thin spared tendons, a crowded apex compressing the nerve: thyroid eye disease with compressive neuropathy. Ophthalmology immediately, IV methylprednisolone.",
  deep: "**Reading:** in thyroid eye disease the muscle belly enlarges and the tendon stays thin; in myositis the tendon is involved too. **Why the emergency:** at the apex, the enlarged muscles crush the optic nerve (red arrow). **What to do:** IV methylprednisolone 0.5 to 1 g daily for 3 days; orbital decompression if vision does not recover within 1 to 2 weeks.",
  why: ["No separate mass: the muscles themselves are enlarged.", "Correct: enlarged muscles, spared tendons, crowded apex = thyroid eye disease with compression.", "No collection along the wall and no infectious context.", "No trauma and no blood; the globe keeps its shape."]
 },
 "H-028": {
  stem: "A 66-year-old smoker with active Graves orbitopathy: the right eye barely protrudes (2 mm more than the left), but its vision has dropped from 6/6 to 6/12 in 3 weeks, with a right RAPD. What do you conclude?",
  options: ["Little proptosis: neuropathy unlikely, review in 3 months", "Probable cataract: regular ophthalmology follow-up", "Exposure dryness: tears and night gel are enough", "Compressive neuropathy: ophthalmology immediately"],
  explain: "Falling acuity and an RAPD in active orbitopathy: compressive optic neuropathy, even with little proptosis. A tight orbit decompresses poorly forwards and the apex is crushed.",
  deep: "**The trap:** believing that neuropathy follows proptosis. **The facts:** proptosis is not correlated with neuropathy; tight lids and a crowded apex raise the pressure on the nerve. **What to do:** ophthalmology immediately; colors, visual field; high-dose IV methylprednisolone, decompression if it fails.",
  why: ["Trap: neuropathy often occurs with little proptosis.", "A cataract does not cause an RAPD.", "Dryness does not cause an RAPD and does not explain this drop.", "Correct: falling acuity and an RAPD = compressive neuropathy, an emergency."]
 },
 "H-029": {
  stem: "A 47-year-old woman with poorly controlled diabetes, admitted in ketoacidosis: left orbital pain, swollen lid, ophthalmoplegia, vision 6/60. A black plaque covers the left nasal turbinate. Little fever. What is the priority?",
  options: ["Mucormycosis: amphotericin B and urgent debridement", "Preseptal cellulitis: oral cephalexin, review in 48 h", "Thyroid eye disease: IV steroids and glucose control", "Herpes zoster ophthalmicus: oral valacyclovir and lubricants"],
  explain: "Ketoacidosis, black nasal eschar, ophthalmoplegia and vision loss: rhino-orbital mucormycosis. Life-threatening emergency: liposomal amphotericin B, surgical debridement, biopsy, ENT and ophthalmology.",
  deep: "**The setting:** diabetic ketoacidosis, immunosuppression, deferoxamine. **The sign:** black eschar on the nasal or palatal mucosa; apex involvement (ophthalmoplegia, vision loss). **What to do:** emergency department immediately; liposomal amphotericin B, debridement of all necrotic tissue, sometimes exenteration; correct the ketoacidosis.",
  why: ["Correct: ketoacidosis, black eschar and apex involvement = mucormycosis, immediate treatment.", "Preseptal cellulitis causes neither ophthalmoplegia nor an eschar.", "Thyroid eye disease causes no eschar; steroids would worsen the infection.", "Shingles causes vesicles on the forehead, not a nasal eschar."]
 },
 "H-030": {
  stem: "Why does acute dacryocystitis usually cause preseptal rather than orbital cellulitis?",
  options: ["The nasolacrimal duct drains the pus into the nose", "The sac’s veins drain toward the cheek", "The lacrimal sac lies in front of the septum", "The lamina papyracea protects the lacrimal sac"],
  explain: "The lacrimal sac sits in its fossa in front of the orbital septum: the infection is preseptal at first. It can, however, cross the septum and become orbital.",
  deep: "**Anatomy:** the sac lies in the lacrimal fossa, between the anterior and posterior lacrimal crests, in front of the septum. **Consequence:** dacryocystitis swells below the canthal tendon and infiltrates the lid. **Watch for:** pain on eye movement, proptosis or falling vision: the infection has reached the orbit, IV and CT.",
  why: ["The duct is precisely what is blocked in dacryocystitis: it drains nothing.", "Venous drainage does not explain where the cellulitis sits.", "Correct: sac in front of the septum = cellulitis that is preseptal at first.", "The lamina papyracea separates the orbit from the ethmoid, not the sac from the orbit."]
 },
 "H-031": {
  stem: "A 70-year-old woman: left lid low for 2 years, equal and reactive pupils, normal eye movements. The authors drew marks from the corneal light reflex to the upper lid margin. Which measurement do they quantify, and what does it show?",
  options: ["Levator function, normal here", "Lid crease height, too low here", "Palpebral fissure, widened here", "MRD1, clearly reduced here"],
  explain: "MRD1 runs from the corneal light reflex to the upper lid margin; it is normally about 4 to 5 mm. Here the lid comes down over the upper iris: reduced MRD1, ptosis.",
  deep: "**The two numbers of ptosis:** MRD1 (lid position) and levator function (lid excursion from downgaze to upgaze, brow held). **Here:** equal pupils and normal eye movements, so neither CN III nor Horner; aponeurotic ptosis is likely if levator function is good.",
  why: ["Levator function is an excursion, from downgaze to upgaze.", "The crease is measured from the lid margin to the skin fold.", "The fissure runs from one lid margin to the other; here it is narrowed.", "Correct: from the corneal reflex to the upper lid margin = MRD1, reduced here."]
 },
 "H-032": {
  stem: "A 39-year-old man: right neck pain since a cervical manipulation 2 days ago. The right lid is slightly low (1 to 2 mm) and the right pupil smaller, especially in the dark. Normal eye movements. What do you do?",
  options: ["CT or MR angiography of the head and neck immediately", "Ice test and acetylcholine receptor antibodies", "Elective Müller muscle surgery", "Anti-inflammatory and review in 2 weeks"],
  explain: "Mild ptosis, miosis more marked in the dark and neck pain after a manipulation: painful Horner, carotid dissection until proven otherwise. Vascular imaging immediately.",
  deep: "**Mechanism:** the sympathetic pathway runs along the carotid; a dissection interrupts it: Müller muscle loses its tone (1 to 2 mm of ptosis) and the pupil dilates poorly (anisocoria larger in the dark). **The risk:** stroke. **What to do:** emergency department immediately, CT or MR angiography of the head and neck (Neuro-ophthalmology module).",
  why: ["Correct: painful Horner = rule out carotid dissection immediately.", "Myasthenia does not affect the pupil.", "Operating on the lid would miss a dissection.", "Waiting exposes the patient to a stroke."]
 },
 "H-033": {
  stem: "A 29-year-old woman: a large right upper-lid chalazion for 2 months; vision in that eye is blurred for near and distance. Why is vision reduced?",
  options: ["The inflammation reaches the optic nerve", "The lump presses on the cornea: astigmatism", "The oily secretion clouds the tear film permanently", "The chalazion blocks tear drainage"],
  explain: "A large upper-lid chalazion presses on the cornea and distorts it: astigmatism. Vision returns when the lump goes (heat, incision or triamcinolone).",
  deep: "**Mechanism:** a mass effect on the cornea, which becomes steeper along one axis. **In children:** this astigmatism can cause amblyopia; treat earlier. **What to do:** warm compresses; incision and curettage or triamcinolone if it persists.",
  why: ["A chalazion stays within the tarsus; it does not reach the optic nerve.", "Correct: mass effect on the cornea = astigmatism.", "The tear film may be unstable, but that does not explain a lasting drop in vision.", "Tears drain through the puncta at the inner corner."]
 },
 "H-034": {
  stem: "A doctor removes a small nodular eyelid lesion that looked benign on examination. What should be done with the specimen?",
  options: ["Discard it: it looked benign", "Send it to pathology, like every excised lesion", "Send it only if it bled", "Send it only if the patient is over 70"],
  explain: "In a Montreal series of 1,935 eyelid tumors, 2.32% of cases had been taken for benign in clinic although histology was malignant. Every excised lesion goes to pathology.",
  deep: "**The figure:** appearances deceive, even experienced clinicians; only histology decides. **What to do:** send every specimen to pathology; with a malignancy sign (lost lashes, ulcer, pearly edge, distorted margin, recurrence), biopsy up front.",
  why: ["Some lesions taken for benign in clinic prove malignant: never discard the specimen.", "Correct: only histology confirms benignity.", "Bleeding is not a criterion: a malignant lesion may never bleed.", "Age excludes nothing: a malignant lesion can occur at any adult age."]
 },
 "H-035": {
  stem: "A 70-year-old farmer: a painless lower-lid nodule that has been growing for a year. What does the photo show and what do you do?",
  options: ["Chalazion: warm compresses, then review", "Stye: topical antibiotic", "Pearly nodule with telangiectasias: biopsy, probable basal cell carcinoma", "Benign cyst: photograph it and do nothing"],
  explain: "A translucent, pearly nodule crossed by fine vessels on the lower lid margin, growing in a farmer: basal cell carcinoma until proven otherwise. Biopsy, then excision with controlled margins.",
  deep: "**Reading:** a pearly edge and telangiectasias are the signs of nodular basal cell carcinoma; also look for lost lashes and an ulcer. **Why not a chalazion:** it is firm, within the tarsus, and shrinks with heat. **What to do:** biopsy, then Mohs surgery or margin control, then reconstruction.",
  why: ["A chalazion is a firm nodule of the tarsus without fine surface vessels; it shrinks with heat.", "A stye is a red, painful pustule centered on a lash, evolving over days.", "Correct: pearly edge + telangiectasias + slow growth = biopsy.", "A growing lesion is never presumed benign: histology decides."]
 },
 "H-036": {
  stem: "A 45-year-old woman: a small, flat brown lesion on the lower lid margin, stable for 10 years; the lashes pass through it and the lid margin is intact. What do you do?",
  options: ["Urgent biopsy", "Photograph it and review if it changes", "Mohs surgery straight away", "Cryotherapy of the lesion"],
  explain: "A stable pigmented lesion, lashes preserved, lid margin intact: none of the five malignancy signs. Probable nevus: photograph, review, biopsy if size, color or edge change.",
  deep: "**Why observe:** intact lashes, no ulcer, no pearly edge, no distortion of the margin; stability over 10 years reassures. **Trap:** “benign” does not excuse follow-up: any change leads to biopsy. **Excised specimen:** always to pathology.",
  why: ["With no malignancy sign and no change, an urgent biopsy adds nothing.", "Correct: probable nevus, reference photo and follow-up.", "Mohs surgery treats a proven cancer, not a stable lesion without signs.", "Destroying a pigmented lesion without histology can mask a melanoma."]
 }
});

G.OPH_EN.bonus = Object.assign(G.OPH_EN.bonus || {}, {
 H: [
  { title: "Xanthelasma", en: "Xanthelasma", clue: "Soft, flat yellow plaques at the inner corners of the eyelids, on both sides.", action: "Check lipids; excision or laser for cosmetic reasons only." },
  { title: "Dermatochalasis", en: "Dermatochalasis", clue: "Excess upper-lid skin hanging over the lashes; lid margin in place, normal MRD1.", action: "Blepharoplasty if the skin cuts off the upper field; otherwise, cosmetic surgery." },
  { title: "Floppy eyelid syndrome", en: "Floppy eyelid syndrome", clue: "Obese man, upper lids that evert on their own, chronic papillary conjunctivitis, worse on the side he sleeps on.", action: "Look for sleep apnea (sleep study); night shield, lubricant, lid tightening if that fails." },
  { title: "Rhino-orbital mucormycosis", en: "Rhino-orbital mucormycosis", clue: "Diabetic in ketoacidosis or immunosuppressed: black eschar in the nose or on the palate, ophthalmoplegia, vision loss.", action: "Emergency department immediately: liposomal amphotericin B, surgical debridement, biopsy." },
  { title: "Benign essential blepharospasm", en: "Benign essential blepharospasm", clue: "Involuntary, forceful closure of both eyelids, worse with light and stress, after age 50.", action: "Botulinum toxin injections every 3 to 4 months; treat any dryness or irritation that drives it." }
 ]
});
