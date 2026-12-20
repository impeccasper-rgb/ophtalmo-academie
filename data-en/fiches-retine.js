// English overlay for module D (retina): fiches, high-yield layer, photos, quiz, "also recognize" list.
// Same keys as the French sources (data/fiches-retine.js, data/hy-retine.js, data/ext-retine.js, data/quiz-d.js); arrays replace the French ones.
var G = (typeof window !== 'undefined') ? window : globalThis;
G.OPH_EN = G.OPH_EN || {};

G.OPH_EN.fiches = Object.assign(G.OPH_EN.fiches || {}, {
"r-decollement": {
 sources: [
  "AAO PPP Posterior Vitreous Detachment, Retinal Breaks, and Lattice Degeneration (Flaxel CJ et al., Ophthalmology 2020); AAO Summary Benchmarks 2023",
  "Hollands H et al., Acute-onset floaters and flashes, JAMA 2009;302:2243-9",
  "PIVOT: pneumatic retinopexy vs vitrectomy (Ophthalmology 2019)",
  "EyeWiki: Posterior Vitreous Detachment; Macula-on Rhegmatogenous Retinal Detachment"
 ],
 title: "Rhegmatogenous retinal detachment",
 oneLiner: "Flashes, floaters, then a curtain: a tear lets fluid under the retina; dilated exam the same day.",
 definition: "A retinal tear lets liquid vitreous pass underneath and lift the retina. Without surgery, vision is lost.",
 anatomy: { text: "The neurosensory retina is held to the pigment epithelium by an active pump, with no firm attachment except at the ora serrata and the disc. The vitreous, a gel firmly anchored at its base in the periphery, liquefies with age and then separates from the posterior retina: this is posterior vitreous detachment (PVD)." },
 causal: {
  title: "From a pulling vitreous to a curtain",
  steps: [
   { label: "Posterior vitreous detachment", detail: "With age or myopia, the gel liquefies and separates: flashes (traction) and floaters.", kind: "cause" },
   { label: "Horseshoe tear", detail: "Where the vitreous adheres firmly (periphery, lattice), it tears off a flap of retina.", kind: "mecanisme" },
   { label: "Fluid under the retina", detail: "Liquid vitreous passes through the tear and separates the retina from the pigment epithelium.", kind: "mecanisme" },
   { label: "Curtain in the field", detail: "The detached area stops seeing: a shadow on the opposite side (superior detachment = inferior curtain).", kind: "signe" },
   { label: "Macula off", detail: "Central vision drops; the longer the macula is off, the less it recovers.", kind: "complication" }
  ],
  levers: [
   { at: 1, label: "Laser or cryotherapy", detail: "Around a tear without detachment: a scar welds the retina down, in the clinic." },
   { at: 2, label: "Reattachment surgery", detail: "Pneumatic retinopexy (gas bubble), scleral buckle or vitrectomy: close the tear and reattach the retina." },
   { at: 4, label: "Operate before the macula goes", detail: "Macula still on: surgery as soon as possible, to keep central vision." }
  ]
 },
 risk: [
  "Age 50–75 (the age of PVD); high myopia",
  "Cataract surgery, YAG laser capsulotomy",
  "Eye trauma",
  "Lattice degeneration; detachment in the other eye",
  "Family history, Stickler syndrome"
 ],
 presentation: [
  "Flashes of light (photopsia), mostly in dim light",
  "A shower of floaters: dots, cobweb, soot",
  "A curtain or shadow spreading across the visual field",
  "Blurred vision if the macula detaches; no pain, white eye"
 ],
 exam: {
  signs: [
   { sign: "Sector field loss on finger confrontation", why: "The curtain confirmed at the bedside; a superior detachment threatens the macula quickly." },
   { sign: "Pigment in the anterior vitreous (Shafer sign, “tobacco dust”)", why: "Strongly suggests a tear; its absence makes one less likely." },
   { sign: "Vitreous hemorrhage", why: "High probability of a tear; if the fundus is hidden, B-scan." },
   { sign: "Elevated, gray, folded, mobile retina; horseshoe tear", why: "Seen on indirect ophthalmoscopy with scleral depression (ophthalmologist)." },
   { sign: "RAPD if the detachment is large; IOP often slightly lower", why: "Gauges the extent; a low IOP rules nothing out." }
  ],
  tests: [
   { test: "Visual acuity and confrontation fields", when: "Every patient with flashes or floaters", read: "Subjective vision loss multiplies the risk of a tear (likelihood ratio ≈ 5)." },
   { test: "Dilated fundus exam with scleral depression", when: "Same day, by the ophthalmologist (or optometrist)", read: "The only exam that sees the periphery: tear, detachment, macular involvement." },
   { test: "B-scan ultrasound", when: "If vitreous hemorrhage or a dense cataract hides the fundus", read: "A mobile membrane attached to the disc = detached retina." },
   { test: "Macular OCT", when: "Before surgery", read: "Macula on or off: guides urgency and prognosis." }
  ]
 },
 ddx: [
  { dx: "PVD without a tear", clue: "Flashes and floaters with no pigment or blood, normal periphery; re-examine if symptoms change." },
  { dx: "Migraine aura", clue: "Shimmering zigzags in both eyes that spread and vanish within 20–30 min." },
  { dx: "Exudative (serous) detachment", clue: "Fluid that shifts with position, no tear; inflammation, tumor, malignant hypertension." },
  { dx: "Tractional detachment", clue: "Retina pulled by fibrovascular membranes (diabetes): concave, barely mobile." },
  { dx: "Retinoschisis", clue: "Splitting of the retina: dome-shaped, smooth, immobile, often inferotemporal in both eyes." }
 ],
 redFlags: [
  "Curtain, shadow or vision loss: on-call ophthalmologist the same day",
  "Shower of floaters, pigment or blood in the vitreous: a tear is likely",
  "New flashes in a myope or after cataract surgery: dilated exam within 24 h"
 ],
 cat: {
  vignette: "A 58-year-old myope after cataract surgery: flashes, a shower of floaters, an inferior shadow this morning.",
  algo: [
   { q: "Curtain, shadow or vision loss?", yes: { t: "On-call ophthalmologist the same day.", urgent: true }, yesGo: 3, no: "", noGo: 1 },
   { q: "New flashes or floaters?", yes: "", yesGo: 2, no: "No sign of a tear: keep examining." },
   { q: "Shower of floaters, blood or pigment?", yes: { t: "Tear likely: dilated exam the same day.", urgent: true }, yesGo: 3, no: "Probable PVD: dilated exam within 24 h." },
   { q: "Retina detached on dilated exam?", yes: "", yesGo: 4, no: "Tear: laser promptly; nothing: close follow-up." },
   { q: "Macula still on?", yes: { t: "Urgent surgery, as soon as possible.", urgent: true }, no: "Prompt surgery; central vision often incomplete." }
  ],
  phases: [
   { phase: "observation", items: ["PVD without a tear: explain the warning signs; follow-up as the ophthalmologist decides"] },
   { phase: "laser", items: ["Symptomatic horseshoe tear: laser (or cryotherapy) promptly"] },
   { phase: "chirurgie", items: ["Pneumatic retinopexy, scleral buckle or vitrectomy depending on the tear, age and lens status", "Gas bubble: prescribed head position; no flying, no altitude, no nitrous oxide while it lasts"] },
   { phase: "suivi", items: ["Examine the other eye; come back at once for new flashes, floaters or a curtain"] }
  ],
  local: "In Quebec, an optometrist can do the first dilated exam and refer to the on-call ophthalmologist. Surgery is done in a center with a retina surgeon, sometimes after transfer."
 },
 treatments: [
  { name: "Laser or cryotherapy of the tear", how: "Burns around the tear: the scar welds the retina to the pigment epithelium.", why: "Symptomatic tear without detachment.", pros: "In the clinic, in a few minutes.", cons: "Does not reattach a retina that is already detached.", cx: "New tear elsewhere, epiretinal membrane.", refer: "Promptly after diagnosis.", pitfall: "Thinking the eye is cured: come back with new symptoms." },
  { name: "Pneumatic retinopexy", how: "A gas bubble is injected into the eye, plus laser or cryotherapy; the head is positioned so the bubble closes the tear.", why: "Detachment from a superior tear, in a patient able to position.", pros: "No operating room; better vision at 1 year than vitrectomy in the PIVOT trial.", cons: "Strict positioning for several days; more reoperations.", cx: "New tears, failure.", pitfall: "No flying, altitude or nitrous oxide while the bubble is there." },
  { name: "Scleral buckle", how: "A silicone band sutured onto the sclera pushes the wall against the tear.", why: "Young phakic patient, dialysis at the ora, inferior detachment.", pros: "Keeps the lens.", cons: "Myopic shift, discomfort.", cx: "Diplopia, extrusion, infection." },
  { name: "Vitrectomy with tamponade", how: "The pulling vitreous is removed, then the retina is reattached under gas or silicone oil.", why: "Complex detachment, pseudophakia, vitreous hemorrhage.", pros: "Deals with multiple or hidden tears.", cons: "Positioning; cataract in a phakic eye.", cx: "Cataract, raised IOP, proliferative vitreoretinopathy (PVR)." }
 ],
 pearls: [
  { q: "Why is a superior detachment more pressing?", a: "Fluid sinks with gravity and reaches the macula quickly. A curtain rising from the bottom of the field (superior retina detached) is therefore more urgent." },
  { q: "New floaters, normal undilated fundus: do you reassure?", a: "No. The tear is in the periphery, invisible without dilation. About 14% of patients with acute flashes or floaters have a tear (Hollands, JAMA 2009): dilated exam within 24 h." },
  { q: "What do you tell a patient with PVD and no tear?", a: "Come back the same day for a shower of floaters, persistent flashes, a curtain or vision loss: a tear can appear in the weeks that follow (≈ 3% within 6 weeks)." }
 ],
 mnemonic: { title: "Alarm: “Flash, Shower, Curtain”", text: "**Flash** (the vitreous pulls), **Shower** of floaters (blood, pigment), **Curtain** (detachment): dilated exam, the same day for a curtain." },
 treatment: {
  first: [
   "**You**: acuity, finger fields; ask about flashes, a shower of floaters, a curtain. No reassurance without a dilated exam.",
   "**Ophthalmologist**: dilated fundus exam; laser for a tear, surgery for a detachment."
  ],
  refer: "Refer to ophthalmology: immediately (the same day) for a curtain, vision loss or a shower of floaters; otherwise within 24 h; a tear is treated with laser before detachment.",
  pitfall: [
   "**Undilated fundus** judged normal: the tear is in the periphery, invisible without dilation.",
   "**Nitrous oxide** during anesthesia with a gas bubble in the eye: the bubble expands and IOP soars."
  ],
  qc: ["An optometrist can do the first dilated exam.", "Gas bubble: no flying, no altitude; warn the anesthetist."]
 }
},
"r-oacr": {
 sources: [
  "AAO PPP Retinal and Ophthalmic Artery Occlusions (Flaxel CJ et al., Ophthalmology 2020); AAO Summary Benchmarks 2023",
  "AHA Scientific Statement: Management of Central Retinal Artery Occlusion (Mac Grory B et al., Stroke 2021)",
  "THEIA (Préterre C et al., Lancet Neurol 2025;24:909-919); TenCRAOS (N Engl J Med 2026;394:442-450)",
  "EULAR 2018, large-vessel vasculitis (Hellmich B et al., Ann Rheum Dis 2020;79:19-30)",
  "EyeWiki: Central Retinal Artery Occlusion"
 ],
 title: "Central retinal artery occlusion (CRAO)",
 oneLiner: "Sudden, painless loss of vision in one eye: a stroke of the eye; emergency at a stroke center and rule out arteritis.",
 definition: "An embolus or arteritis blocks the artery of the inner retina. It is a stroke of the eye: an immediate emergency.",
 anatomy: { text: "The central retinal artery, a branch of the ophthalmic artery (from the internal carotid), feeds the inner retinal layers; the choroid feeds the photoreceptors. The fovea has no inner retina: it depends on the choroid. Sometimes a cilioretinal artery from the choroidal circulation supplies part of the macula." },
 causal: {
  title: "From embolus to looming stroke",
  steps: [
   { label: "Embolus or arteritis", detail: "Carotid plaque, atrial fibrillation, a valve; over 50, giant cell arteritis (GCA).", kind: "cause" },
   { label: "Inner retina without oxygen", detail: "Ganglion cells die within hours; the edematous retina turns white.", kind: "mecanisme" },
   { label: "Cherry-red spot", detail: "The fovea, with no inner retina, shows the red choroid in the middle of the white.", kind: "signe" },
   { label: "Same source, other targets", detail: "Silent brain infarcts are common; stroke risk is high in the following days and weeks.", kind: "complication" },
   { label: "GCA: other eye at risk", detail: "Without corticosteroids, arteritis can strike the other eye within days.", kind: "complication" }
  ],
  levers: [
   { at: 0, label: "Urgent stroke work-up", detail: "Diffusion MRI, neck vessels, ECG and monitoring, echocardiography: find and treat the source." },
   { at: 4, label: "Corticosteroids for GCA", detail: "As soon as it is suspected (ESR, CRP and platelets drawn), without waiting for the biopsy: they protect the other eye." },
   { at: 3, label: "Secondary prevention", detail: "Antiplatelet or anticoagulant depending on the cause, statin, BP, smoking cessation: decided with the stroke team." },
   { at: 1, label: "Thrombolysis: under study", detail: "Two recent trials (alteplase, tenecteplase, under 4.5 h) showed no proven visual benefit: the stroke center decides." }
  ]
 },
 risk: [
  "Age > 60, hypertension, diabetes, dyslipidemia, smoking",
  "Carotid stenosis, atrial fibrillation, valve disease",
  "Over 50: temporal headache, jaw claudication, polymyalgia rheumatica (arteritis)",
  "Young: coagulopathy, vasculitis, drugs, dissection"
 ],
 presentation: [
  "Sudden, painless loss of vision in one eye (often counting fingers or worse)",
  "Sometimes preceded by amaurosis fugax (a transient veil)",
  "Over 50: headache, jaw pain when chewing, fever, weight loss",
  "White, quiet eye"
 ],
 exam: {
  signs: [
   { sign: "Marked RAPD", why: "Extensive retinal damage, confirmed at the bedside with no instrument." },
   { sign: "White, edematous retina, cherry-red spot", why: "The classic sign, but it may be missing in the first hours." },
   { sign: "Bright embolus at a bifurcation (Hollenhorst plaque)", why: "Cholesterol embolus: think carotid." },
   { sign: "Thin arteries, segmented blood column (“boxcarring”)", why: "Flow has stopped in the arterioles." },
   { sign: "Pale, swollen disc, indurated temporal artery", why: "Suggests giant cell arteritis: urgent corticosteroids." }
  ],
  tests: [
   { test: "ESR, CRP, blood count (platelets)", when: "Immediately from age 50", read: "Raised: GCA likely; corticosteroids without waiting for the biopsy." },
   { test: "Diffusion-weighted brain MRI, carotid imaging", when: "In the ED, the same day", read: "Silent infarcts, carotid stenosis to treat." },
   { test: "ECG, cardiac monitoring, echocardiography", when: "During the stroke work-up", read: "Atrial fibrillation or another cardiac source of emboli." },
   { test: "Macular OCT, angiography", when: "By the ophthalmologist", read: "Thickened, hyperreflective inner retina; delayed arterial filling." }
  ]
 },
 ddx: [
  { dx: "Arteritic ischemic optic neuropathy", clue: "Pale, swollen disc; GCA; the same corticosteroid emergency." },
  { dx: "Central retinal vein occlusion", clue: "Hemorrhages in all 4 quadrants, dilated veins; less abrupt loss." },
  { dx: "Retinal detachment", clue: "Flashes, floaters, curtain; elevated retina." },
  { dx: "Vitreous hemorrhage", clue: "Hidden fundus; diabetes or a tear." },
  { dx: "Amaurosis fugax", clue: "Transient loss over minutes: TIA work-up, just as urgent." }
 ],
 redFlags: [
  "Sudden painless vision loss = stroke. Emergency: immediately (the same day), like a stroke",
  "Age 50 or over: ESR, CRP, platelets; corticosteroids as soon as GCA is suspected",
  "Resolved amaurosis fugax: as urgent as a TIA"
 ],
 cat: {
  vignette: "A 71-year-old smoker: on waking, his right eye sees hand motion only. Right RAPD, no pain.",
  algo: [
   { q: "Sudden, painless vision loss?", yes: "", yesGo: 1, no: "Pain, red eye: another emergency (angle closure, keratitis)." },
   { q: "White retina, cherry-red spot or RAPD?", yes: { t: "CRAO likely: emergency immediately, like a stroke.", urgent: true }, yesGo: 2, no: "On-call ophthalmologist the same day: find the cause." },
   { q: "Age 50 or over?", yes: "", yesGo: 3, no: "Young: embolic source, coagulopathy, vasculitis." },
   { q: "Headache, jaw, PMR or raised ESR/CRP?", yes: { t: "GCA: IV methylprednisolone, then prednisone; biopsy within 2 weeks.", urgent: true }, no: "Stroke work-up: MRI, carotids, rhythm, echocardiography." }
  ],
  phases: [
   { phase: "medical", items: ["Stroke-center emergency: diffusion MRI, carotids, ECG and monitoring, echocardiography", "Age 50 or over: ESR, CRP, platelets; GCA with vision loss: IV methylprednisolone 250–1000 mg/day for up to 3 days, then prednisone 40–60 mg/day (EULAR 2018)", "IV thrombolysis: discussed by the stroke team if under 4.5 h; no proven visual benefit (THEIA 2025, TenCRAOS 2026)"] },
   { phase: "laser", items: ["Iris or retinal new vessels in the weeks that follow: panretinal laser, anti-VEGF"] },
   { phase: "suivi", items: ["Ophthalmology within a few weeks: look for iris rubeosis (neovascular glaucoma)", "Secondary prevention: antiplatelet or anticoagulant, statin, BP, smoking cessation"] }
  ],
  local: "In Quebec, send the patient to the ED of a hospital that treats stroke (neurology and MRI available), after calling ahead. Do not settle for an ophthalmology clinic appointment."
 },
 treatments: [
  { name: "Stroke work-up and management", how: "Brain and vascular imaging, search for arrhythmia and a cardiac source.", why: "Every non-arteritic CRAO: it is a stroke.", pros: "Prevents the brain stroke that often follows.", cons: "Does not restore vision.", cx: "None specific to the work-up.", refer: "Emergency: immediately (the same day), like a stroke.", pitfall: "Sending the patient to an ophthalmology clinic the following week." },
  { name: "Corticosteroids for giant cell arteritis", how: "Calm the inflammation of the artery wall.", why: "Suspected GCA: age 50 or over, symptoms, raised ESR or CRP.", pros: "Protect the other eye and the brain.", cons: "Many adverse effects.", cx: "Hyperglycemia, infection, osteoporosis, mood changes.", dose: "Vision loss: IV methylprednisolone 250–1000 mg/day for up to 3 days, then prednisone 40–60 mg/day; no vision loss: prednisone 40–60 mg/day from the start (EULAR 2018). IV treatment must not delay oral prednisone.", refer: "Without waiting for the biopsy (to be done within 2 weeks).", pitfall: "Waiting for the biopsy result before treating." },
  { name: "Intravenous thrombolysis", how: "Dissolves the clot (alteplase, tenecteplase).", why: "Discussed by the stroke team if under 4.5 h and no contraindication.", pros: "Same rationale as for brain stroke.", cons: "No proven visual benefit (THEIA 2025, TenCRAOS 2026).", cx: "Intracranial hemorrhage." },
  { name: "So-called conservative measures", how: "Ocular massage, paracentesis, IOP lowering, oxygen.", why: "Used historically.", pros: "Simple.", cons: "No proven benefit; must never delay transfer.", cx: "Paracentesis: infection, lens injury." }
 ],
 pearls: [
  { q: "Why does the fovea stay red?", a: "It has no inner retina: the intact choroid feeds it. So the red choroid shows through in the middle of a whitened retina." },
  { q: "What does a cilioretinal artery change?", a: "If it supplies the macula, part of central vision is spared and often recovers better." },
  { q: "Vision back after 10 minutes: do you reassure?", a: "No. Amaurosis fugax is a TIA of the eye: the same urgent work-up, plus ESR and CRP from age 50." }
 ],
 mnemonic: { title: "“Stroke, ESR, steroids”", text: "**Stroke**: stroke center; **ESR** (CRP, platelets) from age 50; **steroids** without waiting if arteritis suspected." },
 treatment: {
  first: [
   "**You, now**: acuity, RAPD, time of onset; from 50, ESR, CRP, platelets. Call the ED of a stroke center.",
   "**Stroke team and ophthalmologist**: MRI, carotids, rhythm; GCA with vision loss: IV methylprednisolone first, then prednisone."
  ],
  refer: "Emergency: immediately (the same day), like a stroke, to the ED of a stroke center, not an outpatient clinic; brain-stroke risk peaks in the following days.",
  pitfall: [
   "**Ocular massage or paracentesis**: no proven benefit; they never delay transfer.",
   "**Corticosteroids postponed** until the biopsy when GCA is suspected: the other eye can be lost."
  ],
  qc: ["Call the ED before transfer; ambulance if onset is recent.", "Temporal biopsy within 2 weeks of starting corticosteroids."]
 }
},
"r-ovr": {
 sources: [
  "AAO PPP Retinal Vein Occlusions (Flaxel CJ et al., Ophthalmology 2020); AAO Summary Benchmarks 2023",
  "SCORE2: bevacizumab non-inferior to aflibercept for central retinal vein occlusion edema (JAMA 2017)",
  "EyeWiki: Retinal Vein Occlusion"
 ],
 title: "Retinal vein occlusions (central and branch)",
 oneLiner: "Painless vision loss and flame hemorrhages, in one sector (branch) or everywhere (central): treat the edema, watch for new vessels.",
 definition: "A blocked retinal vein: blood and macular edema. Treat the edema, watch for new vessels.",
 anatomy: { text: "The central retinal vein leaves through the disc beside the artery, in a shared sheath; further out, arterioles and venules cross under a shared adventitia. A stiff artery (hypertension, atherosclerosis) compresses the vein at these points. The temporal arcades drain the macula." },
 causal: {
  title: "From a pinched crossing to new vessels",
  steps: [
   { label: "Compression at the crossing", detail: "A stiff artery and the shared sheath pinch the vein (branch); for the central vein, at the lamina cribrosa.", kind: "cause" },
   { label: "Thrombus, venous backflow", detail: "Upstream, the vein dilates and twists; capillary pressure rises.", kind: "mecanisme" },
   { label: "Hemorrhages in the territory", detail: "Flames and blots: one sector bounded by the horizontal raphe (branch) or all 4 quadrants (central).", kind: "signe" },
   { label: "Macular edema", detail: "Fluid builds up in the macula: the main cause of vision loss.", kind: "lesion" },
   { label: "Ischemia, VEGF, new vessels", detail: "Non-perfused retina releases VEGF: iris new vessels (neovascular glaucoma) or retinal ones (vitreous hemorrhage).", kind: "complication" }
  ],
  levers: [
   { at: 3, label: "Intravitreal anti-VEGF", detail: "Bevacizumab, ranibizumab or aflibercept dry the edema; repeated injections." },
   { at: 4, label: "Panretinal laser", detail: "Destroys the ischemic retina that makes VEGF: the new vessels regress." },
   { at: 0, label: "Risk factors", detail: "BP, diabetes, lipids, IOP if glaucoma: protect the other eye and the rest of the body." }
  ]
 },
 risk: [
  "Age > 50",
  "Hypertension (the most common), diabetes, dyslipidemia, smoking",
  "Glaucoma or ocular hypertension, especially for the central vein",
  "Young: coagulopathy, hyperviscosity, oestrogen contraception, vasculitis"
 ],
 presentation: [
  "Painless vision loss in one eye, often noticed on waking",
  "Branch: partial blur or a sector field defect; sometimes found by chance",
  "Central vein: more marked loss; RAPD in the ischemic form",
  "Later: red, painful eye if neovascular glaucoma develops"
 ],
 exam: {
  signs: [
   { sign: "Flame and blot hemorrhages", why: "One sector bounded by the horizontal raphe = branch; all 4 quadrants = central vein." },
   { sign: "Dilated, tortuous veins", why: "Backflow upstream of the obstruction." },
   { sign: "Many cotton-wool spots, RAPD", why: "Ischemic form: high risk of new vessels." },
   { sign: "IOP, vessels on the iris", why: "Glaucoma is often associated; rubeosis = neovascular glaucoma looming." }
  ],
  tests: [
   { test: "Macular OCT", when: "At diagnosis, then at every visit", read: "Thickening and cysts: guides injections." },
   { test: "Fluorescein angiography (or OCT angiography)", when: "By the ophthalmologist", read: "Non-perfused areas: risk of new vessels." },
   { test: "BP, glucose or HbA1c, lipid profile, CBC", when: "By the family physician, within the week", read: "Risk factors to treat; coagulation especially if young or bilateral." },
   { test: "Undilated iris exam and gonioscopy", when: "Monthly for 6 months if central vein", read: "Iris or angle new vessels: panretinal laser." }
  ]
 },
 ddx: [
  { dx: "Diabetic retinopathy", clue: "Both eyes, microaneurysms, exudates; not confined to one venous territory." },
  { dx: "Hypertensive retinopathy", clue: "Both eyes, cotton-wool spots; swollen disc in a hypertensive emergency." },
  { dx: "Ocular ischemic syndrome", clue: "Tight carotid stenosis: dilated but barely tortuous veins, peripheral hemorrhages, pain." },
  { dx: "Hyperviscosity retinopathy", clue: "Both eyes; myeloma, leukemia, polycythemia: CBC, protein electrophoresis." }
 ],
 redFlags: [
  "Red, painful eye, high IOP, vessels on the iris: neovascular glaucoma, the same day",
  "Ischemic central vein occlusion (RAPD, many cotton-wool spots): iris and angle monthly",
  "Occlusion in a young patient or both eyes: coagulation, hyperviscosity, vasculitis"
 ],
 cat: {
  vignette: "A 66-year-old woman, poorly controlled hypertension: blurred right eye on waking, superotemporal flame hemorrhages.",
  algo: [
   { q: "Hemorrhages in all 4 quadrants?", yes: "Central retinal vein occlusion.", yesGo: 1, no: "Branch occlusion: one sector.", noGo: 2 },
   { q: "RAPD, many cotton-wool spots?", yes: "Ischemic form: IOP, iris and angle monthly.", yesGo: 2, no: "Non-ischemic: can worsen, close follow-up.", noGo: 2 },
   { q: "Thickened macula on OCT, low vision?", yes: "Intravitreal anti-VEGF, monthly at first.", yesGo: 3, no: "Observation; treat the risk factors.", noGo: 3 },
   { q: "New vessels: iris, angle, retina?", yes: "Panretinal laser and anti-VEGF; same day if IOP high.", no: "Follow-up; BP, glucose, lipids by the family physician." }
  ],
  phases: [
   { phase: "medical", items: ["Macular edema: intravitreal anti-VEGF (bevacizumab, ranibizumab, aflibercept); dexamethasone implant second line", "Family physician: BP, glucose, lipids; IOP if glaucoma"] },
   { phase: "laser", items: ["Panretinal laser (sectoral for a branch) if new vessels", "Grid laser possible for branch edema"] },
   { phase: "suivi", items: ["Central vein: undilated iris exam and gonioscopy monthly for 6 months", "Injections spaced out according to OCT"] }
  ],
  local: "In Quebec, intravitreal injections are given in ophthalmology clinics, often in series over months: keeping appointments matters a great deal. The family physician manages BP, diabetes and lipids."
 },
 treatments: [
  { name: "Intravitreal anti-VEGF", how: "Blocks VEGF: less leakage, the macular edema shrinks.", why: "Macular edema with vision loss; new vessels (as an adjunct).", pros: "Vision gains in the large trials.", cons: "Repeated injections for months.", cx: "Endophthalmitis (rare), transient IOP rise, retinal detachment.", dose: "Bevacizumab 1.25 mg (off-label), ranibizumab 0.5 mg or aflibercept 2 mg, monthly at first.", refer: "Macular edema: within days to weeks.", pitfall: "Red, painful eye and falling vision a few days after an injection: endophthalmitis, call the same day." },
  { name: "Dexamethasone implant", how: "A slow-release corticosteroid placed in the vitreous.", why: "Edema resistant to anti-VEGF, or monthly injections not feasible.", pros: "Effect lasting several months.", cons: "Cataract, IOP rise.", cx: "Steroid-induced glaucoma, cataract, endophthalmitis." },
  { name: "Panretinal laser", how: "Peripheral burns: the ischemic retina makes less VEGF.", why: "New vessels on the iris, in the angle or on the retina.", pros: "Lasting effect.", cons: "Loss of peripheral field and night vision.", cx: "Transient macular edema, pain." },
  { name: "Risk factor treatment", how: "BP, diabetes, lipids, smoking; IOP if glaucoma.", why: "Every vein occlusion.", pros: "Protects the other eye and the heart.", cons: "Does not unblock the vein.", cx: "Depends on the drugs." }
 ],
 pearls: [
  { q: "Why does a branch occlusion respect the horizontal raphe?", a: "The superior and inferior temporal veins each drain their own half of the retina without crossing the raphe. Blood therefore stays in the sector of the blocked vein." },
  { q: "What is “90-day glaucoma”?", a: "After an ischemic central vein occlusion, iris new vessels can close the angle, often within the first 3 months: hence the monthly iris and angle exam." },
  { q: "What work-up do you ask the family physician for?", a: "BP, glucose or HbA1c, lipid profile, CBC. In a young patient or if both eyes are involved: coagulation, hyperviscosity, vasculitis." }
 ],
 treatment: {
  first: [
   "**You**: acuity, RAPD, IOP if possible, BP in the office; order glucose or HbA1c, lipids, CBC.",
   "**Ophthalmologist**: OCT, angiography; anti-VEGF for macular edema; laser for new vessels."
  ],
  refer: "Refer to ophthalmology: within the week; the same day for a red, painful eye with high IOP (neovascular glaucoma); macular edema responds better when treated early.",
  pitfall: [
   "**Forgetting BP and glucose**: the occlusion signals a general vascular risk.",
   "**Stopping anti-VEGF** as soon as vision improves: the edema often recurs."
  ],
  qc: ["The family physician does the vascular work-up; the ophthalmologist follows the eye.", "Injections in the clinic, often in series: plan transport and a companion."]
 }
},
"r-diabete": {
 sources: [
  "Diabetes Canada 2018 Clinical Practice Guidelines, chapter 30 “Retinopathy” (Altomare F, Kherani A, Lovshin J, Can J Diabetes 2018;42 Suppl 1:S210-S216) and chapter 36 “Diabetes and Pregnancy”",
  "AAO PPP Diabetic Retinopathy (Flaxel CJ et al., Ophthalmology 2020); AAO Summary Benchmarks 2023",
  "ETDRS: the 4-2-1 rule for severe non-proliferative disease"
 ],
 title: "Diabetic retinopathy",
 oneLiner: "Often silent until advanced: screen at diagnosis (type 2) or from 5 years after onset (type 1), then refer by severity.",
 definition: "Diabetes damages the retinal capillaries: leakage, ischemia, new vessels. Silent for a long time, it must be screened for.",
 anatomy: { text: "The inner retina is fed by watertight capillaries (the blood–retinal barrier); the macula, at the center, provides fine vision. When capillaries close, the ischemic retina releases VEGF (vascular endothelial growth factor), which makes vessels leak and grow fragile new ones." },
 causal: {
  title: "From damaged capillary to bleeding new vessel",
  steps: [
   { label: "Damaged capillaries", detail: "Pericyte loss, thickened basement membrane: microaneurysms, first hemorrhages.", kind: "cause" },
   { label: "Leakage: exudates, macular edema", detail: "The barrier gives way: lipids (hard exudates) and fluid build up; at the center, vision drops.", kind: "lesion" },
   { label: "Capillary closure, ischemia", detail: "Cotton-wool spots, blot hemorrhages, venous beading, IRMA: severe non-proliferative disease.", kind: "mecanisme" },
   { label: "VEGF: new vessels", detail: "On the disc or retina (proliferative disease), on the iris (neovascular glaucoma).", kind: "lesion" },
   { label: "Hemorrhage, traction", detail: "New vessels bleed into the vitreous and pull on the retina: tractional detachment.", kind: "complication" }
  ],
  levers: [
   { at: 0, label: "Glucose and BP", detail: "HbA1c ≤ 7% in general and controlled BP slow onset and progression." },
   { at: 1, label: "Intravitreal anti-VEGF", detail: "First line for center-involving macular edema." },
   { at: 3, label: "Panretinal laser or anti-VEGF", detail: "Make the new vessels of proliferative disease regress." },
   { at: 4, label: "Vitrectomy", detail: "Non-clearing vitreous hemorrhage, tractional detachment." }
  ]
 },
 risk: ["Duration of diabetes (the strongest factor)", "High HbA1c, hypertension, dyslipidemia", "Pregnancy, especially in type 1 diabetes", "Diabetic kidney disease", "Very rapid HbA1c drop: possible transient worsening"],
 presentation: ["No symptoms until an advanced stage", "Blurred or fluctuating vision: macular edema", "A shower of floaters, a sudden veil: vitreous hemorrhage", "A curtain: tractional detachment"],
 exam: {
  signs: [
   { sign: "Microaneurysms, dot and blot hemorrhages", why: "First signs: non-proliferative disease." },
   { sign: "Hard exudates near the fovea, thickened retina", why: "Macular edema: vision loss, to treat." },
   { sign: "Hemorrhages in 4 quadrants, venous beading, IRMA", why: "Severe non-proliferative disease (4-2-1 rule): high risk of new vessels." },
   { sign: "New vessels on the disc or elsewhere", why: "Proliferative disease: prompt referral." },
   { sign: "Iris rubeosis", why: "Neovascular glaucoma looming." }
  ],
  tests: [
   { test: "Retinal photographs or dilated fundus exam", when: "Type 2: at diagnosis; type 1: from 5 years after onset (from age 15)", read: "Severity grading: sets the next interval." },
   { test: "Macular OCT", when: "Vision loss or exudates near the center", read: "Center-involving edema or not: guides anti-VEGF." },
   { test: "Fluorescein angiography", when: "By the ophthalmologist, as needed", read: "Non-perfused areas, subtle new vessels." },
   { test: "HbA1c, BP, lipid profile, kidney function", when: "At diabetes follow-up", read: "Modifiable drivers of progression." }
  ]
 },
 ddx: [
  { dx: "Hypertensive retinopathy", clue: "Thin arterioles, nipped crossings, cotton-wool spots; few microaneurysms." },
  { dx: "Retinal vein occlusion", clue: "One eye, one venous territory, tortuous veins." },
  { dx: "Radiation retinopathy", clue: "Prior radiotherapy to the head or eye." },
  { dx: "Ocular ischemic syndrome", clue: "Carotid stenosis, mid-peripheral hemorrhages, one eye only." }
 ],
 redFlags: ["Shower of floaters or a sudden veil: vitreous hemorrhage, urgent ophthalmology", "New vessels, rubeosis or high IOP: ophthalmologist within days", "Pregnancy (pre-existing diabetes): eye exam in the first trimester"],
 cat: {
  vignette: "A 52-year-old man, type 2 diabetes for 12 years, never had an eye exam. No symptoms.",
  algo: [
   { q: "Veil, shower of floaters, curtain?", yes: { t: "Vitreous hemorrhage or detachment: urgent ophthalmology.", urgent: true }, no: "", noGo: 1 },
   { q: "Examined before: photos or dilated fundus?", yes: "", yesGo: 2, no: "Examine now, then read the result.", noGo: 2 },
   { q: "No retinopathy on the exam?", yes: "Type 1: every year; type 2: every 1–2 years.", no: "", noGo: 3 },
   { q: "New vessels or severe non-proliferative disease?", yes: { t: "Ophthalmologist within days: panretinal laser or anti-VEGF.", urgent: true }, no: "", noGo: 4 },
   { q: "Center-involving macular edema?", yes: "Ophthalmologist within a few weeks: anti-VEGF.", no: "Mild or moderate: exam every 6–12 months." }
  ],
  phases: [
   { phase: "observation", items: ["No retinopathy: type 1 every year; type 2 every 1–2 years (Diabetes Canada)", "Mild to moderate: exam every 6–12 months; severe: every 3–4 months"] },
   { phase: "medical", items: ["HbA1c ≤ 7% in general, BP, lipids; fenofibrate possible on top of a statin (type 2, established retinopathy)", "Center-involving macular edema: intravitreal anti-VEGF"] },
   { phase: "laser", items: ["Proliferative disease: panretinal laser (or anti-VEGF)", "Non-center-involving edema: focal laser possible"] },
   { phase: "chirurgie", items: ["Vitrectomy: persistent vitreous hemorrhage, tractional detachment"] }
  ],
  local: "In Quebec, optometrists often do the screening and refer to an ophthalmologist as soon as retinopathy threatens vision. The family physician checks that the exam is done and that the result comes back."
 },
 treatments: [
  { name: "Glucose and BP control", how: "Slows capillary damage.", why: "Every person with diabetes.", pros: "Prevents onset and progression.", cons: "Slow effect; a very rapid HbA1c drop can transiently worsen retinopathy.", cx: "Hypoglycemia.", pitfall: "Intensifying without having advanced retinopathy examined." },
  { name: "Intravitreal anti-VEGF", how: "Blocks VEGF: less leakage, new vessels regress.", why: "Center-involving macular edema; proliferative disease (an alternative to laser).", pros: "Better vision than laser for central edema.", cons: "Repeated injections.", cx: "Endophthalmitis (rare), transient IOP rise.", dose: "Bevacizumab 1.25 mg (off-label), ranibizumab 0.5 mg or aflibercept 2 mg, monthly at first." },
  { name: "Panretinal laser", how: "Peripheral burns: less ischemic retina, so less VEGF.", why: "Proliferative disease, especially high-risk.", pros: "Lasting effect, few visits.", cons: "Loss of peripheral field, reduced night vision.", cx: "Macular edema, pain." },
  { name: "Fenofibrate", how: "Mechanism poorly understood, independent of lipids.", why: "Type 2 diabetes with established retinopathy, on top of a statin.", pros: "Slows progression (Diabetes Canada, grade A).", cons: "Replaces neither the eye exam nor eye treatment.", cx: "Creatinine rise, myalgia." },
  { name: "Vitrectomy", how: "Removes blood from the vitreous and the pulling membranes.", why: "Persistent hemorrhage, tractional detachment.", pros: "Restores vision if the macula is healthy.", cons: "Operating-room surgery.", cx: "Cataract, retinal detachment, recurrent hemorrhage." }
 ],
 pearls: [
  { q: "Why screen a patient who sees well?", a: "Even proliferative disease can cause no symptoms. Treated in time, laser and anti-VEGF greatly reduce the risk of severe vision loss; found at the hemorrhage stage, the outlook is poorer." },
  { q: "What is the 4-2-1 rule?", a: "Severe non-proliferative disease: hemorrhages in all 4 quadrants, or venous beading in 2, or IRMA in 1. One criterion is enough: high risk of proliferative disease, refer promptly." },
  { q: "Pregnancy in a woman with type 1 diabetes: what about the eyes?", a: "An exam ideally before conception, then in the first trimester, as needed during pregnancy and within the year after delivery (Diabetes Canada): retinopathy can progress." }
 ],
 mnemonic: { title: "Severe disease: “4-2-1”", text: "Hemorrhages in **4** quadrants, venous beading in **2**, IRMA in **1**: one criterion is enough." },
 treatment: {
  first: [
   "**You**: check the date of the last eye exam and arrange it; aim for HbA1c, BP, lipids; make sure the result comes back to you.",
   "**Ophthalmologist**: grading, OCT; anti-VEGF for central edema; panretinal laser or anti-VEGF for proliferative disease."
  ],
  refer: "Refer to ophthalmology: as an emergency for a sudden veil or floaters; within days for new vessels or severe disease; within a few weeks for macular edema; treated in time, retinopathy rarely causes blindness.",
  pitfall: [
   "**Waiting for symptoms** before having the eyes examined: proliferative disease can be silent.",
   "**Rapid HbA1c drop** (intensified insulin, semaglutide) with advanced retinopathy: possible transient worsening, watch the eyes."
  ],
  qc: ["Screening is often done by the optometrist; the result must come back to the treating physician.", "Pregnancy: exam before conception or in the first trimester."]
 }
},
"r-dmla": {
 sources: [
  "AAO PPP Age-Related Macular Degeneration (Flaxel CJ et al., Ophthalmology 2020); AAO Summary Benchmarks 2023",
  "National Eye Institute: About AREDS and AREDS2 (formulation and indications, accessed November 2026)",
  "AREDS2 Research Group, JAMA 2013 (lutein and zeaxanthin in place of beta-carotene)"
 ],
 title: "Age-related macular degeneration (dry and neovascular)",
 oneLiner: "After 50, drusen then atrophy (dry) or new vessels (wet): any new distortion of straight lines calls for referral within days.",
 definition: "The macula ages: drusen, then atrophy (dry) or leaking new vessels (wet). The wet form can be treated, but fast.",
 anatomy: { text: "Beneath the photoreceptors, the pigment epithelium feeds them and recycles their waste; it rests on Bruch’s membrane, above the choroid. The macula, rich in cones, provides fine vision, reading and face recognition." },
 causal: {
  title: "From drusen to scar",
  steps: [
   { label: "Drusen under the epithelium", detail: "Lipid waste builds up under the pigment epithelium; large drusen = intermediate AMD.", kind: "cause" },
   { label: "Dry form: atrophy", detail: "The epithelium and cones disappear in patches (geographic atrophy): slow loss over years.", kind: "lesion" },
   { label: "Wet form: new vessels", detail: "Vessels from the choroid break through Bruch’s membrane.", kind: "mecanisme" },
   { label: "Fluid, blood: metamorphopsia", detail: "They leak and bleed under the macula: wavy lines, a central spot, over days or weeks.", kind: "signe" },
   { label: "Disciform scar", detail: "Without treatment, a fibrous scar destroys central vision.", kind: "complication" }
  ],
  levers: [
   { at: 0, label: "AREDS2 and smoking cessation", detail: "Intermediate AMD (or advanced in one eye): AREDS2 supplements; quitting smoking lowers the risk." },
   { at: 3, label: "Intravitreal anti-VEGF", detail: "Dries the new vessels; repeated injections, often for years." },
   { at: 3, label: "Amsler and prompt referral", detail: "Catch the wet form early: the sooner treatment starts, the more vision is kept." }
  ]
 },
 risk: ["Age > 50, especially > 75", "Smoking (the big modifiable factor)", "Family history, European ancestry", "Large drusen, pigment changes, advanced AMD in the other eye"],
 presentation: ["Wavy straight lines (metamorphopsia), a central spot", "Trouble reading and recognizing faces; periphery preserved", "Dry: slow loss over years; wet: over days or weeks", "Often: drusen found in a patient with no symptoms"],
 exam: {
  signs: [
   { sign: "Yellowish drusen in the macula", why: "Large drusen or pigment changes = intermediate AMD: AREDS2." },
   { sign: "Sharply demarcated patches of atrophy", why: "Geographic atrophy: advanced dry AMD." },
   { sign: "Blood or fluid under the macula, gray-green elevation", why: "New vessels: wet AMD, to treat promptly." },
   { sign: "Distorted or missing lines on the Amsler grid", why: "A functional sign of wet AMD, usable at home." }
  ],
  tests: [
   { test: "Amsler grid, one eye at a time", when: "In the office, and regularly at home if intermediate AMD", read: "New wavy or missing lines: referral within days." },
   { test: "Macular OCT", when: "By the optometrist or ophthalmologist", read: "Fluid in or under the retina = active wet AMD." },
   { test: "Angiography (fluorescein, OCT angiography)", when: "By the ophthalmologist, for wet AMD", read: "Confirms and locates the new vessels." }
  ]
 },
 ddx: [
  { dx: "Central serous chorioretinopathy", clue: "Younger (30–50), corticosteroids, stress; serous elevation without drusen." },
  { dx: "Epiretinal membrane", clue: "Cellophane sheen, folds on OCT; slowly progressive metamorphopsia." },
  { dx: "Macular hole", clue: "A sharp central spot, a round hole on OCT." },
  { dx: "Diabetic macular edema", clue: "Diabetes, exudates, microaneurysms." },
  { dx: "Hydroxychloroquine toxicity", clue: "Ring-shaped damage around the fovea, long-term treatment (dedicated topic)." }
 ],
 redFlags: ["New metamorphopsia or central spot: ophthalmology within days", "Blood under the macula on fundus exam: urgent referral", "Red, painful eye, falling vision after an injection: endophthalmitis, the same day"],
 cat: {
  vignette: "A 78-year-old ex-smoker with known drusen: door frames have looked wavy for 5 days.",
  algo: [
   { q: "New metamorphopsia or central spot?", yes: "Possible wet AMD: ophthalmology within days.", yesGo: 1, no: "", noGo: 2 },
   { q: "Fluid or blood on OCT?", yes: "Intravitreal anti-VEGF, monthly at first.", no: "Another cause: membrane, macular hole, central serous." },
   { q: "Large drusen or advanced AMD in one eye?", yes: "AREDS2, stop smoking, Amsler at home.", yesGo: 3, no: "Small drusen: no AREDS2; follow-up exam." },
   { q: "Geographic atrophy affecting vision?", yes: "Low-vision rehabilitation; ask the ophthalmologist about newer treatments.", no: "Follow-up; come back quickly if lines look wavy." }
  ],
  phases: [
   { phase: "observation", items: ["Early AMD: follow-up exam, Amsler, stop smoking", "Intermediate AMD: AREDS2, Amsler at home one eye at a time"] },
   { phase: "medical", items: ["Wet AMD: intravitreal anti-VEGF (bevacizumab, ranibizumab, aflibercept), monthly then spaced out according to OCT"] },
   { phase: "suivi", items: ["Low-vision rehabilitation if vision drops in both eyes", "Anti-VEGF: do not miss appointments"] }
  ],
  local: "In Quebec, anti-VEGF injections are given in ophthalmology clinics, often for years. If vision drops, refer to the public network’s low-vision rehabilitation services (CISSS or CIUSSS)."
 },
 treatments: [
  { name: "AREDS2 supplements", how: "Antioxidants and zinc slow progression to advanced AMD.", why: "Intermediate AMD, or advanced AMD in one eye.", pros: "Progression reduced by about 25% (AREDS).", cons: "No effect in early AMD; they do not prevent onset.", cx: "Digestive upset (zinc).", dose: "Vitamin C 500 mg, vitamin E 400 IU, lutein 10 mg, zeaxanthin 2 mg, zinc 80 mg, copper 2 mg daily.", pitfall: "The old beta-carotene formula in a smoker or ex-smoker: lung cancer risk." },
  { name: "Intravitreal anti-VEGF", how: "Blocks VEGF: the new vessels leak less and regress.", why: "Active wet AMD.", pros: "Stabilizes vision in most, sometimes improves it.", cons: "Repeated injections, often for years.", cx: "Endophthalmitis (rare), transient IOP rise, pigment epithelial tear.", dose: "Bevacizumab 1.25 mg (off-label), ranibizumab 0.5 mg or aflibercept 2 mg; monthly at first.", refer: "As soon as wet AMD is suspected, within days." },
  { name: "Smoking cessation", how: "Reduces oxidative stress on the macula.", why: "Every patient who smokes.", pros: "The only big modifiable risk factor.", cons: "Hard; help often needed.", cx: "None." },
  { name: "Low-vision rehabilitation", how: "Magnifiers, lighting, electronic aids, training in eccentric viewing.", why: "Low vision in both eyes.", pros: "Preserves independence: reading, cooking, safety.", cons: "Does not restore vision.", cx: "None." }
 ],
 pearls: [
  { q: "Why does AREDS2 no longer contain beta-carotene?", a: "Beta-carotene raises the risk of lung cancer in smokers; AREDS2 replaced it with lutein and zeaxanthin." },
  { q: "Supplements for every patient with a few small drusen?", a: "No. AREDS showed no benefit in early AMD; supplements target intermediate AMD or advanced AMD in one eye." },
  { q: "How is the Amsler grid used?", a: "Reading glasses on, one eye covered, look at the central dot: new wavy, blurred or missing lines mean an eye visit within days." }
 ],
 treatment: {
  first: [
   "**You**: acuity, Amsler one eye at a time; stop smoking; AREDS2 only for intermediate AMD or advanced AMD in one eye.",
   "**Ophthalmologist**: OCT, angiography; anti-VEGF for wet AMD."
  ],
  refer: "Refer to ophthalmology: within days (under a week) for new metamorphopsia or a central spot; the same day for a red, painful eye after an injection; otherwise routine follow-up.",
  pitfall: [
   "**Beta-carotene** (old AREDS formula) in a smoker or ex-smoker: lung cancer.",
   "**Blaming a cataract** for recent vision loss with wavy lines: missed wet AMD."
  ],
  qc: ["Anti-VEGF in ophthalmology clinics, often for years.", "Low vision: public-network low-vision rehabilitation."]
 }
},
"r-hta": {
 sources: [
  "Wong TY, Mitchell P. Hypertensive retinopathy, N Engl J Med 2004 (mild, moderate, severe classification)",
  "EyeWiki: Hypertensive Retinopathy (Keith-Wagener-Barker, Wong-Mitchell, prise en charge)",
  "AHA Scientific Statement: Management of Elevated Blood Pressure in the Acute Care Setting (Bress AP et al., Hypertension 2024)",
  "Hypertension Canada Primary Care Guideline (CMAJ 2025;197:E549)"
 ],
 title: "Hypertensive retinopathy",
 oneLiner: "Thin arterioles and nipped crossings when chronic; hemorrhages, cotton-wool spots and a swollen disc with very high BP: hypertensive emergency.",
 definition: "Blood pressure that is too high damages the retinal arterioles. A swollen disc with hemorrhages signals a hypertensive emergency.",
 anatomy: { text: "Retinal arterioles regulate themselves (autoregulation): they constrict when BP rises. They can be seen directly on fundus exam, a window on the microcirculation of the brain and kidney." },
 causal: {
  title: "From a tightening arteriole to a swelling disc",
  steps: [
   { label: "Vasoconstriction, sclerosis", detail: "Chronic high BP: narrowed arterioles, thickened walls (“copper wiring”), nipped artery–vein crossings.", kind: "cause" },
   { label: "The barrier gives way", detail: "A severe surge: the wall fails; flame hemorrhages, hard exudates.", kind: "mecanisme" },
   { label: "Micro-infarcts", detail: "Closed arterioles: cotton-wool spots (ischemic nerve fibers).", kind: "lesion" },
   { label: "Swollen disc, macular star", detail: "Disc edema and exudates in a star: malignant stage, organ damage.", kind: "signe" },
   { label: "Damage to other organs", detail: "The same process in the brain (encephalopathy, stroke), kidney and heart.", kind: "complication" }
  ],
  levers: [
   { at: 3, label: "Controlled BP lowering", detail: "In hospital, often IV: about 10–15% of mean arterial pressure in the first hour, no more than 25% on day 1." },
   { at: 0, label: "Long-term treatment", detail: "Systolic target < 130 mmHg if tolerated (Hypertension Canada 2025)." },
   { at: 4, label: "Look for other organ damage", detail: "Creatinine, urinalysis, ECG, troponin, brain imaging depending on symptoms." }
  ]
 },
 risk: ["Poorly controlled or untreated hypertension, medication not taken", "Secondary hypertension: kidney, hyperaldosteronism, pheochromocytoma, coarctation", "Pre-eclampsia", "Cocaine, amphetamines"],
 presentation: ["Often no symptoms (chronic form)", "Emergency: blurred vision, headache, nausea, confusion", "Chest pain, dyspnoea, oliguria depending on the organs involved", "Found on fundus exam of a severely hypertensive patient"],
 exam: {
  signs: [
   { sign: "Thin arterioles, nipped crossings, copper wiring", why: "Chronic hypertension (mild Wong-Mitchell grade)." },
   { sign: "Flame hemorrhages, cotton-wool spots, exudates", why: "Moderate grade; with very high BP, look for an emergency." },
   { sign: "Swollen disc, macular star", why: "Severe (malignant) grade: hypertensive emergency." },
   { sign: "BP in both arms, neurological signs", why: "Encephalopathy, stroke, dissection: they change the lowering target." }
  ],
  tests: [
   { test: "Repeated BP, in both arms", when: "Immediately", read: "Above 180/110 with organ damage = hypertensive emergency." },
   { test: "Creatinine, electrolytes, urinalysis, CBC with smear", when: "In the ED", read: "Kidney damage, thrombotic microangiopathy." },
   { test: "ECG, troponin, brain imaging", when: "Depending on symptoms", read: "Cardiac or brain involvement." },
   { test: "Dilated fundus exam or photo", when: "By the ophthalmologist, as needed", read: "Grading; follow-up of regression." }
  ]
 },
 ddx: [
  { dx: "Papilledema (raised intracranial pressure)", clue: "Both eyes, normal or mildly raised BP; headaches, brain imaging." },
  { dx: "Diabetic retinopathy", clue: "Many microaneurysms, known diabetes." },
  { dx: "Retinal vein occlusion", clue: "One eye, one venous territory." },
  { dx: "Neuroretinitis", clue: "One eye, macular star, often infectious (Bartonella)." }
 ],
 redFlags: ["Swollen disc or hemorrhages with very high BP: hypertensive emergency, to the ED now", "Headache, confusion, chest pain, oliguria: other organs involved", "Pregnancy, high BP and blurred vision: pre-eclampsia, obstetric emergency"],
 cat: {
  vignette: "A 45-year-old man: headache, blurred vision, BP 230/140. Swollen discs, cotton-wool spots.",
  algo: [
   { q: "BP 180/110 or higher?", yes: "", yesGo: 1, no: "Chronic hypertension: treat as an outpatient, fundus at follow-up." },
   { q: "Swollen disc, hemorrhages, cotton-wool spots?", yes: { t: "Hypertensive emergency: admit, controlled IV lowering.", urgent: true }, yesGo: 2, no: "", noGo: 3 },
   { q: "Stroke, dissection or pre-eclampsia?", yes: { t: "A target specific to each situation: specialized team.", urgent: true }, no: "About 10–15% of MAP in the first hour, ≤ 25% on day 1." },
   { q: "Other organ damage: brain, heart, kidney?", yes: { t: "Hypertensive emergency: admit, controlled lowering.", urgent: true }, no: "No damage: no rapid lowering; adjust oral treatment." }
  ],
  phases: [
   { phase: "medical", items: ["Hypertensive emergency: admission, titratable IV antihypertensive; about 10–15% of mean BP in the first hour, no more than 25% on day 1", "Then switch to oral; long term, systolic target < 130 mmHg if tolerated"] },
   { phase: "suivi", items: ["Follow-up fundus exam: hemorrhages and spots fade as BP comes down; arteriolar changes remain", "Look for secondary hypertension in the young or if resistant"] }
  ],
  local: "In Quebec, a hypertensive emergency is treated in the ED or intensive care (internal medicine); the ophthalmologist confirms and documents the fundus. Hypertension follow-up goes back to the family physician."
 },
 treatments: [
  { name: "Controlled BP lowering (hypertensive emergency)", how: "A titratable IV antihypertensive, in a monitored setting.", why: "Very high BP with organ damage, including severe retinopathy.", pros: "Stops organ damage.", cons: "Too fast, it can cause ischemia (brain, kidney, optic nerve).", cx: "Hypotension, ischemic stroke.", refer: "ED, the same day.", pitfall: "Normalizing BP within minutes." },
  { name: "Long-term hypertension treatment", how: "Oral drugs and lifestyle, routine follow-up.", why: "Any hypertensive retinopathy.", pros: "Acute lesions regress; prevents stroke and retinal vascular occlusions.", cons: "Arteriolar changes remain.", cx: "Depends on the drugs.", dose: "Systolic target < 130 mmHg if tolerated (Hypertension Canada 2025)." },
  { name: "Secondary hypertension work-up", how: "Kidney, aldosterone and renin, metanephrines, coarctation depending on context.", why: "Young patient, resistant or malignant hypertension.", pros: "Sometimes a curable cause.", cons: "Many tests.", cx: "None specific to the work-up." }
 ],
 pearls: [
  { q: "What separates the chronic form from the emergency?", a: "Thin arterioles and nipped crossings = long-standing hypertension. Hemorrhages, cotton-wool spots and above all a swollen disc with very high BP = hypertensive emergency." },
  { q: "Why not normalize BP all at once?", a: "The organs have adapted to high pressure (shifted autoregulation): a sudden drop starves them of blood. Lower by about 10–15% in the first hour, no more than 25% on day 1." },
  { q: "Swollen discs, BP 240/130: MRI first?", a: "No: it is first a hypertensive emergency, so treat the BP; imaging follows the neurological signs. The picture can mimic raised intracranial pressure." }
 ],
 mnemonic: { title: "Wong-Mitchell: “Thin, Leak, Swollen”", text: "**Thin** (mild: thin arterioles, nipped crossings), **Leak** (moderate: hemorrhages, spots, exudates), **Swollen** (severe: swollen disc = emergency)." },
 treatment: {
  first: [
   "**You**: repeat BP, fundus; creatinine, urinalysis, ECG; to the ED for a swollen disc or hemorrhages with very high BP.",
   "**ED, internal medicine**: controlled IV lowering; **ophthalmologist**: confirm and follow the fundus."
  ],
  refer: "Refer: immediately to the ED for a swollen disc, hemorrhages or cotton-wool spots with BP ≥ 180/110; this is organ damage; chronic hypertension without acute signs: family physician.",
  pitfall: [
   "**Short-acting nifedipine** (sublingual) or any abrupt drop: brain or optic nerve ischemia.",
   "**Blaming a swollen disc on raised intracranial pressure** without measuring BP."
  ],
  qc: ["Hypertensive emergency: ED or intensive care; the ophthalmologist documents the fundus.", "Hypertension follow-up by the family physician."]
 }
}
,
"r-dpv": {
 sources: [
  "AAO PPP Posterior Vitreous Detachment, Retinal Breaks, and Lattice Degeneration (Flaxel CJ et al., Ophthalmology 2020); AAO Summary Benchmarks 2023",
  "Hollands H et al., Acute-onset floaters and flashes, JAMA 2009;302:2243-9",
  "EyeWiki: Posterior Vitreous Detachment"
 ],
 title: "Posterior vitreous detachment and retinal tear",
 oneLiner: "Floaters and flashes after 50: usually a benign PVD, but about 1 in 7 hides a retinal tear.",
 definition: "The vitreous, liquefied with age, separates from the retina. It is usually benign, but by pulling, it can tear the retina.",
 anatomy: { text: "The vitreous is a gel of collagen and water, attached to the retina mostly at its base (in the periphery), at the disc, at the macula and along the vessels. With age it liquefies and shrinks, then separates from the posterior retina, often between 50 and 70, earlier in myopes." },
 causal: {
  title: "From liquefying gel to a tear",
  steps: [
   { label: "Vitreous syneresis", detail: "The gel liquefies in pockets with age; earlier with myopia, cataract surgery or trauma.", kind: "cause" },
   { label: "Posterior detachment", detail: "The vitreous separates from the disc and macula: Weiss ring and floaters.", kind: "mecanisme" },
   { label: "Traction on the retina", detail: "Where it stays attached (base, lattice, vessels), it pulls: flashes, sometimes bleeding.", kind: "mecanisme" },
   { label: "Horseshoe tear", detail: "A flap of retina is torn off; a ruptured vessel causes vitreous hemorrhage.", kind: "lesion" },
   { label: "Retinal detachment", detail: "Without laser, fluid passes under the retina: a curtain, then the macula.", kind: "complication" }
  ],
  levers: [
   { at: 1, label: "Dilated exam and advice", detail: "Within 24 h: look for a tear; explain when to come back." },
   { at: 3, label: "Laser or cryotherapy", detail: "Welds the retina around a symptomatic tear: prevents detachment." },
   { at: 4, label: "Surgery", detail: "If the detachment is already there: see the Retinal detachment topic." }
  ]
 },
 risk: ["Age 50–70", "Myopia (earlier PVD)", "Cataract surgery, YAG laser capsulotomy", "Trauma, intraocular inflammation", "Lattice degeneration"],
 presentation: ["New floaters: a ring, cobweb, flies", "Brief flashes, in the periphery, mostly in dim light", "Vision usually normal", "A shower of black dots or a veil: blood in the vitreous"],
 exam: {
  signs: [
   { sign: "Weiss ring in front of the disc", why: "Confirms posterior vitreous detachment." },
   { sign: "Pigment in the anterior vitreous (Shafer sign)", why: "Strongly suggests a tear." },
   { sign: "Vitreous hemorrhage", why: "A tear is common: full dilated exam or B-scan." },
   { sign: "Peripheral horseshoe tear", why: "Seen with scleral depression; symptomatic = laser promptly." }
  ],
  tests: [
   { test: "Acuity, confrontation fields", when: "Every patient with floaters or flashes", read: "Vision loss or a field defect: tear or detachment more likely." },
   { test: "Dilated fundus exam with scleral depression", when: "Within 24 h; same day for a shower of floaters, blood or a curtain", read: "Tear, lattice, detachment." },
   { test: "B-scan ultrasound", when: "If the fundus is hidden", read: "Detached vitreous; retina flat or detached." },
   { test: "Re-examination", when: "Within a few weeks, as the ophthalmologist decides", read: "A tear can appear later (≈ 3% within 6 weeks)." }
  ]
 },
 ddx: [
  { dx: "Retinal tear or detachment", clue: "Pigment, blood, curtain, vision loss." },
  { dx: "Vitreous hemorrhage from another cause", clue: "Proliferative diabetes, vein occlusion: history, other eye." },
  { dx: "Migraine aura", clue: "Zigzags in both eyes that vanish within 20–30 min." },
  { dx: "Asteroid hyalosis", clue: "Small shiny white dots in the vitreous, no acute symptoms." },
  { dx: "Posterior uveitis (vitritis)", clue: "Vitreous cells, vision loss, often both eyes." }
 ],
 redFlags: ["Curtain or vision loss: probable detachment, on-call ophthalmologist the same day", "Shower of floaters, blood or pigment in the vitreous: probable tear, the same day", "New symptoms after a PVD judged benign: re-examine without delay"],
 cat: {
  vignette: "A 62-year-old woman: a gray ring floating before her right eye, flashes at night. Vision 6/6.",
  algo: [
   { q: "Curtain or vision loss?", yes: { t: "Probable detachment: on-call ophthalmologist the same day.", urgent: true }, no: "", noGo: 1 },
   { q: "Shower of floaters, blood or pigment?", yes: { t: "Probable tear: dilated exam the same day.", urgent: true }, yesGo: 2, no: "Dilated exam within 24 h.", noGo: 2 },
   { q: "Tear on dilated exam?", yes: "Symptomatic: laser or cryotherapy promptly.", no: "Simple PVD: return advice, planned re-exam." }
  ],
  phases: [
   { phase: "observation", items: ["PVD without a tear: explain the warning signs; re-examination within a few weeks, as the ophthalmologist decides"] },
   { phase: "laser", items: ["Symptomatic horseshoe tear: laser (or cryotherapy) promptly", "Asymptomatic tear: treatment discussed according to type and context"] },
   { phase: "suivi", items: ["Come back the same day for a shower of floaters, persistent flashes, a curtain or vision loss", "Other eye: PVD likely in the following months or years"] }
  ],
  local: "In Quebec, many patients first see an optometrist, who does the dilated exam and refers to an ophthalmologist if a tear is found."
 },
 treatments: [
  { name: "Advice and re-examination", how: "Explain the warning signs; re-examine the periphery within a few weeks.", why: "PVD without a tear.", pros: "Catches a late tear.", cons: "Floaters often persist for months.", cx: "None." },
  { name: "Laser of the tear", how: "Two or three rows of burns around the tear: the scar welds the retina down.", why: "Symptomatic horseshoe tear.", pros: "In the clinic; prevents detachment.", cons: "Does not prevent tears elsewhere.", cx: "Epiretinal membrane, new tear.", refer: "Promptly after diagnosis." },
  { name: "Cryotherapy", how: "Cold applied through the sclera creates the same scar.", why: "Very peripheral tear or cloudy media (vitreous blood).", pros: "Possible when laser does not get through.", cons: "More uncomfortable.", cx: "Inflammation, proliferative vitreoretinopathy." }
 ],
 pearls: [
  { q: "How do you tell PVD flashes from a migraine aura?", a: "PVD gives brief flashes in one eye, in the periphery and in dim light. An aura draws zigzags that spread over 20–30 min, in both eyes, even with the eyes closed." },
  { q: "Will the floaters go away?", a: "They often fade over a few months. What matters: report any sudden change (a shower, persistent flashes, a curtain)." },
  { q: "Why re-examine a PVD without a tear?", a: "A tear can appear in the weeks that follow (about 3% within 6 weeks, Hollands 2009), especially if new floaters appear." }
 ],
 treatment: {
  first: ["**You**: acuity, finger fields; look for a shower of floaters, blood, a curtain; explain the warning signs.", "**Ophthalmologist or optometrist**: dilated exam with scleral depression; laser if there is a tear."],
  refer: "Refer: immediately (the same day) for a shower of floaters, blood, a curtain or vision loss; otherwise a dilated exam within 24 h; a tear treated early does not become a detachment.",
  pitfall: ["**Reassuring without dilating**: the tear is in the periphery.", "**Ignoring a change in symptoms** after a first normal exam: the tear can come later."],
  qc: ["Optometrist or ophthalmologist for the first dilated exam.", "Written return advice."]
 }
},
"r-endophtalmie": {
 sources: [
  "Endophthalmitis Vitrectomy Study Group, Arch Ophthalmol 1995;113:1479-96",
  "NLM Clinical Alert: Endophthalmitis Vitrectomy Study (vitrectomy if light perception only; no benefit from IV antibiotics)",
  "AAO Summary Benchmarks 2023 (report pain or redness quickly after an injection)"
 ],
 title: "Endophthalmitis after surgery or intravitreal injection",
 oneLiner: "An operated or injected eye that becomes painful, red and sees less, with a hypopyon: endophthalmitis until proven otherwise, the same day.",
 definition: "An infection inside the eye, a few days after surgery or an injection. Ophthalmologist the same day.",
 anatomy: { text: "The vitreous, a gel with no vessels or defenses, is an ideal culture medium. Bacteria come mostly from the patient’s own eyelid and conjunctival flora; they enter through an incision (cataract) or the needle (intravitreal injection)." },
 causal: {
  title: "From the wound to an infected vitreous",
  steps: [
   { label: "Surface bacteria", detail: "Mostly coagulase-negative staphylococci from the eyelids; they enter through the wound or the needle.", kind: "cause" },
   { label: "Growth in the vitreous", detail: "With no local defenses, they multiply within hours or days.", kind: "mecanisme" },
   { label: "Intense inflammation", detail: "Pain, redness, vision loss; cells, hypopyon, cloudy vitreous.", kind: "signe" },
   { label: "Destroyed retina", detail: "Toxins and inflammation damage the retina: possible permanent vision loss.", kind: "complication" }
  ],
  levers: [
   { at: 0, label: "Prevention", detail: "Povidone-iodine 5% before every injection; intracameral antibiotic at the end of cataract surgery." },
   { at: 1, label: "Intravitreal antibiotics", detail: "Vancomycin and ceftazidime injected into the vitreous after a tap, the same day." },
   { at: 3, label: "Vitrectomy if light perception", detail: "In the EVS, immediate vitrectomy helped only eyes reduced to light perception." }
  ]
 },
 risk: ["Cataract surgery, especially with capsule rupture or a leaking wound (Adult cataract topic)","Intravitreal injection", "Filtering bleb (glaucoma): late endophthalmitis", "Blepharitis, diabetes, immunosuppression", "Penetrating trauma, intraocular foreign body"],
 presentation: ["Pain and vision loss that worsen a few days after the procedure", "Red eye, swollen eyelids", "Hypopyon: a white level in the anterior chamber", "Reduced red reflex (cloudy vitreous)"],
 exam: {
  signs: [
   { sign: "Acuity: light perception only?", why: "Guides treatment: light perception = vitrectomy (EVS)." },
   { sign: "Hypopyon, cells and fibrin in the anterior chamber", why: "Intense inflammation; a hypopyon is sometimes absent." },
   { sign: "Cloudy vitreous, reduced red reflex", why: "Vitreous involvement: B-scan if the fundus is hidden." },
   { sign: "Pain that worsens after the procedure", why: "After cataract surgery or an injection, the eye should feel better every day." }
  ],
  tests: [
   { test: "Acuity, IOP, slit lamp", when: "Immediately", read: "Hypopyon, cloudy vitreous; light perception or better." },
   { test: "B-scan ultrasound", when: "If the fundus is hidden", read: "Echoes in the vitreous; retina flat or not." },
   { test: "Vitreous tap for culture", when: "By the ophthalmologist, at the time of the injections", read: "Identifies the organism; never delays antibiotics." }
  ]
 },
 ddx: [
  { dx: "Toxic anterior segment syndrome (TASS)", clue: "12–48 h after cataract surgery: limbus-to-limbus corneal haze, little pain, clear vitreous." },
  { dx: "Usual postoperative inflammation", clue: "Improves day by day on drops, no hypopyon." },
  { dx: "Sterile inflammation after injection", clue: "Little pain, vision less affected; only the ophthalmologist can tell." },
  { dx: "Endogenous endophthalmitis", clue: "No surgery: bacteremia or fungemia (catheter, IV drug use, endocarditis)." }
 ],
 redFlags: ["Operated or injected eye that is painful, red and sees less: ophthalmologist the same day", "Hypopyon after an eye procedure: endophthalmitis until proven otherwise", "Never treat it as conjunctivitis or postpone the exam"],
 cat: {
  vignette: "A 76-year-old man, anti-VEGF injection 3 days ago: red, painful eye, hypopyon.",
  algo: [
   { q: "Recent eye surgery or injection?", yes: "", yesGo: 1, no: "No procedure: uveitis, keratitis or endogenous endophthalmitis." },
   { q: "Pain, redness, vision getting worse?", yes: { t: "Probable endophthalmitis: ophthalmologist the same day.", urgent: true }, yesGo: 2, no: "Usual inflammation: follow-up as the surgeon decides." },
   { q: "Light perception only?", yes: { t: "Urgent vitrectomy and intravitreal antibiotics.", urgent: true }, no: { t: "Tap and intravitreal antibiotics, the same day.", urgent: true } }
  ],
  phases: [
   { phase: "medical", items: ["Vitreous tap for culture, then intravitreal vancomycin 1 mg/0.1 mL and ceftazidime 2.25 mg/0.1 mL, the same day", "IV antibiotics: no proven benefit in the EVS (after cataract surgery)"] },
   { phase: "chirurgie", items: ["Immediate vitrectomy if vision is reduced to light perception (EVS)"] },
   { phase: "suivi", items: ["Review the next day and the following days; repeat injection depending on course and culture"] }
  ],
  local: "In Quebec, reach the surgeon or the on-call ophthalmologist directly: the patient must be seen the same day, weekends included."
 },
 treatments: [
  { name: "Intravitreal antibiotics", how: "Injected directly into the vitreous, after a tap for culture.", why: "Any suspected bacterial endophthalmitis.", pros: "High concentration where the bacteria are.", cons: "Sometimes need repeating.", cx: "Retinal toxicity (rare), retinal detachment.", dose: "Vancomycin 1 mg/0.1 mL and ceftazidime 2.25 mg/0.1 mL.", refer: "The same day.", pitfall: "Waiting for the culture before injecting." },
  { name: "Vitrectomy", how: "Removes the infected vitreous, bacteria and toxins.", why: "Vision reduced to light perception (EVS); worsening despite injections.", pros: "Better final vision in that group (20/40: 33% vs 11%).", cons: "Urgent operating-room surgery.", cx: "Retinal detachment, cataract." },
  { name: "Prevention", how: "Povidone-iodine 5% on the surface before an injection; intracameral antibiotic at the end of cataract surgery.", why: "Any intraocular surgery or injection.", pros: "Lowers the risk of infection.", cons: "True iodine allergy: another antiseptic.", cx: "Surface irritation." }
 ],
 pearls: [
  { q: "Why not just oral or IV antibiotics?", a: "They penetrate the vitreous poorly; in the EVS, IV antibiotics added nothing. What counts is intravitreal antibiotics, the same day." },
  { q: "Hazy cornea and little pain the day after cataract surgery: endophthalmitis?", a: "Not necessarily: toxic anterior segment syndrome (TASS) appears within 12–48 h, with limbus-to-limbus corneal haze, little pain and a clear vitreous. Endophthalmitis tends to come after a few days, with increasing pain. When in doubt: the same day." },
  { q: "What do you tell a patient who receives injections?", a: "Come back the same day if the eye becomes red, painful or sees less in the days after the injection." }
 ],
 treatment: {
  first: ["**You**: acuity, look for a hypopyon; no antibiotic drops “in the meantime”. Call the surgeon or the on-call ophthalmologist now.", "**Ophthalmologist**: tap and intravitreal antibiotics the same day; vitrectomy if light perception."],
  refer: "Refer: immediately, the same day, to the on-call ophthalmologist or the surgeon; the retina can be lost within hours.",
  pitfall: ["**Antibiotic drops** for “conjunctivitis” in an operated or injected eye: missed endophthalmitis.", "**Oral or IV antibiotics alone**: they do not reach the vitreous well enough."],
  qc: ["Reach the surgeon or the on-call ophthalmologist directly, weekends included.", "Written return advice for every injected patient."]
 }
},
"r-hcq": {
 title: "Hydroxychloroquine retinal toxicity",
 oneLiner: "Prescribed for lupus or arthritis, it can damage the macula with no symptoms: dose by real weight, baseline exam, screening from year 5.",
 definition: "Over the long term, hydroxychloroquine silently damages the photoreceptors around the fovea. The damage is irreversible: we screen to find it before central vision drops.",
 anatomy: { text: "The macula, at the center of the retina, gives fine vision. The photoreceptors of the parafoveal region, just around the fovea, are affected first; the fovea itself is spared for a long time. In patients of Asian ancestry, the damage tends to sit away from the fovea, near the vascular arcades." },
 causal: {
  title: "From a daily pill to a bull's-eye",
  steps: [
   { label: "High dose, long duration", detail: "Risk depends on the dose per kilo of real weight and on duration; kidney failure and tamoxifen raise it.", kind: "cause" },
   { label: "Photoreceptors damaged", detail: "Around the fovea, the photoreceptors thin first. OCT sees it; the fundus stays normal.", kind: "mecanisme" },
   { label: "Parafoveal ring", detail: "The loss draws a ring, with the fovea spared; in Asian patients, farther from the fovea.", kind: "lesion" },
   { label: "Ring scotoma on the 10-2", detail: "A ring of missed points in the central field, which the patient does not notice.", kind: "signe" },
   { label: "Bull's-eye maculopathy", detail: "Late stage: atrophy visible on the fundus, central vision affected, sometimes progressing even after stopping.", kind: "complication" }
  ],
  levers: [
   { at: 0, label: "Dose by real weight", detail: "5 mg/kg/day or less of real weight: risk under 2% for 10 years." },
   { at: 2, label: "OCT and 10-2 field", detail: "Find the ring before symptoms: baseline exam, then yearly from year 5 (sooner if at risk)." },
   { at: 4, label: "Stopping: a shared decision", detail: "The only measure that limits what follows; a shared decision, never on a borderline result alone." }
  ]
 },
 risk: [
  "Dose above 5 mg/kg/day of real weight",
  "Duration: risk rises after 5 years, clearly after 10",
  "Kidney failure: the drug accumulates",
  "Tamoxifen at the same time (about 4 to 5 times the risk)",
  "Pre-existing macular disease (AMD, dystrophy)"
 ],
 presentation: [
  "No symptoms at first: the patient sees well",
  "Normal fundus at first; bull's-eye only late",
  "Later: difficulty reading, a spot or missing letters near the center",
  "Irreversible damage: hence screening"
 ],
 exam: {
  signs: [
   { sign: "Parafoveal thinning of the outer layers on OCT", why: "First objective sign, long before the bull's-eye." },
   { sign: "Ring or paracentral scotoma on the 10-2 field", why: "To be confirmed by a second test before concluding." },
   { sign: "Bull's-eye on the fundus", why: "Late stage: a normal fundus does not rule out early toxicity." },
   { sign: "Pericentral damage in patients of Asian ancestry", why: "Away from the fovea: a narrow OCT scan and a 10-2 can miss it." }
  ],
  tests: [
   { test: "Macular OCT (SD-OCT)", when: "Baseline if macular disease; yearly screening from year 5", read: "Parafoveal thinning of the outer layers; wider scan if Asian ancestry." },
   { test: "Automated 10-2 visual field", when: "With the OCT; 24-2 or 30-2 if Asian ancestry", read: "Partial or complete ring scotoma, to be confirmed on a repeat test." },
   { test: "Autofluorescence and multifocal ERG", when: "With the retina specialist, if OCT or field is doubtful", read: "Confirm the damage objectively; specialized equipment and reading." },
   { test: "Fundus alone, Amsler grid, color vision", when: "Not to be used for screening", read: "Too late or not sensitive: they replace neither OCT nor the 10-2." }
  ]
 },
 ddx: [
  { dx: "AMD", clue: "Drusen, central damage and not a ring." },
  { dx: "Advanced glaucoma", clue: "Paracentral 10-2 defects too; the disc and macular OCT settle it." },
  { dx: "Hereditary macular dystrophy", clue: "Damage without a drug, often familial, younger." },
  { dx: "Chloroquine", clue: "Same damage, lower threshold (about 2.3 mg/kg/day)." },
  { dx: "Unreliable 10-2 field", clue: "Fatigue, errors, an isolated defect: repeat the test before concluding." }
 ],
 redFlags: [
  "Dose above 5 mg/kg/day of real weight: review with the prescriber",
  "Kidney disease or tamoxifen: screen every year, without waiting 5 years",
  "Defect on the 10-2 or OCT: retina specialist, do not stop the drug on your own"
 ],
 cat: {
  vignette: "A 52-year-old woman with lupus, hydroxychloroquine 400 mg/day for 6 years, 58 kg: no symptoms, never screened.",
  algo: [
   { q: "Dose above 5 mg/kg of real weight?", yes: "Review the dose with the prescriber, by real weight.", yesGo: 1, no: "", noGo: 1 },
   { q: "Baseline macular exam done?", yes: "", yesGo: 2, no: "Plan it, within the first year at the latest.", noGo: 2 },
   { q: "Kidney disease, tamoxifen or macular disease?", yes: "Yearly screening without waiting 5 years: OCT and 10-2.", yesGo: 3, no: "Yearly screening from 5 years of treatment.", noGo: 3 },
   { q: "Abnormality on OCT or field?", yes: "Retina specialist to confirm; stopping decided with the prescriber.", no: "Keep yearly screening; review the dose every year." }
  ],
  phases: [
   { phase: "observation", items: ["No risk factor: baseline exam, then yearly screening from year 5"] },
   { phase: "medical", items: ["Dose of 5 mg/kg/day or less of real weight, reviewed at every visit: weight, kidneys, tamoxifen"] },
   { phase: "suivi", items: ["Confirmed toxicity: stopping discussed with the prescriber; damage can progress even after stopping"] },
   { phase: "escalade", items: ["Doubtful result: autofluorescence and multifocal ERG with the retina specialist"] }
  ],
  local: "In Quebec, the rheumatologist or family doctor prescribes; who arranges the screening varies by setting: note it in the chart from the start."
 },
 treatments: [
  { name: "Adjust the dose to real weight", how: "5 mg/kg/day or less: 60 kg, 300 mg; 80 kg, 400 mg.", why: "The daily dose per kilo is the most modifiable factor.", pros: "Risk under 2% for 10 years.", cons: "The prescriber weighs eye risk against disease control.", cx: "Silent overdose in a thin person or one who has lost weight." },
  { name: "Screening with OCT and 10-2 field", how: "Macular OCT and central visual field, repeated if the result is doubtful.", why: "Find the damage before it is visible or felt.", pros: "Sensitive well before the bull's-eye.", cons: "An isolated field defect can be a false positive.", cx: "Hasty stopping of a useful drug on a borderline result." },
  { name: "Confirmation tests", how: "Fundus autofluorescence and multifocal ERG, with the retina specialist.", why: "Doubtful result, Asian ancestry, associated macular disease.", pros: "Objective measures.", cons: "Specialized equipment and reading.", cx: "Delay before the decision." },
  { name: "Stopping the drug", how: "Decided with the patient, the prescriber and the ophthalmologist.", why: "Confirmed toxicity.", pros: "The only measure that limits what follows.", cons: "No treatment has proven effective; damage can progress.", cx: "Loss of central vision if found late." }
 ],
 pearls: [
  { q: "Why real weight and not ideal weight?", a: "Ideal weight overdoses a thin person. The AAO recommends real weight: a fixed 400 mg/day stays within 5 mg/kg only from 80 kg up." },
  { q: "Normal fundus after 8 years of treatment: do you reassure her?", a: "No. A bull's-eye is a late stage. Macular OCT and the 10-2 field find the damage much earlier." },
  { q: "Which other drugs harm the eye?", a: "**Corticosteroids**: raised IOP and cataract (see the Steroid-induced and uveitic glaucoma topic). **Topiramate**: angle closure in both eyes (see the Primary angle closure topic). **Ethambutol**: optic neuropathy, color vision; check vision every month. **Amiodarone**: benign cornea verticillata, rarely an optic neuropathy." }
 ],
 sources: [
  "AAO, Marmor MF et al., Recommendations on screening for chloroquine and hydroxychloroquine retinopathy (2016 revision), Ophthalmology 2016;123:1386-94",
  "ACR, AAD, RDS and AAO, 2020 joint statement on hydroxychloroquine and retinal toxicity, Arthritis Rheumatol 2021;73:908-11",
  "Melles RB, Marmor MF, The risk of toxic retinopathy in patients on long-term hydroxychloroquine therapy, JAMA Ophthalmol 2014;132:1453-60",
  "Canadian Rheumatology Association: position statements on hydroxychloroquine (Dec 2024) and on OCT monitoring (Dec 2025)",
  "EyeWiki: Ethambutol Optic Neuropathy; Amiodarone Associated Optic Neuropathy"
 ],
 compare: {
  title: "Normal or affected macula",
  normal: { caption: "Continuous photoreceptors around the fovea" },
  patho: { caption: "Parafoveal ring: outer layers thinned, fovea spared", reveal: [
   "A ring around the fovea: photoreceptors are missing in places, while the fovea at the center is still spared.",
   "On OCT, the outer layers thin on each side of the fovea; the fundus itself looks normal.",
   "In patients of Asian ancestry, the ring sits farther from the fovea."
  ] }
 },
 treatment: {
  first: [
   "**You**: real weight, dose per kilo, duration; ask about kidneys and tamoxifen; plan the baseline exam, then screening.",
   "**Ophthalmologist**: OCT, 10-2 field, confirmation tests; stopping discussed with the prescriber."
  ],
  refer: "Refer to ophthalmology: routine follow-up for screening (baseline exam, then yearly from year 5); this week if new central vision loss or a new spot.",
  pitfall: [
   "**Ideal weight**, or a fixed 400 mg dose in someone under 80 kg: silent overdose.",
   "**Stopping the drug on your own** on a borderline result: decide with the prescriber."
  ],
  qc: ["Who orders the screening (prescriber or ophthalmology) varies: agree on it in the chart from the start.", "Asian ancestry: wider OCT scan and 24-2 or 30-2 field."]
 }
}

});

G.OPH_EN.hy = Object.assign(G.OPH_EN.hy || {}, {
 "r-decollement": {
  essentials: [
   "New **flashes and floaters**: PVD until proven otherwise; about 14% have a tear.",
   "**Curtain** or vision loss: on-call ophthalmologist **the same day**.",
   "Only a **dilated fundus exam** sees the periphery, where tears arise.",
   "Tear: **laser** in the clinic; detachment: surgery before the **macula** comes off.",
   "Gas bubble in the eye: **no flying, no altitude, no nitrous oxide**."
  ],
  cloze: [
   "Brown pigment in the anterior vitreous ([[Shafer]] sign): a tear is likely.",
   "A superior retinal detachment gives a curtain in the [[inferior|lower]] field.",
   "Intraocular gas bubble: [[nitrous oxide|N2O]] is contraindicated during anesthesia.",
   "Vitreous hemorrhage hiding the fundus: [[B-scan|ultrasound|B-scan ultrasound]] to see the retina.",
   "Macula still on: [[urgent|as soon as possible]] surgery, before central vision drops."
  ],
  triage: [
   { s: "A 60-year-old man: a few floaters and one flash since yesterday, normal vision and fields.", u: "rapide", why: "Probable PVD: dilated exam within 24 h and return advice (curtain, shower, vision loss)." },
   { s: "A 45-year-old myope: a shadow rising from the bottom of the right field since this morning, acuity 6/9.", u: "urgent", why: "Superior detachment, macula probably still on: on-call ophthalmologist the same day." },
   { s: "PVD without a tear diagnosed 3 weeks ago; floaters stable and less bothersome.", u: "routine", why: "Usual course: planned follow-up; come back if symptoms change." }
  ],
  cues: ["Flashes, shower of floaters, inferior curtain", "“Tobacco dust” pigment in the vitreous"]
 },
 "r-oacr": {
  essentials: [
   "**Sudden, painless** loss of vision in one eye: a **stroke of the eye** until proven otherwise.",
   "Emergency: **immediately (the same day), like a stroke**; MRI, carotids, rhythm, echocardiography.",
   "From **age 50**: ESR, CRP, platelets; **corticosteroids** without waiting for biopsy if GCA suspected.",
   "White retina and **cherry-red spot**: the fovea is still fed by the choroid.",
   "Massage, paracentesis, thrombolysis: **no proven visual benefit**; do not delay the work-up."
  ],
  cloze: [
   "A bright cholesterol embolus at an arterial bifurcation: [[Hollenhorst]] plaque.",
   "The fovea stays red because it is fed by the [[choroid]].",
   "Transient loss of vision in one eye for a few minutes: amaurosis [[fugax]], the same work-up as a TIA.",
   "CRAO and jaw claudication at 75: think of [[giant cell]] arteritis.",
   "A [[cilioretinal]] artery can spare part of the macula."
  ],
  triage: [
   { s: "A 68-year-old man: painless loss of vision in the left eye 1 h ago, left RAPD.", u: "urgent", why: "Probable CRAO. Emergency: immediately (the same day), like a stroke; ESR, CRP, platelets." },
   { s: "A 79-year-old woman: sudden blur in the right eye, temporal headache, pain when chewing for 2 weeks.", u: "urgent", why: "Probable GCA: ESR, CRP, platelets and corticosteroids the same day." },
   { s: "A 66-year-old man: a black veil over the right eye for 5 minutes yesterday, normal vision today.", u: "urgent", why: "Amaurosis fugax = TIA. Emergency: immediately (the same day), like a stroke." }
  ],
  cues: ["Sudden painless loss, RAPD, cherry-red spot", "Bright embolus at an arterial bifurcation"]
 },
 "r-ovr": {
  essentials: [
   "**Flame** hemorrhages: one sector = **branch**; 4 quadrants = **central vein**.",
   "Main cause of vision loss: **macular edema**, treated with intravitreal **anti-VEGF**.",
   "**Ischemic** form: new vessels, **neovascular glaucoma**; iris and angle monthly at first.",
   "Work-up: **BP**, glucose, lipids, CBC; **IOP** (glaucoma often associated).",
   "Young or both eyes involved: **coagulation**, hyperviscosity, vasculitis."
  ],
  cloze: [
   "The hemorrhages of a branch occlusion stop at the [[horizontal raphe|raphe]].",
   "After an ischemic central vein occlusion, watch for [[neovascular]] glaucoma.",
   "First-line treatment of macular edema is an intravitreal [[anti-VEGF|anti VEGF]] injection.",
   "A branch occlusion usually starts at an [[arteriovenous|artery-vein|AV]] crossing.",
   "The main systemic risk factor for vein occlusions is [[hypertension|high blood pressure]]."
  ],
  triage: [
   { s: "A 70-year-old woman: blurred right eye for 4 days, hemorrhages in one sector, acuity 6/18.", u: "rapide", why: "Branch occlusion with likely macular involvement: ophthalmology within the week, BP measured." },
   { s: "A 68-year-old man, central vein occlusion 2 months ago: red, painful eye, IOP 48 mmHg.", u: "urgent", why: "Neovascular glaucoma: ophthalmologist the same day." },
   { s: "A 57-year-old man: old branch hemorrhages found by chance, acuity 6/6, dry macula.", u: "routine", why: "Ophthalmology follow-up and risk factor control." }
  ],
  cues: ["Flames in one sector, raphe respected", "Hemorrhages in 4 quadrants, tortuous veins"]
 },
 "r-diabete": {
  essentials: [
   "**Screen**: type 2 at diagnosis; type 1 from 5 years after onset (from age 15).",
   "No retinopathy: type 1 **every year**, type 2 **every 1–2 years** (Diabetes Canada).",
   "**New vessels** or severe non-proliferative disease: ophthalmologist **within days**.",
   "Center-involving macular edema: **anti-VEGF**; proliferative disease: **panretinal laser** or anti-VEGF.",
   "HbA1c, **BP**, lipids; **pregnancy**: eye exam in the first trimester."
  ],
  cloze: [
   "Severe non-proliferative disease: hemorrhages in 4 quadrants, venous beading in 2, [[IRMA]] in 1.",
   "Proliferative disease is treated with [[panretinal|PRP]] laser or anti-VEGF.",
   "Type 2 diabetes without retinopathy: next eye exam in [[1–2 years|1-2 years|2 years]].",
   "Type 1 diabetes: first screening [[5 years|five years]] after diagnosis, from age 15.",
   "On top of a statin, [[fenofibrate]] can slow established retinopathy (type 2)."
  ],
  triage: [
   { s: "Type 2 diabetes for 15 years: a sudden veil and a shower of black dots in the right eye this morning.", u: "urgent", why: "Probable vitreous hemorrhage: urgent ophthalmology, B-scan if the fundus is hidden." },
   { s: "Screening photos: new vessels on the disc, vision 6/6, no symptoms.", u: "rapide", why: "Proliferative disease: ophthalmologist within days (panretinal laser or anti-VEGF)." },
   { s: "Type 2 diabetes for 3 years, no retinopathy at the last exam a year ago.", u: "routine", why: "Next screening in about 1 year (1–2 year interval)." }
  ],
  cues: ["Fan of new vessels on the disc", "Ring of hard exudates around the macula"]
 },
 "r-dmla": {
  essentials: [
   "New **metamorphopsia** after 50: wet AMD until proven otherwise, ophthalmology **within days**.",
   "Wet AMD: intravitreal **anti-VEGF**, repeated injections.",
   "**AREDS2**: intermediate AMD or advanced in one eye; useless in early AMD.",
   "**Smoking**: the big modifiable factor; no **beta-carotene** for smokers.",
   "**Amsler** one eye at a time, at home, if large drusen."
  ],
  cloze: [
   "Yellowish deposits under the pigment epithelium are called [[drusen]].",
   "Advanced dry AMD is called [[geographic]] atrophy.",
   "AREDS2 replaced beta-carotene with lutein and [[zeaxanthin]].",
   "Straight lines that look wavy are [[metamorphopsia]].",
   "The new vessels of wet AMD break through [[Bruch’s|Bruch's|Bruch]] membrane."
  ],
  triage: [
   { s: "An 80-year-old woman: for 3 days, wavy lines and a gray spot in the center of the right eye.", u: "rapide", why: "Probable wet AMD: ophthalmology within days, anti-VEGF." },
   { s: "A 72-year-old man: a few small drusen on fundus exam, vision 6/6, no symptoms.", u: "routine", why: "Early AMD: no AREDS2; follow-up, stop smoking, Amsler." },
   { s: "A patient on anti-VEGF: red, painful eye, falling vision 3 days after the injection.", u: "urgent", why: "Possible endophthalmitis: ophthalmologist the same day." }
  ],
  cues: ["Wavy lines, central spot, over 50", "Yellowish drusen clustered in the macula"]
 },
 "r-hta": {
  essentials: [
   "Thin arterioles, **nipped crossings**: chronic hypertension, note it, not an emergency.",
   "**Hemorrhages, cotton-wool spots**: moderate grade; with very high BP, look for an emergency.",
   "**Swollen disc** and BP ≥ 180/110: **hypertensive emergency**, to the ED.",
   "**Controlled** lowering: about 10–15% in the first hour, no more than 25% on day 1.",
   "Young or resistant hypertension: look for **secondary hypertension**."
  ],
  cloze: [
   "White, fluffy retinal micro-infarcts are [[cotton-wool]] spots.",
   "Hard exudates radiating around the fovea form a [[macular star|star]].",
   "Retinopathy with a swollen disc and very high BP: [[hypertensive]] emergency.",
   "Avoid sublingual [[nifedipine]]: BP drops too fast.",
   "The three-grade classification (mild, moderate, severe) is Wong and [[Mitchell]]’s."
  ],
  triage: [
   { s: "A 48-year-old man: headache, blurred vision, BP 228/134, swollen discs.", u: "urgent", why: "Hypertensive emergency: ED now, controlled IV lowering." },
   { s: "A 64-year-old woman, treated hypertension: nipped crossings on fundus exam, normal vision, BP 142/88.", u: "routine", why: "Mild chronic retinopathy: adjust treatment, usual follow-up." },
   { s: "A woman 32 weeks pregnant: BP 168/112, headache, blurred vision.", u: "urgent", why: "Possible severe pre-eclampsia: obstetric emergency now." }
  ],
  cues: ["Swollen discs, macular star, BP 230/140", "Nipped artery–vein crossings, copper wiring"]
 },
 "r-dpv": {
  essentials: [
   "**PVD**: the vitreous separates, often between 50 and 70; Weiss ring, floaters, flashes.",
   "About **1 in 7** hides a **tear**: dilated exam within 24 h.",
   "**Shower of floaters**, blood or pigment: probable tear, **the same day**.",
   "Symptomatic horseshoe tear: **laser** promptly.",
   "Advice: come back for a shower, persistent flashes, a **curtain**, vision loss."
  ],
  cloze: [
   "The gray ring floating in front of the disc after a PVD is the [[Weiss]] ring.",
   "With age, the vitreous liquefies: this is [[syneresis]].",
   "A symptomatic horseshoe tear is treated with [[laser|photocoagulation|cryotherapy]].",
   "PVD flashes come from vitreous [[traction]] on the retina.",
   "After a simple PVD, a tear appears within 6 weeks in about [[3%|3 %|3 percent]] of patients."
  ],
  triage: [
   { s: "A 64-year-old man: a floating ring and flashes for 2 days, normal vision, no shadow.", u: "rapide", why: "Probable PVD: dilated exam within 24 h, return advice." },
   { s: "A 58-year-old woman, PVD seen 10 days ago: this morning, a new shower of black dots.", u: "urgent", why: "Changing symptoms: possible tear or hemorrhage, dilated exam the same day." },
   { s: "A 70-year-old man: floaters stable for 2 years, previous exams normal.", u: "routine", why: "Old, stable PVD: nothing urgent; usual advice." }
  ],
  cues: ["Weiss ring in front of the disc", "Brief flashes, one eye, in dim light"]
 },
 "r-endophtalmie": {
  essentials: [
   "An **operated or injected** eye that becomes painful, red and sees less: **endophthalmitis**, the same day.",
   "**Hypopyon** and cloudy vitreous; the hypopyon may be absent.",
   "Treatment: **tap** and **intravitreal antibiotics** (vancomycin, ceftazidime) the same day.",
   "**Light perception** only: **vitrectomy** (EVS).",
   "Prevention: **povidone-iodine 5%** before every injection."
  ],
  cloze: [
   "Before an injection, infection is prevented with povidone-iodine [[5%|5 %|five percent]].",
   "In the EVS, immediate vitrectomy helped eyes reduced to [[light perception]].",
   "A white level of pus in the anterior chamber is a [[hypopyon]].",
   "The usual intravitreal antibiotics are vancomycin and [[ceftazidime]].",
   "Sterile inflammation 12–48 h after cataract surgery, limbus-to-limbus corneal haze: [[TASS|toxic anterior segment syndrome]]."
  ],
  triage: [
   { s: "A 74-year-old woman, cataract surgery 5 days ago: increasing pain, blurred vision, hypopyon.", u: "urgent", why: "Probable endophthalmitis: ophthalmologist the same day, intravitreal antibiotics." },
   { s: "A 70-year-old man: a red patch on the white of the eye at yesterday’s injection site, no pain, stable vision.", u: "routine", why: "A harmless subconjunctival hemorrhage after injection: reassure, return advice." },
   { s: "An 81-year-old man, injection 2 days ago: red, painful eye, sees less than before.", u: "urgent", why: "Possible endophthalmitis: ophthalmologist the same day." }
  ],
  cues: ["Pain, redness, hypopyon after an injection", "Cloudy vitreous, reduced red reflex"]
 },
 "r-hcq": {
  essentials: [
   "**Dose**: 5 mg/kg/day or less of **real weight**; 400 mg requires 80 kg.",
   "**Baseline exam** in year 1; **yearly screening** from year 5, sooner if at risk.",
   "Higher risk: **kidneys**, **tamoxifen**, macular disease, high dose.",
   "**Macular OCT** and **10-2** field; pericentral damage in Asian patients.",
   "Abnormality: **retina specialist**; stopping decided **with the prescriber**, never alone."
  ],
  cloze: [
   "The maximum dose is calculated in mg/kg of [[real|actual]] weight, not ideal weight.",
   "Major risk factors: duration, kidney failure and [[tamoxifen]].",
   "The screening visual field is centered on the central 10 degrees: the [[10-2]] test.",
   "In the late stage, the maculopathy looks like a [[bull's-eye|bull’s eye|bull’s-eye]].",
   "With a borderline result, the decision to stop is made with the [[prescriber]]."
  ],
  triage: [
   { s: "A 52-year-old woman with lupus: hydroxychloroquine 400 mg/day for 6 years, 58 kg, normal vision, never screened.", u: "routine", why: "Not urgent: plan OCT and 10-2 field, review the dose with the prescriber (nearly 7 mg/kg)." },
   { s: "A 70-year-old man on hydroxychloroquine for 8 years: a new spot in the center of reading in one eye.", u: "rapide", why: "New central loss: ophthalmology this week, OCT and 10-2 (toxicity or another macular disease)." },
   { s: "A 60-year-old woman on hydroxychloroquine and tamoxifen for 2 years, no symptoms.", u: "routine", why: "Risk factor: yearly screening without waiting 5 years." }
  ],
  cues: ["Parafoveal ring on OCT, ring scotoma on the 10-2", "Dose per kilo of real weight, kidneys, tamoxifen"]
 }
});

G.OPH_EN.photos = G.OPH_EN.photos || {};
(function (P) {
 var add = function (key, o) { P[key] = P[key] || {}; Object.keys(o).forEach(function (id) { P[key][id] = Object.assign(P[key][id] || {}, o[id]); }); };
 add("r-decollement", {
  "IMG3-034": { caption: "Retinal detachment from a horseshoe tear (wide-field photo)", look: "Look for the missing piece of retina in the lower half.", reveal: ["Horseshoe tear at the bottom center of the image: the retina has a horseshoe-shaped defect.", "Liquid vitreous passes through this tear and lifts the retina: a rhegmatogenous detachment (Greek rhegma, “tear”).", "Unnatural colors: wide-field scanning-laser photo."] },
  "OPH-287": { caption: "Rhegmatogenous retinal detachment, macula off", look: "Compare the retina on either side of the arrows.", reveal: ["Arrows: the edge of the detachment; on the macular side, the retina is elevated and duller.", "The macula lies in the detached zone: central vision affected, poorer recovery.", "Around the disc, the retina is still flat."] },
  "IMG3-005": { caption: "B-scan: detached retina, attached at the disc and the ora serrata", look: "Find the membrane in the globe and its attachment points.", reveal: ["An echogenic membrane in the vitreous cavity: detached retina.", "Attached behind at the disc (*) and in front at the ora serrata (arrows): this is what sets it apart from a vitreous detachment.", "Useful when vitreous hemorrhage or a cataract hides the fundus."] }
 });
 add("r-oacr", {
  "IMG3-029": { caption: "Central retinal artery occlusion: cherry-red spot", look: "Look at the color of the retina around the macula, then its center.", reveal: ["Cherry-red spot at the fovea: the intact choroid shows through a fovea with no inner retina.", "Pale, edematous retina around it: inner layers deprived of oxygen.", "It is a stroke of the eye. Emergency: immediately (the same day), like a stroke; ESR, CRP and platelets from age 50."] },
  "OPH-249": { caption: "Central artery occlusion: whitened retina, an area still red near the disc", look: "Compare the color of the retina between the disc and the macula with the rest.", reveal: ["Yellow-white retina almost everywhere: ischemia of the inner layers.", "Red area between the disc and the macula: still-perfused retina, suggesting a spared cilioretinal artery.", "If this area covers the fovea, part of central vision may be preserved."] },
  "OPH-274": { caption: "Giant cell arteritis: pale, swollen disc (ischemic optic neuropathy)", look: "Look at the color and margins of the disc.", reveal: ["Chalk-white, swollen disc with blurred margins: arteritic anterior ischemic optic neuropathy.", "The same disease as arteritic CRAO: ESR, CRP, platelets and corticosteroids without waiting for the biopsy.", "Without treatment, the other eye is at risk in the following days."] }
 });
 add("r-ovr", {
  "IMG3-030": { caption: "Central retinal vein occlusion: fundus (a) and angiography (b)", look: "On image a, look at where the hemorrhages are.", reveal: ["Intraretinal hemorrhages in all four quadrants around a congested disc: central retinal vein occlusion.", "Image b (fluorescein angiography): the hemorrhages block the choroidal fluorescence (dark spots).", "Check the iris and angle monthly at first: risk of neovascular glaucoma if the form is ischemic."] },
  "OPH-254": { caption: "Branch retinal vein occlusion: hemorrhages in one sector", look: "Find the upper edge of the hemorrhages.", reveal: ["Hemorrhages confined to the inferotemporal sector, between the disc and the periphery.", "The upper edge follows the horizontal raphe: the upper half is spared.", "The macula is threatened by edema: OCT, then anti-VEGF if vision drops."] }
 });
 add("r-diabete", {
  "IMG3-031": { caption: "Proliferative diabetic retinopathy: new vessels and fibrous tissue", look: "Look at the disc and what is growing on it.", reveal: ["A fan of fine new vessels on and around the disc: proliferative diabetic retinopathy.", "White patches on the retinal surface: scar tissue that accompanies the new vessels; it can pull on the retina.", "Risk of vitreous hemorrhage and tractional detachment: ophthalmologist within days (panretinal laser or anti-VEGF)."] },
  "IMG3-033": { caption: "Diabetic macular edema: hard exudates around the macula", look: "Find the yellow deposits and where they sit relative to the center.", reveal: ["Clusters of yellow hard exudates around the macula: lipids leaked from the capillaries.", "Diabetic macular edema: OCT, then anti-VEGF if it involves the center.", "“PRETREATMENT” label: photo taken before treatment."] },
  "IMG3-032": { caption: "Non-proliferative (“background”) diabetic retinopathy", look: "Look for small red dots between the vessels.", reveal: ["Scattered small red dots: microaneurysms and small hemorrhages.", "No visible new vessels: non-proliferative disease, follow-up by severity.", "Glucose and BP control slows progression."] },
  "IMG3-061": { caption: "After panretinal laser: round scars in the periphery", look: "Compare the periphery with the center of the retina.", reveal: ["Pale round spots in rows across the whole periphery: scatter (panretinal) laser scars.", "The macula and the area around the disc are spared: central vision is kept.", "The price: reduced peripheral field and night vision."] }
 });
 add("bonus-D", {
  "IMG3-062": { caption: "Cytomegalovirus retinitis", look: "Look at the white patch and what borders it.", reveal: ["A white patch of necrotic retina edged with hemorrhages, near the disc and macula: CMV retinitis.", "Setting: profound immunosuppression (HIV with low CD4, transplant).", "Systemic antiviral with infectious diseases; the macula is at risk."] }
 });
 add("r-dmla", {
  "OPH-265": { caption: "High-risk intermediate AMD: macular drusen", look: "Look at the yellow deposits in the center of the image.", reveal: ["Many yellow drusen of various sizes clustered in the macula: intermediate AMD.", "Management: AREDS2, stop smoking, Amsler at home one eye at a time.", "New wavy lines: ophthalmology within days (wet AMD)."] },
  "OPH-264": { caption: "Early AMD: small drusen near the fovea", look: "Look for small yellow dots around the center of the macula.", reveal: ["Scattered small drusen around the fovea: early AMD.", "No AREDS2 at this stage (no proven benefit); stop smoking and follow up."] }
 });
 add("r-hta", {
  "OPH-257": { caption: "Malignant hypertension in a 52-year-old man", look: "Look at the disc, then at the white and red spots around it.", reveal: ["Swollen disc with blurred margins: severe (malignant) grade, hypertensive emergency.", "Many white cotton-wool spots around the disc and along the arcades: micro-infarcts.", "Flame hemorrhages near the disc.", "Management: ED, controlled BP lowering, search for other organ damage."] },
  "OPH-256": { caption: "Hypertensive retinopathy: swollen disc, cotton-wool spots, exudates", look: "Compare the area between the disc and the fovea with the rest.", reveal: ["Hard exudates between the disc and the fovea: an early macular star.", "Cotton-wool spots and hemorrhages near the swollen disc.", "A 37-year-old man: look for secondary hypertension."] }
 });
 add("r-dpv", {
  "OPH-275": { caption: "Posterior vitreous detachment: Weiss ring in front of the disc", look: "Find the ring floating in front of the retina, near the disc.", reveal: ["Oval ring to the right of the disc: the Weiss ring, tissue torn from around the disc when the vitreous separated.", "Slightly blurred image: the ring floats in the vitreous, in front of the retinal plane.", "PVD is confirmed; the dilated periphery still has to be checked for a tear."] },
  "OPH-273": { caption: "Lattice degeneration of the peripheral retina", look: "Look for a band of different-looking retina in the periphery.", reveal: ["A band of thinned peripheral retina: lattice degeneration.", "The vitreous adheres firmly there: a common site of tears when it separates.", "Without symptoms, no routine laser; return advice."] }
 });
 add("r-endophtalmie", {
  "OPH-198": { caption: "Endophthalmitis: red eye and hypopyon", look: "Look at the bottom of the anterior chamber, behind the cornea.", reveal: ["A white-yellow level at the bottom of the anterior chamber: hypopyon (pus).", "Very red conjunctiva: intense inflammation.", "After surgery or an injection: endophthalmitis, ophthalmologist the same day."] }
 });
})(G.OPH_EN.photos);

G.OPH_EN.quiz = G.OPH_EN.quiz || {};
Object.assign(G.OPH_EN.quiz, {
 "D-001": {
  stem: "A 62-year-old myopic man: since this morning, flashes in the left eye and about ten new floaters. Acuity 6/6, full fields to fingers, undilated fundus normal in the office. What do you do?",
  options: ["Reassure: benign vitreous detachment, follow up as needed", "Dilated exam by the ophthalmologist the same day", "Review in 6 weeks if symptoms persist", "Brain MRI to rule out a migraine aura"],
  explain: "A shower of new floaters makes a tear likely. It lies in the periphery, invisible without dilation: dilated exam the same day, laser if one is found.",
  deep: "**What it is:** probably a posterior vitreous detachment (PVD), but a shower of new floaters raises concern for a retinal tear. **Why not reassure:** the tear is in the periphery, invisible without dilation; about 14% of patients with acute flashes or floaters have one, and ten or so new floaters raises that risk sharply (Hollands, JAMA 2009). **What to do:** dilated exam with scleral depression the same day; a tear is treated with laser before it becomes a detachment.",
  why: ["Trap: an undilated fundus exam does not see the periphery, where tears arise.", "Correct: the shower of floaters makes a tear likely; it is treated with laser if found early.", "Six weeks lets a tear progress to a detachment.", "An aura affects both eyes and fades within 20–30 min; it does not explain floaters."]
 },
 "D-002": {
  stem: "A patient describes a gray shadow rising from the bottom of her right visual field since this morning. Which part of the retina is detached?",
  options: ["The superior retina", "The inferior retina", "The macula only", "The nasal retina"],
  explain: "The image is inverted on the retina: a curtain rising from the bottom of the field comes from the superior retina. This detachment reaches the macula fast: same day.",
  deep: "**Rule:** the image is inverted on the retina; an inferior field defect matches the superior retina. **Why it is pressing:** a superior detachment reaches the macula quickly, because fluid sinks with gravity. **What to do:** on-call ophthalmologist the same day, before central vision drops.",
  why: ["Correct: inferior field = superior retina; this detachment threatens the macula fastest.", "An inferior detachment would give a curtain coming down from the top of the field.", "Macular involvement alone gives a central spot, not a rising curtain.", "The nasal retina matches the temporal field, off to the side."]
 },
 "D-003": {
  stem: "A man operated on yesterday for retinal detachment, with vitrectomy and a gas bubble, needs emergency surgery for appendicitis. Which agent should the anesthetist avoid?",
  options: ["Propofol", "Rocuronium", "Sevoflurane", "Nitrous oxide"],
  explain: "Nitrous oxide diffuses into the intraocular gas bubble: it expands, IOP soars and the central artery can close. Tell the anesthetist.",
  deep: "**The trap:** nitrous oxide diffuses into the intraocular gas bubble much faster than nitrogen leaves it; the bubble expands, IOP rises sharply and can shut off the central retinal artery. **What to do:** tell the anesthetist about the bubble; no nitrous oxide while it persists, and no flying or altitude.",
  why: ["Propofol does not change the volume of a gas bubble.", "Rocuronium (a neuromuscular blocker) does not change the volume of a gas bubble.", "Sevoflurane does not make an intraocular bubble expand.", "Correct: nitrous oxide expands the bubble, IOP soars and the eye can lose its perfusion."]
 },
 "D-004": {
  stem: "A 72-year-old hypertensive man: sudden, painless loss of vision in the right eye 2 hours ago. Right RAPD, pale retina with a cherry-red spot. You see him in clinic. What do you do?",
  options: ["Ocular massage and an ophthalmology appointment tomorrow", "Aspirin, home, and an outpatient MRI", "Emergency immediately, like a stroke; ESR and CRP", "IOP-lowering drops and a check in one week"],
  explain: "Sudden, painless vision loss with a cherry-red spot: CRAO, a stroke of the eye. Emergency: immediately (the same day), like a stroke; ESR, CRP and platelets from age 50.",
  deep: "**What it is:** central retinal artery occlusion, i.e., a stroke of the eye. **Why the urgency:** brain-stroke risk is high in the following days; the work-up (diffusion MRI, carotids, heart rhythm, echocardiography) is done immediately, and thrombolysis is discussed at a stroke center if onset was under 4.5 h ago. **Over 50:** ESR, CRP and platelets to rule out giant cell arteritis.",
  why: ["Massage has no proven benefit and the delay misses the urgent stroke work-up.", "An outpatient work-up misses the window when stroke risk is highest.", "Correct: it is a stroke of the eye; immediate emergency, and arteritis to rule out.", "IOP-lowering drops have shown no benefit and delay the work-up."]
 },
 "D-005": {
  stem: "In central retinal artery occlusion, why does the fovea look cherry red in the middle of a white retina?",
  options: ["The intact choroid shows through the fovea", "A subretinal hemorrhage forms under the fovea", "Foveal cones contain a red pigment", "The cilioretinal artery dilates to compensate"],
  explain: "The fovea has no inner retina to whiten: fed by the intact choroid, it stays red in the middle of a pale retina.",
  deep: "**Mechanism:** the central artery feeds the inner retinal layers, which turn white when deprived of oxygen. The fovea has no inner layers: it depends on the choroid, which stays perfused. So the red choroid shows at the center of a pale retina.",
  why: ["Correct: with no inner retina to whiten, the fovea lets the perfused choroid show.", "There is no blood outside the vessels: it is a contrast effect.", "The color comes not from the cones but from the underlying choroid.", "A cilioretinal artery spares an area near the disc; it does not explain the central spot."]
 },
 "D-006": {
  stem: "A 78-year-old woman: sudden loss of vision in the left eye, temporal headache and jaw pain when chewing for 3 weeks. ESR 85 mm/h, raised CRP. The temporal artery biopsy is booked in 5 days. When do you start corticosteroids?",
  options: ["After the biopsy result", "After a temporal artery ultrasound", "Only if the other eye becomes symptomatic", "Now, without waiting for the biopsy"],
  explain: "Probable giant cell arteritis with visual involvement: high-dose corticosteroids now. The biopsy stays valid if done within 2 weeks.",
  deep: "**What it is:** probable giant cell arteritis (age, headache, jaw claudication, raised ESR and CRP) with visual involvement. **Why now:** the other eye can be lost within days; the biopsy remains interpretable if done within 2 weeks of starting corticosteroids. **What to do:** high-dose corticosteroids immediately, with the team (internal medicine or rheumatology).",
  why: ["Trap: waiting for the biopsy exposes the other eye to permanent loss.", "Imaging can help the diagnosis, but must not delay treatment.", "By the time the other eye is symptomatic, it is often too late to save it.", "Correct: treat on suspicion; a biopsy within 2 weeks remains valid."]
 },
 "D-007": {
  stem: "A 70-year-old hypertensive man: blurred left eye on waking. Flame hemorrhages in all four quadrants, dilated and tortuous veins, a congested disc. What is the diagnosis?",
  options: ["Central retinal artery occlusion", "Mild non-proliferative diabetic retinopathy", "Central retinal vein occlusion", "Posterior vitreous detachment"],
  explain: "Hemorrhages in all four quadrants and tortuous veins: central retinal vein occlusion. A branch occlusion stays within a sector bounded by the horizontal raphe.",
  deep: "**What it is:** central retinal vein occlusion: blood backs up through the whole venous territory, hence hemorrhages in all four quadrants and dilated, tortuous veins. A branch occlusion stays within a sector bounded by the horizontal raphe. **What to do:** ophthalmology within the week (OCT, angiography), BP, glucose, lipids, CBC; check the iris and angle monthly at first.",
  why: ["CRAO gives a white retina and a cherry-red spot, with few or no hemorrhages.", "Mild diabetic retinopathy shows a few microaneurysms in both eyes, not diffuse hemorrhages in one eye.", "Correct: hemorrhages in all four quadrants and tortuous veins = central vein.", "PVD gives floaters and flashes, without diffuse retinal hemorrhages."]
 },
 "D-008": {
  stem: "A 74-year-old woman with an ischemic central vein occlusion in the right eye 3 weeks ago (RAPD, many cotton-wool spots). Which follow-up watches for the most feared complication?",
  options: ["Visual field every 6 months", "Iris exam and gonioscopy every month", "Follow-up brain MRI at 3 months", "B-scan and fundus photos at every visit"],
  explain: "After an ischemic central vein occlusion, the feared complication is neovascular glaucoma: undilated iris exam and gonioscopy monthly for 6 months.",
  deep: "**The feared complication:** neovascular glaucoma. The ischemic retina releases VEGF; new vessels grow on the iris and in the angle, often within the first 3 months. **What to do:** undilated iris exam and gonioscopy every month for 6 months; panretinal laser (and anti-VEGF) as soon as new vessels appear.",
  why: ["The visual field does not detect iris new vessels, and 6 months is too late.", "Correct: look for rubeosis and angle new vessels every month at first.", "A vein occlusion is not a stroke; MRI is not the follow-up.", "Ultrasound helps when the fundus is hidden; it does not show the angle."]
 },
 "D-009": {
  stem: "A 50-year-old man: type 2 diabetes diagnosed this week, normal vision. When should his retina be examined (Diabetes Canada)?",
  options: ["In 5 years, then every year", "Now, then every 1–2 years if no retinopathy", "Only if his vision drops", "Now, then every 5 years if normal"],
  explain: "Type 2: screen at diagnosis, since retinopathy may already be there, then every 1–2 years without retinopathy. Type 1: every year from 5 years after onset.",
  deep: "**Rule:** in type 2, diabetes has often been present for years at diagnosis; retinopathy may already be there. Screening is therefore done **at diagnosis**, with retinal photographs or a dilated fundus exam, then **every 1–2 years** if there is no retinopathy (more often if there is). **Type 1:** yearly screening from 5 years after onset, from age 15.",
  why: ["Waiting 5 years is the type 1 rule, not type 2.", "Correct: at diagnosis, then every 1–2 years without retinopathy.", "Retinopathy, even proliferative, can cause no symptoms.", "Five years is too long: 1–2 years without retinopathy."]
 },
 "D-010": {
  stem: "A 34-year-old woman with type 1 diabetes for 20 years. Screening photos show new vessels on the disc; vision 6/6, no symptoms. What do you do?",
  options: ["Repeat photos in 1 year", "Intensify insulin and review in 3 months", "Ophthalmologist within days", "Aspirin to prevent vitreous hemorrhage"],
  explain: "New vessels on the disc: proliferative disease, silent until it bleeds. Ophthalmologist within days for panretinal laser or anti-VEGF.",
  deep: "**What it is:** proliferative diabetic retinopathy (new vessels on the disc), silent until it bleeds. **Why quickly:** new vessels bleed into the vitreous and pull on the retina; panretinal laser or anti-VEGF makes them regress. **Glucose:** to improve, but a very rapid HbA1c drop can transiently worsen retinopathy: eyes first.",
  why: ["One year is the interval for an eye with no retinopathy, not proliferative disease.", "Glucose control helps in the long run; it does not treat new vessels, and a rapid drop can worsen them.", "Correct: proliferative disease, eye treatment without delay.", "Aspirin changes neither the course of retinopathy nor the risk of vitreous hemorrhage (Diabetes Canada)."]
 },
 "D-011": {
  stem: "A 79-year-old woman with known drusen: for 4 days, the tile lines have looked wavy to her left eye. Left acuity 6/12. What do you do?",
  options: ["Ophthalmology within days: possible wet form", "Reassure: cataract, review in 6 months", "Start AREDS2 and review in 3 months", "Amsler grid at home, come back if the spot grows"],
  explain: "New metamorphopsia with drusen: wet AMD until proven otherwise. OCT and anti-VEGF within days; the earlier treatment starts, the more vision is kept.",
  deep: "**What it is:** new metamorphopsia in a patient with drusen: new vessels (wet form) until proven otherwise. **Why quickly:** fluid and blood under the macula damage the photoreceptors; the earlier anti-VEGF starts, the more vision is preserved. **What to do:** ophthalmology within days (OCT, angiography, anti-VEGF).",
  why: ["Correct: new metamorphopsia = possible wet form, OCT within days.", "A cataract veils vision; it does not make lines wavy.", "AREDS2 slows the intermediate form; it does not treat active new vessels.", "The Amsler grid is for spotting a change; here, the change has already happened."]
 },
 "D-012": {
  stem: "A 70-year-old man who has smoked for 50 years: large drusen in both eyes (intermediate AMD). He asks which supplement to take. What do you suggest?",
  options: ["None: supplements are useless", "High-dose omega-3 only", "AREDS2 and quitting smoking", "The original AREDS formula, with beta-carotene"],
  explain: "Intermediate AMD: AREDS2 and stopping smoking. The original beta-carotene formula raises the risk of lung cancer in smokers.",
  deep: "**What the evidence says:** in intermediate AMD, the AREDS formula slows progression to advanced disease (about 25%). **The trap:** the original formula contained beta-carotene, which raises the risk of lung cancer in smokers; AREDS2 replaced it with lutein and zeaxanthin. **What to do:** AREDS2 (vitamins C and E, lutein, zeaxanthin, zinc, copper) and smoking cessation.",
  why: ["Wrong for the intermediate form: the AREDS formula slows progression.", "Omega-3 showed no benefit in AREDS2.", "Correct: AREDS2 without beta-carotene, and stop smoking.", "Trap: beta-carotene raises lung cancer risk in smokers."]
 },
 "D-013": {
  stem: "A 45-year-old man in the ED: headache, blurred vision, BP 232/138. Fundus: swollen discs, cotton-wool spots, flame hemorrhages. Raised creatinine. What do you do?",
  options: ["Sublingual nifedipine to normalize BP within 30 min", "Admit, IV antihypertensive, gradual BP lowering", "Home on a new oral antihypertensive, follow-up in a month", "Brain MRI first, then treat BP according to the result"],
  explain: "Hypertensive emergency with organ damage: admit, IV antihypertensive, gradual lowering (about 10–15% in the first hour, no more than 25% on day 1). A sudden drop causes ischemia.",
  deep: "**What it is:** a hypertensive emergency (very high BP with organ damage: severe retinopathy, kidney). **Why gradually:** the organs have adapted to high pressure; a sudden drop can cause ischemia of the brain, kidney or optic nerve. **What to do:** admit, titratable IV antihypertensive, lower mean pressure by about 10–15% in the first hour and no more than 25% on day 1, then switch to oral.",
  why: ["Trap: sublingual nifedipine drops BP unpredictably; normalizing within 30 min is dangerous.", "Correct: hypertensive emergency, controlled lowering in a monitored setting.", "Organ damage is not managed at home.", "Imaging follows the neurological signs; it must not delay BP treatment."]
 },
 "D-014": {
  stem: "In the fundus of a 66-year-old hypertensive woman, you see thin arterioles and nipped artery–vein crossings, with no hemorrhage or disc swelling. BP 150/92, no symptoms. How do you grade this retinopathy?",
  options: ["Severe (malignant): a hypertensive emergency now", "Moderate: look for acute organ damage", "Absent: a normal variant", "Mild: chronic hypertension to control better"],
  explain: "Thin arterioles and nipped crossings without hemorrhage or a swollen disc: mild Wong-Mitchell retinopathy, a sign of long-standing hypertension. Adjust treatment as an outpatient.",
  deep: "**Wong and Mitchell classification:** mild = thin arterioles, nipped crossings, copper wiring; moderate = hemorrhages, microaneurysms, cotton-wool spots, exudates; severe = moderate signs plus a swollen disc. **Here:** mild disease, a sign of long-standing hypertension; adjust treatment as an outpatient, without rapid lowering.",
  why: ["A swollen disc would be needed to call it severe.", "Hemorrhages, cotton-wool spots or exudates would be needed.", "Nipped crossings are signs of chronic hypertension, not a normal variant.", "Correct: mild disease; control hypertension better as an outpatient."]
 },
 "D-015": {
  stem: "A 63-year-old woman: since yesterday, a gray ring floats in front of her right eye and she sees brief flashes at the corner of the eye in the evening. Vision 6/6, full fields. Most likely diagnosis?",
  options: ["Visual migraine aura", "Posterior vitreous detachment", "Central retinal artery occlusion", "Acute anterior uveitis"],
  explain: "A floating ring (Weiss ring) and brief one-eyed flashes after 50: posterior vitreous detachment. About 1 in 7 hides a tear: dilated exam within 24 h.",
  deep: "**What it is:** the vitreous, liquefied with age, has separated from the disc; the tissue torn from around it floats as a ring (Weiss ring). The flashes come from vitreous traction on the peripheral retina. **What to do:** dilated exam with scleral depression within 24 h (the same day for a shower of floaters, blood or a curtain) and return advice.",
  why: ["An aura affects both eyes and draws zigzags that vanish within 20–30 min; it does not cause a floating ring.", "Correct: Weiss ring and flashes = PVD; dilated exam within 24 h.", "CRAO causes sudden vision loss, without floaters or flashes.", "Anterior uveitis gives a red, painful, photophobic eye."]
 },
 "D-016": {
  stem: "A 66-year-old man: same-day dilated exam for floaters, PVD without a tear. What advice do you give him as he leaves?",
  options: ["No follow-up: PVD is always benign", "Bed rest, head raised, for a week", "Anti-inflammatory drops to make the floaters go away", "Come back the same day if symptoms change"],
  explain: "A tear can appear in the weeks after a PVD (about 3% within 6 weeks). The patient must come back the same day if symptoms change: a shower, persistent flashes, a curtain, vision loss.",
  deep: "**Why:** the vitreous keeps pulling on the peripheral retina after the detachment; a tear can form later (Hollands, JAMA 2009: 3.4% within 6 weeks, higher if new floaters appear). **What to do:** written advice, planned re-examination as the ophthalmologist decides.",
  why: ["Wrong: a tear can occur in the weeks that follow.", "Bed rest does not prevent a tear; it is not recommended here.", "No drop makes floaters disappear.", "Correct: clear return advice, planned re-examination."]
 },
 "D-017": {
  stem: "A 79-year-old woman, anti-VEGF injection 2 days ago: red, painful right eye, vision dropping. You see a small white level at the bottom of the anterior chamber. What do you do?",
  options: ["Antibiotic drops and a check in 48 h", "Ophthalmologist the same day", "Topical corticosteroid and cold compresses", "Oral antibiotic and an appointment within the week"],
  explain: "Pain, redness, vision loss and a hypopyon a few days after an injection: endophthalmitis. Tap and intravitreal antibiotics the same day; the retina can be lost within hours.",
  deep: "**What it is:** an infection of the vitreous, most often by eyelid flora bacteria carried in by the needle. **Why not drops or pills:** they do not reach the vitreous well enough; only antibiotics injected into the vitreous (vancomycin 1 mg/0.1 mL and ceftazidime 2.25 mg/0.1 mL) treat the infection. **What to do:** call the on-call ophthalmologist or the surgeon now.",
  why: ["Drops do not reach the vitreous; 48 h is too late.", "Correct: endophthalmitis, intravitreal antibiotics the same day.", "A corticosteroid alone would mask a progressing infection.", "An oral antibiotic penetrates the vitreous poorly; a week is too late."]
 },
 "D-018": {
  stem: "A 72-year-old man, cataract surgery 6 days ago: endophthalmitis with a hypopyon; he perceives only light. According to the Endophthalmitis Vitrectomy Study, what is the management?",
  options: ["IV antibiotics alone", "Tap and inject, without vitrectomy", "Hourly fortified antibiotic drops", "Immediate vitrectomy and intravitreal antibiotics"],
  explain: "In the EVS, when vision is reduced to light perception, immediate vitrectomy tripled the chance of reaching 20/40 (33% vs 11%). IV antibiotics added nothing.",
  deep: "**What the EVS (1995) showed:** 420 patients with endophthalmitis within 6 weeks of cataract surgery. Hand motion or better: tap and inject as good as vitrectomy. Light perception only: vitrectomy clearly better (20/40: 33% vs 11%; severe loss: 20% vs 47%). IV antibiotics: no benefit. **The trap:** thinking the IV route is enough.",
  why: ["Trap: in the EVS, IV antibiotics added nothing; they do not replace injections.", "That is the approach for hand motion or better, not light perception.", "Fortified drops treat keratitis, not a vitreous infection.", "Correct: light perception only = immediate vitrectomy."]
 },
 "D-019": {
  stem: "A 27-year-old woman with type 1 diabetes for 15 years who is planning a pregnancy. Normal vision, no retinal exam for two years. When should she see an ophthalmologist?",
  options: ["Only after delivery, to spare the baby the exams", "Before conception, ideally, then in the first trimester", "Only if she has visual symptoms during pregnancy", "Once, at the end of the third trimester"],
  explain: "Pregnancy can worsen diabetic retinopathy. Ideally an exam before conception, then in the first trimester, as needed during pregnancy and in the year after delivery.",
  why: ["Wrong: an exam after delivery is not enough; one is needed before conception too.", "Correct: an exam before conception ideally, then in the first trimester.", "Wrong: retinopathy can progress without symptoms; screening is not only for symptoms.", "Wrong: the planned timing is before conception and in the first trimester, not at the end of pregnancy."]
 },
 "D-020": {
  stem: "A 66-year-old man with a few small drusen in both eyes, no large drusen, no atrophy and no neovascularization. He asks whether he should take an AREDS2 supplement. What do you answer?",
  options: ["Yes, now, to slow progression to advanced disease", "No: no benefit in early disease; follow-up and stopping smoking", "Yes, the original beta-carotene formula, for its vitamin A", "Yes, only if reading up close becomes difficult"],
  explain: "AREDS2 supplements target intermediate AMD or advanced AMD in one eye. AREDS showed no benefit in early disease: follow-up, an Amsler grid and stopping smoking.",
  why: ["Wrong: AREDS showed no benefit in early disease.", "Correct: the supplement targets intermediate or advanced AMD in one eye, not small drusen.", "Wrong: beta-carotene raises lung cancer risk in smokers; it does not fit here.", "Wrong: near reading does not decide the supplement; the AMD stage does."]
 },
 "D-021": {
  stem: "A 74-year-old man with a CRAO for 2 hours, seen at a stroke center emergency department. The neurologist asks what recent trials have shown about IV thrombolysis in CRAO. What do you answer?",
  options: ["Visual recovery clearly better than with aspirin", "No risk when it is given within 4.5 h", "No proven visual gain and more adverse effects: a case-by-case decision with the stroke team", "It is contraindicated in every CRAO"],
  explain: "In TenCRAOS, tenecteplase did not significantly improve vision compared with aspirin, and it caused more adverse effects, including a fatal intracranial hemorrhage.",
  why: ["Wrong: the difference in recovery was not significant (p = 0.69).", "Wrong: thrombolysis carries a bleeding risk, even early.", "Correct: no significant visual gain, and more adverse effects, including a fatal hemorrhage.", "It is not contraindicated: the stroke team discusses it before 4.5 h, with no proven visual benefit."]
 },
 "D-022": {
  stem: "A 58-year-old man with a superior bullous retinal detachment and a superior break, macula still attached. You discuss treatment with the ophthalmologist. According to the PIVOT trial, what should you remember about pneumatic retinopexy compared with vitrectomy?",
  options: ["Worse acuity at 1 year, but higher primary success and fewer re-operations", "Reserved for detachments with macular involvement, never for superior bullous ones", "Better acuity at 1 year, but lower primary success and more re-operations", "No difference in acuity or success; only the cost changes from one center to another"],
  explain: "In PIVOT, pneumatic retinopexy gave better acuity at 1 year than vitrectomy, but a lower primary success rate and more re-operations. The choice is discussed with the surgeon.",
  why: ["Wrong: it is the reverse; pneumatic retinopexy gave better 1-year acuity with lower primary success.", "Wrong: pneumatic retinopexy targets superior breaks, not only detachments with macular involvement.", "Correct: better acuity at 1 year, but lower primary success and more re-operations.", "Wrong: the trial showed differences in 1-year acuity and in primary success."]
 },
 "D-023": {
  stem: "A 61-year-old man with a posterior vitreous detachment (PVD) one week ago. This morning: a sudden veil and a shower of floaters in the right eye. The fundus is hidden by blood. What do you do?",
  options: ["Reassure and review in 6 weeks, since PVD is benign", "B-scan ultrasound and ophthalmologic exam the same day: a tear is common", "Antibiotic eye drops, then review if the veil persists after a week", "Anti-VEGF injection without examination, since the blood comes from the vitreous"],
  explain: "Vitreous hemorrhage with a PVD often signals a tear. Because the fundus is hidden, do a B-scan ultrasound the same day; the ophthalmologist treats the tear if one is found.",
  why: ["Wrong: a sudden veil with blood is not benign; a tear must be ruled out the same day.", "Correct: high probability of a tear; with the fundus hidden, a B-scan the same day.", "Wrong: drops do not treat a tear, and this should not wait a week.", "Wrong: we do not treat without a diagnosis; the exam comes first."]
 },
 "D-024": {
  stem: "A 70-year-old woman with a CRAO in one eye 6 hours ago, treated urgently. She asks what the visual prognosis is. Which answer is most accurate?",
  options: ["Almost always normal vision within a few days", "The prognosis depends only on age, not on the time to treatment", "Fewer than 20% of patients regain functional vision", "Full recovery in most cases if treated within 24 hours"],
  explain: "In CRAO, fewer than 20% of patients regain functional vision. This guarded prognosis does not delay care, which remains an emergency like a stroke.",
  why: ["Wrong: most patients do not regain functional vision.", "Wrong: the prognosis does not depend only on age; care remains an emergency.", "Correct: fewer than 20% regain functional vision, so the prognosis is often guarded.", "Wrong: full recovery is not the rule in CRAO."]
 },
 "D-025": {
  stem: "A 77-year-old woman with suspected giant cell arteritis: vision loss in one eye for 2 days, headache, high ESR and CRP. Which corticosteroid treatment is most appropriate?",
  options: ["Prednisone 10 mg daily and wait for the biopsy result before going higher", "IV methylprednisolone 250 to 1000 mg daily for up to 3 days, then prednisone 40 to 60 mg daily", "Prednisone 150 mg daily from day one, since a higher dose acts faster", "Wait for the biopsy result before any dose, so the histology is not altered"],
  explain: "With vision loss, give IV methylprednisolone 250 to 1000 mg/day for up to 3 days, then prednisone 40 to 60 mg/day, without waiting for the oral route. Above 60 mg/day, no proven benefit.",
  why: ["Wrong: a dose this low is not enough, and the biopsy must not delay treatment.", "Correct: IV bolus for vision loss, then prednisone 40 to 60 mg/day without delay.", "Wrong: above 60 mg/day, no proven benefit.", "Wrong: the biopsy is done within 2 weeks, but treatment must not wait for its result."]
 },
 "D-026": {
  stem: "A 63-year-old man with type 2 diabetes. Non-proliferative retinopathy, with macular edema involving the center of the macula: vision 6/12. Which treatment is most appropriate?",
  options: ["Panretinal laser straight away, to reduce VEGF in the peripheral retina", "Intravitreal anti-VEGF, monthly at first: better vision than laser for central edema", "Observation alone, since central edema usually resolves on its own over time", "Vitrectomy straight away, to remove the vitreous pulling on the macula"],
  explain: "In diabetic macular edema involving the center, intravitreal anti-VEGF gives better vision than laser; they are given monthly at first. Panretinal laser is aimed mainly at proliferative disease.",
  why: ["Wrong: panretinal laser treats the periphery; it is mainly reserved for proliferative disease.", "Correct: anti-VEGF does better than laser for central edema, with monthly injections at first.", "Wrong: edema involving the center lowers vision; it is not simply observed.", "Wrong: vitrectomy is not the first treatment for this macular edema."]
 },
 "D-027": {
  stem: "A 55-year-old woman, 62 kg, with lupus: hydroxychloroquine 400 mg/day for 6 months, no visual symptoms. What is the right course?",
  options: ["Continue as is: 400 mg/day is the standard dose", "Have the prescriber lower the dose: nearly 6.5 mg/kg/day", "Stop the drug and refer urgently to ophthalmology", "Calculate the dose on the patient's ideal weight"],
  explain: "The limit is 5 mg/kg/day of real weight: for 62 kg, about 310 mg. At 400 mg the dose exceeds 6 mg/kg. Adjust with the prescriber; no emergency, no stopping.",
  deep: "**The calculation:** 400 mg ÷ 62 kg ≈ 6.5 mg/kg/day, above 5 mg/kg. **Why it matters:** the risk of retinal toxicity depends on the dose per kilo of real weight and on duration; at 5 mg/kg or less, it stays under 2% for 10 years. **What to do:** tell the prescriber, who also weighs disease control. A fixed 400 mg dose stays within 5 mg/kg only from 80 kg up; ideal weight is no longer recommended because it overdoses thin people.",
  why: ["Trap: 400 mg suits patients from 80 kg; here the dose is too high.", "Correct: 5 mg/kg of real weight is about 310 mg; adjust with the prescriber.", "No sign of toxicity: no emergency and no stopping; the drug is often valuable for the disease.", "Ideal weight is no longer recommended: it overdoses thin people."]
 },
 "D-028": {
  stem: "A 60-year-old woman with rheumatoid arthritis: hydroxychloroquine 300 mg/day (60 kg) for 7 years, normal kidneys, no symptoms. Her routine dilated fundus exam is normal. What should be planned?",
  options: ["Macular OCT and 10-2 visual field, then every year", "Nothing more: a normal fundus is enough", "An Amsler grid at home, reviewed in 5 years", "Stop the drug as a precaution and switch to another antirheumatic"],
  explain: "After 5 years, screening is yearly: macular OCT and 10-2 field. A normal fundus does not rule out early toxicity; the bull's-eye is a late stage.",
  deep: "**What we look for:** silent, irreversible damage to the photoreceptors around the fovea. **Why not the fundus:** it stays normal at first; bull's-eye maculopathy is late. **Schedule:** baseline exam in year 1, then yearly screening from 5 years without risk factors (AAO 2016, 2020 joint statement, Canadian Rheumatology Association). The dose here, 5 mg/kg, is on target.",
  why: ["Correct: macular OCT and 10-2 field every year after 5 years.", "Trap: the fundus is normal at first; it does not screen.", "The Amsler grid and color vision are not screening tests for hydroxychloroquine.", "No sign of toxicity: we screen, we do not stop as a precaution."]
 },
 "D-029": {
  stem: "Four patients take the same reasonable dose of hydroxychloroquine for 3 years. Which one should be screened every year, without waiting 5 years?",
  options: ["A 74-year-old man with no other illness", "A 38-year-old woman on no other drug", "A 50-year-old man with liver disease", "A 62-year-old woman who also takes tamoxifen"],
  explain: "Tamoxifen multiplies the risk about 4 to 5 times. Age and liver disease have no demonstrated link with toxicity; kidney failure does.",
  deep: "**Risk factors:** dose per kilo, duration, kidney failure (the drug accumulates), tamoxifen (odds ratio about 4.6 in Melles and Marmor, 2014) and pre-existing macular disease. **Traps:** age and liver disease have no demonstrated link (AAO 2016). **What to do:** with a risk factor, yearly screening without waiting 5 years.",
  why: ["Age alone is not a demonstrated risk factor.", "Without a risk factor: yearly screening from 5 years.", "Liver disease is not a demonstrated risk factor; kidney disease is what matters.", "Correct: tamoxifen multiplies the risk about 4 to 5 times."]
 },
 "D-030": {
  stem: "A 66-year-old man on hydroxychloroquine for 9 years at 5 mg/kg. The screening 10-2 field shows an isolated paracentral defect; the OCT is normal and he has no complaints. What next?",
  options: ["Stop hydroxychloroquine today, then review the dose", "Repeat the test; if it is confirmed, retina specialist", "Ignore the result: a single field does not count", "Order a fluorescein angiogram"],
  explain: "An isolated field defect is not definitive: repeat the test. If it recurs or the OCT changes, retina specialist (autofluorescence, multifocal ERG) and stopping decided with the prescriber.",
  deep: "**Principle:** a borderline result does not justify stopping the drug; repeat the test or refer for autofluorescence and multifocal ERG. **Why:** the field gives false positives (fatigue, errors), and hydroxychloroquine is often valuable for the underlying disease. **Decision:** shared between the patient, the prescriber and the ophthalmologist (2020 joint statement).",
  why: ["Trap: we do not stop casually on a borderline result; the decision is shared.", "Correct: confirm, then retina specialist and a shared decision with the prescriber.", "An isolated defect can be a false positive, but we check it; we do not ignore it.", "Fluorescein angiography is not a recommended screening test."]
 },
 "D-031": {
  stem: "A 58-year-old man of Asian ancestry, on hydroxychloroquine at an adequate dose for 7 years. Which adaptation of screening is recommended?",
  options: ["Wider-scan OCT and a 24-2 or 30-2 field", "No screening: the risk is lower", "Only the 10-2 field, as for everyone, without widening the OCT", "A yearly dilated fundus exam is enough, without OCT or visual field"],
  explain: "In patients of Asian ancestry, the damage is rather pericentral, near the vascular arcades. A narrow OCT scan and a 10-2 can miss it: widen the OCT and use a 24-2 or 30-2.",
  deep: "**What changes:** the site of the damage. It lies away from the fovea, near the vascular arcades, instead of the classic parafoveal ring. **What to do:** wider-scan OCT and 24-2 or 30-2 field (AAO 2016; 2020 joint statement). The rest of the schedule is the same.",
  why: ["Correct: the damage is pericentral; widen the OCT and the field.", "Wrong: the site of the damage changes; screening is still needed.", "A 10-2 alone can miss damage farther from the fovea.", "The fundus alone is not a screening test."]
 },
 "D-032": {
  stem: "A 46-year-old woman treated for tuberculosis for 4 months: bilateral, painless, symmetric loss of central vision, trouble with red and green, normal fundus. Which drug is the most likely cause?",
  options: ["Ethambutol", "Topiramate", "Amiodarone", "Prednisone"],
  explain: "Ethambutol causes a toxic optic neuropathy: bilateral, painless, symmetric loss of central vision, red-green dyschromatopsia, fundus often normal early on. Check vision every month; stop with the prescriber.",
  deep: "**What it is:** a toxic optic neuropathy, dependent on dose and duration (kidneys, age, hypertension). **Clues:** bilateral, painless, symmetric loss, dyschromatopsia, fundus often normal at first. **What to do:** baseline exam before treatment, monthly check of central vision, stopping decided with the prescriber: stopping early matters, and only some patients recover.",
  why: ["Correct: toxic optic neuropathy, bilateral, painless, with dyschromatopsia.", "Topiramate gives angle closure in both eyes with sudden myopia, not this painless loss.", "Amiodarone mostly gives a benign cornea verticillata; its optic neuropathy is rare and swells the disc.", "Prednisone can raise IOP and cause cataract, not this picture."]
 }
});

G.OPH_EN.bonus = Object.assign(G.OPH_EN.bonus || {}, {
 D: [
  { title: "Macular hole", en: "Macular hole", clue: "An older person, often a woman: central blur and distorted lines in one eye; a round hole at the fovea, confirmed on OCT.", action: "Refer to retina within a few weeks: vitrectomy with a gas bubble and positioning." },
  { title: "Epiretinal membrane", en: "Epiretinal membrane", clue: "Slowly progressive metamorphopsia, a cellophane sheen on the macula, retinal folds on OCT.", action: "Observation if bother is mild; vitrectomy with membrane peeling if vision drops." },
  { title: "Vitreous hemorrhage", en: "Vitreous hemorrhage", clue: "A shower of floaters or a sudden veil, hidden fundus: proliferative diabetes, a tear, vein occlusion, trauma.", action: "B-scan the same day to rule out retinal detachment; urgent ophthalmology." },
  { title: "Cytomegalovirus retinitis", en: "Cytomegalovirus retinitis", clue: "Immunocompromised patient (HIV with low CD4, transplant): white necrotic, hemorrhagic patches along the vessels.", action: "Systemic antiviral (ganciclovir, valganciclovir), sometimes intravitreal, with infectious diseases." },
  { title: "Choroidal melanoma", en: "Choroidal melanoma", clue: "A raised pigmented lesion larger than a nevus, with subretinal fluid, orange pigment or symptoms.", action: "Refer to ocular oncology: ultrasound, photos; eye-sparing treatment (brachytherapy) or enucleation." },
  { title: "Roth spots", en: "Roth spots", clue: "White-centered retinal hemorrhages: endocarditis, leukemia, severe anemia.", action: "Look for the systemic cause: blood cultures, blood count, cardiac exam." }
 ]
});
