
const questions = [

  // Q1 — MCQ — 1 MARK
  {
    question: "From the dynamic mechanical analysis of a polymer sample with a phase angle of 30°, the relationship between storage modulus (E') and loss modulus (E'') can be expressed as [2022]",
    options: [
      "E' = √3 E''",
      "2E' = √3 E''",
      "E'' = √3 E'",
      "2E'' = √3 E'"
    ],
    answer: 0,
    type: "MCQ",
    marks: 1,
    explanation: "tan δ = E''/E'. Given δ = 30°, tan 30° = 1/√3. Therefore, 1/√3 = E''/E', giving E' = √3 E''."
  },

  // Q2 — MCQ — 1 MARK
  {
    question: "Match the properties in Column A with their respective unit in Column B.\n\nColumn A:\nP. Surface resistivity\nQ. Volume resistivity\nR. Coefficient of thermal expansion\nS. Electrical conductivity\n\nColumn B:\n1. Ohm-cm\n2. S cm-1\n3. Ohm\n4. K-1",
    options: [
      "P-1; Q-3; R-4; S-2",
      "P-2; Q-3; R-1; S-4",
      "P-3; Q-1; R-4; S-2",
      "P-3; Q-1; R-2; S-4"
    ],
    answer: 2,
    type: "MCQ",
    marks: 1,
    explanation: "Surface resistivity is expressed in ohms, volume resistivity in ohm-cm, coefficient of thermal expansion in K-1, and electrical conductivity in S/cm."
  },

  // Q3 — MCQ — 1 MARK
  {
    question: "A polymer sample exhibits a phase angle of 45° during DMA testing. Which of the following relationships is correct?",
    options: [
      "E' = √3 E''",
      "E' = E''",
      "E'' = √3 E'",
      "E' = 2E''"
    ],
    answer: 1,
    type: "MCQ",
    marks: 1,
    explanation: "tan δ = E''/E'. For δ = 45°, tan 45° = 1. Therefore, E''/E' = 1 and E' = E''."
  },

  // Q4 — MCQ — 1 MARK
  {
    question: "A polymer has a storage modulus of 300 MPa and a phase angle of 30°. Calculate its loss modulus.",
    options: [
      "100 MPa",
      "150 MPa",
      "173.2 MPa",
      "200 MPa"
    ],
    answer: 2,
    type: "MCQ",
    marks: 1,
    explanation: "tan δ = E''/E'. Given E' = 300 MPa and δ = 30°, E'' = 300 × tan 30° = 300/√3 = 173.2 MPa."
  },

  // Q5 — MCQ — 1 MARK
  {
    question: "A polymer specimen has an initial cross-sectional area of 50 mm² and an initial gauge length of 100 mm. During a tensile test, a load of 2,000 N produces an elongation of 20 mm. Calculate the engineering stress, engineering strain and Young's modulus, assuming linear elastic behaviour.",
    options: [
      "40 MPa, 0.2, 200 MPa",
      "50 MPa, 0.2, 250 MPa",
      "40 MPa, 0.1, 400 MPa",
      "20 MPa, 0.2, 100 MPa"
    ],
    answer: 0,
    type: "MCQ",
    marks: 1,
    explanation: "Engineering stress = F/A = 2000/50 = 40 MPa. Engineering strain = ΔL/L0 = 20/100 = 0.2. Young's modulus = stress/strain = 40/0.2 = 200 MPa."
  },

  // Q6 — MCQ — 1 MARK
  {
    question: "A polymer specimen is stretched from an initial cross-sectional area of 100 mm² to a final area of 60 mm². The tensile load at that instant is 3,000 N. Assuming uniform deformation, calculate the true stress.",
    options: [
      "30 MPa",
      "40 MPa",
      "50 MPa",
      "60 MPa"
    ],
    answer: 2,
    type: "MCQ",
    marks: 1,
    explanation: "True stress = Load/instantaneous area = 3000/60 = 50 MPa. The engineering stress would be 3000/100 = 30 MPa. Therefore, the correct answer is option C."
  },

  // Q7 — MCQ — 1 MARK
  {
    question: "Which of the following statements about the tensile behaviour of polymers is CORRECT?",
    options: [
      "Increasing temperature generally increases the modulus of a thermoplastic polymer.",
      "Increasing strain rate generally increases the apparent stiffness of a viscoelastic polymer.",
      "Polymers always exhibit perfectly linear elastic behaviour until fracture.",
      "Yield stress is independent of temperature."
    ],
    answer: 1,
    type: "MCQ",
    marks: 1,
    explanation: "Polymers are viscoelastic. At higher strain rates, molecular chains have less time to rearrange, often resulting in higher apparent stiffness and strength. Increasing temperature generally reduces modulus, although the exact response depends on the polymer and temperature range."
  },

  // Q8 — MCQ — 1 MARK
  {
    question: "A rectangular polymer specimen has a span of 80 mm, width of 10 mm and thickness of 4 mm. In a three-point bending test, the maximum load is 120 N. Calculate the flexural strength. Use σf = 3FL/(2bd²).",
    options: [
      "45 MPa",
      "60 MPa",
      "90 MPa",
      "120 MPa"
    ],
    answer: 2,
    type: "MCQ",
    marks: 1,
    explanation: "σf = (3 × 120 × 80)/(2 × 10 × 4²) = 28800/320 = 90 MPa."
  },

  // Q9 — MCQ — 1 MARK
  {
    question: "A polymer specimen has a storage modulus of 400 MPa and a loss modulus of 300 MPa. Calculate the loss tangent and phase angle.",
    options: [
      "tan δ = 0.75; δ = 36.87°",
      "tan δ = 1.33; δ = 53.13°",
      "tan δ = 0.50; δ = 30°",
      "tan δ = 1.00; δ = 45°"
    ],
    answer: 0,
    type: "MCQ",
    marks: 1,
    explanation: "tan δ = E''/E' = 300/400 = 0.75. Therefore, δ = tan⁻¹(0.75) = 36.87°."
  },

  // Q10 — MCQ — 1 MARK
  {
    question: "An amorphous thermoplastic polymer is heated from below its glass transition temperature to above Tg. Which behaviour is generally expected?",
    options: [
      "Storage modulus increases sharply.",
      "Storage modulus decreases significantly.",
      "Loss tangent becomes zero.",
      "Polymer becomes completely crystalline."
    ],
    answer: 1,
    type: "MCQ",
    marks: 1,
    explanation: "Below Tg, the polymer is relatively glassy and stiff. Near Tg, segmental molecular motion increases, causing a significant decrease in storage modulus. The loss modulus and tan δ commonly exhibit peaks in the glass-transition region, depending on test conditions and frequency."
  },

  // Q11 — MCQ — 1 MARK
  {
    question: "A polymer specimen is subjected to a constant tensile stress of 5 MPa. Its initial strain is 0.02. After a certain time, the strain increases to 0.08. Calculate the creep compliance at that time.",
    options: [
      "0.004 MPa⁻¹",
      "0.016 MPa⁻¹",
      "0.04 MPa⁻¹",
      "0.4 MPa⁻¹"
    ],
    answer: 1,
    type: "MCQ",
    marks: 1,
    explanation: "Creep compliance J(t) = ε(t)/σ0 = 0.08/5 = 0.016 MPa⁻¹. Therefore, the correct answer is option B."
  },

  // Q12 — MCQ — 2 MARKS
  {
    question: "Which of the following statements about Izod and Charpy impact tests is correct?",
    options: [
      "Both tests measure tensile modulus.",
      "Both tests measure resistance to sudden impact loading.",
      "Izod uses a tensile specimen, whereas Charpy uses a compression specimen.",
      "Both tests measure thermal conductivity."
    ],
    answer: 1,
    type: "MCQ",
    marks: 2,
    explanation: "Both tests evaluate impact resistance by measuring the energy absorbed during fracture. Their specimen support and notch configurations differ."
  },

  // Q13 — MCQ — 2 MARKS
  {
    question: "Which statement correctly describes Shore A and Shore D hardness testing?",
    options: [
      "Shore A is generally used for softer elastomers, while Shore D is used for harder plastics.",
      "Shore A measures tensile strength, while Shore D measures impact strength.",
      "Shore D is used only for liquid polymers.",
      "Both tests directly measure Young's modulus."
    ],
    answer: 0,
    type: "MCQ",
    marks: 2,
    explanation: "Shore A is commonly used for softer rubber-like materials. Shore D is used for harder elastomers and rigid plastics."
  },

  // Q14 — MCQ — 2 MARKS
  {
    question: "A polymer specimen absorbs 100 J of energy during deformation and returns 70 J during unloading. Calculate the resilience percentage, assuming resilience is defined as the ratio of recovered energy to absorbed energy.",
    options: [
      "30%",
      "50%",
      "70%",
      "100%"
    ],
    answer: 2,
    type: "MCQ",
    marks: 2,
    explanation: "Resilience = (Recovered energy/Absorbed energy) × 100 = (70/100) × 100 = 70%."
  },

  // Q15 — MCQ — 2 MARKS
  {
    question: "Which of the following statements about Tg is correct?",
    options: [
      "Tg is the temperature at which crystalline regions melt.",
      "Tg is associated with the onset of cooperative segmental motion in amorphous regions.",
      "Tg is always higher than the melting temperature.",
      "Tg occurs only in thermosetting polymers."
    ],
    answer: 1,
    type: "MCQ",
    marks: 2,
    explanation: "Glass transition is associated with the mobility of polymer chain segments in amorphous regions. Both amorphous and semicrystalline polymers can exhibit Tg."
  },

  // Q16 — MCQ — 2 MARKS
  {
    question: "A polymer sample of mass 10 mg absorbs 20 J of heat during melting. Calculate its enthalpy of fusion.",
    options: [
      "200 J/g",
      "20 J/g",
      "2 J/g",
      "2000 J/g"
    ],
    answer: 3,
    type: "MCQ",
    marks: 2,
    explanation: "Mass = 10 mg = 0.01 g. Enthalpy of fusion = Heat absorbed/Mass = 20/0.01 = 2000 J/g. Therefore, the correct answer is option D."
  },

  // Q17 — MCQ — 2 MARKS
  {
    question: "A semicrystalline polymer has an experimentally measured heat of fusion of 60 J/g. The heat of fusion of its 100% crystalline form is 150 J/g. Calculate the percentage crystallinity, assuming no cold-crystallisation correction and no filler.",
    options: [
      "20%",
      "30%",
      "40%",
      "60%"
    ],
    answer: 2,
    type: "MCQ",
    marks: 2,
    explanation: "Percentage crystallinity Xc = (ΔHm/ΔHm°) × 100 = (60/150) × 100 = 40%."
  },

  // Q18 — MCQ — 2 MARKS
  {
    question: "Which factor generally increases the measured HDT of a polymer?",
    options: [
      "Increasing applied load.",
      "Increasing specimen thickness without changing the test geometry.",
      "Increasing the polymer's stiffness.",
      "Increasing test temperature."
    ],
    answer: 2,
    type: "MCQ",
    marks: 2,
    explanation: "A stiffer polymer generally undergoes less deformation under a given load and therefore tends to have a higher HDT. The measured HDT also depends on specimen geometry, applied stress and test method."
  },

  // Q19 — MCQ — 2 MARKS
  {
    question: "In a Vicat softening temperature test, the temperature is recorded when a specified flat-ended needle penetrates the specimen to a depth of:",
    options: [
      "0.1 mm",
      "1 mm",
      "2 mm",
      "5 mm"
    ],
    answer: 1,
    type: "MCQ",
    marks: 2,
    explanation: "The standard Vicat endpoint is 1 mm penetration under specified test conditions."
  },

  // Q20 — MCQ — 2 MARKS
  {
    question: "A polymer rod of initial length 200 mm expands by 0.8 mm when its temperature increases by 40°C. Calculate its average linear coefficient of thermal expansion.",
    options: [
      "50 × 10⁻⁶ K⁻¹",
      "100 × 10⁻⁶ K⁻¹",
      "150 × 10⁻⁶ K⁻¹",
      "200 × 10⁻⁶ K⁻¹"
    ],
    answer: 1,
    type: "MCQ",
    marks: 2,
    explanation: "α = ΔL/(L0ΔT) = 0.8/(200 × 40) = 0.0001 K⁻¹ = 100 × 10⁻⁶ K⁻¹."
  },

  // Q21 — MCQ — 2 MARKS
  {
    question: "A polymer has thermal conductivity of 0.2 W/(m·K), density of 1000 kg/m³ and specific heat capacity of 1000 J/(kg·K). Calculate thermal diffusivity.",
    options: [
      "2 × 10⁻⁴ m²/s",
      "2 × 10⁻⁵ m²/s",
      "2 × 10⁻⁷ m²/s",
      "2 × 10⁻⁶ m²/s"
    ],
    answer: 2,
    type: "MCQ",
    marks: 2,
    explanation: "Thermal diffusivity α = k/(ρCp) = 0.2/(1000 × 1000) = 2 × 10⁻⁷ m²/s. Therefore, the correct answer is option C."
  },

  // Q22 — MCQ — 2 MARKS
  {
    question: "A polymer sample initially weighs 20 mg. After heating to a specified temperature, its mass decreases to 5 mg. Calculate percentage mass loss.",
    options: [
      "25%",
      "50%",
      "75%",
      "80%"
    ],
    answer: 2,
    type: "MCQ",
    marks: 2,
    explanation: "Mass loss = 20 − 5 = 15 mg. Percentage mass loss = (15/20) × 100 = 75%."
  },

  // Q23 — MCQ — 2 MARKS
  {
    question: "A polymer specimen has a resistance of 100 Ω, length of 2 cm and cross-sectional area of 0.5 cm². Calculate volume resistivity.",
    options: [
      "10 Ω·cm",
      "25 Ω·cm",
      "50 Ω·cm",
      "100 Ω·cm"
    ],
    answer: 1,
    type: "MCQ",
    marks: 2,
    explanation: "Volume resistivity ρ = RA/L = (100 × 0.5)/2 = 25 Ω·cm."
  },

  // Q24 — MCQ — 2 MARKS
  {
    question: "A polymer has a volume resistivity of 2 × 10⁶ Ω·m. Calculate its electrical conductivity.",
    options: [
      "2 × 10⁶ S/m",
      "5 × 10⁻⁷ S/m",
      "5 × 10⁻⁶ S/m",
      "2 × 10⁻⁶ S/m"
    ],
    answer: 1,
    type: "MCQ",
    marks: 2,
    explanation: "Electrical conductivity σ = 1/ρ = 1/(2 × 10⁶) = 5 × 10⁻⁷ S/m."
  },

  // Q25 — MCQ — 2 MARKS
  {
    question: "For a polymer specimen, the dielectric loss tangent is 0.5. If the phase angle between current and voltage is represented by φ, calculate the dielectric power factor. Use: tan δ = tan φ; Power factor = sin φ.",
    options: [
      "0.447",
      "0.500",
      "0.707",
      "0.866"
    ],
    answer: 0,
    type: "MCQ",
    marks: 2,
    explanation: "tan φ = 0.5. Power factor = sin φ = tan φ/√(1 + tan²φ) = 0.5/√1.25 = 0.447."
  },

  // Q26 — MCQ — 2 MARKS
  {
    question: "A polymer specimen of thickness 2 mm breaks down at an applied voltage of 20 kV. Calculate its dielectric strength.",
    options: [
      "5 kV/mm",
      "10 kV/mm",
      "20 kV/mm",
      "40 kV/mm"
    ],
    answer: 1,
    type: "MCQ",
    marks: 2,
    explanation: "Dielectric strength = Breakdown voltage/Thickness = 20/2 = 10 kV/mm."
  },

  // Q27 — MCQ — 2 MARKS
  {
    question: "A capacitor has capacitance C₀ when air is the dielectric. After inserting a polymer sheet, its capacitance becomes 4C₀. Calculate the relative dielectric constant, assuming unchanged geometry and negligible fringing.",
    options: [
      "2",
      "3",
      "4",
      "8"
    ],
    answer: 2,
    type: "MCQ",
    marks: 2,
    explanation: "Relative permittivity εr = C/C0 = 4C0/C0 = 4."
  },

  // Q28 — MCQ — 2 MARKS
  {
    question: "A polymer sample initially weighs 5 g. After immersion in a solvent, its weight becomes 8 g. Calculate percentage weight swelling.",
    options: [
      "30%",
      "40%",
      "60%",
      "80%"
    ],
    answer: 2,
    type: "MCQ",
    marks: 2,
    explanation: "Percentage weight increase = [(8 − 5)/5] × 100 = 60%."
  },

  // Q29 — MCQ — 2 MARKS
  {
    question: "Which of the following best describes environmental stress cracking (ESC)?",
    options: [
      "Chemical degradation caused only by high temperature.",
      "Cracking caused by the combined action of tensile stress and a suitable chemical environment.",
      "Thermal decomposition in the absence of oxygen.",
      "Melting of polymer under mechanical loading."
    ],
    answer: 1,
    type: "MCQ",
    marks: 2,
    explanation: "ESC occurs when a susceptible polymer experiences tensile stress in the presence of particular environmental agents. Cracking can occur even when the chemical itself does not significantly attack the polymer in the absence of stress."
  },

  // Q30 — MCQ — 2 MARKS
  {
    question: "A polymer has an LOI value of 28%. Which statement is correct?",
    options: [
      "It requires 28% nitrogen to sustain combustion.",
      "It requires an oxygen concentration of approximately 28% in the test atmosphere to sustain combustion.",
      "It cannot burn in air under any conditions.",
      "Its oxygen content is 28% by weight."
    ],
    answer: 1,
    type: "MCQ",
    marks: 2,
    explanation: "LOI is the minimum oxygen concentration, expressed as a percentage of the oxygen-nitrogen atmosphere, required to sustain candle-like combustion under the specified test method. Since ordinary air contains approximately 21% oxygen, a higher LOI generally indicates greater resistance to sustained burning in air."
  },

  // Q31 — MCQ — 2 MARKS
  {
    question: "The speed of light in a polymer is 2 × 10⁸ m/s. The speed of light in vacuum is 3 × 10⁸ m/s. Calculate the refractive index.",
    options: [
      "1.0",
      "1.2",
      "1.5",
      "2.0"
    ],
    answer: 2,
    type: "MCQ",
    marks: 2,
    explanation: "Refractive index n = c/v = (3 × 10⁸)/(2 × 10⁸) = 1.5."
  },

  // Q32 — MCQ — 2 MARKS
  {
    question: "Which of the following describes haze in a transparent polymer?",
    options: [
      "Total light absorbed by the specimen.",
      "Percentage of transmitted light that is scattered away from the direct-beam direction by more than the specified angle.",
      "Percentage of incident light reflected from the surface.",
      "Refractive index of the material."
    ],
    answer: 1,
    type: "MCQ",
    marks: 2,
    explanation: "Haze measures the diffuse scattering of transmitted light. Higher haze generally produces a more cloudy or less clear appearance."
  },

  // Q33 — MCQ — 2 MARKS
  {
    question: "A polymer sample extrudes 12 g of material in 4 minutes during an MFI test. Calculate its melt flow rate.",
    options: [
      "12 g/10 min",
      "20 g/10 min",
      "30 g/10 min",
      "40 g/10 min"
    ],
    answer: 2,
    type: "MCQ",
    marks: 2,
    explanation: "MFR = (Mass/time) × 10 = (12/4) × 10 = 30 g/10 min."
  }

];
