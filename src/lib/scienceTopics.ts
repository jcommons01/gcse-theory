export type ScienceSubtopic = {
  id: string;
  title: string;
  description: string;
};

export type ScienceTopic = {
  id: string; // biology | chemistry | physics
  title: string;
  description: string;
  icon: string;
  subtopics: ScienceSubtopic[];
};

export const scienceTopics: ScienceTopic[] = [
  {
    id: "biology",
    title: "Biology",
    description: "Cells, systems, inheritance, ecology and required practicals.",
    icon: "🧬",
    subtopics: [
      { id: "cell-biology", title: "Cell biology", description: "Cells, microscopy, transport and mitosis." },
      { id: "organisation", title: "Organisation", description: "Digestive system, enzymes, heart and gas exchange." },
      { id: "infection-response", title: "Infection & response", description: "Pathogens, immunity, vaccines and medicines." },
      { id: "bioenergetics", title: "Bioenergetics", description: "Photosynthesis, respiration and metabolism." },
      { id: "homeostasis-response", title: "Homeostasis & response", description: "Nervous system, hormones, kidneys and control." },
      { id: "inheritance-evolution", title: "Inheritance, variation & evolution", description: "DNA, inheritance, selection, genetics and evolution." },
      { id: "ecology", title: "Ecology", description: "Ecosystems, cycles, biodiversity and sustainability." },
      { id: "required-practicals", title: "Required practicals", description: "Core methods, variables, accuracy and analysis." },
    ],
  },
  {
    id: "chemistry",
    title: "Chemistry",
    description: "Atoms, bonding, reactions, calculations and required practicals.",
    icon: "⚗️",
    subtopics: [
      { id: "atomic-structure", title: "Atomic structure & periodic table", description: "Atoms, isotopes, electrons, trends." },
      { id: "bonding-structure", title: "Bonding, structure & properties", description: "Ionic/covalent/metallic and material properties." },
      { id: "quantitative-chemistry", title: "Quantitative chemistry", description: "Moles, equations, concentrations, gas volumes." },
      { id: "chemical-changes", title: "Chemical changes", description: "Reactivity, acids/alkalis, salts, electrolysis." },
      { id: "energy-changes", title: "Energy changes", description: "Exothermic/endothermic, profiles, bond energies." },
      { id: "rates-equilibrium", title: "Rates & equilibrium", description: "Collision theory, rates, reversible reactions." },
      { id: "organic-chemistry", title: "Organic chemistry", description: "Crude oil, alkanes/alkenes, polymers and alcohols." },
      { id: "chemical-analysis", title: "Chemical analysis", description: "Chromatography, gas tests, purity, flame tests." },
      { id: "atmosphere", title: "Chemistry of the atmosphere", description: "Earth’s atmosphere, climate change, pollution." },
      { id: "using-resources", title: "Using resources", description: "Potable water, materials, recycling, LCA." },
      { id: "required-practicals", title: "Required practicals", description: "Core methods, variables, accuracy and analysis." },
    ],
  },
  {
    id: "physics",
    title: "Physics",
    description: "Energy, forces, electricity, waves, space and required practicals.",
    icon: "⚡",
    subtopics: [
      { id: "energy", title: "Energy", description: "Stores, transfers, efficiency and resources." },
      { id: "electricity", title: "Electricity", description: "Circuits, resistance, power and calculations." },
      { id: "particle-model", title: "Particle model of matter", description: "States, internal energy, pressure, changes of state." },
      { id: "atomic-structure", title: "Atomic structure", description: "Radiation, half-life, fission/fusion, nuclear." },
      { id: "forces", title: "Forces", description: "Motion, graphs, momentum, pressure and springs." },
      { id: "waves", title: "Waves", description: "Wave properties, EM spectrum, sound, refraction." },
      { id: "magnetism", title: "Magnetism & electromagnetism", description: "Fields, motors, generators and transformers." },
      { id: "space-physics", title: "Space physics", description: "Solar system, stars, red shift and the universe." },
      { id: "required-practicals", title: "Required practicals", description: "Core methods, variables, accuracy and analysis." },
    ],
  },
];
