// English overlay for module F (neuro-ophthalmology): fiches, high-yield layer, photos, quiz.
// Same keys as the French sources (data/fiches-neuro.js, data/hy-neuro.js, data/ext-neuro.js, data/quiz-f.js); arrays replace the French ones.
var G = (typeof window !== 'undefined') ? window : globalThis;
G.OPH_EN = G.OPH_EN || {};

G.OPH_EN.fiches = Object.assign(G.OPH_EN.fiches || {}, {
"n-oedeme-papillaire": {
 sources: [
  "Friedman DI, Liu GT, Digre KB. Revised diagnostic criteria for the pseudotumor cerebri syndrome in adults and children. Neurology 2013;81:1159-65",
  "NORDIC IIH Study Group (IIHTT). Acetazolamide in idiopathic intracranial hypertension and mild visual loss. JAMA 2014;311:1641-51",
  "Mollan SP et al. Idiopathic intracranial hypertension: consensus guidelines on management. J Neurol Neurosurg Psychiatry 2018;89:1088-100",
  "EyeWiki: Papilledema; Idiopathic Intracranial Hypertension. StatPearls: Papilledema"
 ],
 title: "Papilledema and raised intracranial pressure",
 oneLiner: "Two swollen discs: raised intracranial pressure until proven otherwise; blood pressure, then brain imaging the same day.",
 definition: "Raised intracranial pressure swells both optic discs. A mass or cerebral venous sinus thrombosis must be ruled out the same day.",
 anatomy: { text: "The optic nerve is bathed in cerebrospinal fluid (CSF): its sheath extends the meninges to the back of the globe. When CSF pressure rises, it compresses the nerve and blocks transport along the axons at the lamina cribrosa: the disc swells. Strictly speaking, papilledema is this swelling caused by raised intracranial pressure." },
 causal: {
  title: "From CSF pressure to a swollen disc",
  steps: [
   { label: "Raised intracranial pressure", detail: "Mass, cerebral venous sinus thrombosis, hydrocephalus, meningitis; otherwise idiopathic intracranial hypertension (IIH).", kind: "cause" },
   { label: "Nerve sheath under pressure", detail: "Pressurized CSF distends the optic nerve sheath up to the globe.", kind: "mecanisme" },
   { label: "Axonal transport blocked", detail: "At the lamina cribrosa, flow along the axons stops: the fibers swell.", kind: "mecanisme" },
   { label: "Both discs swollen", detail: "Blurred margins, vessels veiled at the margin, flame hemorrhages; acuity stays normal for a long time.", kind: "signe" },
   { label: "Optic atrophy", detail: "Untreated, the axons die: the field constricts, then central vision drops.", kind: "complication" }
  ],
  levers: [
   { at: 0, label: "Imaging the same day", detail: "MRI with venography (otherwise CT with venography), before any lumbar puncture: mass, thrombosis, hydrocephalus." },
   { at: 1, label: "Lumbar puncture next", detail: "Opening pressure in the lateral decubitus position and CSF analysis, only after imaging." },
   { at: 4, label: "Protect the nerve", detail: "IIH: weight loss and acetazolamide; rapid visual loss: urgent surgery." }
  ]
 },
 risk: [
  "IIH: woman of childbearing age, obesity or recent weight gain",
  "Drugs: tetracyclines (minocycline, doxycycline), isotretinoin and vitamin A, lithium, corticosteroid withdrawal",
  "Cerebral venous sinus thrombosis: pregnancy, postpartum, hormonal contraception, thrombophilia",
  "Brain tumor, hydrocephalus, meningitis"
 ],
 presentation: [
  "Headache, worse lying down or on waking, nausea",
  "Transient visual obscurations: vision blacks out for a few seconds on standing up or bending over",
  "Pulsatile tinnitus (a \"whooshing\" in the ear)",
  "Horizontal diplopia (sixth nerve palsy, abducens)",
  "Acuity often normal early on"
 ],
 exam: {
  signs: [
   { sign: "Both discs swollen, vessels veiled at the margin", why: "The most reliable sign of true swelling: swollen fibers hide the vessels crossing the margin." },
   { sign: "Flame hemorrhages, cotton-wool spots, engorged veins", why: "Active swelling; absent in the pseudo-swelling of drusen." },
   { sign: "Spontaneous venous pulsation", why: "If present, raised pressure is unlikely; absent in 10 to 20% of normal people." },
   { sign: "Enlarged blind spot on the visual field", why: "The first defect; then peripheral constriction, often inferonasal." },
   { sign: "Limited abduction (sixth nerve palsy)", why: "A false localizing sign: it reflects the pressure, not the site of the cause." }
  ],
  tests: [
   { test: "Blood pressure", when: "Immediately, with two swollen discs", read: "180/120 mm Hg or more: hypertensive emergency, not raised intracranial pressure." },
   { test: "Brain MRI with venography (otherwise CT with venography)", when: "The same day, in the emergency department", read: "Mass, hydrocephalus, thrombosis; IIH: empty sella, distended sheaths, narrowed transverse sinuses." },
   { test: "Lumbar puncture", when: "After imaging, if it showed no mass", read: "Opening pressure of at least 25 cm of water in adults (28 in children) with normal CSF: IIH." },
   { test: "Automated visual field, OCT of the disc", when: "At diagnosis, then at every visit", read: "They measure severity and guide treatment; acuity drops too late to serve as an alarm." },
   { test: "B-scan, autofluorescence, OCT", when: "If pseudo-swelling (drusen) is possible", read: "Calcified drusen: highly echogenic, still visible at low gain." }
  ]
 },
 ddx: [
  { dx: "Optic disc drusen (pseudo-papilledema)", clue: "Lumpy disc, sharp vessels, no hemorrhage; confirmed on B-scan or autofluorescence." },
  { dx: "Anterior ischemic optic neuropathy", clue: "One eye, sudden visual loss, RAPD: see the NAION topic." },
  { dx: "Optic neuritis with a swollen disc", clue: "One eye, pain on eye movement, RAPD, washed-out colors." },
  { dx: "Malignant hypertensive retinopathy", clue: "Very high blood pressure, exudates, cotton-wool spots: hypertensive emergency." },
  { dx: "Small crowded disc (hyperopia)", clue: "Stable congenital appearance, sharp vessels, no sign of active swelling." }
 ],
 redFlags: [
  "Two swollen discs: blood pressure, then brain imaging immediately",
  "Headache with vomiting, fever or a neurological deficit: emergency, immediately",
  "Vision or visual field dropping: risk of blindness, neuro-ophthalmology immediately"
 ],
 cat: {
  vignette: "Woman, 28, BMI 36: morning headaches for a month, vision blacking out on standing. Both discs swollen.",
  algo: [
   { q: "Vessels veiled at the disc margins?", yes: "", yesGo: 1, no: "Possible pseudo-swelling: confirm drusen (B-scan)." },
   { q: "Blood pressure 180/120 mm Hg or more?", yes: { t: "Hypertensive emergency: emergency department immediately.", urgent: true }, no: { t: "Brain imaging the same day, before any puncture.", urgent: true }, noGo: 2 },
   { q: "Mass, thrombosis or hydrocephalus?", yes: { t: "Treat the cause: neurosurgery or anticoagulation.", urgent: true }, no: "Lumbar puncture: opening pressure, CSF.", noGo: 3 },
   { q: "Pressure ≥ 25 cm of water, normal CSF?", yes: "IIH: weight loss, acetazolamide.", yesGo: 4, no: "Look for another cause: neuro-ophthalmology." },
   { q: "Vision or field dropping fast?", yes: { t: "Fulminant form: urgent surgery.", urgent: true }, no: "Close follow-up: visual field and OCT." }
  ],
  phases: [
   { phase: "medical", items: ["IIH: weight loss of 5 to 10%; acetazolamide 500 mg twice daily, increased as tolerated (up to 4 g/day in the IIHTT trial)", "Stop the culprit drug (tetracycline, isotretinoin, vitamin A)", "Cerebral venous sinus thrombosis: anticoagulation, with neurology"] },
   { phase: "chirurgie", items: ["Rapid visual loss or loss despite treatment: CSF shunt, optic nerve sheath fenestration or venous sinus stenting"] },
   { phase: "suivi", items: ["Visual field and OCT at every visit; acuity drops late", "Pregnancy: acetazolamide is discussed with obstetrics; weight loss is deferred"] }
  ],
  local: "In Quebec, the optometrist or physician who sees two swollen discs sends the patient to a hospital emergency department the same day, for imaging. Neuro-ophthalmology is mostly found in university centers."
 },
 treatments: [
  { name: "Weight loss", how: "Loss of 5 to 10% of body weight: supervised program, sometimes bariatric surgery.", why: "IIH with excess weight: acts on the cause.", pros: "Can lead to remission.", cons: "Slow: on its own, it does not protect threatened vision.", cx: "Relapse if the weight comes back." },
  { name: "Acetazolamide", how: "Carbonic anhydrase inhibitor: less CSF is produced. 500 mg twice daily to start, increased as tolerated.", why: "IIH with visual involvement.", pros: "With weight loss, improves the visual field (IIHTT trial).", cons: "Tingling, fatigue, metallic taste of fizzy drinks.", cx: "Kidney stones, metabolic acidosis.", pitfall: "Never replaces imaging: it treats proven IIH." },
  { name: "Surgery: shunt, fenestration, venous stent", how: "CSF shunt, optic nerve sheath fenestration or stenting of a narrowed transverse sinus.", why: "Rapid visual loss (fulminant form) or loss that progresses despite treatment.", pros: "Protects vision quickly.", cons: "Specialized-center procedures.", cx: "Shunt blockage or infection; stent thrombosis." }
 ],
 pearls: [
  { q: "Acuity 6/6 (20/20) and two swollen discs: do you reassure?", a: "No. In raised intracranial pressure, acuity stays normal until late; loss starts in the periphery (enlarged blind spot, inferonasal field). The visual field and OCT measure severity." },
  { q: "Why imaging before the lumbar puncture?", a: "Removing CSF when there is a mass or obstructive hydrocephalus can cause brain herniation. Imaging also looks for cerebral venous sinus thrombosis, which is treated with anticoagulation." },
  { q: "Horizontal diplopia with raised pressure: is the lesion in the brainstem?", a: "Not necessarily. The sixth nerve has a long course and is stretched when pressure rises: a false localizing sign that resolves when the pressure falls." }
 ],
 mnemonic: { title: "Two swollen discs: \"BP, scan, tap\"", text: "**BP** first (malignant hypertension), **scan** the same day (mass, thrombosis), **tap** (lumbar puncture) only afterwards." },
 treatment: {
  first: [
   "**You**: blood pressure, acuity, confrontation fields, eye movements; ask about headache, obscurations, pulsatile tinnitus. Imaging the same day, never a lumbar puncture first.",
   "**Neurology and ophthalmology**: lumbar puncture after imaging; IIH: weight loss, acetazolamide, visual field follow-up."
  ],
  refer: "Refer to the emergency department: immediately, for brain imaging that looks for a mass or thrombosis before any lumbar puncture; neuro-ophthalmology then follows the vision.",
  pitfall: [
   "**Lumbar puncture before imaging**: risk of herniation if there is a mass.",
   "**Normal acuity** taken as a good sign: the visual field drops first, silently."
  ],
  qc: ["The optometrist or physician sends the patient to the emergency department the same day, not to an outpatient clinic."]
 }
},
"n-noia": {
 sources: [
  "Hellmich B et al. 2018 update of the EULAR recommendations for the management of large vessel vasculitis. Ann Rheum Dis 2020;79:19-30",
  "Ischemic Optic Neuropathy Decompression Trial Research Group. JAMA 1995;273:625-32",
  "Stone JH et al. Trial of tocilizumab in giant-cell arteritis (GiACTA). N Engl J Med 2017;377:317-28",
  "EyeWiki: Arteritic and Non-Arteritic Anterior Ischemic Optic Neuropathy. StatPearls: Giant Cell Arteritis"
 ],
 title: "Anterior ischemic optic neuropathy (AION)",
 oneLiner: "Sudden painless visual loss with a swollen disc: from age 50, ESR, CRP and platelets, then corticosteroids the same day if arteritis is suspected.",
 definition: "An infarct of the optic nerve head swells the disc and cuts off vision in one eye. From age 50, giant cell arteritis is the cause to rule out first.",
 anatomy: { text: "The optic nerve head is supplied by the short posterior ciliary arteries, branches of the ophthalmic artery, not by the central retinal artery. A small crowded disc with no cup (the \"disc at risk\") packs the fibers into a narrow canal: ischemic swelling compresses itself there. In giant cell arteritis (GCA), inflammation blocks these ciliary arteries." },
 causal: {
  title: "From a crowded disc to an eye that no longer sees",
  steps: [
   { label: "Small crowded disc", detail: "Fibers packed into a narrow canal: the substrate of the non-arteritic form.", kind: "cause" },
   { label: "Perfusion drops", detail: "Nocturnal hypotension, sleep apnea, diabetes; in GCA, ciliary arteries blocked by inflammation.", kind: "mecanisme" },
   { label: "Infarct, swollen disc", detail: "The nerve swells, often in one sector; the swelling compresses neighboring fibers.", kind: "mecanisme" },
   { label: "Altitudinal field loss, RAPD", detail: "Half of the field lost, usually the lower half, often on waking; RAPD on the affected side.", kind: "signe" },
   { label: "GCA: the fellow eye at risk", detail: "Without corticosteroids, arteritis can reach the other eye within days.", kind: "complication" }
  ],
  levers: [
   { at: 4, label: "Corticosteroids the same day", detail: "Suspected GCA: ESR, CRP and platelets drawn, then corticosteroids without waiting for the biopsy." },
   { at: 1, label: "Vascular risk factors", detail: "Non-arteritic form: screen for sleep apnea, control diabetes and blood pressure." },
   { at: 2, label: "No proven treatment", detail: "Non-arteritic form: neither nerve surgery nor corticosteroids have been shown to restore vision." }
  ]
 },
 risk: [
  "GCA: age 50 or over (especially over 70), female sex, polymyalgia rheumatica",
  "Non-arteritic form: small crowded disc, hypertension, diabetes, sleep apnea",
  "Hypotension (nocturnal, surgery, blood loss); amiodarone, PDE5 inhibitors",
  "Semaglutide: very rare adverse effect recognized by the European Medicines Agency (2025)"
 ],
 presentation: [
  "Sudden, painless loss of vision in one eye, often on waking",
  "Half of the field lost, most often the lower half",
  "GCA: temporal headache, jaw pain when chewing, scalp tenderness, fever, weight loss, shoulder pain",
  "GCA: vision dimming for a few minutes (amaurosis fugax) or diplopia before the loss"
 ],
 exam: {
  signs: [
   { sign: "RAPD on the affected side", why: "Optic nerve involvement, confirmed at the bedside without instruments." },
   { sign: "Sectoral disc swelling, flame hemorrhage", why: "The usual look of the non-arteritic form: rather hyperemic swelling." },
   { sign: "Pale swollen disc, \"chalk-white\"", why: "Strongly suggests GCA: corticosteroids the same day." },
   { sign: "Fellow disc small, with no cup", why: "The substrate of the non-arteritic form; if it is missing after 50, think even more of GCA." },
   { sign: "Hard, tender, pulseless temporal artery", why: "GCA; a normal artery does not rule it out." }
  ],
  tests: [
   { test: "ESR, CRP, blood count (platelets)", when: "Immediately, from age 50", read: "Raised, or high platelets: GCA likely; a normal ESR does not exclude it." },
   { test: "Temporal artery biopsy (or ultrasound: halo sign)", when: "Within 2 weeks of starting corticosteroids", read: "Granulomatous arteritis; a negative biopsy does not rule out highly probable GCA." },
   { test: "Automated visual field", when: "At diagnosis, by the ophthalmologist", read: "Altitudinal or arcuate defect; the baseline for follow-up." },
   { test: "Orbital MRI with gadolinium", when: "Atypical picture: pain, young age, worsening after 2 weeks", read: "Looks for neuritis, compression or infiltration of the nerve." }
  ]
 },
 ddx: [
  { dx: "Optic neuritis", clue: "Younger, pain on eye movement, recovery over a few weeks." },
  { dx: "Central retinal artery occlusion", clue: "White retina, cherry-red spot; the same GCA emergency: see the CRAO topic." },
  { dx: "Papilledema (raised intracranial pressure)", clue: "Both discs swollen, acuity preserved: see the papilledema topic." },
  { dx: "Compressive optic neuropathy", clue: "Slow, progressive loss, disc often normal then pale: imaging." }
 ],
 redFlags: [
  "Age 50 or over: ESR, CRP, platelets immediately; corticosteroids as soon as GCA is suspected",
  "Pale swollen disc, headache, jaw pain: GCA until proven otherwise",
  "Sudden loss of vision in one eye: ophthalmologist immediately"
 ],
 cat: {
  vignette: "Woman, 76: vision in the right eye lost on waking; temporal headache and pain when chewing for 3 weeks.",
  algo: [
   { q: "Visual loss in one eye, swollen disc?", yes: "", yesGo: 1, no: "Normal disc: look for neuritis, CRAO or compression." },
   { q: "Age 50 or over?", yes: { t: "ESR, CRP, platelets immediately.", urgent: true }, yesGo: 2, no: "Younger: optic neuritis first; MRI." },
   { q: "GCA symptoms, pale disc or raised ESR/CRP?", yes: { t: "GCA: IV methylprednisolone, then prednisone; biopsy within 2 weeks.", urgent: true }, no: "Probable non-arteritic AION.", noGo: 3 },
   { q: "Apnea, diabetes or hypertension poorly controlled?", yes: "Treat with the family doctor; screen for sleep apnea.", no: "Follow-up: visual field, fellow eye." }
  ],
  phases: [
   { phase: "medical", items: ["Age 50 or over: ESR, CRP, platelets; GCA with visual loss: IV methylprednisolone 250–1000 mg/day for up to 3 days, then prednisone 40–60 mg/day (EULAR 2018)", "Non-arteritic form: no treatment has been shown to restore vision; screen for sleep apnea, control diabetes and blood pressure"] },
   { phase: "suivi", items: ["GCA: rheumatology; corticosteroids tapered over months, bone protection; tocilizumab to spare corticosteroids", "Non-arteritic form: about 4 patients in 10 regain at least 3 lines within 6 months; the fellow eye is affected in about 15% within 5 years"] }
  ],
  local: "In Quebec, ESR, CRP and a blood count are ordered in the emergency department the same day. Temporal artery biopsy is done by a surgical service, depending on the hospital; it never delays corticosteroids."
 },
 treatments: [
  { name: "High-dose corticosteroids (GCA)", how: "IV methylprednisolone 250–1000 mg/day for up to 3 days if vision is lost, then prednisone 40–60 mg/day, tapered over months.", why: "Suspected or proven GCA.", pros: "Protects the fellow eye.", cons: "Blood sugar, mood, sleep, infections.", cx: "Osteoporosis, diabetes, cataract, steroid-induced glaucoma.", pitfall: "Waiting for the biopsy before starting." },
  { name: "Tocilizumab (GCA)", how: "Weekly subcutaneous anti-IL-6, prescribed by rheumatology.", why: "GCA: spare corticosteroids, prevent relapses.", pros: "More sustained remissions, less corticosteroid (GiACTA trial).", cons: "Cost; masks CRP during follow-up.", cx: "Infections; bowel perforation, rare." },
  { name: "Vascular care (non-arteritic form)", how: "Screen for and treat sleep apnea; control diabetes and blood pressure, with the family doctor.", why: "Non-arteritic AION.", pros: "Reduces risk factors, perhaps for the fellow eye.", cons: "Does not restore lost vision.", cx: "Hypotension if blood pressure is lowered too far, especially in the evening." }
 ],
 pearls: [
  { q: "Why corticosteroids before the biopsy?", a: "Untreated, GCA can reach the fellow eye within days. The biopsy remains interpretable for several weeks after corticosteroids are started: it is done within 2 weeks." },
  { q: "Normal ESR at 78 with jaw pain when chewing: do you rule out GCA?", a: "No. A minority of patients with GCA have a normal ESR; CRP is more sensitive and the symptoms come first. Jaw claudication and a pale swollen disc: corticosteroids the same day." },
  { q: "Why look at the fellow disc?", a: "A small crowded disc with no cup is the substrate of the non-arteritic form. If it is missing in a patient over 50, GCA becomes even more likely." }
 ],
 mnemonic: { title: "AION after 50: \"Blood, steroids, biopsy\"", text: "**Blood** (ESR, CRP, platelets) the same day, **steroids** as soon as GCA is suspected, **biopsy** within 2 weeks: never the other way round." },
 treatment: {
  first: [
   "**You, now**: acuity, RAPD, GCA symptoms; from age 50, ESR, CRP, platelets the same day. Suspected GCA: corticosteroids without waiting.",
   "**Ophthalmologist and rheumatology**: GCA with visual loss: IV methylprednisolone first, then prednisone; temporal artery biopsy or ultrasound."
  ],
  refer: "Refer to ophthalmology: immediately, because from age 50 GCA must be treated before it reaches the fellow eye.",
  pitfall: [
   "**Corticosteroids delayed** until the biopsy when GCA is suspected: the fellow eye can be lost.",
   "**A normal ESR** taken as ruling it out: CRP, platelets and symptoms count just as much."
  ],
  qc: ["Temporal artery biopsy within 2 weeks of starting corticosteroids."]
 }
},
"n-paralysies": {
 sources: [
  "EyeWiki: Third Nerve Palsy; Fourth Nerve Palsy; Sixth Nerve Palsy",
  "Tamhankar MA et al. Isolated third, fourth, and sixth cranial nerve palsies from presumed microvascular versus other causes: a prospective study. Ophthalmology 2013;120:2264-9",
  "StatPearls: Oculomotor Nerve Palsy; Trochlear Nerve Palsy; Abducens Nerve Palsy",
  "Biousse V, Newman NJ. Neuro-Ophthalmology Illustrated, 3rd ed. Thieme 2019"
 ],
 title: "Third, fourth and sixth nerve palsies",
 oneLiner: "Ptosis and a dilated pupil with diplopia: aneurysm until proven otherwise, CT angiography the same day. Fourth: head tilt; sixth: look for raised pressure.",
 definition: "A palsy of a nerve to the eye muscles causes double vision. Third nerve palsy with a dilated pupil: aneurysm until proven otherwise.",
 compare: {
  title: "Primary gaze: normal or palsy?",
  normal: { caption: "Normal primary gaze" },
  patho: { caption: "Right eye to compare",
   reveal: [
    "Right upper lid drooping (ptosis): the levator is paralyzed.",
    "Right eye down and out: only the lateral rectus (sixth) and the superior oblique (fourth) still pull.",
    "Dilated right pupil: the third nerve is compressed; aneurysm until proven otherwise, CT angiography the same day."
   ] }
 },
 anatomy: { text: "The third nerve (oculomotor) drives four eye muscles, the lid levator and, through fibers running on its surface, pupil constriction. It passes close to the posterior communicating artery, where aneurysms arise. The fourth nerve (trochlear) drives the superior oblique, which depresses the eye when it is turned in. The sixth nerve (abducens) drives the lateral rectus, which turns the eye out; its long course along the skull base makes it sensitive to raised intracranial pressure." },
 causal: {
  title: "From nerve to diplopia",
  steps: [
   { label: "Pupil fibers on the surface", detail: "In the third nerve, the fibers that constrict the pupil run at the periphery of the nerve.", kind: "cause" },
   { label: "Aneurysm: dilated pupil", detail: "A posterior communicating artery aneurysm compresses the nerve from outside: the pupil dilates early.", kind: "mecanisme" },
   { label: "Diabetes: pupil spared", detail: "Small-vessel ischemia hits the core of the nerve and often spares the pupil; vascular imaging is still the rule.", kind: "mecanisme" },
   { label: "Fourth: higher eye, head tilt", detail: "Vertical diplopia, worse looking down and to the opposite side; the head tilts to the healthy side.", kind: "signe" },
   { label: "Sixth: no abduction, think pressure", detail: "Esotropia worse at distance and toward the affected side; a sixth nerve palsy can reflect raised pressure.", kind: "signe" }
  ],
  levers: [
   { at: 1, label: "CT angiography same day", detail: "Any recent third nerve palsy: CT or MR angiography the same day, immediately if the pupil is involved or there is headache; then neurosurgery or coiling." },
   { at: 2, label: "Vascular risk, MRI", detail: "Isolated fourth or sixth nerve palsy in a vascular patient: blood sugar, blood pressure, MRI; recovery expected within 3 months." },
   { at: 4, label: "Fundus for a sixth", detail: "Look for papilledema: a sixth nerve palsy can be the first sign of raised intracranial pressure." }
  ]
 },
 risk: [
  "Aneurysm: headache, smoking, hypertension, polycystic kidney disease, family history",
  "Microvascular disease: age 50 or over, diabetes, hypertension, dyslipidemia",
  "Head trauma, even minor: the fourth nerve is the most vulnerable",
  "Raised intracranial pressure, tumor, inflammation, infection; after 50, giant cell arteritis"
 ],
 presentation: [
  "Binocular diplopia: it goes away when one eye is covered",
  "Third: drooping lid, eye down and out, sometimes a dilated pupil and headache",
  "Fourth: vertical or oblique diplopia, worse when reading or going downstairs; head tilt",
  "Sixth: horizontal diplopia, worse at distance and toward the affected side"
 ],
 exam: {
  signs: [
   { sign: "Dilated, poorly reactive pupil on the side of the third nerve palsy", why: "Compression: aneurysm until proven otherwise, CT angiography immediately." },
   { sign: "Ptosis, eye down and out, limited adduction and elevation", why: "Any recent third nerve palsy, even with a normal pupil: vascular imaging the same day." },
   { sign: "Hypertropia increasing in opposite gaze and with head tilt to the same side", why: "Fourth nerve palsy (Parks-Bielschowsky three-step test)." },
   { sign: "Limited abduction, esotropia worse at distance", why: "Sixth nerve palsy; look at the fundus for papilledema." },
   { sign: "Several nerves involved, variable ptosis", why: "Cavernous sinus or orbital apex; variable ptosis: myasthenia gravis." }
  ],
  tests: [
   { test: "Brain CT angiography (or MR angiography)", when: "Any recent third nerve palsy: the same day; immediately if the pupil is involved or there is headache", read: "Posterior communicating artery aneurysm: emergency neurosurgery or coiling." },
   { test: "Brain MRI with gadolinium", when: "Palsy without a clear cause, young patient, several nerves, worsening", read: "Tumor, inflammation, demyelination, cavernous sinus disease." },
   { test: "Blood sugar, HbA1c, blood pressure; from age 50, ESR and CRP", when: "The same day", read: "Microvascular risk; GCA can also cause diplopia." },
   { test: "Fundus exam", when: "For every sixth nerve palsy", read: "Papilledema: raised intracranial pressure, imaging the same day." }
  ]
 },
 ddx: [
  { dx: "Myasthenia gravis", clue: "Ptosis and diplopia that vary during the day; the pupil is always normal." },
  { dx: "Thyroid eye disease", clue: "A thickened, stiff muscle (often the inferior rectus), lid retraction, proptosis." },
  { dx: "Old strabismus decompensating", clue: "Old photos with a head tilt (congenital fourth nerve palsy), large vertical fusional amplitude." },
  { dx: "Orbital floor fracture", clue: "Trauma, limited elevation, numb cheek: Emergencies module." },
  { dx: "Monocular diplopia", clue: "Persists when the other eye is covered: an optical cause (cataract, astigmatism, dry eye)." }
 ],
 redFlags: [
  "Any recent third nerve palsy: angiography the same day; immediately if dilated pupil or headache",
  "Several nerves involved, a neurological deficit or papilledema: imaging immediately",
  "Age 50 or over, headache or jaw pain: ESR, CRP, platelets (GCA)"
 ],
 cat: {
  vignette: "Woman, 52: severe headache since yesterday, right lid drooping, double vision. Right pupil dilated.",
  algo: [
   { q: "Diplopia gone with one eye covered?", yes: "", yesGo: 1, no: "Monocular diplopia: optical cause, routine exam." },
   { q: "Third nerve palsy: ptosis, eye out?", yes: "", yesGo: 2, no: "", noGo: 3 },
   { q: "Pupil involved or headache?", yes: { t: "Possible aneurysm: CT angiography immediately.", urgent: true }, no: { t: "CT or MR angiography the same day; if normal: microvascular follow-up.", urgent: true } },
   { q: "Several nerves, neurological deficit, papilledema?", yes: { t: "Brain imaging immediately.", urgent: true }, no: "", noGo: 4 },
   { q: "Age 50 or over, diabetes or hypertension?", yes: "Isolated fourth or sixth: ESR, CRP, MRI; recovery expected within 3 months.", no: "Younger, no risk factors: prompt brain MRI." }
  ],
  phases: [
   { phase: "medical", items: ["Aneurysm: coiling or clipping in neurosurgery, as an emergency", "Microvascular: blood sugar, blood pressure, lipids; aspirin according to cardiovascular risk", "Diplopia: cover one eye (patch, frosted lens) while waiting for recovery"] },
   { phase: "chirurgie", items: ["Diplopia stable for 6 months: prisms, botulinum toxin or strabismus surgery"] },
   { phase: "suivi", items: ["Review progress; no recovery at 3 months, a new sign or worsening: MRI"] }
  ],
  local: "In Quebec, CT angiography is available in the emergency department of most hospitals; vascular neurosurgery is concentrated in tertiary centers, often after transfer."
 },
 treatments: [
  { name: "Aneurysm treatment", how: "Endovascular coiling or surgical clipping.", why: "Third nerve palsy from a posterior communicating artery aneurysm.", pros: "Prevents rupture; the third nerve often partly recovers.", cons: "Neurosurgical center, often after transfer.", cx: "Stroke, rupture during the procedure." },
  { name: "Microvascular care", how: "Control blood sugar, blood pressure and lipids; cover one eye for diplopia; review progress.", why: "Isolated palsy in a vascular patient, imaging showing no other cause.", pros: "Spontaneous recovery, usually within 3 months.", cons: "Bothersome diplopia for weeks.", cx: "No recovery at 3 months: look for another cause." },
  { name: "Prisms, botulinum toxin, surgery", how: "Prisms on the glasses; toxin into the opposing muscle; muscle surgery once the deviation has been stable for 6 months.", why: "Persistent diplopia.", pros: "Restores single vision in primary gaze.", cons: "The field of single vision remains limited.", cx: "Overcorrection, residual diplopia." }
 ],
 pearls: [
  { q: "Why does the pupil matter in a third nerve palsy?", a: "The fibers that constrict the pupil run on the surface of the nerve. An aneurysm compressing from outside hits them early; diabetic ischemia hits the core and often spares them. But a normal pupil is not enough: any recent third nerve palsy needs vascular imaging the same day." },
  { q: "Right hypertropia increasing on left gaze and right head tilt: which nerve?", a: "The right fourth nerve (right superior oblique). The patient tilts the head to the left, the healthy side, to keep single vision." },
  { q: "Sixth nerve palsy in a young woman with headaches: first exam?", a: "The fundus. Papilledema points to raised intracranial pressure; the sixth nerve palsy is then a false localizing sign. Imaging the same day." }
 ],
 mnemonic: { title: "Diplopia: \"Pupil, Pose, Papilla\"", text: "**Pupil** dilated: aneurysm; head **pose**: fourth; **papilla** with a sixth: raised pressure." },
 treatment: {
  first: [
   "**You**: cover one eye (binocular diplopia?), pupils, lids, eye movements, fundus; from age 50, ESR and CRP. Any recent third nerve palsy: CT angiography the same day, immediately if the pupil is involved.",
   "**Emergency, neurology, ophthalmology**: CT angiography or MRI depending on the picture; patch or prism for the diplopia."
  ],
  refer: "Refer to the emergency department: immediately for a third nerve palsy with pupil involvement, headache or several nerves; any other recent third nerve palsy, the same day. Isolated fourth or sixth palsy in a vascular patient: ophthalmology within 24 h.",
  pitfall: [
   "**A normal pupil** taken as a guarantee: a pupil-sparing third nerve palsy, especially a partial one, can hide an aneurysm.",
   "**Sixth nerve palsy** without a fundus exam: the papilledema of raised pressure goes unnoticed."
  ],
  qc: ["Vascular neurosurgery is in tertiary centers: call before transferring."]
 }
},
"n-nevrite": {
 sources: [
  "Beck RW et al. A randomized, controlled trial of corticosteroids in the treatment of acute optic neuritis (ONTT). N Engl J Med 1992;326:581-8",
  "Optic Neuritis Study Group. Multiple sclerosis risk after optic neuritis: final ONTT follow-up. Arch Neurol 2008;65:727-32",
  "Petzold A et al. Diagnosis and classification of optic neuritis. Lancet Neurol 2022;21:1120-34",
  "EyeWiki: Optic Neuritis. StatPearls: Optic Neuritis"
 ],
 title: "Optic neuritis",
 oneLiner: "Vision dropping in one eye over a few days, pain on eye movement, RAPD and washed-out red: MRI, then look for the signs of an atypical form.",
 definition: "Inflammation of the optic nerve lowers vision in one eye over a few days, with pain on eye movement. It can reveal multiple sclerosis.",
 compare: {
  title: "Light swung from the left eye to the right eye",
  normal: { caption: "Normal response" },
  patho: { caption: "Response to compare",
   reveal: [
    "The light reaches the right eye and both pupils dilate instead of staying small.",
    "This is a right RAPD: the right optic nerve carries less light.",
    "Both pupils stay equal: the pathway that constricts them (the third nerve) is intact."
   ] }
 },
 anatomy: { text: "The optic nerve carries about 1.2 million axons, wrapped in myelin behind the lamina cribrosa. In optic neuritis, inflammation demyelinates the nerve: conduction slows, then blocks. Most often the lesion lies behind the eye (retrobulbar) and the disc looks normal. The macular fibers, numerous and thin, suffer most: central vision and colors. The RAPD is explained in the Pupils capsule of module A." },
 causal: {
  title: "From inflammation to an eye that sees gray",
  steps: [
   { label: "Inflamed myelin", detail: "Lymphocytes against the myelin of the nerve: multiple sclerosis (MS), sometimes anti-MOG or anti-aquaporin-4 antibodies (NMO).", kind: "cause" },
   { label: "Sheath pulled: pain", detail: "The swollen nerve pulls on its sheath, attached to the eye muscles: pain on eye movement.", kind: "mecanisme" },
   { label: "Conduction blocked", detail: "Demyelinated fibers conduct poorly: blurred vision, dull colors, especially red.", kind: "mecanisme" },
   { label: "RAPD, central scotoma", detail: "Less light signal from this eye: RAPD; the disc is normal in 2 cases out of 3.", kind: "signe" },
   { label: "Recovery, then possible MS", detail: "Vision recovers over a few weeks; MRI lesions predict MS.", kind: "complication" }
  ],
  levers: [
   { at: 0, label: "MRI with gadolinium", detail: "Brain and orbits: confirms neuritis and looks for MS lesions; anti-AQP4 and anti-MOG antibodies if atypical." },
   { at: 2, label: "IV methylprednisolone", detail: "1 g/day for 3 days, then oral prednisone: faster recovery, same final vision (ONTT)." },
   { at: 4, label: "Disease-modifying therapy", detail: "Neurology: early MS treatment reduces relapses when the MRI shows lesions." }
  ]
 },
 risk: [
  "Woman aged 18 to 45",
  "Known MS, or a past neurological episode (numbness, weakness, vertigo, double vision)",
  "Atypical forms: child (anti-MOG), Asian or African ancestry (NMO more frequent), recent infection or vaccine"
 ],
 presentation: [
  "Vision dropping in one eye over a few hours to a few days",
  "Pain behind the eye, worse on eye movement (about 9 patients in 10)",
  "Dull colors, especially red",
  "Vision dropping with heat or exercise (Uhthoff phenomenon)"
 ],
 exam: {
  signs: [
   { sign: "RAPD on the affected side", why: "Objective sign of nerve involvement; if it is missing, doubt (unless both eyes are affected)." },
   { sign: "Washed-out red (red desaturation)", why: "A red object looks paler to the affected eye: a simple bedside test." },
   { sign: "Central or centrocecal scotoma", why: "The macular fibers are the most affected." },
   { sign: "Normal disc (2 cases out of 3) or mildly swollen", why: "Retrobulbar most often; marked swelling with hemorrhages or exudates is atypical." }
  ],
  tests: [
   { test: "MRI of the brain and orbits with gadolinium", when: "Promptly, within the following days", read: "Enhancing nerve; white matter lesions: high MS risk." },
   { test: "Visual field, color vision, OCT", when: "At diagnosis and during follow-up", read: "Central scotoma; OCT later shows fiber thinning." },
   { test: "Anti-aquaporin-4 and anti-MOG antibodies", when: "Atypical, bilateral or severe form", read: "Positive: NMO or MOG antibody disease; treatment differs from MS." },
   { test: "ESR, CRP from age 50; syphilis, sarcoidosis depending on context", when: "Atypical picture", read: "Looks for arteritis or another inflammatory cause." }
  ]
 },
 ddx: [
  { dx: "AION", clue: "Over 50, painless, on waking, sectoral swelling, altitudinal defect: see the AION topic." },
  { dx: "Compressive optic neuropathy", clue: "Slow, progressive, painless loss: MRI." },
  { dx: "Leber hereditary optic neuropathy", clue: "Young man: painless loss in one eye, then the other within weeks." },
  { dx: "Macular disease", clue: "No clear RAPD; an abnormality on fundus exam or macular OCT." },
  { dx: "Toxic or nutritional optic neuropathy", clue: "Both eyes, slowly: alcohol and tobacco, B12 deficiency, ethambutol, methanol." }
 ],
 redFlags: [
  "Both eyes, severe loss or no pain: atypical form, work-up immediately",
  "Vision not recovering, or relapse when corticosteroids stop: look for NMO or anti-MOG",
  "Age 50 or over: think AION and arteritis (ESR, CRP)"
 ],
 cat: {
  vignette: "Woman, 27: blurred right eye for 3 days, pain when moving the eye, dull colors. Right RAPD.",
  algo: [
   { q: "Pain on movement, RAPD, washed-out red?", yes: "", yesGo: 1, no: "Another cause: retina, AION, compression; ophthalmology." },
   { q: "Both eyes, severe loss or painless?", yes: { t: "Atypical form: MRI and antibodies immediately.", urgent: true }, no: "", noGo: 2 },
   { q: "Age 50 or over?", yes: "Think AION and arteritis: ESR, CRP.", no: "Typical neuritis: prompt MRI.", noGo: 3 },
   { q: "Severe loss or fast recovery wanted?", yes: "IV methylprednisolone for 3 days, then oral prednisone.", yesGo: 4, no: "Observation: vision often recovers on its own.", noGo: 4 },
   { q: "White matter lesions on MRI?", yes: "High MS risk: neurology, disease-modifying therapy.", no: "Lower risk: follow the recovery." }
  ],
  phases: [
   { phase: "medical", items: ["IV methylprednisolone 1 g/day for 3 days, then prednisone 1 mg/kg/day for 11 days (ONTT): faster recovery, same vision at 1 year", "Never oral prednisone alone at 1 mg/kg: more recurrences in the ONTT", "NMO or anti-MOG: early IV corticosteroids; plasma exchange if vision does not recover"] },
   { phase: "suivi", items: ["Neurology: MRI and MS disease-modifying therapy if there are lesions", "Review after 3 to 4 weeks: vision should be recovering, otherwise reconsider the diagnosis"] }
  ],
  local: "In Quebec, a prompt MRI often goes through the emergency department or neurology; MS clinics are in university centers."
 },
 treatments: [
  { name: "IV methylprednisolone, then oral prednisone", how: "1 g/day IV for 3 days, then prednisone 1 mg/kg/day for 11 days, tapered over 4 days (ONTT).", why: "Severe loss, only seeing eye, atypical form, need to recover fast.", pros: "Faster recovery.", cons: "No better final vision.", cx: "Insomnia, mood, blood sugar, heartburn.", pitfall: "Oral prednisone alone at 1 mg/kg: more recurrences." },
  { name: "Observation", how: "No treatment; review after 3 to 4 weeks.", why: "Typical neuritis, moderate loss.", pros: "Avoids corticosteroids; vision usually recovers on its own.", cons: "Slower recovery.", cx: "An atypical form is missed if the patient is not reviewed." },
  { name: "MS disease-modifying therapy", how: "Immunomodulator chosen by neurology (interferon beta, glatiramer or another).", why: "MRI lesions suggestive of MS.", pros: "Fewer relapses; conversion to MS delayed (CHAMPS trial).", cons: "Injections or blood monitoring.", cx: "Depending on the drug: flu-like symptoms, liver injury, infections." }
 ],
 pearls: [
  { q: "Normal disc and vision loss in one eye in a young woman: do you reassure?", a: "No. In 2 neuritis cases out of 3, the inflammation lies behind the eye: the disc looks normal. The RAPD and washed-out red make the diagnosis at the bedside." },
  { q: "Why avoid oral prednisone alone at 1 mg/kg?", a: "In the ONTT, this regimen did not speed recovery and increased recurrences. Give either IV methylprednisolone followed by prednisone, or nothing." },
  { q: "Which signs suggest NMO or MOG antibody disease?", a: "Both eyes, very severe loss, marked disc swelling, no recovery after 3 weeks or a relapse when corticosteroids stop. Test anti-aquaporin-4 and anti-MOG antibodies." }
 ],
 mnemonic: { title: "Typical neuritis: \"Young, Pain, RAPD\"", text: "**Young** woman, **pain** on eye movement, **RAPD** and washed-out red: MRI; atypical sign: antibodies." },
 treatment: {
  first: [
   "**You**: acuity, RAPD, a red object compared between the eyes, confrontation fields, fundus. Both eyes, severe loss or no pain: emergency, immediately.",
   "**Ophthalmology and neurology**: MRI with gadolinium; IV methylprednisolone if the loss is severe; MS work-up."
  ],
  refer: "Refer to ophthalmology: within 24 h, to confirm and start the MRI; immediately if both eyes are affected, the loss is severe or a sign is atypical.",
  pitfall: [
   "**Oral prednisone alone at 1 mg/kg**: more recurrences in the ONTT.",
   "**A normal disc** taken for a normal exam: neuritis is often retrobulbar."
  ],
  qc: ["A prompt MRI often goes through the emergency department or neurology; MS clinics are in university centers."]
 }
},
"n-horner": {
 sources: [
  "EyeWiki: Horner Syndrome; Anisocoria. StatPearls: Horner Syndrome",
  "Biousse V et al. Ophthalmologic manifestations of internal carotid artery dissection. Am J Ophthalmol 1998;126:565-77",
  "AAO, Basic and Clinical Science Course, section 5: Neuro-Ophthalmology, “The Patient With Pupillary Abnormalities”"
 ],
 title: "Horner syndrome and anisocoria",
 oneLiner: "Larger difference in the dark: the small pupil is the sick one (Horner); in the light, the large one. Painful Horner: carotid dissection.",
 definition: "Damage to the sympathetic pathway makes one pupil small and the lid droop. Acute and painful: carotid dissection until proven otherwise.",
 compare: {
  title: "Both pupils in the dark",
  normal: { caption: "Equal pupils in the dark" },
  patho: { caption: "Pupils to compare",
   reveal: [
    "Smaller left pupil: in the dark, it dilates poorly.",
    "Left upper lid slightly lower (1 to 2 mm).",
    "Abnormal small pupil and mild ptosis: left Horner; neck pain or headache = dissection, imaging immediately."
   ] }
 },
 anatomy: { text: "The sympathetic pathway to the eye has three neurons: from the hypothalamus to the cervicothoracic spinal cord, then from the cord to the superior cervical ganglion via the lung apex, then along the internal carotid artery to the orbit. It dilates the pupil and slightly lifts the lid (Müller muscle). A lesion anywhere along this long course causes Horner syndrome: brainstem stroke, lung apex tumor, carotid dissection." },
 causal: {
  title: "From a cut pathway to a small pupil",
  steps: [
   { label: "Three neurons", detail: "Hypothalamus, spinal cord and lung apex, then internal carotid up to the eye.", kind: "cause" },
   { label: "Dissected carotid", detail: "A hematoma in the wall compresses the sympathetic fibers around it.", kind: "mecanisme" },
   { label: "Miosis, clearer in the dark", detail: "The dilator no longer works: the pupil dilates poorly and late in the dark.", kind: "signe" },
   { label: "Ptosis of 1 to 2 mm", detail: "The Müller muscle no longer lifts the lid; the lower lid may rise slightly.", kind: "signe" },
   { label: "Dissection: stroke risk", detail: "The clot in the wall can travel to the brain in the following days.", kind: "complication" }
  ],
  levers: [
   { at: 1, label: "CT or MR angiography", detail: "Head and neck, immediately if Horner syndrome is acute or painful: dissection, stroke, mass." },
   { at: 2, label: "Apraclonidine if in doubt", detail: "The hypersensitive Horner pupil dilates: the difference reverses. Never delays imaging." },
   { at: 4, label: "Antithrombotic", detail: "Dissection: antiplatelet or anticoagulant, chosen with the stroke team." }
  ]
 },
 risk: [
  "Carotid dissection: neck trauma or manipulation, strain, violent coughing",
  "Lung apex tumor (Pancoast): smoker, shoulder pain",
  "Brainstem stroke (Wallenberg syndrome)",
  "Neck or chest surgery or catheter; in a child, neuroblastoma"
 ],
 presentation: [
  "Slightly drooping lid and smaller pupil on one side, often noticed by others",
  "Dissection: neck or face pain or headache on the same side, sometimes pulsatile tinnitus",
  "Stroke signs: weakness, speech disturbance, vertigo",
  "Less sweating on one side of the face, depending on the level of the lesion"
 ],
 exam: {
  signs: [
   { sign: "Pupil difference larger in the dark", why: "The small pupil dilates poorly: it is the abnormal one." },
   { sign: "Dilation lag of the small pupil", why: "With the lights off, the difference is larger at 5 seconds than at 15 seconds: the sick pupil dilates slowly." },
   { sign: "Ptosis of 1 to 2 mm, same side", why: "Müller muscle; marked ptosis points rather to a third nerve palsy." },
   { sign: "Light reflex preserved, no RAPD", why: "The pathway that constricts the pupil and the optic nerve are intact." }
  ],
  tests: [
   { test: "CT or MR angiography of the head and neck", when: "Immediately if Horner syndrome is acute, painful or with neurological signs", read: "Carotid dissection, stroke, neck mass." },
   { test: "Apraclonidine 0.5% or 1% in both eyes", when: "If the diagnosis of Horner syndrome is in doubt; avoid in infants", read: "After 30 to 60 min, the small pupil dilates: reversed difference = Horner." },
   { test: "Imaging of the whole pathway: brain, neck, lung apex", when: "Painless, recent or unexplained Horner syndrome", read: "Lung apex tumor, brainstem or spinal cord lesion." }
  ]
 },
 ddx: [
  { dx: "Physiological anisocoria", clue: "Difference of 1 mm or less, the same in light and dark, no ptosis." },
  { dx: "Third nerve palsy", clue: "Large pupil, difference larger in the light, with ptosis and diplopia: see the palsies topic." },
  { dx: "Adie tonic pupil", clue: "Large pupil reacting poorly to light, better to near; often a young woman." },
  { dx: "Drug-induced mydriasis", clue: "Large fixed pupil: drops, scopolamine patch, inhaler; pilocarpine 1% does not constrict it." },
  { dx: "Drug-induced miosis or synechiae", clue: "Pilocarpine, opioids; iris stuck to the lens after uveitis." }
 ],
 redFlags: [
  "Horner syndrome with neck or face pain or headache: dissection, imaging immediately",
  "Weakness, speech disturbance or vertigo: stroke, emergency immediately",
  "Large pupil with ptosis or diplopia: third nerve palsy, possible aneurysm"
 ],
 cat: {
  vignette: "Man, 44: left neck pain for 2 days, left lid drooping, small left pupil.",
  algo: [
   { q: "Difference larger in the dark?", yes: "The small pupil is abnormal: probable Horner.", yesGo: 1, no: "", noGo: 2 },
   { q: "Recent, painful or neurological signs?", yes: { t: "Dissection or stroke: CT angiography immediately.", urgent: true }, no: "Old and painless: imaging of the whole pathway, this week." },
   { q: "Difference larger in the light?", yes: "", yesGo: 3, no: "Equal difference, no ptosis: physiological anisocoria." },
   { q: "Ptosis or diplopia?", yes: { t: "Third nerve: CT angiography immediately (aneurysm).", urgent: true }, no: "Adie or drops: dilute pilocarpine, ophthalmology." }
  ],
  phases: [
   { phase: "medical", items: ["Dissection: antiplatelet or anticoagulant, with the stroke team", "Lung apex tumor: work-up and treatment in thoracic oncology"] },
   { phase: "suivi", items: ["Miosis and ptosis often persist without bother; bothersome ptosis: eyelid surgery (Oculoplastics module)"] }
  ],
  local: "In Quebec, head and neck CT angiography is done in the emergency department; a dissection is followed by the stroke team (vascular neurology)."
 },
 treatments: [
  { name: "Treating the dissection", how: "Antiplatelet or anticoagulant for a few months, chosen by the stroke team.", why: "Carotid dissection.", pros: "Reduces the stroke risk.", cons: "Bleeding risk.", cx: "Hemorrhage, especially on an anticoagulant." },
  { name: "Treating the cause", how: "Lung apex tumor: oncology; brainstem stroke: neurology; neck lesion: surgery.", why: "Horner syndrome from another cause.", pros: "Treats what threatens life.", cons: "The Horner syndrome often persists.", cx: "Depends on the cause." },
  { name: "Ptosis surgery", how: "Shorten the Müller muscle or the levator aponeurosis, once the cause is stable.", why: "Bothersome ptosis.", pros: "Symmetrical lids.", cons: "Does not change the pupil.", cx: "Asymmetry, under- or overcorrection." }
 ],
 pearls: [
  { q: "Pupil difference larger in the dark: which pupil is abnormal?", a: "The small one. In the dark, both pupils should dilate; the one that stays small has lost its sympathetic supply: Horner syndrome, or physiological anisocoria if the difference is minimal, with no ptosis or dilation lag." },
  { q: "Why is a painful Horner syndrome an emergency?", a: "An internal carotid dissection compresses the sympathetic fibers around it. The clot can travel to the brain: CT or MR angiography immediately, then antithrombotic treatment." },
  { q: "Large fixed pupil, no ptosis or diplopia, after a motion-sickness patch: what do you suspect?", a: "Scopolamine mydriasis (the patch touched, then the eye rubbed). Pilocarpine 1% does not constrict it, whereas it constricts the pupil of a third nerve palsy. With no ptosis or diplopia, it is not a third nerve palsy." }
 ],
 mnemonic: { title: "Anisocoria: \"Dark, small; light, large\"", text: "**Dark**: the **small** one is sick (Horner). **Light**: the **large** one (third nerve, Adie, drops)." },
 treatment: {
  first: [
   "**You**: compare the pupils in the light and in the dark, lids, eye movements; ask about neck pain, headache, stroke signs. Painful Horner: emergency, immediately.",
   "**Emergency, neurology, ophthalmology**: CT or MR angiography of the head and neck; apraclonidine if in doubt, without delaying imaging."
  ],
  refer: "Refer to the emergency department: immediately if Horner syndrome is acute, painful or with neurological signs, because a dissection threatens a stroke. Old, painless Horner: this week to ophthalmology, for imaging of the whole pathway.",
  pitfall: [
   "**An apraclonidine test** that delays imaging of a painful Horner: it can be falsely negative early on.",
   "**The large pupil** judged abnormal when the difference is larger in the dark: the small one is affected."
  ],
  qc: ["Head and neck CT angiography in the emergency department; a dissection is followed by the stroke team."]
 }
},
"n-champ-visuel": {
 sources: [
  "StatPearls: Neuroanatomy, Visual Pathway; Visual Field Defects",
  "EyeWiki: Visual Field Defects; Homonymous Hemianopia; Pituitary Apoplexy",
  "AAO, Basic and Clinical Science Course, section 5: Neuro-Ophthalmology, “The Patient With Visual Field Loss”"
 ],
 title: "Visual field defects: localizing the lesion",
 oneLiner: "One eye: nerve; both temporal fields: chiasm; same half in both eyes: behind the chiasm. Homonymous and sudden: stroke.",
 definition: "The visual field defect tells where the lesion is. One eye: the nerve; both temporal fields: the chiasm; the same half in both eyes: the brain.",
 compare: {
  title: "Visual fields of both eyes",
  normal: { caption: "Normal fields" },
  patho: { caption: "Fields to compare",
   reveal: [
    "Each eye has lost its temporal half: on the left for the left eye, on the right for the right eye.",
    "Both temporal fields: the lesion is at the chiasm, where the nasal fibers cross.",
    "Pituitary adenoma until proven otherwise: MRI of the sella turcica."
   ] }
 },
 anatomy: { text: "The fibers from the nasal retina of each eye cross at the chiasm; those from the temporal retina stay on the same side. Behind the chiasm, each optic tract, each optic radiation and each occipital cortex therefore carries the opposite half of the field of both eyes. Fibers from the inferior retina run through the temporal lobe (Meyer's loop), those from the superior retina through the parietal lobe." },
 causal: {
  title: "From lesion to defect",
  steps: [
   { label: "Nasal fibers cross", detail: "At the chiasm, the nasal fibers cross: each hemisphere sees the opposite half of the world.", kind: "cause" },
   { label: "Optic nerve: one eye", detail: "In front of the chiasm, the lesion affects only one eye: central scotoma or blindness, RAPD.", kind: "lesion" },
   { label: "Chiasm: both temporal fields", detail: "Pituitary adenoma: bitemporal hemianopia, starting above.", kind: "lesion" },
   { label: "Behind: same half", detail: "Tract, radiations or cortex: homonymous hemianopia on the side opposite the lesion.", kind: "lesion" },
   { label: "Occipital: macula spared", detail: "Posterior cerebral artery stroke: identical defects in both eyes, center often spared.", kind: "signe" }
  ],
  levers: [
   { at: 2, label: "MRI of the sella", detail: "Bitemporal hemianopia: MRI and hormone work-up; sudden headache (apoplexy): emergency." },
   { at: 3, label: "Stroke work-up", detail: "Sudden homonymous hemianopia: stroke center emergency, like any stroke." },
   { at: 4, label: "Driving and rehabilitation", detail: "Complete hemianopia: the SAAQ standard is usually not met; scanning, prisms." }
  ]
 },
 risk: [
  "Stroke: age, hypertension, atrial fibrillation, diabetes, smoking",
  "Pituitary adenoma: headaches, hormone problems (galactorrhea, amenorrhea, acromegaly)",
  "Tumor, trauma or surgery of the temporal lobe (epilepsy): Meyer's loop"
 ],
 presentation: [
  "Bumps into things on one side, knocks over objects on one side",
  "Reads poorly: loses the beginning or the end of lines",
  "Often barely aware of the defect, especially if parietal",
  "Sudden headache with visual loss or diplopia: pituitary apoplexy"
 ],
 exam: {
  signs: [
   { sign: "Defect in one eye only", why: "Lesion in front of the chiasm: optic nerve (RAPD) or retina (visible on fundus exam)." },
   { sign: "Both temporal fields missing", why: "Chiasm: pituitary adenoma until proven otherwise." },
   { sign: "Same half of the field in both eyes, stopping at the vertical meridian", why: "Behind the chiasm, on the opposite side; glaucoma respects the horizontal meridian instead." },
   { sign: "Superior or inferior quadrant in both eyes", why: "Superior: temporal lobe (Meyer's loop); inferior: parietal lobe." }
  ],
  tests: [
   { test: "Confrontation fields, one eye at a time", when: "For any patient who sees poorly, reads poorly or bumps into things", read: "Quickly picks up a bitemporal or homonymous defect." },
   { test: "Automated visual field (Humphrey)", when: "To confirm and follow up", read: "Stops at the vertical meridian: neurological; identical defects: a more posterior lesion." },
   { test: "Brain MRI (CT if acute stroke)", when: "Immediately if sudden; otherwise this week", read: "Stroke, tumor, pituitary adenoma." }
  ]
 },
 ddx: [
  { dx: "Glaucoma", clue: "Arcuate defect respecting the horizontal meridian; cupped disc." },
  { dx: "Retinal disease", clue: "One-eye defect matching a fundus lesion (detachment, occlusion)." },
  { dx: "Hemineglect", clue: "Right parietal lesion: the patient ignores the left even without a field defect." },
  { dx: "Functional loss", clue: "Tunnel field that does not widen with distance; otherwise normal exam." }
 ],
 redFlags: [
  "Sudden homonymous hemianopia: stroke, emergency immediately",
  "Sudden headache with visual loss or diplopia: pituitary apoplexy, emergency immediately",
  "Bitemporal hemianopia: MRI of the sella turcica this week"
 ],
 cat: {
  vignette: "Man, 71, atrial fibrillation: since this morning, bumps into things on the right. Confrontation: right half missing in both eyes.",
  algo: [
   { q: "Defect in one eye only?", yes: "Optic nerve or retina: RAPD, fundus; AION and neuritis topics.", no: "", noGo: 1 },
   { q: "Both temporal fields?", yes: "", yesGo: 2, no: "", noGo: 3 },
   { q: "Sudden headache or vision dropping?", yes: { t: "Pituitary apoplexy: emergency immediately.", urgent: true }, no: "Chiasm: MRI of the sella this week." },
   { q: "Same half of the field in both eyes?", yes: "", yesGo: 4, no: "Another pattern: glaucoma, retina; full visual field." },
   { q: "Sudden onset?", yes: { t: "Stroke: stroke center immediately.", urgent: true }, no: "Possible tumor: MRI this week." }
  ],
  phases: [
   { phase: "medical", items: ["Stroke: thrombolysis or thrombectomy depending on timing, then secondary prevention with the stroke team", "Pituitary adenoma: endocrinology (prolactinoma: cabergoline); neurosurgery if the chiasm is compressed"] },
   { phase: "suivi", items: ["Visual field to follow recovery", "Driving: check the SAAQ standard; visual rehabilitation (scanning, prisms)"] }
  ],
  local: "In Quebec, a complete homonymous hemianopia usually does not meet the SAAQ driving standards: the physician tells the patient."
 },
 treatments: [
  { name: "Stroke treatment", how: "Thrombolysis or thrombectomy if the patient arrives early; then antithrombotic, statin and blood pressure control, with the stroke team.", why: "Homonymous hemianopia from a stroke.", pros: "Limits the infarct and prevents recurrence.", cons: "Short time windows.", cx: "Hemorrhage." },
  { name: "Pituitary adenoma treatment", how: "Prolactinoma: cabergoline; other compressive adenomas: transsphenoidal surgery.", why: "Chiasmal compression.", pros: "The field often recovers after decompression.", cons: "Long-term endocrine follow-up.", cx: "Pituitary insufficiency, CSF leak, diabetes insipidus." },
  { name: "Visual rehabilitation", how: "Learn to scan toward the blind side; prisms; reading aids.", why: "Persistent hemianopia.", pros: "Helps with getting around and reading.", cons: "Does not restore the lost field.", cx: "Double vision with some prisms." }
 ],
 pearls: [
  { q: "Why does a pituitary adenoma take away both temporal fields?", a: "It pushes the chiasm from below, where the nasal fibers cross. These fibers see the temporal fields: both temporal fields go dark, starting above." },
  { q: "How do you tell a neurological field defect from glaucoma?", a: "A neurological defect stops sharply at the vertical meridian; a glaucomatous one stops at the horizontal meridian (nasal step, arcuate defect)." },
  { q: "Right homonymous hemianopia, macula spared, identical defects in both eyes: where is the lesion?", a: "In the left occipital cortex, often from a posterior cerebral artery stroke. The occipital pole, with a dual blood supply, keeps central vision." }
 ],
 mnemonic: { title: "Where is the lesion? \"One eye, two temples, two halves\"", text: "**One eye**: nerve. **Two temporal fields**: chiasm. **Two matching halves**: behind the chiasm, opposite side." },
 treatment: {
  first: [
   "**You**: confrontation fields one eye at a time, acuity, RAPD, fundus. Sudden defect: emergency immediately, like a stroke.",
   "**Neurology and ophthalmology**: MRI; automated visual field; adenoma: endocrinology and neurosurgery."
  ],
  refer: "Refer to the emergency department: immediately if the defect is sudden (stroke) or comes with a sudden headache (apoplexy). Old bitemporal or homonymous defect: this week, for the MRI.",
  pitfall: [
   "**Hemianopia** blamed on known glaucoma: a defect stopping at the vertical meridian is neurological.",
   "**Fields tested with both eyes open**: this hides a one-eye defect; test one eye at a time."
  ],
  qc: ["Binocular field under 30 continuous degrees on each side of the vertical meridian: essentially incompatible with driving (SAAQ regulation); tell the patient."]
 }
},
"n-amaurose": {
 sources: [
  "Heart & Stroke Foundation, Canadian Stroke Best Practice Recommendations, Secondary Prevention of Stroke, 7th ed. (2020): TIA triage and assessment",
  "AAO EyeNet: Retinal TIAs, a medical emergency (Biousse, Subramanian, Trobe)",
  "Hellmich B et al. 2018 update of the EULAR recommendations for the management of large vessel vasculitis. Ann Rheum Dis 2020;79:19-30"
 ],
 title: "Amaurosis fugax: transient monocular vision loss",
 oneLiner: "One eye goes dark for a few minutes, then recovers: a retinal TIA. Within 48 h: emergency; from age 50: ESR, CRP.",
 definition: "Vision in one eye goes dark for a few minutes, like a curtain, then comes back. A small embolus has blocked a retinal artery: it is a TIA, with the same stroke risk.",
 anatomy: { text: "The retina is supplied by the central retinal artery, a branch of the ophthalmic artery, itself the first branch of the internal carotid. An embolus from a carotid plaque or the heart can lodge there for a few minutes and then break up: vision returns. The eye and the brain share the same carotid: a retinal TIA sometimes heralds a stroke." },
 causal: {
  title: "From a carotid plaque to an eye that goes dark",
  steps: [
   { label: "Upstream plaque or clot", detail: "Internal carotid atheroma, atrial fibrillation, a heart valve; more rarely dissection or arteritis.", kind: "cause" },
   { label: "Embolus in a retinal artery", detail: "A fragment of cholesterol, platelets or fibrin lodges in the central artery or a branch.", kind: "mecanisme" },
   { label: "A black curtain for minutes", detail: "Vision in one eye veiled or black, often like a curtain, painless; a few minutes, rarely more than an hour.", kind: "signe" },
   { label: "Hollenhorst plaque", detail: "Sometimes a shiny yellow embolus remains visible at an arterial bifurcation on fundoscopy.", kind: "signe" },
   { label: "Stroke in the following days", detail: "The risk is highest in the first days: a brain stroke, or a permanent central retinal artery occlusion.", kind: "complication" }
  ],
  levers: [
   { at: 4, label: "Emergency if within 48 h", detail: "Like a TIA: emergency at a stroke center, brain and vessel imaging (CT angiography of head and neck), ECG, blood tests." },
   { at: 0, label: "Secondary prevention", detail: "Antiplatelet, statin, BP; anticoagulant for atrial fibrillation; carotid surgery for a symptomatic 50 to 99% stenosis." },
   { at: 2, label: "From age 50: ESR, CRP", detail: "Giant cell arteritis also causes transient loss: corticosteroids without delay if it is suspected." }
  ]
 },
 risk: [
  "Age 50 or over, hypertension, diabetes, smoking, dyslipidemia",
  "Known carotid stenosis, carotid bruit",
  "Atrial fibrillation, heart valve disease, recent myocardial infarction",
  "Headache, jaw claudication, shoulder pain (GCA)",
  "Neck pain after strain or trauma (dissection)"
 ],
 presentation: [
  "One eye goes dark, like a curtain or a veil, for a few minutes, without pain",
  "Vision back to normal on arrival: the exam is often normal",
  "Sometimes weakness, numbness or a speech disturbance: an associated brain TIA",
  "Losses of a few seconds on standing up: think rather of papilledema"
 ],
 exam: {
  signs: [
   { sign: "One eye only, checked with the other covered", why: "Both eyes, same half of the field: brain (occipital), not the retina." },
   { sign: "Hollenhorst plaque on fundoscopy", why: "A shiny yellow embolus at a bifurcation: probable carotid source; its absence rules nothing out." },
   { sign: "White retina, cherry-red spot", why: "The loss was not transient: CRAO, same stroke pathway." },
   { sign: "Carotid bruit, irregular pulse, BP", why: "Carotid stenosis, atrial fibrillation, hypertension." },
   { sign: "Hard, tender temporal artery", why: "Over 50: rule out GCA the same day." }
  ],
  tests: [
   { test: "CT angiography of head and neck (otherwise MR angiography or carotid ultrasound)", when: "The same day; in the emergency department if within 48 h", read: "A 50 to 99% stenosis of the carotid on the same side: prompt vascular surgery." },
   { test: "ECG, then rhythm monitoring", when: "The same day", read: "Atrial fibrillation: anticoagulation." },
   { test: "ESR, CRP, complete blood count (platelets)", when: "From age 50, the same day", read: "Raised: probable GCA, corticosteroids without waiting for the biopsy." },
   { test: "Diffusion-weighted brain MRI", when: "As the stroke team decides", read: "A silent brain infarct in some patients: higher risk." }
  ]
 },
 ddx: [
  { dx: "Obscurations of papilledema", clue: "A few seconds, often in both eyes, on standing up; swollen discs." },
  { dx: "Migraine aura", clue: "Shimmering zigzags spreading over 20 to 30 minutes, on the same side of the field of both eyes, then a headache." },
  { dx: "Occipital TIA", clue: "Same half of the field in both eyes: brain, same emergency." },
  { dx: "Tear film blur", clue: "Blur that clears on blinking, no black curtain." },
  { dx: "Central retinal artery occlusion that lasts", clue: "Vision does not come back: CRAO topic, same stroke pathway." }
 ],
 redFlags: [
  "Transient loss in one eye within the last 48 hours: emergency immediately, like a TIA",
  "Associated weakness, numbness or speech disturbance: stroke code",
  "Age 50 or over with headache or jaw claudication: ESR, CRP, corticosteroids without delay"
 ],
 cat: {
  vignette: "A 67-year-old smoker: last night, a black curtain over the left eye for 5 minutes, then normal vision. Normal exam this morning.",
  algo: [
   { q: "One eye only, the other covered?", yes: "", yesGo: 1, no: { t: "Both eyes, same half: occipital TIA, stroke emergency.", urgent: true } },
   { q: "A few seconds on standing, swollen discs?", yes: { t: "Papilledema: brain imaging the same day.", urgent: true }, no: "", noGo: 2 },
   { q: "Episode within the last 48 hours?", yes: { t: "Stroke center emergency immediately.", urgent: true }, yesGo: 3, no: { t: "Stroke prevention clinic as soon as possible.", urgent: true }, noGo: 3 },
   { q: "Age 50 or over with signs of arteritis?", yes: { t: "ESR, CRP, platelets; corticosteroids without delay.", urgent: true }, no: "Full stroke work-up; dilated fundus exam by the ophthalmologist." }
  ],
  phases: [
   { phase: "medical", items: ["Within 48 h: emergency at a stroke center (CT angiography of head and neck, ECG, blood tests); later: stroke prevention clinic as soon as possible", "Antiplatelet, statin, BP, diabetes, smoking cessation; anticoagulant for atrial fibrillation", "Suspected GCA: high-dose corticosteroids without delay (AION topic)"] },
   { phase: "chirurgie", items: ["Symptomatic 50 to 99% carotid stenosis: endarterectomy or stenting, without delay, as vascular surgery decides"] },
   { phase: "suivi", items: ["Ophthalmologist: dilated fundus exam (embolus, ischemia); any new episode: emergency"] }
  ],
  local: "In Quebec, amaurosis fugax within 48 h goes to the emergency department of a designated stroke center; beyond that, the secondary stroke prevention clinic sees the patient as a priority. The ophthalmologist examines the fundus without delaying this work-up."
 },
 treatments: [
  { name: "Stroke pathway work-up and prevention", how: "CT angiography of head and neck, ECG and monitoring, blood tests; antiplatelet, statin, BP, diabetes, smoking.", why: "Any amaurosis fugax that looks embolic.", pros: "Lowers the stroke risk over the following days and weeks.", cons: "Hospital work-up if within 48 h.", cx: "Bleeding on antithrombotics." },
  { name: "Anticoagulation", how: "An oral anticoagulant chosen with the stroke team.", why: "Atrial fibrillation or another cardiac source.", pros: "Prevents emboli from the heart.", cons: "Monitoring, interactions.", cx: "Hemorrhage." },
  { name: "Carotid revascularization", how: "Carotid endarterectomy or stenting.", why: "Symptomatic 50 to 99% stenosis on the same side.", pros: "Lowers the stroke risk, especially when done early.", cons: "Surgical risk; useless if the stenosis is mild.", cx: "Peri-procedural stroke, injury to neck nerves." },
  { name: "Corticosteroids (GCA)", how: "IV methylprednisolone 250 to 1000 mg/day for up to 3 days to be considered, then prednisone 40 to 60 mg/day, without waiting for the biopsy.", why: "Transient loss with signs of arteritis after 50.", pros: "Protects both eyes.", cons: "Side effects of long treatment.", cx: "Diabetes, osteoporosis, infections." }
 ],
 pearls: [
  { q: "Vision is back and the exam is normal: can you reassure and review in clinic?", a: "No. Amaurosis fugax is a retinal TIA: more than half of the strokes that follow a TIA occur within 48 to 72 h. Within 48 h: emergency at a stroke center immediately." },
  { q: "How do you tell amaurosis fugax from a migraine aura?", a: "Amaurosis affects one eye only, like a curtain or a black veil, without shimmering, over a few minutes. An aura makes bright zigzags spreading over 20 to 30 minutes, on the same side of the field of both eyes." },
  { q: "What do you look for on fundoscopy?", a: "A Hollenhorst plaque: a shiny yellow embolus at an arterial bifurcation, often cholesterol from the carotid. Its absence rules nothing out: the stroke work-up is still needed." }
 ],
 treatment: {
  first: [
   "**You**: one eye or both, duration, neurological symptoms; acuity, fields, fundus, BP, pulse, carotid bruit; from age 50, ESR, CRP, platelets.",
   "**Emergency and stroke team**: CT angiography of head and neck, ECG, secondary prevention; the ophthalmologist does the dilated fundus exam."
  ],
  refer: "Refer to the emergency department: immediately if the episode was within 48 h, like a TIA; older, stroke prevention clinic as soon as possible; corticosteroids without delay if GCA is possible.",
  pitfall: [
   "**Reassuring** because vision is back: the stroke risk is highest in the first days.",
   "**Sending to an outpatient eye clinic** instead of the stroke pathway: the carotid and cardiac work-up is delayed."
  ],
  qc: ["Within 48 h: emergency department of a designated stroke center.", "Older: secondary stroke prevention clinic, as a priority."]
 }
}
});

G.OPH_EN.hy = Object.assign(G.OPH_EN.hy || {}, {
 "n-oedeme-papillaire": {
  essentials: [
   "**Two swollen discs**: raised intracranial pressure until proven otherwise.",
   "**Blood pressure** first, then **imaging the same day**, with venography.",
   "**Lumbar puncture after** imaging, never before: risk of herniation.",
   "**Acuity stays normal** for a long time: follow the **visual field** and OCT.",
   "IIH: **weight loss** and **acetazolamide**; rapid visual loss: surgery."
  ],
  cloze: [
   "Vision blacking out for a few seconds on standing: [[transient visual obscurations|visual obscurations|obscurations]].",
   "[[Sixth|6th|abducens|VI]] nerve palsy in raised intracranial pressure: a false localizing sign.",
   "IIH: opening pressure of at least [[25]] cm of water in adults.",
   "Pseudo-papilledema from optic disc drusen: confirmed on [[B-scan|ultrasound|B-scan ultrasound]].",
   "First-line drug for IIH: [[acetazolamide]]."
  ],
  triage: [
   { s: "Woman, 30: headaches for 3 weeks, two swollen discs, acuity 6/6.", u: "urgent", why: "Papilledema: blood pressure, then brain imaging the same day, before any lumbar puncture." },
   { s: "Man, 25, no symptoms: lumpy discs, sharp vessels, bright drusen on B-scan.", u: "routine", why: "Confirmed pseudo-swelling: regular visual field follow-up." },
   { s: "Known IIH on acetazolamide: the visual field constricts over 2 weeks.", u: "urgent", why: "Vision is threatened: neuro-ophthalmology the same day; surgery to discuss." }
  ],
  cues: ["Two swollen discs, vessels veiled at the margin", "Headache, visual obscurations, pulsatile tinnitus"]
 },
 "n-noia": {
  essentials: [
   "**Sudden, painless** visual loss, swollen disc: **AION**.",
   "From **age 50**: **ESR, CRP, platelets** the same day.",
   "Suspected GCA: **corticosteroids without waiting for the biopsy**; the fellow eye is at risk.",
   "**Pale, chalk-white** disc: GCA; sectoral swelling: non-arteritic form.",
   "Non-arteritic form: **no proven treatment**; screen for sleep apnea."
  ],
  cloze: [
   "Jaw pain when chewing after age 50: [[jaw claudication|claudication]], a sign of GCA.",
   "Small crowded disc with no [[cup]]: the substrate of non-arteritic AION.",
   "Typical AION defect: an [[altitudinal|inferior altitudinal]] visual field defect.",
   "GCA: [[temporal]] artery biopsy within 2 weeks of starting corticosteroids.",
   "GCA with visual loss: IV [[methylprednisolone]] first, then prednisone."
  ],
  triage: [
   { s: "Woman, 79: blurred left eye since this morning, temporal headache, pain when chewing.", u: "urgent", why: "Probable GCA: ESR, CRP, platelets and corticosteroids the same day, without waiting for the biopsy." },
   { s: "Man, 61, sleep apnea: lower half of the field lost on waking, ESR and CRP normal.", u: "urgent", why: "Probable non-arteritic AION: ophthalmologist the same day to confirm and rule out GCA." },
   { s: "Non-arteritic AION 4 months ago, vision stable; a question about the other eye.", u: "routine", why: "Routine follow-up; treat apnea, diabetes and blood pressure; come back the same day if the other eye drops." }
  ],
  cues: ["Pale swollen disc, chalk-white", "Inferior altitudinal defect, RAPD, on waking"]
 },
 "n-paralysies": {
  essentials: [
   "Diplopia that **stops with one eye covered**: muscle or nerve.",
   "**Dilated pupil**: aneurysm, **CT angiography immediately**.",
   "**Any recent third nerve palsy**: angiography **the same day**, even pupil-sparing.",
   "**Fourth**: higher eye, **head tilted to the healthy side**.",
   "**Sixth**: no abduction; **fundus**: raised pressure?"
  ],
  cloze: [
   "Compressed third nerve: the [[pupil]] dilates early, because its fibers lie on the surface of the nerve.",
   "Typical aneurysm of a painful third nerve palsy: [[posterior communicating]] artery.",
   "Right fourth nerve palsy: the head tilts to the [[left]].",
   "The sixth nerve drives the [[lateral]] rectus muscle.",
   "Microvascular palsy: recovery expected within [[3]] months."
  ],
  triage: [
   { s: "Woman, 49: violent headache, right ptosis, right eye down and out, dilated right pupil.", u: "urgent", why: "Third nerve palsy with pupil involvement: possible aneurysm, CT angiography immediately." },
   { s: "Diabetic, 68: horizontal diplopia for 2 days, limited left abduction, normal fundus.", u: "rapide", why: "Isolated sixth nerve palsy, probably microvascular: ophthalmology within 24 h, ESR and CRP, MRI depending on the picture." },
   { s: "Diabetic, 70: left ptosis, left eye down and out, equal pupils, no pain.", u: "urgent", why: "Any recent third nerve palsy, even pupil-sparing: CT or MR angiography the same day." }
  ],
  cues: ["Ptosis, eye down and out, dilated pupil", "Hypertropia, head tilted to the opposite side"]
 },
 "n-nevrite": {
  essentials: [
   "Vision loss in one eye, **pain on eye movement**, **RAPD**.",
   "**Normal disc** in 2 cases out of 3: retrobulbar neuritis.",
   "**MRI**: white matter lesions, risk of **MS**.",
   "**Never oral prednisone alone** at 1 mg/kg (ONTT).",
   "Both eyes, severe loss, painless: **NMO or anti-MOG**."
  ],
  cloze: [
   "Pupil sign of optic neuritis: [[RAPD|relative afferent pupillary defect]] on the affected side.",
   "A red object looks paler to the affected eye: [[red desaturation|dyschromatopsia]].",
   "Vision dropping with heat or exercise: [[Uhthoff]] phenomenon.",
   "ONTT: IV [[methylprednisolone]] speeds recovery without changing final vision.",
   "Atypical neuritis: test anti-[[MOG]] and anti-aquaporin-4 antibodies."
  ],
  triage: [
   { s: "Woman, 29: blurred left eye for 2 days, pain on eye movement, left RAPD.", u: "rapide", why: "Typical neuritis: ophthalmology within 24 h and a prompt MRI." },
   { s: "Man, 35: vision loss in both eyes over a week, almost painless.", u: "urgent", why: "Atypical form (NMO, anti-MOG): work-up immediately, early IV corticosteroids." },
   { s: "Neuritis 6 months ago, vision back to 6/6; colors slightly dull.", u: "routine", why: "Usual sequel: routine follow-up, neurology for MS." }
  ],
  cues: ["Pain on eye movement, RAPD, washed-out red", "Normal disc, central scotoma"]
 },
 "n-horner": {
  essentials: [
   "Difference larger **in the dark**: the **small** pupil is sick.",
   "Difference larger **in the light**: the **large** one (third nerve, Adie, drops).",
   "Horner: **miosis and mild ptosis**.",
   "**Painful Horner**: carotid dissection, **CT angiography immediately**.",
   "Apraclonidine: the difference reverses; it **never delays** imaging."
  ],
  cloze: [
   "The ptosis of Horner syndrome comes from paralysis of the [[Müller]] muscle.",
   "Acute Horner with neck pain: [[carotid dissection|dissection]] until proven otherwise.",
   "Lung apex tumor causing Horner syndrome: [[Pancoast]] tumor.",
   "Horner syndrome in a child with no obvious cause: look for a [[neuroblastoma]].",
   "Large pupil that pilocarpine 1% does not constrict: [[pharmacological|drug-induced]] mydriasis."
  ],
  triage: [
   { s: "Man, 41: right neck pain since yesterday, small right pupil, right lid slightly drooping.", u: "urgent", why: "Painful Horner: possible carotid dissection, CT angiography immediately." },
   { s: "Woman, 30: pupils unequal by 0.5 mm, same difference in light and dark, no ptosis.", u: "routine", why: "Physiological anisocoria: no urgent test." },
   { s: "Smoker, 66: small left pupil and mild ptosis found on a photo, painless, for a few months.", u: "rapide", why: "Painless Horner: imaging of the whole pathway this week, including the lung apex." }
  ],
  cues: ["Small pupil, mild ptosis, larger difference in the dark", "Neck pain or headache on the same side"]
 },
 "n-champ-visuel": {
  essentials: [
   "**One eye**: lesion in front of the chiasm (optic nerve).",
   "**Both temporal fields**: chiasm, pituitary adenoma.",
   "**Same half in both eyes**: behind the chiasm, opposite side.",
   "**Superior** quadrant: temporal; **inferior**: parietal.",
   "**Sudden** homonymous defect: stroke, **emergency immediately**."
  ],
  cloze: [
   "Pituitary adenoma: [[bitemporal]] hemianopia.",
   "Superior homonymous quadrantanopia: lesion of [[Meyer's|Meyer]] loop, in the temporal lobe.",
   "Homonymous hemianopia with macular sparing: lesion of the [[occipital]] cortex.",
   "A neurological defect stops at the [[vertical]] meridian; glaucoma at the horizontal one.",
   "Sudden headache and visual loss in a patient with an adenoma: pituitary [[apoplexy]]."
  ],
  triage: [
   { s: "Woman, 68: for 2 h, cannot see the left half of space with both eyes.", u: "urgent", why: "Sudden homonymous hemianopia: stroke, emergency immediately." },
   { s: "Man, 52: repeated fender-benders; confrontation: both temporal fields missing.", u: "rapide", why: "Bitemporal hemianopia: MRI of the sella turcica this week, hormone work-up." },
   { s: "Patient followed for an occipital hemianopia, stable for 2 years.", u: "routine", why: "Routine follow-up; driving according to the SAAQ standard, visual rehabilitation." }
  ],
  cues: ["Both temporal fields lost", "Same half in both eyes, macula spared"]
 },
 "n-amaurose": {
  essentials: [
   "One eye going dark for a few minutes: a **retinal TIA**.",
   "Within **48 h**: stroke center emergency **immediately**.",
   "Work-up: **CT angiography of head and neck**, ECG, blood tests.",
   "From age **50**: ESR, CRP; **arteritis** also causes transient loss."
  ],
  cloze: [
   "Amaurosis fugax is a [[TIA|transient ischemic attack|transient ischemic attack]] of the retina.",
   "A shiny yellow embolus at an arterial bifurcation: [[Hollenhorst]] plaque.",
   "A symptomatic carotid stenosis of 50 to [[99]]% is referred to vascular surgery.",
   "Within [[48]] h of the episode: emergency at a stroke center.",
   "Loss lasting a few seconds on standing suggests [[papilledema|papilledema|optic disc swelling]]."
  ],
  triage: [
   { s: "A 68-year-old man: last night, a black curtain over the right eye for 5 minutes, normal vision since.", u: "urgent", why: "Retinal TIA within 48 h: emergency at a stroke center immediately." },
   { s: "A 74-year-old woman: a veil over one eye for a few minutes this morning, temporal headache, pain when chewing.", u: "urgent", why: "Possible GCA: ESR, CRP, platelets and corticosteroids the same day, on top of the stroke work-up." },
   { s: "A 25-year-old woman: shimmering zigzags on both sides for 20 minutes, then a headache, as usual.", u: "routine", why: "Known typical migraine aura: routine follow-up by the family physician." }
  ],
  cues: ["Black curtain over one eye, a few minutes", "Shiny yellow embolus at a bifurcation"]
 }
});

G.OPH_EN.photos = G.OPH_EN.photos || {};
(function (P) {
 var add = function (key, o) { P[key] = P[key] || {}; Object.keys(o).forEach(function (id) { P[key][id] = Object.assign(P[key][id] || {}, o[id]); }); };
 add("n-oedeme-papillaire", {
  "IMG3-063": { caption: "Severe papilledema, right eye (idiopathic intracranial hypertension)", look: "Find the disc, then follow a vessel leaving it: does it stay sharp at the margin?", reveal: ["Markedly swollen, whitish disc with effaced margins, on the right of the image.", "Vessels hidden as they cross the swollen margin; flame hemorrhages all around.", "Macula intact, on the left: acuity stays normal for a long time. Blood pressure, then brain imaging immediately."] },
  "IMG3-065": { caption: "Severe papilledema in both eyes (wide-field imaging)", look: "Compare the two discs.", reveal: ["Both discs are swollen, margins effaced, surrounded by hemorrhages: both eyes are involved.", "Bilateral: raised intracranial pressure until proven otherwise.", "Unnatural colors: wide-field scanning laser imaging."] },
  "IMG3-113": { caption: "Superficial optic disc drusen: pseudo-papilledema", look: "Look at the lower part of the disc (arrows), then at the vessels leaving it.", reveal: ["Round, yellowish deposits with sharp edges in the lower part of the disc: drusen.", "The vessels stay sharp on the disc and there is no hemorrhage: no true swelling.", "B-scan ultrasound or autofluorescence confirms drusen; without them, two swollen discs call for a search for raised ICP the same day."] }
 });
 add("n-noia", {
  "IMG3-136": { caption: "Arteritic AION in both eyes (biopsy-proven giant cell arteritis)", look: "Look at the color of both discs, then their margins.", reveal: ["Two swollen, pale, \"chalk-white\" discs: severe ischemia from arteritis.", "Flame hemorrhages at the disc margins.", "Both eyes affected: this is what corticosteroids given the same day aim to prevent."] },
  "IMG3-115": { caption: "Non-arteritic AION in both eyes: swollen discs, flame hemorrhages", look: "Look at the color of the discs, then at what surrounds them.", reveal: ["Swollen discs, hyperaemic rather than pale, with flame hemorrhages at the margin: non-arteritic AION.", "Panel b: small cotton wool spots around the disc.", "Compare with the pale, chalky disc of arteritis: from age 50, ESR and CRP the same day in both cases."] }
 });
 add("n-nevrite", {
  "IMG3-120": { caption: "After right optic neuritis: pale right disc (A), normal left disc (B)", look: "Compare the color of the two discs.", reveal: ["Right disc (A) pale, especially temporally: fiber loss after the neuritis.", "Left disc (B) orange-pink, normal.", "In the acute stage the disc is often normal: the RAPD and red desaturation make the diagnosis."] }
 });
 add("n-paralysies", {
  "IMG3-071": { caption: "CT angiography: posterior communicating artery aneurysm", look: "Follow the red arrows.", reveal: ["A small round sac at the arrow tips: posterior communicating artery aneurysm.", "It presses on the third nerve running beside it: dilated pupil, ptosis, eye down and out.", "Any recent third nerve palsy: CT angiography the same day, immediately if the pupil is involved or there is headache."] }
 });
})(G.OPH_EN.photos);

G.OPH_EN.quiz = G.OPH_EN.quiz || {};
Object.assign(G.OPH_EN.quiz, {
 "F-001": {
  stem: "A 27-year-old woman, BMI 37: headaches for 6 weeks, worse in the morning. Both discs are swollen, vessels veiled at the margin. BP 128/80, normal neurological exam. What is the next step?",
  options: ["Lumbar puncture in the emergency department to measure the opening pressure", "Brain MRI with venography the same day", "Acetazolamide and review in 4 weeks", "Visual field in the outpatient clinic in 2 weeks"],
  explain: "Two swollen discs with normal blood pressure: brain imaging the same day, with venography, before any lumbar puncture. A mass or venous sinus thrombosis must be ruled out.",
  deep: "**What it is:** papilledema, so raised intracranial pressure until proven otherwise. The profile (young woman with obesity) suggests IIH, but it is a diagnosis of exclusion. **Why imaging first:** a lumbar puncture when there is a mass or hydrocephalus can cause herniation; venography looks for cerebral venous sinus thrombosis, which needs anticoagulation. **Next:** lumbar puncture (opening pressure, CSF), visual field, then weight loss and acetazolamide if IIH is confirmed.",
  why: ["Trap: the lumbar puncture comes after imaging, never before.", "Correct: imaging with venography rules out a mass, hydrocephalus or thrombosis, the same day.", "Treating without imaging misses a tumor or a thrombosis.", "Two weeks is too long: the cause may be serious and vision drops silently."]
 },
 "F-002": {
  stem: "A 22-year-old man is referred for \"swollen discs\" seen by his optometrist. No symptoms. Lumpy discs with small bright yellow bodies, sharp vessels, no hemorrhage. Which test best confirms your hypothesis?",
  options: ["B-scan or autofluorescence of the disc", "Lumbar puncture with opening pressure", "CT angiography of the circle of Willis, the same day", "ESR and CRP"],
  explain: "Lumpy disc, sharp vessels, no hemorrhage: optic disc drusen (pseudo-papilledema). Being calcified, they shine on B-scan, even at low gain, and on autofluorescence.",
  deep: "**What it is:** pseudo-papilledema from optic disc drusen, calcified deposits in the nerve head. **Clues:** lumpy outline, refractile bodies, vessels that stay sharp at the margin, no hemorrhage or hyperemia. **How to confirm:** B-scan (highly echogenic, persist at low gain), autofluorescence or enhanced-depth OCT. **The reverse trap:** if in any doubt, treat it as true swelling and image the same day.",
  why: ["Correct: calcified drusen are highly echogenic and autofluorescent; this proves pseudo-swelling.", "A lumbar puncture has no place for pseudo-swelling, and never comes before imaging.", "CT angiography looks for an aneurysm (third nerve palsy), unrelated to the disc.", "ESR and CRP are for arteritis after age 50; this patient is 22 with no true swelling."]
 },
 "F-003": {
  stem: "A patient with IIH sees double at distance, especially when looking to the left. Left abduction is limited. What does this sign mean?",
  options: ["A left brainstem lesion to look for urgently", "A false localizing sign of raised pressure", "Associated myasthenia gravis", "A side effect of acetazolamide"],
  explain: "The sixth nerve (abducens) has a long course and is stretched when pressure rises. Its palsy reflects raised pressure, not the site of a lesion; it resolves when the pressure falls.",
  deep: "**Mechanism:** the sixth nerve climbs along the clivus and crosses the petrous apex; raised intracranial pressure pulls it downward. **Result:** sixth nerve palsy on one or both sides, horizontal diplopia worse at distance and toward the affected side. **Take-home:** it is a false localizing sign. It confirms how severe the pressure is and does not change the imaging, already done the same day.",
  why: ["Trap: a sixth nerve palsy in raised pressure does not localize a brainstem lesion.", "Correct: the sixth nerve, with its long course, is stretched when pressure rises; a false localizing sign.", "Myasthenia fluctuates and often involves the lids; nothing suggests it here.", "Acetazolamide causes tingling and fatigue, not a sixth nerve palsy."]
 },
 "F-004": {
  stem: "A 78-year-old woman: this morning, her right eye only sees hand movements. For 3 weeks, temporal headache and jaw pain when chewing. Pale swollen right disc, right RAPD. The ESR has been ordered. What do you do now?",
  options: ["Wait for the temporal artery biopsy result before any treatment", "Aspirin and review in a week with the ESR result", "Corticosteroids the same day, without waiting for the biopsy", "Outpatient brain MRI"],
  explain: "Arteritic AION until proven otherwise: corticosteroids the same day, after the blood tests, without waiting for the biopsy. Otherwise, the fellow eye can be lost within days.",
  deep: "**What it is:** arteritic AION (giant cell arteritis): age, jaw claudication, headache, pale swollen disc. **What to do:** ESR, CRP and platelets drawn, then IV methylprednisolone 250–1000 mg/day for up to 3 days, then prednisone 40–60 mg/day (EULAR 2018). **The biopsy:** within 2 weeks of starting corticosteroids; it remains interpretable. **Why the hurry:** the affected eye rarely recovers; treatment protects the other one.",
  why: ["Trap: waiting for the biopsy risks the fellow eye; it remains interpretable after treatment starts.", "Aspirin does not protect against arteritis; a week is too late for the fellow eye.", "Correct: suspected GCA is treated the same day, after the blood tests.", "MRI does not diagnose GCA and delays treatment."]
 },
 "F-005": {
  stem: "A 59-year-old diabetic man who snores heavily. On waking, he lost the lower half of the field of his left eye, painlessly. Left disc swollen superiorly, with a flame hemorrhage; right disc small, with no cup. No symptoms of arteritis, ESR and CRP normal. What is the most likely diagnosis?",
  options: ["Non-arteritic AION", "Optic neuritis", "Central retinal artery occlusion", "Papilledema from raised intracranial pressure"],
  explain: "Painless loss on waking, altitudinal defect, sectoral swelling and a small crowded fellow disc, with no sign of arteritis: non-arteritic AION.",
  deep: "**Clues:** age, diabetes, probable sleep apnea, loss on waking (nocturnal hypotension), superior sectoral swelling explaining the inferior defect, a fellow \"disc at risk\". **What GCA would add:** symptoms, a pale disc, raised ESR and CRP. **What to do:** ophthalmologist the same day, visual field, screen for sleep apnea; no treatment has been shown to restore vision.",
  why: ["Correct: painless loss on waking, sectoral swelling, disc at risk, no sign of arteritis.", "Neuritis rather affects young adults and hurts on eye movement.", "CRAO whitens the retina with a cherry-red spot; the disc is not swollen.", "Papilledema affects both discs and spares acuity early on."]
 },
 "F-006": {
  stem: "Faced with a swollen disc in a 74-year-old patient, which appearance most raises concern for giant cell arteritis?",
  options: ["Pink sectoral swelling with a flame hemorrhage", "Lumpy disc with sharp vessels", "Pale, chalk-white swelling", "Enlarged cup with a notched rim"],
  explain: "Pale, chalk-white swelling reflects the severe ischemia of arteritis: ESR, CRP, platelets and corticosteroids the same day.",
  deep: "**Why white:** in GCA, inflammation blocks the posterior ciliary arteries; the infarct is massive and the swollen disc turns pale, like chalk. **By contrast:** the non-arteritic form gives rather pink, segmental swelling. **What you do:** from age 50, blood tests the same day; suspected GCA: corticosteroids without waiting for the biopsy.",
  why: ["Pink segmental swelling: the usual look of the non-arteritic form.", "Lumpy disc with sharp vessels: drusen, a pseudo-swelling.", "Correct: chalk-white pallor signals the severe ischemia of arteritis.", "Enlarged cup with a notch: glaucoma, without swelling."]
 },
 "F-007": {
  stem: "A 47-year-old woman: severe headache for 2 days, then double vision. Right ptosis, right eye down and out, right pupil 7 mm and poorly reactive. What do you do?",
  options: ["Brain CT angiography immediately", "Blood sugar and review in 3 months: probably microvascular", "Ice test for myasthenia", "Outpatient MRI in a few weeks"],
  explain: "Third nerve palsy with pupil involvement and headache: posterior communicating artery aneurysm until proven otherwise. CT angiography immediately; a rupture can kill.",
  deep: "**What it is:** a complete right third nerve palsy with a dilated pupil. **Why an aneurysm:** the pupil fibers run on the surface of the nerve; compression from outside hits them early. **What to do:** CT angiography (or MR angiography) the same day, neurosurgery or coiling. **The trap:** being reassured by vascular risk factors. Even with a normal pupil, any recent third nerve palsy needs vascular imaging the same day; pupil involvement or headache: immediately.",
  why: ["Correct: pupil involvement and headache mean an aneurysm until proven otherwise.", "Trap: diabetic ischemia often spares the pupil; here it is dilated.", "Myasthenia never affects the pupil.", "A few weeks lets an aneurysm rupture."]
 },
 "F-008": {
  stem: "A 34-year-old man, one week after a bicycle fall: vertical double vision, worse when reading. The right eye is higher; the gap increases on left gaze and with head tilt to the right. Which nerve is affected?",
  options: ["The right third nerve (oculomotor)", "The left sixth nerve", "The right fourth nerve", "The left fourth nerve"],
  explain: "Right hypertropia increasing on left gaze and right head tilt: right fourth nerve palsy (superior oblique), often traumatic.",
  deep: "**The three-step test:** which eye is higher (right), in which gaze the gap increases (left, when the right eye is turned in), to which side the head tilt worsens it (right). **Why:** the superior oblique depresses the eye when it is turned in; it also intorts, hence the effect of the tilt. **The patient** tilts the head to the left, the healthy side, to see single.",
  why: ["A third nerve palsy gives ptosis and an eye down and out, not an isolated hypertropia.", "A sixth nerve palsy gives horizontal, not vertical, diplopia.", "Correct: the three steps point to the right superior oblique, so the right fourth nerve.", "A left fourth nerve palsy would raise the left eye, worse on right gaze."]
 },
 "F-009": {
  stem: "A 26-year-old woman: headaches for a month, horizontal double vision, worse at distance. Left abduction is limited. Which exam do you do first?",
  options: ["Ice test", "Fundus exam", "Fasting blood sugar", "Prisms and review in 3 months"],
  explain: "Sixth nerve palsy with headaches in a young woman: look for papilledema. The sixth nerve palsy is then a false localizing sign of raised intracranial pressure; imaging the same day.",
  deep: "**Why the fundus:** the sixth nerve, with its long course, is stretched when intracranial pressure rises. Bilateral papilledema points to raised pressure (tumor, venous sinus thrombosis, IIH). **Next:** blood pressure, brain imaging with venography the same day, lumbar puncture afterwards. **The trap:** labeling a sixth nerve palsy \"microvascular\" in a young patient without vascular risk factors.",
  why: ["The ice test is for myasthenic ptosis; it does not look for raised pressure.", "Correct: the fundus exam looks for papilledema, hence raised pressure.", "Blood sugar is not enough: at 26 without diabetes, microvascular disease is unlikely.", "Waiting 3 months lets raised pressure threaten vision."]
 },
 "F-010": {
  stem: "A 24-year-old woman: blurred right eye for 4 days, pain when moving the eye. Acuity 6/30, right RAPD, normal fundus. What do you do?",
  options: ["Oral prednisone 1 mg/kg for 2 weeks, with no MRI needed", "MRI with gadolinium and ophthalmology within 24 h", "Reassure: the fundus is normal", "Immediate lumbar puncture"],
  explain: "Typical optic neuritis (young woman, pain on eye movement, RAPD, normal disc): ophthalmology within 24 h and MRI with gadolinium, which estimates the MS risk.",
  deep: "**What it is:** retrobulbar neuritis, hence the normal fundus. **What to do:** MRI of the brain and orbits with gadolinium; white matter lesions greatly increase the MS risk. **Treatment:** observation, or IV methylprednisolone for 3 days then prednisone if the loss is severe; never oral prednisone alone at 1 mg/kg, which increases recurrences (ONTT).",
  why: ["Trap: oral prednisone alone at 1 mg/kg increased recurrences in the ONTT.", "Correct: confirm, then MRI to estimate the MS risk.", "The fundus is normal in 2 neuritis cases out of 3: the lesion is behind the eye.", "Lumbar puncture is not the first-line test of typical neuritis."]
 },
 "F-011": {
  stem: "In optic neuritis, which finding makes you test anti-aquaporin-4 and anti-MOG antibodies?",
  options: ["Pain on eye movement", "Woman aged 30", "Vision starting to recover after 2 to 3 weeks of follow-up", "Both eyes affected, with very severe loss"],
  explain: "Bilateral involvement and very severe loss are atypical signs: NMO or MOG antibody disease, to be treated fast and differently from MS.",
  deep: "**Atypical signs:** both eyes, loss down to no light perception, marked disc swelling, no pain, no recovery after 3 weeks, relapse when corticosteroids stop. **Why it matters:** NMO and MOG antibody disease leave more damage; they need early IV corticosteroids, sometimes plasma exchange, and some MS treatments make them worse.",
  why: ["Pain on eye movement is typical of neuritis.", "Age and sex fit the typical form.", "Recovery starting within 2 to 3 weeks is the usual course.", "Correct: both eyes and very severe loss point to NMO or MOG antibody disease."]
 },
 "F-012": {
  stem: "Why is the disc normal in most cases of optic neuritis?",
  options: ["The disc vessels are spared by the inflammation", "The RAPD protects the disc", "The lesion is behind the eye (retrobulbar)", "The disc cannot swell"],
  explain: "In 2 cases out of 3, the inflammation affects the nerve behind the globe (retrobulbar neuritis): the disc, seen on fundus exam, looks normal at first.",
  deep: "**Retrobulbar:** the nerve is involved in the orbit or the optic canal; the nerve head is not swollen. **Papillitis:** in about 1 case out of 3, the inflammation is anterior enough to swell the disc. **Later:** disc pallor can appear after a few weeks, a sign of fiber loss.",
  why: ["Neuritis is not a vascular disease; the vessels do not explain the look of the disc.", "The RAPD is a sign; it protects nothing.", "Correct: the lesion lies behind the globe, invisible on fundus exam at first.", "The disc can swell (papillitis, about 1 case out of 3)."]
 },
 "F-013": {
  stem: "A 39-year-old man: left neck and temple pain since a gym workout 2 days ago. Small left pupil, left lid 2 mm lower, difference larger in the dark. What do you do?",
  options: ["Apraclonidine test, then imaging depending on the result", "CT or MR angiography of the head and neck immediately", "Anti-inflammatory and review in 1 week", "Outpatient chest X-ray"],
  explain: "Acute, painful Horner syndrome: carotid dissection until proven otherwise. CT or MR angiography of the head and neck immediately; the stroke risk is highest in the first days.",
  deep: "**What it is:** a left Horner syndrome (miosis, mild ptosis, difference larger in the dark) with neck and temple pain after a strain. **Why dissection:** the hematoma in the carotid wall compresses the sympathetic fibers around it. **What to do:** vascular imaging immediately, then antithrombotic treatment with the stroke team. **The trap:** delaying imaging for an apraclonidine test, which can be falsely negative early on.",
  why: ["Trap: the test can be falsely negative in the first days and must never delay imaging.", "Correct: painful Horner = dissection until proven otherwise; vascular imaging immediately.", "A week gives a stroke time to happen.", "The lung apex is looked for in a painless Horner; here, the pain points to the carotid."]
 },
 "F-014": {
  stem: "Anisocoria: right pupil 6 mm, left 4 mm in the light; 7 mm and 6.5 mm in the dark. No ptosis. Which pupil is abnormal?",
  options: ["The left: it is smaller", "Neither: the difference changes with light, which is normal", "Both: the difference exceeds 1 mm", "The right: it constricts poorly to light"],
  explain: "The difference is larger in the light (2 mm) than in the dark (0.5 mm): the large pupil constricts poorly. Think third nerve palsy, Adie pupil or drops.",
  deep: "**The rule:** compare the difference in the light and in the dark. Larger in the dark: the small pupil dilates poorly (Horner). Larger in the light: the large pupil constricts poorly (parasympathetic damage: third nerve, Adie, drug). **Here:** 2 mm in the light versus 0.5 mm in the dark. **Next:** ptosis or diplopia means a third nerve palsy (CT angiography immediately); otherwise an Adie pupil or drug-induced mydriasis.",
  why: ["The small pupil constricts normally to light; it is not the problem.", "A difference that changes with light is exactly what points to the sick pupil.", "Only one pupil is abnormal; a 1 mm threshold is not how you decide.", "Correct: larger difference in the light, so the large pupil constricts poorly."]
 },
 "F-015": {
  stem: "A 49-year-old man has been clipping cars on both sides for a few months. On the visual field, each eye has lost its temporal half. Where is the lesion?",
  options: ["Right optic nerve", "Optic chiasm", "Both occipital cortices", "Left optic tract"],
  explain: "Both temporal fields: the nasal fibers, which cross at the chiasm, are affected. Pituitary adenoma until proven otherwise: MRI of the sella turcica.",
  deep: "**The rule:** fibers from the nasal retina see the temporal field and cross at the chiasm. A chiasmal lesion therefore turns off both temporal fields. **The cause:** most often a pituitary adenoma, which pushes from below (the upper temporal fields go first); also craniopharyngioma, meningioma. **What to do:** MRI of the sella this week, hormone work-up; sudden headache: apoplexy, emergency immediately.",
  why: ["A lesion of the optic nerve affects only one eye.", "Correct: both temporal fields = chiasm.", "Occipital damage gives a homonymous hemianopia, the same half in both eyes.", "The left tract gives a right homonymous hemianopia."]
 },
 "F-016": {
  stem: "A 74-year-old woman followed for glaucoma: since yesterday, she cannot see to the right. On confrontation, the right half is missing in both eyes, stopping sharply in the middle. What do you do?",
  options: ["Step up the glaucoma treatment and repeat the field in 1 month", "Stroke center emergency immediately", "MRI of the sella turcica this week", "Ophthalmology review within 24 h"],
  explain: "Sudden right homonymous hemianopia: left hemisphere stroke until proven otherwise. Emergency immediately, like any stroke; this is not the glaucoma.",
  deep: "**Why not glaucoma:** its defect respects the horizontal meridian and progresses slowly; here, the defect stops at the vertical meridian and the same half is missing in both eyes. **Where:** behind the chiasm, on the left (tract, radiations or occipital cortex). **What to do:** stroke center immediately, imaging, thrombolysis or thrombectomy depending on timing.",
  why: ["Trap: a defect stopping at the vertical meridian is not glaucomatous.", "Correct: homonymous and sudden = stroke, emergency immediately.", "MRI of the sella is for a bitemporal defect.", "A stroke cannot wait 24 h."]
 },
 "F-017": {
  stem: "A 72-year-old diabetic: since yesterday, drooping left lid and double vision. Left eye down and out; pupils equal and reactive; no pain. What do you do?",
  options: ["Review in 3 months: typical microvascular third nerve palsy", "Blood sugar and aspirin, no imaging", "CT or MR angiography the same day", "Ice test for myasthenia"],
  explain: "A spared pupil makes ischemia more likely but does not rule out an aneurysm: any recent third nerve palsy needs vascular imaging the same day.",
  deep: "**What it is:** a pupil-sparing left third nerve palsy in a vascular patient, the classic picture of microvascular ischemia. **Why image anyway:** an aneurysm can spare the pupil early, especially in a partial palsy, and a prospective series found another cause in about 1 in 6 patients presumed microvascular (Tamhankar, 2013). **What to do:** CT or MR angiography the same day; if normal, control the risk factors and expect recovery within 3 months.",
  why: ["Trap: waiting 3 months without imaging risks missing an aneurysm.", "Risk factors get treated, but this does not replace vascular imaging.", "Correct: any recent third nerve palsy, even pupil-sparing, needs vascular imaging the same day.", "Myasthenia can mimic a third nerve palsy, but an aneurysm is ruled out first."]
 },
 "F-018": {
  stem: "A 66-year-old smoker: last night, a black curtain covered the right eye for 5 minutes, then everything came back. This morning the exam is normal. What do you do?",
  options: ["Reassure: the exam is normal", "Outpatient ophthalmologist this week", "Stroke center emergency immediately", "Aspirin and review if there is another episode"],
  explain: "Transient loss in one eye less than 48 h ago: a retinal TIA. Emergency at a stroke center immediately: CT angiography of head and neck, ECG, blood tests, secondary prevention.",
  deep: "**What it is:** amaurosis fugax, most often a carotid or cardiac embolus. **Why immediately:** more than half of the strokes that follow a TIA occur within 48 to 72 h. **Add:** from age 50, ESR, CRP and platelets for arteritis.",
  why: ["A normal exam is the rule after a TIA: it is not reassuring.", "An outpatient clinic delays the carotid and cardiac work-up.", "Correct: within 48 h, stroke pathway immediately.", "Aspirin without a work-up looks for neither stenosis nor atrial fibrillation."]
 },
 "F-019": {
  stem: "On fundoscopy of a 70-year-old man seen for transient vision loss in the left eye, you see a small, shiny yellow fleck at an arterial bifurcation. What does it suggest?",
  options: ["A cholesterol embolus, often from the carotid", "A harmless optic disc druse", "An old retinal hemorrhage that is clearing", "A hard exudate of diabetic retinopathy"],
  explain: "A shiny yellow fleck at a bifurcation: a Hollenhorst plaque, a cholesterol embolus most often from a carotid plaque. It confirms an embolic origin: full stroke work-up.",
  deep: "**What it is:** a Hollenhorst plaque. **Why it matters:** it points to carotid or aortic atherosclerosis and a stroke risk. **But:** its absence rules nothing out; every retinal TIA follows the stroke pathway.",
  why: ["Correct: Hollenhorst plaque, a cholesterol embolus.", "Drusen sit on the disc, not in an artery.", "A hemorrhage is red and does not shine at a bifurcation.", "Hard exudates lie in the retina, in clusters, not in an artery."]
 },
 "F-020": {
  stem: "A 77-year-old woman: three episodes of a black veil over the left eye in the past week, a few minutes each. Temporal headache and pain when chewing for a month. What do you do on top of the stroke work-up?",
  options: ["Nothing more: the carotid and cardiac work-up is enough", "Temporal artery biopsy before starting any treatment", "Orbital MRI with gadolinium", "ESR, CRP, platelets and corticosteroids without delay"],
  explain: "Repeated transient loss with headache and jaw claudication after 50: giant cell arteritis until proven otherwise. ESR, CRP, platelets and corticosteroids without waiting for the biopsy.",
  deep: "**The trap:** labeling every amaurosis fugax as embolic. **Why:** GCA can precede permanent loss in both eyes. **Treatment:** IV methylprednisolone to be considered for amaurosis fugax (EULAR 2018), then prednisone; temporal biopsy or ultrasound afterwards.",
  why: ["The stroke pathway does not look for giant cell arteritis.", "Waiting for the biopsy before treating can cost both eyes.", "Orbital MRI is not the test for GCA.", "Correct: probable GCA, corticosteroids the same day."]
 },
 "F-021": {
  stem: "A 58-year-old heavy smoker: small pupil and drooping lid on the right for 2 months, right shoulder pain. Where should you suspect a lesion of the sympathetic pathway?",
  options: ["First-order neuron, in the brainstem", "Second-order neuron, at the lung apex", "Third-order neuron, in the cavernous sinus", "On the oculomotor nerve, near an aneurysm"],
  explain: "A smoker, shoulder pain and a Horner syndrome: a lung apex (Pancoast) tumor, which involves the second-order neuron as it runs over the pleura. Chest and neck imaging.",
  deep: "**The pathway:** hypothalamus and spinal cord (1st neuron), then from the cord to the superior cervical ganglion over the lung apex (2nd), then along the internal carotid (3rd). **Why the 2nd here:** smoking and shoulder pain suggest a Pancoast tumor. **Timing:** recent painless Horner: imaging of the whole pathway, this week.",
  why: ["A first-order lesion comes with other brainstem signs (vertigo, ataxia).", "Correct: lung apex tumor, second-order neuron.", "A cavernous sinus lesion would also involve the nerves of the eye muscles.", "A third nerve palsy gives a large pupil, not a small one."]
 },
 "F-022": {
  stem: "A 35-year-old woman: anisocoria seen on a photo, left lid 1 mm lower, no pain or neurological sign, difference greater in the dark. Horner syndrome is doubtful. Which drop confirms it?",
  options: ["Pilocarpine 1% in both eyes", "Dilute pilocarpine 0.1%", "Apraclonidine 0.5% or 1%", "Tropicamide 1% in the left eye"],
  explain: "Apraclonidine dilates the Horner pupil, which has become hypersensitive: after 30 to 60 minutes, the anisocoria reverses. The test never delays imaging of a painful or recent Horner syndrome.",
  deep: "**Why apraclonidine:** without sympathetic supply, the dilator muscle becomes hypersensitive; apraclonidine then dilates only the affected pupil. **Limits:** possible false negative in the first days; avoid in infants. **Next:** confirmed, unexplained Horner: imaging of the whole pathway.",
  why: ["Pilocarpine 1% constricts a normal pupil or a third nerve pupil; it is not for Horner.", "Dilute pilocarpine looks for an Adie tonic pupil.", "Correct: the anisocoria reverses in Horner syndrome.", "Tropicamide dilates any pupil: it distinguishes nothing."]
 },
 "F-023": {
  stem: "A 70-year-old woman: since this morning she bumps into things on her right. Here is the visual field of the right eye; the left eye shows the same defect, stopping at the vertical meridian. Where is the lesion?",
  options: ["Left visual pathway, behind the chiasm", "Right optic nerve, in front of the chiasm", "Optic chiasm, above the pituitary", "Right visual pathway, behind the chiasm"],
  explain: "The same right half lost in both eyes, stopping at the vertical meridian: a lesion behind the chiasm, on the opposite side, so on the left. Sudden onset: stroke, emergency immediately.",
  deep: "**The reasoning:** behind the chiasm, each hemisphere sees the opposite half of the world, with both eyes. **Right half lost:** left hemisphere (tract, radiations or occipital cortex). **Sudden:** stroke center immediately; identical defects in both eyes point to an occipital lesion.",
  why: ["Correct: right homonymous hemianopia, a left lesion behind the chiasm.", "The optic nerve affects only one eye.", "The chiasm gives a bitemporal hemianopia.", "A right-sided lesion would cause loss of the left half."]
 },
 "F-024": {
  stem: "A 55-year-old man: for a few months he has clipped side mirrors on both sides; bitemporal hemianopia on visual fields. This morning, sudden headache, vision dropping, drooping right lid. What do you do?",
  options: ["MRI of the sella and endocrinology this week", "Emergency immediately: pituitary apoplexy", "Repeat visual field in a month", "Cabergoline and review in 2 weeks"],
  explain: "A probable adenoma, then sudden headache, falling vision and a drooping lid: pituitary apoplexy, a bleed or infarct in the tumor. Emergency immediately: imaging, hormone work-up, neurosurgery.",
  deep: "**The trap:** keeping the “this week” timing of the bitemporal hemianopia when the picture has changed. **Why urgent:** sudden compression of the chiasm and cavernous sinus nerves, and possible acute hormone failure. **Here:** the drooping right lid reflects third nerve involvement in the cavernous sinus.",
  why: ["That timing held before the sudden headache; the picture is now urgent.", "Correct: pituitary apoplexy, an immediate emergency.", "Waiting a month risks permanent vision loss.", "Cabergoline treats a stable prolactinoma, not apoplexy."]
 },
 "F-025": {
  stem: "A 24-year-old man with no symptoms, referred for a “swollen disc” seen by the optometrist. Acuity 6/6, no headache. Here is his fundus. What is the best next step?",
  options: ["Brain MRI with venography in the emergency department", "Lumbar puncture with opening pressure", "B-scan ultrasound or autofluorescence of the discs", "Acetazolamide and weight loss"],
  explain: "Round, sharp-edged deposits, sharp vessels, no hemorrhage, no symptoms: probable optic disc drusen. B-scan ultrasound (calcified drusen are highly reflective) or autofluorescence confirms them.",
  deep: "**The trap:** treating pseudo-papilledema as raised ICP. **What sets them apart:** in true swelling, the vessels are hidden at the margin and hemorrhages are frequent. **But:** at the slightest doubt (headache, hidden vessels, hemorrhages), brain imaging the same day.",
  why: ["Brain imaging comes if true swelling is not excluded; here, confirm the drusen first.", "A lumbar puncture has no place with drusen, and never before imaging.", "Correct: confirm drusen with a simple, non-invasive test.", "Raised ICP that is not proven is not treated."]
 },
 "F-026": {
  stem: "A 61-year-old man with diabetes and sleep apnea: loss of the lower field in both eyes, noticed on waking. Normal ESR and CRP, no symptoms of arteritis. Here are his discs. What is the most likely diagnosis?",
  options: ["Non-arteritic AION in both eyes", "Papilledema from raised intracranial pressure", "Optic neuritis in both eyes", "Optic disc drusen"],
  explain: "Swollen discs with flame hemorrhages, altitudinal loss on waking in a vascular patient, normal ESR and CRP: non-arteritic AION. Raised ICP preserves acuity and fields for a long time, without sudden altitudinal loss.",
  deep: "**What points to it:** sudden onset on waking, altitudinal defect, vascular risk factors, a disc that is hyperaemic rather than pale. **Still:** a normal ESR does not exclude all GCA; symptoms matter. **Treatment:** none has been shown to restore vision; screen for and treat apnea, diabetes, BP.",
  why: ["Correct: non-arteritic AION, here in both eyes.", "Raised ICP does not cause sudden altitudinal loss on waking.", "Neuritis affects young adults, with pain on eye movement.", "Drusen cause neither hemorrhage nor sudden loss."]
 },
 "F-027": {
  stem: "A 31-year-old woman: typical-looking right optic neuritis 3 weeks ago, observed without treatment. Vision has not recovered (6/60) and the left eye is starting to drop. What do you do?",
  options: ["Oral prednisone 1 mg/kg for 2 weeks", "Review in 3 months: recovery is sometimes very slow", "MS disease-modifying therapy without further work-up", "IV corticosteroids, anti-AQP4 and anti-MOG antibodies"],
  explain: "No recovery at 3 weeks and the other eye involved: atypical features. Think of NMO or anti-MOG disease: antibodies, MRI, IV corticosteroids without delay; plasma exchange if vision does not recover.",
  deep: "**What is atypical:** no recovery after 3 weeks, second eye, severe loss. **Why it matters:** NMO and anti-MOG disease relapse and leave damage; their treatment differs from that of MS. **Timing:** immediately, with neurology.",
  why: ["Oral prednisone alone at 1 mg/kg increases relapses (ONTT).", "Waiting lets NMO progress.", "MS treatment does not suit NMO: antibodies come first.", "Correct: atypical form, work-up and IV corticosteroids without delay."]
 },
 "F-028": {
  stem: "A 45-year-old woman: horizontal double vision, worse at distance and when looking right. The right eye does not cross the midline when looking outward. Which nerve is affected?",
  options: ["Right third nerve (oculomotor)", "Right sixth nerve (abducens)", "Right fourth nerve (trochlear)", "Left sixth nerve (abducens)"],
  explain: "Limited right abduction, horizontal diplopia worse at distance and toward the affected side: right sixth nerve palsy. Look at the fundus: papilledema would call for a search for raised ICP the same day.",
  deep: "**The sixth nerve:** supplies the lateral rectus, which turns the eye out. **Why worse at distance:** the eyes diverge to look far, which the weak lateral rectus no longer allows. **Next:** fundus; age 50 or over with vascular risk: glucose, BP, ESR, CRP, MRI; younger: prompt MRI.",
  why: ["A third nerve palsy gives ptosis, an eye down and out, sometimes a dilated pupil.", "Correct: limited right abduction.", "A fourth nerve palsy gives vertical diplopia.", "A left sixth nerve palsy would limit left abduction."]
 },
 "F-029": {
  stem: "A 29-year-old woman: vision loss in the right eye for 3 days, pain on eye movement, right RAPD, a normal-looking disc. Which statement is correct?",
  options: ["A normal disc rules out optic neuritis", "Oral prednisone alone at 1 mg/kg is the treatment of choice", "Normal disc: retrobulbar neuritis, a common finding", "The picture first calls for ruling out giant cell arteritis"],
  explain: "The disc is normal in about 2 out of 3 cases: this is retrobulbar neuritis. A normal disc therefore does not rule out neuritis. Oral prednisone alone at 1 mg/kg increases relapses (ONTT).",
  deep: "**What it is:** optic neuritis, often retrobulbar: the nerve is hit behind the disc, which stays normal in about 2 out of 3 cases. **Why it is tricky:** a normal fundus is no reassurance with pain on movement and an RAPD. **What to do:** ophthalmology within 24 h, MRI; no oral prednisone alone at 1 mg/kg, which gives more relapses in the ONTT.",
  why: ["Trap: the disc is normal in about 2 out of 3 cases; it does not rule out neuritis.", "Oral prednisone alone at 1 mg/kg gives more relapses in the ONTT.", "Correct: retrobulbar neuritis, normal disc, RAPD and pain on movement.", "Giant cell arteritis is sought from age 50; here, age 29 and pain on movement."]
 },
 "F-030": {
  stem: "A 44-year-old man: anisocoria found on examination, with mild ptosis on the side of the smaller pupil. The difference between the pupils, 2 mm in the dark, decreases in light. Which pupil is abnormal?",
  options: ["The large pupil: third nerve palsy likely", "The small pupil: Horner syndrome likely", "The large pupil: Horner syndrome likely", "Neither: the anisocoria is physiological"],
  explain: "A difference that grows in the dark points to the small pupil: it dilates poorly, as in Horner syndrome. A difference larger in light would point to the large pupil (third nerve, Adie, drops).",
  deep: "**The rule:** a difference that grows in the dark marks the small pupil, which fails to dilate; this is Horner syndrome (miosis, mild ptosis). A difference that grows in light marks the large pupil (third nerve, Adie, drops). **What to do:** if the Horner is recent or painful, CT angiography immediately; old and painless, imaging of the whole pathway this week.",
  why: ["Trap: the large pupil is the sick one when the difference is larger in light, not in the dark.", "Correct: the small pupil dilates poorly in the dark, so the difference grows.", "Horner syndrome affects the small pupil, not the large one.", "A difference that changes with light is not an equal difference: it points to a sick pupil."]
 },
 "F-031": {
  stem: "A defect involving the temporal half of both visual fields, stopping sharply at the vertical meridian, suggests a lesion where?",
  options: ["The retina of both eyes", "The optic nerve on one side", "The optic tract or cortex on one side", "The optic chiasm"],
  explain: "Both temporal fields affected (bitemporal hemianopia): a chiasm lesion, classically a pituitary adenoma. One eye only: before the chiasm; the same half of both eyes: behind it.",
  deep: "**The rule:** one eye only, a lesion before the chiasm (optic nerve); both temporal fields, the chiasm; the same half of both eyes, behind the chiasm, on the opposite side. **What to do:** bitemporal defect: MRI of the sella this week; sudden headache or falling vision: pituitary apoplexy, emergency immediately.",
  why: ["Damage to both retinas does not stop sharply at the vertical meridian.", "A damaged optic nerve gives a defect in one eye only.", "A lesion behind the chiasm affects the same half of the field in both eyes.", "Correct: both temporal fields means the chiasm, for example a pituitary adenoma."]
 }
});
