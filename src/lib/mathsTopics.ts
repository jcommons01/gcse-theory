// src/lib/mathsTopics.ts

export type MathsSubtopic = {
  id: string;           // slug e.g. "linear-equations"
  title: string;        // "Linear equations"
  description: string;  // short helper text
};

export type MathsTopic = {
  id: string;           // slug e.g. "algebra"
  title: string;        // "Algebra"
  description: string;  // used on cards + header
  icon: string;         // emoji for now (matches your style)
  subtopics: MathsSubtopic[];
};

export const mathsTopics: MathsTopic[] = [
  {
    id: "number",
    title: "Number",
    description: "Fractions, percentages, estimation and accuracy.",
    icon: "🔢",
    subtopics: [
      { id: "fractions-decimals-percentages", title: "Fractions, decimals & percentages", description: "Convert, compare and solve problems." },
      { id: "place-value-ordering", title: "Place value & ordering", description: "Order integers, decimals and negative numbers." },
      { id: "four-operations", title: "Four operations (incl. negatives)", description: "Add, subtract, multiply, divide with confidence." },
      { id: "bidmas", title: "Order of operations (BIDMAS)", description: "Evaluate expressions correctly." },
      { id: "factors-multiples-primes", title: "Factors, multiples & primes", description: "Prime numbers, factor pairs and multiples." },
      { id: "hcf-lcm", title: "HCF & LCM", description: "Highest common factor and lowest common multiple." },
      { id: "prime-factorisation", title: "Prime factorisation", description: "Product of primes and factor trees." },
      { id: "standard-form", title: "Standard form", description: "Work with very large and very small numbers." },
      { id: "rounding-estimation", title: "Rounding & estimation", description: "Nearest 10/100, significant figures and estimating." },
      { id: "limits-of-accuracy", title: "Limits of accuracy", description: "Upper/lower bounds and rounding intervals." },
      { id: "index-laws", title: "Index laws", description: "Powers, roots and negative indices." },
      { id: "surds-higher", title: "Surds (Higher)", description: "Simplify surds and exact forms." },
    ],
  },

  {
    id: "algebra",
    title: "Algebra",
    description: "Expressions, equations, graphs and sequences.",
    icon: "✖️",
    subtopics: [
      { id: "algebraic-notation", title: "Algebraic notation", description: "Write and interpret algebra correctly." },
      { id: "simplifying-expressions", title: "Simplifying expressions", description: "Collect like terms and simplify." },
      { id: "expanding-brackets", title: "Expanding brackets", description: "Single and double brackets." },
      { id: "factorising", title: "Factorising", description: "Common factors and simple quadratics." },
      { id: "rearranging-formulae", title: "Rearranging formulae", description: "Make a subject of a formula." },
      { id: "linear-equations", title: "Linear equations", description: "Solve one-step and multi-step equations." },
      { id: "quadratic-equations", title: "Quadratic equations", description: "Factorising, completing the square, formula." },
      { id: "simultaneous-equations", title: "Simultaneous equations", description: "Solve using substitution and elimination." },
      { id: "inequalities", title: "Inequalities", description: "Solve and represent on number lines." },
      { id: "sequences", title: "Sequences", description: "Find nth term (linear & quadratic)." },
      { id: "graphs", title: "Graphs", description: "Linear, quadratic and cubic graphs." },
      { id: "functions-higher", title: "Functions (Higher)", description: "Function notation and inverse functions." },
      { id: "algebraic-fractions-higher", title: "Algebraic fractions (Higher)", description: "Simplify and manipulate algebraic fractions." },
    ],
  },

  {
    id: "ratio-proportion-and-rates",
    title: "Ratio, Proportion & Rates",
    description: "Real-world maths: rates, scale and proportion.",
    icon: "⚖️",
    subtopics: [
      { id: "ratio-basics", title: "Ratios & sharing", description: "Simplify ratios and share in a ratio." },
      { id: "direct-proportion", title: "Direct proportion", description: "Proportional relationships and graphs." },
      { id: "inverse-proportion", title: "Inverse proportion", description: "Inverse relationships and graphs." },
      { id: "best-buys", title: "Best buys", description: "Compare value using unit pricing." },
      { id: "speed-distance-time", title: "Speed, distance & time", description: "Solve problems using formula triangles." },
      { id: "density-mass-volume", title: "Density, mass & volume", description: "Rearrange and use the density formula." },
      { id: "compound-measures", title: "Compound measures", description: "Rates like km/h and m/s plus unit conversion." },
      { id: "percentage-change", title: "Percentage change", description: "Increase/decrease and reverse percentages." },
      { id: "growth-decay-higher", title: "Growth & decay (Higher)", description: "Repeated percentage change." },
    ],
  },

  {
    id: "geometry-and-measures",
    title: "Geometry & Measures",
    description: "Angles, shapes, area, volume and reasoning.",
    icon: "📐",
    subtopics: [
      { id: "angle-facts", title: "Angle facts", description: "Angles on lines, around points and in triangles." },
      { id: "polygons", title: "Polygons", description: "Interior/exterior angles and formula use." },
      { id: "parallel-lines", title: "Parallel lines", description: "Alternate, corresponding and co-interior angles." },
      { id: "bearings", title: "Bearings", description: "3-figure bearings and scale diagrams." },
      { id: "perimeter-area", title: "Perimeter & area", description: "Compound shapes and standard formulae." },
      { id: "volume", title: "Volume", description: "Prisms and cylinders." },
      { id: "surface-area", title: "Surface area", description: "Cubes, cuboids, prisms and cylinders." },
      { id: "circles", title: "Circles", description: "Circumference and area of circles." },
      { id: "pythagoras", title: "Pythagoras’ theorem", description: "Right-angled triangle problems." },
      { id: "trigonometry", title: "Trigonometry (SOHCAHTOA)", description: "Find missing sides/angles in right triangles." },
      { id: "exact-trig-values-higher", title: "Exact trig values (Higher)", description: "Exact values for 30°, 45°, 60°." },
      { id: "similarity", title: "Similar shapes", description: "Scale factors for length, area and volume." },
      { id: "constructions-loci", title: "Constructions & loci", description: "Perpendicular bisectors, angle bisectors, regions." },
      { id: "vectors-higher", title: "Vectors (Higher)", description: "Vector arithmetic and geometric proofs." },
    ],
  },

  {
    id: "probability",
    title: "Probability",
    description: "Probability rules, sample spaces and trees.",
    icon: "🎲",
    subtopics: [
      { id: "basic-probability", title: "Basic probability", description: "Probability scale and simple events." },
      { id: "sample-spaces", title: "Sample spaces", description: "Tables and lists of outcomes." },
      { id: "tree-diagrams", title: "Tree diagrams", description: "Two-step and conditional events." },
      { id: "combined-probability", title: "Combined probability", description: "And/or events and probability rules." },
      { id: "conditional-probability-higher", title: "Conditional probability (Higher)", description: "Conditional events and tree diagrams." },
    ],
  },

  {
    id: "statistics",
    title: "Statistics",
    description: "Averages, charts and interpreting data.",
    icon: "📊",
    subtopics: [
      { id: "data-types", title: "Data types", description: "Discrete/continuous and qualitative/quantitative." },
      { id: "averages", title: "Averages", description: "Mean, median, mode and choosing the best average." },
      { id: "range-spread", title: "Range & spread", description: "Range and interpreting variation." },
      { id: "frequency-tables", title: "Frequency tables", description: "Grouped data and class intervals." },
      { id: "bar-pie-charts", title: "Bar charts & pie charts", description: "Read and interpret charts accurately." },
      { id: "histograms", title: "Histograms", description: "Frequency density and unequal class widths." },
      { id: "cumulative-frequency", title: "Cumulative frequency", description: "Median, quartiles and reading from graphs." },
      { id: "box-plots", title: "Box plots", description: "Compare distributions using quartiles." },
      { id: "scatter-graphs", title: "Scatter graphs & correlation", description: "Correlation and lines of best fit." },
      { id: "time-series", title: "Time series", description: "Trends, seasonal variation and predictions." },
    ],
  },
];
