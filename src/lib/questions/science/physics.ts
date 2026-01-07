import { TopicQuestionMap } from "../types";

export const physicsQuestions: TopicQuestionMap = {
  "energy": [
  {
    id: "phy-energy-001",
    question: "Which statement best describes the law of conservation of energy?",
    options: [
      "Energy is created in reactions",
      "Energy cannot be created or destroyed",
      "Energy is destroyed by friction always",
      "Energy appears only when work is done"
    ],
    correctIndex: 1,
    explanation: "Energy cannot be created or destroyed; it is only transferred between stores or converted between forms."
  },
  {
    id: "phy-energy-002",
    question: "Which is an energy store (not a transfer pathway)?",
    options: [
      "Thermal store",
      "Mechanical working",
      "Electrical current",
      "Radiation transfer"
    ],
    correctIndex: 0,
    explanation: "Thermal is an energy store; transfers include mechanical working, electrical working, and radiation."
  },
  {
    id: "phy-energy-003",
    question: "When a book falls and speeds up, which energy change is most accurate?",
    options: [
      "Kinetic store to gravitational store",
      "Gravitational store to kinetic store",
      "Chemical store to thermal store",
      "Elastic store to nuclear store"
    ],
    correctIndex: 1,
    explanation: "As it falls, gravitational potential energy decreases and kinetic energy increases."
  },
  {
    id: "phy-energy-004",
    question: "Which process transfers energy by heating due to temperature difference?",
    options: [
      "Heating",
      "Mechanical working",
      "Electrical working",
      "Sound waves transfer"
    ],
    correctIndex: 0,
    explanation: "Energy is transferred by heating when there is a temperature difference between objects or regions."
  },
  {
    id: "phy-energy-005",
    question: "What does “work done” mean in physics?",
    options: [
      "Energy transferred by a force",
      "Energy stored by a hot object",
      "The speed of an object changing",
      "The mass of an object increasing"
    ],
    correctIndex: 0,
    explanation: "Work done is the energy transferred when a force causes an object to move through a distance."
  },
  {
    id: "phy-energy-006",
    question: "A force of 10 N moves a box 3 m in the direction of the force. What is the work done?",
    options: [
      "30 J",
      "13 J",
      "300 J",
      "0.30 J"
    ],
    correctIndex: 0,
    explanation: "Work done = force × distance = 10 × 3 = 30 J."
  },
  {
    id: "phy-energy-007",
    question: "Which equation links power, energy transferred, and time?",
    options: [
      "Power = energy ÷ time",
      "Power = time ÷ energy",
      "Power = energy × time",
      "Power = mass ÷ time"
    ],
    correctIndex: 0,
    explanation: "Power is the rate of energy transfer: P = E / t."
  },
  {
    id: "phy-energy-008",
    question: "An appliance transfers 600 J in 20 s. What is its power output?",
    options: [
      "30 W",
      "12 W",
      "300 W",
      "0.03 W"
    ],
    correctIndex: 0,
    explanation: "P = E / t = 600 / 20 = 30 W."
  },
  {
    id: "phy-energy-009",
    question: "Which unit is commonly used for electrical energy in homes and why?",
    options: [
      "kWh, because it suits large energy use",
      "J, because it makes bills simpler always",
      "N, because it measures electrical force",
      "V, because it measures energy directly"
    ],
    correctIndex: 0,
    explanation: "Electrical energy is often measured in kWh because household energy use is large and convenient to record that way."
  },
  {
    id: "phy-energy-010",
    question: "What is 1 kilowatt-hour (kWh) in joules (J)?",
    options: [
      "3.6 × 10^6 J",
      "3.6 × 10^3 J",
      "3.6 × 10^5 J",
      "3.6 × 10^7 J"
    ],
    correctIndex: 0,
    explanation: "1 kWh = 1000 W × 3600 s = 3.6 × 10^6 J."
  },
  {
    id: "phy-energy-011",
    question: "Which expression gives kinetic energy?",
    options: [
      "0.5 × m × v^2",
      "m × g × h",
      "F ÷ A",
      "V ÷ I"
    ],
    correctIndex: 0,
    explanation: "Kinetic energy depends on mass and speed: Ek = 1/2 mv^2."
  },
  {
    id: "phy-energy-012",
    question: "A 2 kg object moves at 3 m/s. What is its kinetic energy?",
    options: [
      "9 J",
      "6 J",
      "18 J",
      "3 J"
    ],
    correctIndex: 0,
    explanation: "Ek = 0.5mv^2 = 0.5 × 2 × 3^2 = 9 J."
  },
  {
    id: "phy-energy-013",
    question: "Which expression gives gravitational potential energy near Earth’s surface?",
    options: [
      "m × g × h",
      "0.5 × m × v^2",
      "F × A",
      "I × t"
    ],
    correctIndex: 0,
    explanation: "GPE depends on mass, gravitational field strength, and height: Ep = mgh."
  },
  {
    id: "phy-energy-014",
    question: "A 0.5 kg ball is lifted 4 m. Take g = 9.8 N/kg. What is the increase in gravitational potential energy?",
    options: [
      "19.6 J",
      "4.9 J",
      "39.2 J",
      "1.96 J"
    ],
    correctIndex: 0,
    explanation: "ΔEp = mgh = 0.5 × 9.8 × 4 = 19.6 J."
  },
  {
    id: "phy-energy-015",
    question: "Which change will increase the elastic potential energy stored in a spring the most?",
    options: [
      "Increasing the extension",
      "Decreasing the extension",
      "Reducing the spring constant",
      "Lowering the temperature slightly"
    ],
    correctIndex: 0,
    explanation: "Elastic potential energy increases with extension (and also depends on spring constant)."
  },
  {
    id: "phy-energy-016",
    question: "When a car brakes, where does most of the kinetic energy go?",
    options: [
      "Thermal store of brakes and surroundings",
      "Chemical store in the fuel tank",
      "Nuclear store inside the engine",
      "Gravitational store of the Earth"
    ],
    correctIndex: 0,
    explanation: "Braking converts kinetic energy mainly into thermal energy due to friction."
  },
  {
    id: "phy-energy-017",
    question: "Which statement about efficiency is correct?",
    options: [
      "Efficiency = useful output ÷ total input",
      "Efficiency = total output ÷ useful input",
      "Efficiency is always more than 100%",
      "Efficiency is measured in newtons (N)"
    ],
    correctIndex: 0,
    explanation: "Efficiency is the fraction of input energy transferred usefully, often written as a decimal or percentage."
  },
  {
    id: "phy-energy-018",
    question: "A motor takes in 200 J and provides 60 J of useful energy. What is the efficiency?",
    options: [
      "0.30",
      "0.40",
      "0.60",
      "3.0"
    ],
    correctIndex: 0,
    explanation: "Efficiency = useful / total = 60 / 200 = 0.30 (30%)."
  },
  {
    id: "phy-energy-019",
    question: "Which energy transfer is mainly by radiation?",
    options: [
      "Infrared from a hot surface",
      "Heat along a metal rod",
      "Warm water rising in a tank",
      "A force moving a trolley"
    ],
    correctIndex: 0,
    explanation: "Radiation transfers energy by electromagnetic waves, such as infrared."
  },
  {
    id: "phy-energy-020",
    question: "Which method reduces heat loss from a house by conduction through the roof?",
    options: [
      "Loft insulation",
      "Opening trickle vents",
      "Using an extractor fan",
      "Adding a darker roof colour"
    ],
    correctIndex: 0,
    explanation: "Loft insulation traps air and reduces conduction through the roof."
  },
  {
    id: "phy-energy-021",
    question: "Why do cavity walls reduce heat loss?",
    options: [
      "Trapped air reduces conduction and convection",
      "They increase conduction through brick layers",
      "They allow more air flow to cool the house",
      "They reflect sound waves back indoors"
    ],
    correctIndex: 0,
    explanation: "A cavity (often with foam) traps air, lowering conduction and limiting convection currents."
  },
  {
    id: "phy-energy-022",
    question: "Which change most reduces energy loss by convection from a hot drink?",
    options: [
      "Putting a lid on the cup",
      "Using a metal spoon inside it",
      "Stirring it faster for longer",
      "Pouring it into a wider cup"
    ],
    correctIndex: 0,
    explanation: "A lid reduces warm air escaping and limits convection currents above the drink."
  },
  {
    id: "phy-energy-023",
    question: "What does “specific heat capacity” describe?",
    options: [
      "Energy to raise 1 kg by 1°C",
      "Energy to melt 1 kg at its boiling point",
      "Energy released per kg when fuel burns fully",
      "Energy needed to raise 1°C of 1 m^3"
    ],
    correctIndex: 0,
    explanation: "Specific heat capacity is the energy needed to raise the temperature of 1 kg of a substance by 1°C (or 1 K)."
  },
  {
    id: "phy-energy-024",
    question: "Which equation links energy, mass, specific heat capacity and temperature change?",
    options: [
      "E = m × c × ΔT",
      "E = m × g × h",
      "E = V × I × t",
      "E = F ÷ A"
    ],
    correctIndex: 0,
    explanation: "Heating without a change of state follows E = mcΔT."
  },
  {
    id: "phy-energy-025",
    question: "A 0.2 kg block has c = 900 J/kg°C. Its temperature rises by 10°C. How much energy is transferred?",
    options: [
      "1800 J",
      "900 J",
      "18 J",
      "18,000 J"
    ],
    correctIndex: 0,
    explanation: "E = mcΔT = 0.2 × 900 × 10 = 1800 J."
  },
  {
    id: "phy-energy-026",
    question: "What is latent heat?",
    options: [
      "Energy for change of state without temperature change",
      "Energy that always increases temperature rapidly",
      "Energy stored only in chemical bonds",
      "Energy transferred only by convection currents"
    ],
    correctIndex: 0,
    explanation: "Latent heat is energy transferred during a change of state with no change in temperature."
  },
  {
    id: "phy-energy-027",
    question: "Which statement about melting and boiling is correct?",
    options: [
      "Temperature stays constant during a change of state",
      "Temperature increases steadily during melting always",
      "Particles stop moving when a liquid boils",
      "Boiling occurs at any temperature in a liquid"
    ],
    correctIndex: 0,
    explanation: "During melting/boiling, energy goes into changing the state (separating particles), so temperature stays constant."
  },
  {
    id: "phy-energy-028",
    question: "Which is a non-renewable energy resource?",
    options: [
      "Natural gas",
      "Wind power",
      "Hydroelectric power",
      "Solar electricity"
    ],
    correctIndex: 0,
    explanation: "Natural gas is a fossil fuel and will run out; wind, hydro, and solar are renewable."
  },
  {
    id: "phy-energy-029",
    question: "Which is an advantage of nuclear power stations compared with fossil fuels?",
    options: [
      "Very low carbon dioxide during operation",
      "No radioactive waste at any stage",
      "Unlimited fuel supply on Earth forever",
      "No need for safety systems or monitoring"
    ],
    correctIndex: 0,
    explanation: "Nuclear power has very low CO₂ emissions during operation, though it produces radioactive waste that must be managed."
  },
  {
    id: "phy-energy-030",
    question: "What is the “National Grid” in the UK?",
    options: [
      "A network transferring electricity around the country",
      "A system for storing all electricity in batteries",
      "A method for extracting coal from deep mines",
      "A device that makes electricity at home only"
    ],
    correctIndex: 0,
    explanation: "The National Grid is the network of cables, transformers and infrastructure that transfers electricity from power stations to consumers."
  }
]
,
  "electricity": [
  {
    id: "phy-elec-001",
    question: "What is the unit of electric current?",
    options: [
      "Ampere (A)",
      "Volt (V)",
      "Ohm (Ω)",
      "Watt (W)"
    ],
    correctIndex: 0,
    explanation: "Electric current is measured in amperes (amps), A."
  },
  {
    id: "phy-elec-002",
    question: "What does electric current describe?",
    options: [
      "The rate of flow of electric charge",
      "The amount of energy stored in a battery",
      "The force pushing electrons through a wire",
      "The resistance of a component to heating"
    ],
    correctIndex: 0,
    explanation: "Current is the rate at which charge flows: I = Q / t."
  },
  {
    id: "phy-elec-003",
    question: "Which equation links charge, current, and time?",
    options: [
      "Q = I × t",
      "V = I × R",
      "P = V × I",
      "E = P ÷ t"
    ],
    correctIndex: 0,
    explanation: "Charge transferred equals current multiplied by time: Q = It."
  },
  {
    id: "phy-elec-004",
    question: "A current of 2 A flows for 30 s. How much charge is transferred?",
    options: [
      "60 C",
      "15 C",
      "32 C",
      "600 C"
    ],
    correctIndex: 0,
    explanation: "Q = It = 2 × 30 = 60 C."
  },
  {
    id: "phy-elec-005",
    question: "What is potential difference?",
    options: [
      "Energy transferred per coulomb of charge",
      "Charge transferred per second in a circuit",
      "The opposition to current in a component",
      "The number of electrons in the conductor"
    ],
    correctIndex: 0,
    explanation: "Potential difference is the energy transferred per unit charge: V = E / Q."
  },
  {
    id: "phy-elec-006",
    question: "Which equation links potential difference, current, and resistance?",
    options: [
      "V = I × R",
      "I = V × R",
      "R = V × I",
      "V = R ÷ I"
    ],
    correctIndex: 0,
    explanation: "Ohm’s law for a resistor at constant temperature is V = IR."
  },
  {
    id: "phy-elec-007",
    question: "A resistor has 12 V across it and a current of 3 A. What is its resistance?",
    options: [
      "4 Ω",
      "36 Ω",
      "9 Ω",
      "0.25 Ω"
    ],
    correctIndex: 0,
    explanation: "R = V / I = 12 / 3 = 4 Ω."
  },
  {
    id: "phy-elec-008",
    question: "What happens to the current in a series circuit if the resistance increases (same supply voltage)?",
    options: [
      "It decreases",
      "It increases",
      "It stays the same always",
      "It becomes zero immediately"
    ],
    correctIndex: 0,
    explanation: "For a fixed voltage, I = V / R, so increasing resistance reduces current."
  },
  {
    id: "phy-elec-009",
    question: "In a series circuit, how does current behave?",
    options: [
      "It is the same through all components",
      "It splits equally between components always",
      "It is highest near the battery terminal",
      "It depends only on wire thickness"
    ],
    correctIndex: 0,
    explanation: "Current is the same at every point in a series circuit."
  },
  {
    id: "phy-elec-010",
    question: "In a parallel circuit, what is true about potential difference across each branch?",
    options: [
      "It is the same across each branch",
      "It adds up across the branches",
      "It is zero in the branch with more current",
      "It depends on the length of the wires only"
    ],
    correctIndex: 0,
    explanation: "Potential difference is the same across components connected in parallel."
  },
  {
    id: "phy-elec-011",
    question: "Which statement about resistance in series is correct?",
    options: [
      "Total resistance is the sum of resistances",
      "Total resistance is always smaller than any resistor",
      "Total resistance equals the biggest resistor only",
      "Total resistance depends only on current value"
    ],
    correctIndex: 0,
    explanation: "For series resistors: Rtotal = R1 + R2 + ... ."
  },
  {
    id: "phy-elec-012",
    question: "Two resistors of 2 Ω and 3 Ω are connected in series. What is the total resistance?",
    options: [
      "5 Ω",
      "6 Ω",
      "1 Ω",
      "0.67 Ω"
    ],
    correctIndex: 0,
    explanation: "In series, resistances add: 2 + 3 = 5 Ω."
  },
  {
    id: "phy-elec-013",
    question: "Why are household appliances usually connected in parallel?",
    options: [
      "Each appliance gets full supply voltage and can work independently",
      "The current must be the same in all appliances at all times",
      "Parallel circuits always use less power for every device",
      "So that resistances add up to reduce voltage massively"
    ],
    correctIndex: 0,
    explanation: "In parallel, each branch has the same potential difference, so devices work independently."
  },
  {
    id: "phy-elec-014",
    question: "What is the purpose of a fuse in a plug?",
    options: [
      "To break the circuit if current becomes too large",
      "To increase the current to start the appliance quickly",
      "To reduce the voltage so the device runs cooler",
      "To store charge when the mains supply fluctuates"
    ],
    correctIndex: 0,
    explanation: "A fuse melts when the current is too high, disconnecting the circuit to prevent overheating and fire."
  },
  {
    id: "phy-elec-015",
    question: "Why is an earth wire used in some appliances?",
    options: [
      "To carry fault current to earth and reduce shock risk",
      "To increase resistance so the fuse never melts",
      "To make current flow faster through the live wire",
      "To stop electrons escaping through the plastic case"
    ],
    correctIndex: 0,
    explanation: "If a fault makes the case live, the earth wire provides a low-resistance path, causing a large current and blowing the fuse."
  },
  {
    id: "phy-elec-016",
    question: "In UK mains electricity, what is the potential difference and frequency?",
    options: [
      "About 230 V and 50 Hz",
      "About 12 V and 50 Hz",
      "About 230 V and 60 Hz",
      "About 120 V and 50 Hz"
    ],
    correctIndex: 0,
    explanation: "UK mains electricity is about 230 V (rms) at 50 Hz."
  },
  {
    id: "phy-elec-017",
    question: "Which wire colour is live in a modern UK plug?",
    options: [
      "Brown",
      "Blue",
      "Green/yellow",
      "Black"
    ],
    correctIndex: 0,
    explanation: "Modern UK wiring: live = brown, neutral = blue, earth = green/yellow."
  },
  {
    id: "phy-elec-018",
    question: "What is the role of the neutral wire in a mains circuit?",
    options: [
      "To complete the circuit by carrying current back",
      "To provide shock protection by connecting to the case",
      "To carry current only when a fuse has melted",
      "To increase potential difference across the appliance"
    ],
    correctIndex: 0,
    explanation: "Neutral provides the return path for current, completing the circuit."
  },
  {
    id: "phy-elec-019",
    question: "Which equation links power, potential difference, and current?",
    options: [
      "P = V × I",
      "P = V ÷ I",
      "P = I ÷ V",
      "P = V + I"
    ],
    correctIndex: 0,
    explanation: "Electrical power is P = VI."
  },
  {
    id: "phy-elec-020",
    question: "An appliance uses 2 A at 230 V. What is its power?",
    options: [
      "460 W",
      "115 W",
      "232 W",
      "46 W"
    ],
    correctIndex: 0,
    explanation: "P = VI = 230 × 2 = 460 W."
  },
  {
    id: "phy-elec-021",
    question: "Which equation links power, current, and resistance?",
    options: [
      "P = I^2 × R",
      "P = I ÷ R",
      "P = R ÷ I^2",
      "P = I × R^2"
    ],
    correctIndex: 0,
    explanation: "Using V = IR and P = VI gives P = I²R."
  },
  {
    id: "phy-elec-022",
    question: "Which equation links power, potential difference, and resistance?",
    options: [
      "P = V^2 ÷ R",
      "P = V ÷ R^2",
      "P = R ÷ V^2",
      "P = V × R"
    ],
    correctIndex: 0,
    explanation: "Using I = V/R in P = VI gives P = V²/R."
  },
  {
    id: "phy-elec-023",
    question: "Which component is designed to have a variable resistance?",
    options: [
      "Thermistor",
      "Resistor (fixed)",
      "Filament lamp",
      "Switch (open)"
    ],
    correctIndex: 0,
    explanation: "A thermistor’s resistance changes with temperature, making it a variable resistor in response to heating/cooling."
  },
  {
    id: "phy-elec-024",
    question: "How does the resistance of a thermistor typically change as temperature increases?",
    options: [
      "It decreases",
      "It increases",
      "It stays constant",
      "It becomes infinite immediately"
    ],
    correctIndex: 0,
    explanation: "For an NTC thermistor (GCSE standard), resistance decreases as temperature increases."
  },
  {
    id: "phy-elec-025",
    question: "How does the resistance of an LDR change as light intensity increases?",
    options: [
      "It decreases",
      "It increases",
      "It stays constant always",
      "It turns into a conductor instantly"
    ],
    correctIndex: 0,
    explanation: "An LDR has lower resistance in brighter light."
  },
  {
    id: "phy-elec-026",
    question: "Why does a filament lamp not obey Ohm’s law?",
    options: [
      "Its temperature increases and resistance changes",
      "Its current splits into two directions",
      "Its voltage is always fixed at 230 V",
      "Its filament becomes superconducting quickly"
    ],
    correctIndex: 0,
    explanation: "As current increases, the filament heats up, increasing resistance, so V is not proportional to I."
  },
  {
    id: "phy-elec-027",
    question: "A student wants to find the resistance of a resistor using V and I measurements. What should they do?",
    options: [
      "Use R = V ÷ I and keep temperature constant",
      "Use R = I ÷ V and change the resistor each time",
      "Use R = V × I and swap ammeter connections",
      "Use R = V + I and record only one reading"
    ],
    correctIndex: 0,
    explanation: "Resistance is found from R = V/I. For accurate results, keep the resistor temperature constant."
  },
  {
    id: "phy-elec-028",
    question: "Which graph represents a fixed resistor at constant temperature?",
    options: [
      "A straight line through the origin on a V–I graph",
      "A curve that gets steeper as current increases",
      "A horizontal line on a V–I graph at all currents",
      "A vertical line on a V–I graph at all voltages"
    ],
    correctIndex: 0,
    explanation: "For an ohmic conductor, V is directly proportional to I, giving a straight line through the origin."
  },
  {
    id: "phy-elec-029",
    question: "Why is electrical energy transfer sometimes described as “electrical working”?",
    options: [
      "Energy is transferred by charges moving through a potential difference",
      "Energy is transferred only when a wire gets hot",
      "Energy is stored permanently in the power supply",
      "Energy is transferred only through elastic deformation"
    ],
    correctIndex: 0,
    explanation: "Electrical working is energy transfer when charge moves through a potential difference in a circuit."
  },
  {
    id: "phy-elec-030",
    question: "Which statement about a circuit breaker compared with a fuse is correct?",
    options: [
      "It switches off and can be reset after a fault",
      "It melts and must always be replaced after a fault",
      "It only works if the appliance has no metal case",
      "It increases current to stop the circuit overheating"
    ],
    correctIndex: 0,
    explanation: "Circuit breakers trip when current is too large and can usually be reset, unlike fuses which melt."
  }
]
,
  "particle-model": [
  {
    id: "phy-part-001",
    question: "What does the particle model of matter explain?",
    options: [
      "How substances behave using tiny particles",
      "Why energy is always conserved",
      "How forces act at a distance",
      "Why electricity flows in circuits"
    ],
    correctIndex: 0,
    explanation: "The particle model explains the behaviour of solids, liquids and gases using particles."
  },
  {
    id: "phy-part-002",
    question: "Which statement best describes particles in a solid?",
    options: [
      "They vibrate about fixed positions",
      "They move freely at high speeds",
      "They are far apart and random",
      "They slide past each other easily"
    ],
    correctIndex: 0,
    explanation: "In solids, particles are closely packed and vibrate around fixed positions."
  },
  {
    id: "phy-part-003",
    question: "How are particles arranged in a liquid?",
    options: [
      "Close together but able to move past each other",
      "Far apart and moving very quickly",
      "Fixed in a regular lattice",
      "Completely motionless at all times"
    ],
    correctIndex: 0,
    explanation: "Liquid particles are close together but can move past one another."
  },
  {
    id: "phy-part-004",
    question: "Which description best fits a gas?",
    options: [
      "Particles far apart with rapid random motion",
      "Particles tightly packed and vibrating only",
      "Particles touching and sliding slowly",
      "Particles arranged in fixed rows"
    ],
    correctIndex: 0,
    explanation: "Gas particles are far apart and move quickly in random directions."
  },
  {
    id: "phy-part-005",
    question: "Why can gases be compressed easily?",
    options: [
      "There is lots of space between particles",
      "Their particles are very heavy",
      "Their particles have strong forces",
      "They contain more thermal energy"
    ],
    correctIndex: 0,
    explanation: "Gases can be compressed because there is a lot of empty space between particles."
  },
  {
    id: "phy-part-006",
    question: "What happens to particles when a substance is heated?",
    options: [
      "They gain kinetic energy and move faster",
      "They lose energy and slow down",
      "They increase in size permanently",
      "They stop attracting each other"
    ],
    correctIndex: 0,
    explanation: "Heating increases particles’ kinetic energy, so they move faster."
  },
  {
    id: "phy-part-007",
    question: "What does temperature measure?",
    options: [
      "The average kinetic energy of particles",
      "The total energy stored in a substance",
      "The mass of particles in a substance",
      "The number of particles present"
    ],
    correctIndex: 0,
    explanation: "Temperature is a measure of the average kinetic energy of particles."
  },
  {
    id: "phy-part-008",
    question: "What happens to particle motion as temperature decreases?",
    options: [
      "Particles move more slowly on average",
      "Particles move faster and spread out",
      "Particles gain more kinetic energy",
      "Particles change into electrons"
    ],
    correctIndex: 0,
    explanation: "Lower temperature means lower average kinetic energy, so particles move more slowly."
  },
  {
    id: "phy-part-009",
    question: "Which change of state occurs at a fixed temperature?",
    options: [
      "Melting",
      "Heating a solid",
      "Cooling a liquid",
      "Compressing a gas"
    ],
    correctIndex: 0,
    explanation: "During melting, temperature stays constant while energy breaks bonds between particles."
  },
  {
    id: "phy-part-010",
    question: "Why does temperature stay constant during melting?",
    options: [
      "Energy is used to overcome forces between particles",
      "Particles stop moving completely",
      "No energy is transferred at all",
      "Particles lose kinetic energy"
    ],
    correctIndex: 0,
    explanation: "Energy is used to overcome forces between particles rather than increase temperature."
  },
  {
    id: "phy-part-011",
    question: "What is latent heat?",
    options: [
      "Energy for a change of state without temperature change",
      "Energy that always increases temperature",
      "Energy stored only in gases",
      "Energy transferred only by radiation"
    ],
    correctIndex: 0,
    explanation: "Latent heat is energy used to change state without changing temperature."
  },
  {
    id: "phy-part-012",
    question: "Which process involves latent heat of fusion?",
    options: [
      "Melting a solid",
      "Boiling a liquid",
      "Heating a gas",
      "Cooling a liquid"
    ],
    correctIndex: 0,
    explanation: "Latent heat of fusion is involved when a solid melts or freezes."
  },
  {
    id: "phy-part-013",
    question: "Which process involves latent heat of vaporisation?",
    options: [
      "Boiling a liquid",
      "Freezing a liquid",
      "Heating a solid",
      "Condensing a gas"
    ],
    correctIndex: 0,
    explanation: "Latent heat of vaporisation is involved when a liquid changes into a gas."
  },
  {
    id: "phy-part-014",
    question: "What happens to particles during boiling?",
    options: [
      "They separate completely to form a gas",
      "They stop vibrating and spread out slowly",
      "They lose kinetic energy rapidly",
      "They become fixed in position"
    ],
    correctIndex: 0,
    explanation: "During boiling, particles gain enough energy to separate and form a gas."
  },
  {
    id: "phy-part-015",
    question: "Why does evaporation occur at any temperature?",
    options: [
      "Some particles have enough energy to escape",
      "All particles suddenly gain the same energy",
      "Particles stop colliding with each other",
      "External pressure increases sharply"
    ],
    correctIndex: 0,
    explanation: "Some particles always have higher energy and can escape the liquid surface."
  },
  {
    id: "phy-part-016",
    question: "Which change increases the rate of evaporation?",
    options: [
      "Increasing temperature",
      "Reducing surface area",
      "Increasing humidity",
      "Lowering air movement"
    ],
    correctIndex: 0,
    explanation: "Higher temperature gives more particles enough energy to escape."
  },
  {
    id: "phy-part-017",
    question: "Why does evaporation cause cooling?",
    options: [
      "Higher-energy particles escape the liquid",
      "Particles stop moving completely",
      "All particles lose the same energy",
      "Energy is created in the liquid"
    ],
    correctIndex: 0,
    explanation: "When high-energy particles escape, the average energy of remaining particles decreases."
  },
  {
    id: "phy-part-018",
    question: "Which factor does NOT affect the rate of evaporation?",
    options: [
      "Mass of the liquid",
      "Temperature of the liquid",
      "Surface area exposed",
      "Movement of air above it"
    ],
    correctIndex: 0,
    explanation: "Evaporation rate depends on temperature, surface area and air movement, not mass."
  },
  {
    id: "phy-part-019",
    question: "What causes pressure in a gas?",
    options: [
      "Particles colliding with container walls",
      "Forces between particles only",
      "Particles vibrating in fixed positions",
      "Gravity acting on particles alone"
    ],
    correctIndex: 0,
    explanation: "Gas pressure is caused by particles colliding with the walls of the container."
  },
  {
    id: "phy-part-020",
    question: "What happens to gas pressure if temperature increases at constant volume?",
    options: [
      "Pressure increases",
      "Pressure decreases",
      "Pressure stays the same",
      "Pressure becomes zero"
    ],
    correctIndex: 0,
    explanation: "Higher temperature means faster particles, causing more frequent collisions."
  },
  {
    id: "phy-part-021",
    question: "What happens to gas pressure if volume decreases at constant temperature?",
    options: [
      "Pressure increases",
      "Pressure decreases",
      "Pressure remains unchanged",
      "Pressure drops to zero"
    ],
    correctIndex: 0,
    explanation: "Reducing volume increases collision frequency, raising pressure."
  },
  {
    id: "phy-part-022",
    question: "Which statement about density is correct?",
    options: [
      "Density equals mass divided by volume",
      "Density equals volume multiplied by mass",
      "Density depends only on temperature",
      "Density has no units"
    ],
    correctIndex: 0,
    explanation: "Density is calculated using ρ = m / V."
  },
  {
    id: "phy-part-023",
    question: "Which unit is commonly used for density?",
    options: [
      "kg/m³",
      "kg",
      "m³",
      "N/m²"
    ],
    correctIndex: 0,
    explanation: "Density is measured in kilograms per cubic metre (kg/m³)."
  },
  {
    id: "phy-part-024",
    question: "Why are solids usually denser than gases?",
    options: [
      "Particles are much closer together",
      "Particles move more slowly",
      "Solids contain heavier particles",
      "Solids have higher temperatures"
    ],
    correctIndex: 0,
    explanation: "Particles in solids are packed much more closely together."
  },
  {
    id: "phy-part-025",
    question: "What happens to density when a substance expands?",
    options: [
      "Density decreases",
      "Density increases",
      "Density stays constant",
      "Density becomes zero"
    ],
    correctIndex: 0,
    explanation: "If volume increases but mass stays the same, density decreases."
  },
  {
    id: "phy-part-026",
    question: "Which state of matter usually has the lowest density?",
    options: [
      "Gas",
      "Solid",
      "Liquid",
      "Plasma"
    ],
    correctIndex: 0,
    explanation: "Gas particles are far apart, giving gases a low density."
  },
  {
    id: "phy-part-027",
    question: "Which change increases the average kinetic energy of particles?",
    options: [
      "Raising the temperature",
      "Increasing the mass",
      "Reducing the volume",
      "Changing the material"
    ],
    correctIndex: 0,
    explanation: "Average kinetic energy depends directly on temperature."
  },
  {
    id: "phy-part-028",
    question: "What happens to particles during condensation?",
    options: [
      "They lose energy and come closer together",
      "They gain energy and move faster",
      "They stop moving completely",
      "They repel each other strongly"
    ],
    correctIndex: 0,
    explanation: "During condensation, particles lose energy and move closer together."
  },
  {
    id: "phy-part-029",
    question: "Why does diffusion occur in liquids and gases?",
    options: [
      "Particles move randomly",
      "Particles attract strongly",
      "Particles are fixed in place",
      "Particles have equal energy"
    ],
    correctIndex: 0,
    explanation: "Random motion of particles causes them to spread out by diffusion."
  },
  {
    id: "phy-part-030",
    question: "Which factor increases the rate of diffusion?",
    options: [
      "Higher temperature",
      "Lower particle motion",
      "Smaller concentration difference",
      "Reduced particle energy"
    ],
    correctIndex: 0,
    explanation: "Higher temperature increases particle speed, increasing diffusion rate."
  }
]
,
  "atomic-structure": [
  {
    id: "phy-atom-001",
    question: "What is the centre of an atom called?",
    options: [
      "Nucleus",
      "Electron shell",
      "Energy level",
      "Outer orbit region"
    ],
    correctIndex: 0,
    explanation: "The nucleus is the dense central part of the atom."
  },
  {
    id: "phy-atom-002",
    question: "Which particles are found in the nucleus?",
    options: [
      "Protons and neutrons",
      "Electrons and protons",
      "Electrons and neutrons",
      "Only positively charged particles"
    ],
    correctIndex: 0,
    explanation: "The nucleus contains protons and neutrons."
  },
  {
    id: "phy-atom-003",
    question: "Which subatomic particle has a negative charge?",
    options: [
      "Electron",
      "Proton",
      "Neutron",
      "Alpha particle"
    ],
    correctIndex: 0,
    explanation: "Electrons carry a negative electric charge."
  },
  {
    id: "phy-atom-004",
    question: "What is the relative charge of a proton?",
    options: [
      "+1",
      "0",
      "-1",
      "+2"
    ],
    correctIndex: 0,
    explanation: "A proton has a relative charge of +1."
  },
  {
    id: "phy-atom-005",
    question: "Which particle has a relative mass close to 1?",
    options: [
      "Proton",
      "Electron",
      "Photon",
      "Beta particle"
    ],
    correctIndex: 0,
    explanation: "Protons have a relative mass of approximately 1."
  },
  {
    id: "phy-atom-006",
    question: "Why is the mass of an atom concentrated in the nucleus?",
    options: [
      "Protons and neutrons are much heavier",
      "Electrons take up most of the space",
      "Energy levels store mass",
      "Atoms gain mass from reactions"
    ],
    correctIndex: 0,
    explanation: "Protons and neutrons are far heavier than electrons."
  },
  {
    id: "phy-atom-007",
    question: "What is the atomic number of an element?",
    options: [
      "Number of protons",
      "Number of neutrons",
      "Total nucleons",
      "Total electrons and neutrons"
    ],
    correctIndex: 0,
    explanation: "Atomic number is defined by the number of protons."
  },
  {
    id: "phy-atom-008",
    question: "What does the mass number represent?",
    options: [
      "Protons plus neutrons",
      "Only protons",
      "Only neutrons",
      "Electrons plus protons"
    ],
    correctIndex: 0,
    explanation: "Mass number equals the total number of nucleons."
  },
  {
    id: "phy-atom-009",
    question: "How many neutrons are in an atom with mass number 23 and atomic number 11?",
    options: [
      "12",
      "11",
      "23",
      "34"
    ],
    correctIndex: 0,
    explanation: "Neutrons = mass number − atomic number = 23 − 11 = 12."
  },
  {
    id: "phy-atom-010",
    question: "Why are atoms electrically neutral?",
    options: [
      "Equal numbers of protons and electrons",
      "Neutrons cancel electric charge",
      "Electrons have no charge",
      "Nuclei absorb excess charge"
    ],
    correctIndex: 0,
    explanation: "The positive and negative charges balance out."
  },
  {
    id: "phy-atom-011",
    question: "What is an isotope?",
    options: [
      "Atoms with same protons but different neutrons",
      "Atoms with different protons and electrons",
      "Atoms with no neutrons present",
      "Atoms with identical mass numbers"
    ],
    correctIndex: 0,
    explanation: "Isotopes have the same atomic number but different mass numbers."
  },
  {
    id: "phy-atom-012",
    question: "Why do isotopes of an element have similar chemical properties?",
    options: [
      "They have the same number of electrons",
      "They contain equal numbers of neutrons",
      "They have identical mass numbers",
      "They release the same radiation"
    ],
    correctIndex: 0,
    explanation: "Chemical properties depend on electron arrangement."
  },
  {
    id: "phy-atom-013",
    question: "What is nuclear radiation?",
    options: [
      "Particles or waves emitted from unstable nuclei",
      "Energy released by electrons changing shells",
      "Light waves from excited atoms",
      "Heat released during chemical reactions"
    ],
    correctIndex: 0,
    explanation: "Radiation comes from unstable atomic nuclei."
  },
  {
    id: "phy-atom-014",
    question: "Which type of radiation is a helium nucleus?",
    options: [
      "Alpha radiation",
      "Beta radiation",
      "Gamma radiation",
      "Neutron radiation"
    ],
    correctIndex: 0,
    explanation: "Alpha particles contain two protons and two neutrons."
  },
  {
    id: "phy-atom-015",
    question: "Which type of radiation has no mass or charge?",
    options: [
      "Gamma radiation",
      "Alpha radiation",
      "Beta radiation",
      "Proton radiation"
    ],
    correctIndex: 0,
    explanation: "Gamma rays are electromagnetic waves."
  },
  {
    id: "phy-atom-016",
    question: "Which radiation is stopped by a sheet of paper?",
    options: [
      "Alpha radiation",
      "Beta radiation",
      "Gamma radiation",
      "X-ray radiation"
    ],
    correctIndex: 0,
    explanation: "Alpha radiation is weakly penetrating."
  },
  {
    id: "phy-atom-017",
    question: "Which radiation is the most penetrating?",
    options: [
      "Gamma radiation",
      "Alpha radiation",
      "Beta radiation",
      "Infrared radiation"
    ],
    correctIndex: 0,
    explanation: "Gamma rays penetrate materials most strongly."
  },
  {
    id: "phy-atom-018",
    question: "What happens during beta decay?",
    options: [
      "A neutron turns into a proton",
      "A proton turns into a neutron",
      "An electron joins the nucleus",
      "The nucleus splits evenly"
    ],
    correctIndex: 0,
    explanation: "In beta decay, a neutron changes into a proton and an electron."
  },
  {
    id: "phy-atom-019",
    question: "What is half-life?",
    options: [
      "Time for activity to halve",
      "Time for all atoms to decay",
      "Time for radiation to stop completely",
      "Time for mass number to double"
    ],
    correctIndex: 0,
    explanation: "Half-life is the time for half the nuclei to decay."
  },
  {
    id: "phy-atom-020",
    question: "Which statement about radioactive decay is correct?",
    options: [
      "Decay is random for individual nuclei",
      "Decay rate can be controlled easily",
      "All nuclei decay at the same time",
      "Decay depends on temperature"
    ],
    correctIndex: 0,
    explanation: "Individual decay events are unpredictable."
  },
  {
    id: "phy-atom-021",
    question: "Which detector is commonly used to measure radiation?",
    options: [
      "Geiger-Müller tube",
      "Thermometer",
      "Voltmeter",
      "Seismometer"
    ],
    correctIndex: 0,
    explanation: "A Geiger-Müller tube detects ionising radiation."
  },
  {
    id: "phy-atom-022",
    question: "Which is a medical use of gamma radiation?",
    options: [
      "Treating cancer",
      "Measuring bone density",
      "Testing metal thickness",
      "Sterilising food packaging"
    ],
    correctIndex: 0,
    explanation: "Gamma rays are used in radiotherapy to kill cancer cells."
  },
  {
    id: "phy-atom-023",
    question: "Why can radiation be harmful to living cells?",
    options: [
      "It can damage DNA",
      "It cools tissue rapidly",
      "It increases cell mass",
      "It removes oxygen"
    ],
    correctIndex: 0,
    explanation: "Ionising radiation can cause mutations by damaging DNA."
  },
  {
    id: "phy-atom-024",
    question: "Which type of radiation is used in smoke detectors?",
    options: [
      "Alpha radiation",
      "Beta radiation",
      "Gamma radiation",
      "Ultraviolet radiation"
    ],
    correctIndex: 0,
    explanation: "Alpha sources are used because they are easily absorbed."
  },
  {
    id: "phy-atom-025",
    question: "What does background radiation include?",
    options: [
      "Natural and man-made sources",
      "Only nuclear power stations",
      "Only cosmic radiation",
      "Only medical exposures"
    ],
    correctIndex: 0,
    explanation: "Background radiation comes from several natural and artificial sources."
  },
  {
    id: "phy-atom-026",
    question: "Which source contributes most to natural background radiation?",
    options: [
      "Radon gas",
      "Medical X-rays",
      "Nuclear accidents",
      "Smoke detectors"
    ],
    correctIndex: 0,
    explanation: "Radon gas from rocks and soil is the main natural source."
  },
  {
    id: "phy-atom-027",
    question: "Why is lead often used as radiation shielding?",
    options: [
      "It is very dense",
      "It is highly radioactive",
      "It has low melting point",
      "It reflects radiation easily"
    ],
    correctIndex: 0,
    explanation: "Dense materials absorb radiation more effectively."
  },
  {
    id: "phy-atom-028",
    question: "What happens to the activity of a radioactive source over time?",
    options: [
      "It decreases",
      "It increases steadily",
      "It remains constant",
      "It becomes negative"
    ],
    correctIndex: 0,
    explanation: "As nuclei decay, fewer remain to emit radiation."
  },
  {
    id: "phy-atom-029",
    question: "Which change occurs when an atom becomes an ion?",
    options: [
      "It gains or loses electrons",
      "Its nucleus changes size",
      "Its number of neutrons changes",
      "Its mass number doubles"
    ],
    correctIndex: 0,
    explanation: "Ions form when electrons are gained or lost."
  },
  {
    id: "phy-atom-030",
    question: "Why does removing an electron not change the element?",
    options: [
      "The number of protons stays the same",
      "Electrons determine the atomic number",
      "Neutrons define the element type",
      "Energy levels control identity"
    ],
    correctIndex: 0,
    explanation: "Element identity depends on proton number, not electrons."
  }
]
,
  "forces": [
  {
    id: "phy-force-001",
    question: "What is a force?",
    options: [
      "A push or a pull",
      "A type of stored energy",
      "A form of electrical charge",
      "A measure of mass and volume"
    ],
    correctIndex: 0,
    explanation: "A force is a push or a pull that can change an object’s motion or shape."
  },
  {
    id: "phy-force-002",
    question: "Which unit is used to measure force?",
    options: [
      "Newton (N)",
      "Joule (J)",
      "Watt (W)",
      "Kilogram (kg)"
    ],
    correctIndex: 0,
    explanation: "Force is measured in newtons (N)."
  },
  {
    id: "phy-force-003",
    question: "What happens when the forces on an object are balanced?",
    options: [
      "The object stays still or moves at constant speed",
      "The object must be accelerating",
      "The object always slows down",
      "The object must change direction"
    ],
    correctIndex: 0,
    explanation: "Balanced forces result in no change in velocity."
  },
  {
    id: "phy-force-004",
    question: "What happens when forces on an object are unbalanced?",
    options: [
      "The object accelerates",
      "The object always stops",
      "The object remains stationary",
      "The forces cancel completely"
    ],
    correctIndex: 0,
    explanation: "Unbalanced forces cause acceleration, which can change speed or direction."
  },
  {
    id: "phy-force-005",
    question: "Which equation links force, mass and acceleration?",
    options: [
      "F = m × a",
      "F = m ÷ a",
      "F = a ÷ m",
      "F = m + a"
    ],
    correctIndex: 0,
    explanation: "Newton’s second law states that force equals mass times acceleration."
  },
  {
    id: "phy-force-006",
    question: "A 2 kg object accelerates at 3 m/s². What is the resultant force?",
    options: [
      "6 N",
      "1.5 N",
      "5 N",
      "12 N"
    ],
    correctIndex: 0,
    explanation: "F = m × a = 2 × 3 = 6 N."
  },
  {
    id: "phy-force-007",
    question: "What is weight?",
    options: [
      "The force due to gravity",
      "The mass of an object",
      "The volume of an object",
      "The density of a substance"
    ],
    correctIndex: 0,
    explanation: "Weight is the force exerted on a mass by gravity."
  },
  {
    id: "phy-force-008",
    question: "Which equation links weight, mass and gravitational field strength?",
    options: [
      "W = m × g",
      "W = m ÷ g",
      "W = g ÷ m",
      "W = m + g"
    ],
    correctIndex: 0,
    explanation: "Weight equals mass multiplied by gravitational field strength."
  },
  {
    id: "phy-force-009",
    question: "What is the approximate value of gravitational field strength on Earth?",
    options: [
      "9.8 N/kg",
      "1.6 N/kg",
      "10 kg/N",
      "98 N/kg"
    ],
    correctIndex: 0,
    explanation: "On Earth, g is approximately 9.8 N/kg."
  },
  {
    id: "phy-force-010",
    question: "What happens to weight if mass stays the same but gravity increases?",
    options: [
      "Weight increases",
      "Weight decreases",
      "Weight stays constant",
      "Weight becomes zero"
    ],
    correctIndex: 0,
    explanation: "Weight depends directly on gravitational field strength."
  },
  {
    id: "phy-force-011",
    question: "Which force opposes motion between two surfaces in contact?",
    options: [
      "Friction",
      "Gravity",
      "Magnetism",
      "Upthrust"
    ],
    correctIndex: 0,
    explanation: "Friction acts between surfaces in contact and opposes motion."
  },
  {
    id: "phy-force-012",
    question: "Which force acts on objects moving through air?",
    options: [
      "Air resistance",
      "Upthrust",
      "Normal contact force",
      "Magnetic force"
    ],
    correctIndex: 0,
    explanation: "Air resistance opposes motion through air."
  },
  {
    id: "phy-force-013",
    question: "What happens to air resistance as speed increases?",
    options: [
      "It increases",
      "It decreases",
      "It stays constant",
      "It becomes zero"
    ],
    correctIndex: 0,
    explanation: "Air resistance increases as speed increases."
  },
  {
    id: "phy-force-014",
    question: "What is terminal velocity?",
    options: [
      "Constant maximum speed when forces balance",
      "The speed just before hitting the ground",
      "The highest acceleration during a fall",
      "The speed with zero air resistance"
    ],
    correctIndex: 0,
    explanation: "Terminal velocity occurs when drag equals weight, giving no acceleration."
  },
  {
    id: "phy-force-015",
    question: "Which change would reduce air resistance on a cyclist?",
    options: [
      "Crouching lower",
      "Increasing surface area",
      "Adding loose clothing",
      "Using wider handlebars"
    ],
    correctIndex: 0,
    explanation: "Reducing frontal area lowers air resistance."
  },
  {
    id: "phy-force-016",
    question: "What does a free-body diagram show?",
    options: [
      "All forces acting on an object",
      "Only the largest force present",
      "The path taken by an object",
      "The speed of an object"
    ],
    correctIndex: 0,
    explanation: "Free-body diagrams show all forces acting on a single object."
  },
  {
    id: "phy-force-017",
    question: "Which force acts perpendicular to a surface?",
    options: [
      "Normal contact force",
      "Frictional force",
      "Gravitational force",
      "Tension force"
    ],
    correctIndex: 0,
    explanation: "The normal contact force acts at right angles to a surface."
  },
  {
    id: "phy-force-018",
    question: "What is tension?",
    options: [
      "A pulling force in a stretched object",
      "A pushing force from a surface",
      "A force caused by gravity",
      "A force from moving air"
    ],
    correctIndex: 0,
    explanation: "Tension is the pulling force transmitted through strings, ropes or cables."
  },
  {
    id: "phy-force-019",
    question: "What happens if the resultant force on an object is zero?",
    options: [
      "Velocity remains constant",
      "Acceleration increases",
      "The object must stop",
      "The object changes direction"
    ],
    correctIndex: 0,
    explanation: "Zero resultant force means no acceleration."
  },
  {
    id: "phy-force-020",
    question: "Which situation shows balanced forces?",
    options: [
      "A car moving at constant speed in a straight line",
      "A ball accelerating down a slope",
      "A rocket launching upwards",
      "A cyclist speeding up"
    ],
    correctIndex: 0,
    explanation: "Constant speed in a straight line means forces are balanced."
  },
  {
    id: "phy-force-021",
    question: "Which statement about stopping distance is correct?",
    options: [
      "It is thinking distance plus braking distance",
      "It depends only on vehicle speed",
      "It is the same for all drivers",
      "It decreases on wet roads"
    ],
    correctIndex: 0,
    explanation: "Stopping distance includes both thinking and braking distances."
  },
  {
    id: "phy-force-022",
    question: "Which factor affects thinking distance?",
    options: [
      "Driver reaction time",
      "Tyre tread depth",
      "Road gradient",
      "Brake condition"
    ],
    correctIndex: 0,
    explanation: "Thinking distance depends on reaction time and speed."
  },
  {
    id: "phy-force-023",
    question: "Which factor increases braking distance?",
    options: [
      "Wet or icy roads",
      "Good tyre grip",
      "Lower vehicle mass",
      "New brake pads"
    ],
    correctIndex: 0,
    explanation: "Poor road conditions increase braking distance."
  },
  {
    id: "phy-force-024",
    question: "What is momentum?",
    options: [
      "Mass multiplied by velocity",
      "Force multiplied by time",
      "Energy divided by distance",
      "Acceleration multiplied by mass"
    ],
    correctIndex: 0,
    explanation: "Momentum is given by p = m × v."
  },
  {
    id: "phy-force-025",
    question: "Which unit is used for momentum?",
    options: [
      "kg m/s",
      "N",
      "J",
      "kg/m³"
    ],
    correctIndex: 0,
    explanation: "Momentum is measured in kilogram metres per second."
  },
  {
    id: "phy-force-026",
    question: "What happens to momentum if speed doubles and mass stays constant?",
    options: [
      "Momentum doubles",
      "Momentum halves",
      "Momentum stays the same",
      "Momentum becomes zero"
    ],
    correctIndex: 0,
    explanation: "Momentum is directly proportional to velocity."
  },
  {
    id: "phy-force-027",
    question: "Which statement describes conservation of momentum?",
    options: [
      "Total momentum stays the same in a closed system",
      "Momentum is always lost in collisions",
      "Momentum increases with time",
      "Momentum depends only on mass"
    ],
    correctIndex: 0,
    explanation: "In a closed system, total momentum is conserved."
  },
  {
    id: "phy-force-028",
    question: "Why do airbags reduce injuries in collisions?",
    options: [
      "They increase the time over which momentum changes",
      "They reduce the mass of passengers",
      "They increase the impact force",
      "They stop momentum changing"
    ],
    correctIndex: 0,
    explanation: "Increasing collision time reduces the force experienced."
  },
  {
    id: "phy-force-029",
    question: "Which safety feature works by increasing stopping time?",
    options: [
      "Crumple zones",
      "Stronger engine mounts",
      "Harder seat frames",
      "Rigid vehicle bodies"
    ],
    correctIndex: 0,
    explanation: "Crumple zones extend stopping time, reducing force."
  },
  {
    id: "phy-force-030",
    question: "Which force pair illustrates Newton’s third law?",
    options: [
      "A book pushing down on a table and the table pushing up",
      "Weight and air resistance on a falling object",
      "Thrust and drag on a moving car",
      "Friction and acceleration on a box"
    ],
    correctIndex: 0,
    explanation: "Newton’s third law pairs are equal and opposite forces acting on different objects."
  }
]
,
  "waves": [
  {
    id: "phy-wave-001",
    question: "What is a wave?",
    options: [
      "A transfer of energy without transferring matter",
      "A movement of particles from one place to another",
      "A type of stored energy",
      "A force that pushes objects forward"
    ],
    correctIndex: 0,
    explanation: "Waves transfer energy from one place to another without transferring matter overall."
  },
  {
    id: "phy-wave-002",
    question: "Which type of wave requires a medium to travel?",
    options: [
      "Sound wave",
      "Light wave",
      "Gamma ray",
      "X-ray"
    ],
    correctIndex: 0,
    explanation: "Sound waves need particles to vibrate, so they require a medium."
  },
  {
    id: "phy-wave-003",
    question: "Which is an example of a transverse wave?",
    options: [
      "Light wave",
      "Sound wave",
      "Seismic P-wave",
      "Compression wave"
    ],
    correctIndex: 0,
    explanation: "In transverse waves, vibrations are perpendicular to the direction of travel."
  },
  {
    id: "phy-wave-004",
    question: "Which is an example of a longitudinal wave?",
    options: [
      "Sound wave",
      "Light wave",
      "Water surface wave",
      "Radio wave"
    ],
    correctIndex: 0,
    explanation: "Longitudinal waves vibrate parallel to the direction of travel."
  },
  {
    id: "phy-wave-005",
    question: "What is the amplitude of a wave?",
    options: [
      "The maximum displacement from the rest position",
      "The distance between two wave crests",
      "The speed the wave travels",
      "The number of waves per second"
    ],
    correctIndex: 0,
    explanation: "Amplitude measures how far particles move from their rest position."
  },
  {
    id: "phy-wave-006",
    question: "What does wavelength describe?",
    options: [
      "Distance between matching points on a wave",
      "Height of the wave above equilibrium",
      "Energy carried per second",
      "Time taken for one oscillation"
    ],
    correctIndex: 0,
    explanation: "Wavelength is the distance between corresponding points, such as crest to crest."
  },
  {
    id: "phy-wave-007",
    question: "Which equation links wave speed, frequency and wavelength?",
    options: [
      "v = f × λ",
      "v = f ÷ λ",
      "v = λ ÷ f",
      "v = f + λ"
    ],
    correctIndex: 0,
    explanation: "Wave speed equals frequency multiplied by wavelength."
  },
  {
    id: "phy-wave-008",
    question: "A wave has a frequency of 5 Hz and a wavelength of 2 m. What is its speed?",
    options: [
      "10 m/s",
      "2.5 m/s",
      "7 m/s",
      "0.4 m/s"
    ],
    correctIndex: 0,
    explanation: "v = fλ = 5 × 2 = 10 m/s."
  },
  {
    id: "phy-wave-009",
    question: "What does frequency measure?",
    options: [
      "Number of waves per second",
      "Height of the wave",
      "Energy transferred per metre",
      "Distance between wave crests"
    ],
    correctIndex: 0,
    explanation: "Frequency is the number of oscillations per second."
  },
  {
    id: "phy-wave-010",
    question: "Which unit is used for frequency?",
    options: [
      "Hertz (Hz)",
      "Metre (m)",
      "Second (s)",
      "Joule (J)"
    ],
    correctIndex: 0,
    explanation: "Frequency is measured in hertz."
  },
  {
    id: "phy-wave-011",
    question: "How does amplitude affect a sound wave?",
    options: [
      "It affects loudness",
      "It affects pitch",
      "It affects speed in air",
      "It affects wavelength only"
    ],
    correctIndex: 0,
    explanation: "Greater amplitude means a louder sound."
  },
  {
    id: "phy-wave-012",
    question: "How does frequency affect a sound wave?",
    options: [
      "It affects pitch",
      "It affects loudness",
      "It affects amplitude",
      "It affects reflection only"
    ],
    correctIndex: 0,
    explanation: "Higher frequency produces a higher pitch."
  },
  {
    id: "phy-wave-013",
    question: "Which statement about wave speed is correct?",
    options: [
      "It depends on the medium",
      "It depends on amplitude",
      "It depends on frequency only",
      "It depends on wave height"
    ],
    correctIndex: 0,
    explanation: "Wave speed depends on the properties of the medium."
  },
  {
    id: "phy-wave-014",
    question: "What happens when a wave reflects?",
    options: [
      "It bounces off a surface",
      "It stops completely",
      "It changes frequency permanently",
      "It transfers matter forward"
    ],
    correctIndex: 0,
    explanation: "Reflection occurs when a wave bounces off a surface."
  },
  {
    id: "phy-wave-015",
    question: "What happens to the angle of incidence and reflection for a wave?",
    options: [
      "They are equal",
      "The reflected angle is always larger",
      "The incident angle is always zero",
      "They add up to 180°"
    ],
    correctIndex: 0,
    explanation: "The law of reflection states the angles are equal."
  },
  {
    id: "phy-wave-016",
    question: "What is refraction?",
    options: [
      "A change in direction when a wave changes speed",
      "A wave bouncing back from a surface",
      "A wave spreading through a gap",
      "A wave being absorbed completely"
    ],
    correctIndex: 0,
    explanation: "Refraction happens when waves change speed in a new medium."
  },
  {
    id: "phy-wave-017",
    question: "What causes refraction of waves?",
    options: [
      "A change in wave speed",
      "An increase in amplitude",
      "A decrease in frequency",
      "A reflection at a surface"
    ],
    correctIndex: 0,
    explanation: "Refraction is caused by a change in wave speed between media."
  },
  {
    id: "phy-wave-018",
    question: "Which wave property stays constant during refraction?",
    options: [
      "Frequency",
      "Wavelength",
      "Speed",
      "Amplitude"
    ],
    correctIndex: 0,
    explanation: "Frequency stays the same when a wave enters a new medium."
  },
  {
    id: "phy-wave-019",
    question: "What is diffraction?",
    options: [
      "The spreading of waves around gaps or obstacles",
      "The bouncing of waves from a surface",
      "The transfer of energy by particles",
      "The absorption of waves by materials"
    ],
    correctIndex: 0,
    explanation: "Diffraction occurs when waves spread out after passing through gaps."
  },
  {
    id: "phy-wave-020",
    question: "When is diffraction most noticeable?",
    options: [
      "When gap size is similar to wavelength",
      "When gap size is much larger than wavelength",
      "When wave speed is very high",
      "When amplitude is very small"
    ],
    correctIndex: 0,
    explanation: "Diffraction is greatest when gap size is similar to wavelength."
  },
  {
    id: "phy-wave-021",
    question: "Which statement about water waves is correct?",
    options: [
      "They show reflection, refraction and diffraction",
      "They can only travel in straight lines",
      "They do not transfer energy",
      "They require no medium"
    ],
    correctIndex: 0,
    explanation: "Water waves demonstrate key wave behaviours."
  },
  {
    id: "phy-wave-022",
    question: "Which type of wave is electromagnetic?",
    options: [
      "Radio wave",
      "Sound wave",
      "Seismic wave",
      "Water wave"
    ],
    correctIndex: 0,
    explanation: "Radio waves are electromagnetic and do not require a medium."
  },
  {
    id: "phy-wave-023",
    question: "What is the speed of light in a vacuum?",
    options: [
      "About 3 × 10^8 m/s",
      "About 3 × 10^6 m/s",
      "About 300 m/s",
      "About 3 × 10^4 m/s"
    ],
    correctIndex: 0,
    explanation: "Light travels at approximately 3 × 10^8 m/s in a vacuum."
  },
  {
    id: "phy-wave-024",
    question: "Which factor increases the energy of a wave?",
    options: [
      "Increasing amplitude",
      "Decreasing frequency",
      "Reducing wave speed",
      "Shortening wavelength only"
    ],
    correctIndex: 0,
    explanation: "Greater amplitude means more energy is transferred."
  },
  {
    id: "phy-wave-025",
    question: "Which part of the electromagnetic spectrum has the longest wavelength?",
    options: [
      "Radio waves",
      "Infrared waves",
      "Visible light",
      "Gamma rays"
    ],
    correctIndex: 0,
    explanation: "Radio waves have the longest wavelengths."
  },
  {
    id: "phy-wave-026",
    question: "Which part of the electromagnetic spectrum has the highest frequency?",
    options: [
      "Gamma rays",
      "X-rays",
      "Ultraviolet",
      "Microwaves"
    ],
    correctIndex: 0,
    explanation: "Gamma rays have the highest frequencies."
  },
  {
    id: "phy-wave-027",
    question: "Which electromagnetic wave is used for medical imaging of bones?",
    options: [
      "X-rays",
      "Radio waves",
      "Infrared radiation",
      "Microwaves"
    ],
    correctIndex: 0,
    explanation: "X-rays pass through soft tissue but are absorbed by bone."
  },
  {
    id: "phy-wave-028",
    question: "Which electromagnetic wave is used in remote controls?",
    options: [
      "Infrared",
      "Ultraviolet",
      "Gamma rays",
      "Radio waves"
    ],
    correctIndex: 0,
    explanation: "Remote controls use infrared radiation."
  },
  {
    id: "phy-wave-029",
    question: "Why can ultraviolet radiation be harmful?",
    options: [
      "It can damage skin cells and DNA",
      "It causes hearing damage",
      "It reduces air pressure",
      "It lowers body temperature"
    ],
    correctIndex: 0,
    explanation: "UV radiation can damage DNA, increasing cancer risk."
  },
  {
    id: "phy-wave-030",
    question: "Why are radio waves useful for communication?",
    options: [
      "They can travel long distances and through the atmosphere",
      "They carry more energy than gamma rays",
      "They require wires to propagate",
      "They move slower than sound waves"
    ],
    correctIndex: 0,
    explanation: "Radio waves travel long distances with little absorption."
  }
]
,
  "magnetism": [
  {
    id: "phy-mag-001",
    question: "What is a magnet?",
    options: [
      "An object that produces a magnetic field",
      "An object that always carries electric charge",
      "A device that stores electrical energy",
      "A material that only attracts plastic objects"
    ],
    correctIndex: 0,
    explanation: "Magnets produce magnetic fields that can exert forces on certain materials."
  },
  {
    id: "phy-mag-002",
    question: "Which material is magnetic?",
    options: [
      "Iron",
      "Aluminium",
      "Copper",
      "Plastic"
    ],
    correctIndex: 0,
    explanation: "Iron is a magnetic material."
  },
  {
    id: "phy-mag-003",
    question: "What happens when two like magnetic poles are brought together?",
    options: [
      "They repel each other",
      "They attract strongly",
      "They cancel out completely",
      "They lose magnetism instantly"
    ],
    correctIndex: 0,
    explanation: "Like poles repel; unlike poles attract."
  },
  {
    id: "phy-mag-004",
    question: "Where is the magnetic force strongest around a bar magnet?",
    options: [
      "At the poles",
      "At the centre",
      "Evenly everywhere",
      "Only inside the magnet"
    ],
    correctIndex: 0,
    explanation: "Magnetic forces are strongest at the poles."
  },
  {
    id: "phy-mag-005",
    question: "What do magnetic field lines show?",
    options: [
      "The direction of a magnetic field",
      "The speed of moving charges",
      "The temperature of a magnet",
      "The mass of magnetic materials"
    ],
    correctIndex: 0,
    explanation: "Field lines show the direction of the magnetic field."
  },
  {
    id: "phy-mag-006",
    question: "Which direction do magnetic field lines point outside a magnet?",
    options: [
      "From north to south",
      "From south to north",
      "Towards the centre",
      "Randomly in all directions"
    ],
    correctIndex: 0,
    explanation: "Outside a magnet, field lines go from north to south."
  },
  {
    id: "phy-mag-007",
    question: "What happens to field line spacing where the field is stronger?",
    options: [
      "They are closer together",
      "They are further apart",
      "They disappear completely",
      "They form circles only"
    ],
    correctIndex: 0,
    explanation: "Stronger fields have field lines closer together."
  },
  {
    id: "phy-mag-008",
    question: "Which device uses magnetism to produce movement?",
    options: [
      "Electric motor",
      "Transformer",
      "Battery",
      "Resistor"
    ],
    correctIndex: 0,
    explanation: "Electric motors use magnetic forces to cause rotation."
  },
  {
    id: "phy-mag-009",
    question: "What happens when a current-carrying wire is placed in a magnetic field?",
    options: [
      "A force acts on the wire",
      "The wire stops conducting",
      "The magnetic field disappears",
      "The current becomes zero"
    ],
    correctIndex: 0,
    explanation: "A current in a magnetic field experiences a force."
  },
  {
    id: "phy-mag-010",
    question: "Which rule is used to predict the direction of force on a current-carrying conductor?",
    options: [
      "Fleming’s left-hand rule",
      "Fleming’s right-hand rule",
      "The right-hand grip rule",
      "Newton’s third law"
    ],
    correctIndex: 0,
    explanation: "Fleming’s left-hand rule is used for motors."
  },
  {
    id: "phy-mag-011",
    question: "In Fleming’s left-hand rule, what does the thumb represent?",
    options: [
      "Direction of force or motion",
      "Direction of current",
      "Direction of magnetic field",
      "Direction of electron flow only"
    ],
    correctIndex: 0,
    explanation: "The thumb shows the direction of force on the conductor."
  },
  {
    id: "phy-mag-012",
    question: "What does the first finger represent in Fleming’s left-hand rule?",
    options: [
      "Direction of magnetic field",
      "Direction of force",
      "Direction of current",
      "Direction of voltage"
    ],
    correctIndex: 0,
    explanation: "The first finger represents the magnetic field direction."
  },
  {
    id: "phy-mag-013",
    question: "What does the second finger represent in Fleming’s left-hand rule?",
    options: [
      "Direction of current",
      "Direction of force",
      "Direction of field strength",
      "Direction of resistance"
    ],
    correctIndex: 0,
    explanation: "The second finger shows the direction of current."
  },
  {
    id: "phy-mag-014",
    question: "What happens if the current direction is reversed in a motor?",
    options: [
      "The force direction reverses",
      "The magnetic field disappears",
      "The motor stops permanently",
      "The current becomes zero"
    ],
    correctIndex: 0,
    explanation: "Reversing current reverses the force direction."
  },
  {
    id: "phy-mag-015",
    question: "What is an electromagnet?",
    options: [
      "A magnet produced by an electric current",
      "A permanent magnet made from steel",
      "A naturally occurring magnetic rock",
      "A magnet that cannot be switched off"
    ],
    correctIndex: 0,
    explanation: "Electromagnets only work when current flows."
  },
  {
    id: "phy-mag-016",
    question: "Which change increases the strength of an electromagnet?",
    options: [
      "Increasing the current",
      "Reducing the number of turns",
      "Removing the iron core",
      "Using thinner wire only"
    ],
    correctIndex: 0,
    explanation: "Higher current produces a stronger magnetic field."
  },
  {
    id: "phy-mag-017",
    question: "Why is a soft iron core used in electromagnets?",
    options: [
      "It magnetises and demagnetises easily",
      "It stays magnetised permanently",
      "It reduces electrical resistance",
      "It increases the voltage supplied"
    ],
    correctIndex: 0,
    explanation: "Soft iron does not retain magnetism when current stops."
  },
  {
    id: "phy-mag-018",
    question: "What happens when the current in an electromagnet is switched off?",
    options: [
      "The magnetism disappears",
      "The field becomes stronger",
      "The core becomes permanent",
      "The voltage increases"
    ],
    correctIndex: 0,
    explanation: "Electromagnets only work while current flows."
  },
  {
    id: "phy-mag-019",
    question: "Which device uses electromagnetic induction?",
    options: [
      "Generator",
      "Electric motor",
      "Battery",
      "Fuse"
    ],
    correctIndex: 0,
    explanation: "Generators use electromagnetic induction to produce electricity."
  },
  {
    id: "phy-mag-020",
    question: "What causes electromagnetic induction?",
    options: [
      "A changing magnetic field",
      "A steady magnetic field",
      "A constant electric current",
      "A fixed conductor position"
    ],
    correctIndex: 0,
    explanation: "Induction occurs when the magnetic field changes."
  },
  {
    id: "phy-mag-021",
    question: "Which action will induce a current in a coil?",
    options: [
      "Moving a magnet into the coil",
      "Holding a magnet still nearby",
      "Using a plastic core",
      "Switching off gravity"
    ],
    correctIndex: 0,
    explanation: "Relative movement between magnet and coil induces current."
  },
  {
    id: "phy-mag-022",
    question: "What happens if the speed of movement increases during induction?",
    options: [
      "The induced current increases",
      "The current decreases",
      "The current becomes zero",
      "The resistance increases"
    ],
    correctIndex: 0,
    explanation: "Faster change in magnetic field gives larger induced current."
  },
  {
    id: "phy-mag-023",
    question: "Which factor affects the size of the induced voltage?",
    options: [
      "Rate of change of magnetic field",
      "Colour of the wire insulation",
      "Shape of the power supply",
      "Mass of the magnet only"
    ],
    correctIndex: 0,
    explanation: "Greater change in magnetic field produces larger voltage."
  },
  {
    id: "phy-mag-024",
    question: "What is the purpose of slip rings in an AC generator?",
    options: [
      "To allow continuous rotation",
      "To reverse current every half turn",
      "To increase resistance",
      "To stop sparking completely"
    ],
    correctIndex: 0,
    explanation: "Slip rings maintain connection while the coil rotates."
  },
  {
    id: "phy-mag-025",
    question: "What does a transformer do?",
    options: [
      "Changes the voltage of an AC supply",
      "Stores electrical energy",
      "Produces DC from AC",
      "Stops current flowing"
    ],
    correctIndex: 0,
    explanation: "Transformers step voltage up or down using AC."
  },
  {
    id: "phy-mag-026",
    question: "Which type of current is required for a transformer to work?",
    options: [
      "Alternating current",
      "Direct current",
      "Constant current",
      "Pulsed current only"
    ],
    correctIndex: 0,
    explanation: "Transformers need changing magnetic fields from AC."
  },
  {
    id: "phy-mag-027",
    question: "What happens in a step-up transformer?",
    options: [
      "Output voltage increases",
      "Output voltage decreases",
      "Current increases only",
      "Power is created"
    ],
    correctIndex: 0,
    explanation: "Step-up transformers increase voltage."
  },
  {
    id: "phy-mag-028",
    question: "Why are transformers used in the National Grid?",
    options: [
      "To reduce energy losses in transmission",
      "To increase current in cables",
      "To store electricity overnight",
      "To convert AC to DC"
    ],
    correctIndex: 0,
    explanation: "High voltage reduces current and energy loss."
  },
  {
    id: "phy-mag-029",
    question: "Which statement about magnetic fields is correct?",
    options: [
      "They exist around magnets and currents",
      "They only exist inside materials",
      "They stop electrons moving",
      "They require gravity to form"
    ],
    correctIndex: 0,
    explanation: "Magnetic fields form around magnets and current-carrying conductors."
  },
  {
    id: "phy-mag-030",
    question: "What happens to a compass needle near a current-carrying wire?",
    options: [
      "It deflects due to the magnetic field",
      "It points only north",
      "It stops working completely",
      "It becomes permanently magnetised"
    ],
    correctIndex: 0,
    explanation: "A current creates a magnetic field that affects the compass."
  }
]
,
  "space-physics": [
  {
    id: "phy-space-001",
    question: "What is the name of our galaxy?",
    options: [
      "Milky Way",
      "Andromeda Galaxy",
      "Orion Cluster",
      "Local Supercluster"
    ],
    correctIndex: 0,
    explanation: "The Milky Way is the galaxy that contains our Solar System."
  },
  {
    id: "phy-space-002",
    question: "What is a galaxy?",
    options: [
      "A large collection of stars and planets",
      "A single star with orbiting planets",
      "A cloud of gas inside the atmosphere",
      "A group of comets orbiting a star"
    ],
    correctIndex: 0,
    explanation: "Galaxies contain billions of stars along with dust and gas."
  },
  {
    id: "phy-space-003",
    question: "What is at the centre of our Solar System?",
    options: [
      "The Sun",
      "The Earth",
      "The Moon",
      "The Milky Way"
    ],
    correctIndex: 0,
    explanation: "All planets in the Solar System orbit the Sun."
  },
  {
    id: "phy-space-004",
    question: "Which object orbits a planet?",
    options: [
      "Moon",
      "Star",
      "Galaxy",
      "Nebula"
    ],
    correctIndex: 0,
    explanation: "Moons are natural satellites that orbit planets."
  },
  {
    id: "phy-space-005",
    question: "Why do planets orbit stars?",
    options: [
      "Due to gravitational attraction",
      "Because of magnetic forces only",
      "Due to nuclear reactions",
      "Because of atmospheric pressure"
    ],
    correctIndex: 0,
    explanation: "Gravity provides the force needed to keep planets in orbit."
  },
  {
    id: "phy-space-006",
    question: "Which force keeps satellites in orbit around Earth?",
    options: [
      "Gravitational force",
      "Magnetic force",
      "Electrostatic force",
      "Nuclear force"
    ],
    correctIndex: 0,
    explanation: "Gravity provides the centripetal force for orbiting objects."
  },
  {
    id: "phy-space-007",
    question: "What provides the centripetal force for a planet’s orbit?",
    options: [
      "Gravity from the star",
      "Thrust from the planet",
      "Magnetic attraction",
      "Atmospheric drag"
    ],
    correctIndex: 0,
    explanation: "The star’s gravity acts towards the centre of the orbit."
  },
  {
    id: "phy-space-008",
    question: "Why does the Moon stay in orbit around Earth?",
    options: [
      "Gravity pulls it towards Earth",
      "It has no forward motion",
      "Air resistance holds it in place",
      "Magnetic fields trap it"
    ],
    correctIndex: 0,
    explanation: "The Moon’s forward motion and Earth’s gravity create an orbit."
  },
  {
    id: "phy-space-009",
    question: "Which path best describes a stable orbit?",
    options: [
      "Curved path around a central body",
      "Straight line directly away",
      "Zigzag path through space",
      "Random motion with no pattern"
    ],
    correctIndex: 0,
    explanation: "Orbits are curved paths caused by gravity."
  },
  {
    id: "phy-space-010",
    question: "What is a natural satellite?",
    options: [
      "An object that orbits a planet",
      "A spacecraft launched by humans",
      "A planet orbiting a star",
      "A star orbiting a galaxy"
    ],
    correctIndex: 0,
    explanation: "Moons are natural satellites."
  },
  {
    id: "phy-space-011",
    question: "What is the approximate shape of planetary orbits?",
    options: [
      "Elliptical",
      "Perfectly square",
      "Triangular",
      "Randomly changing"
    ],
    correctIndex: 0,
    explanation: "Planetary orbits are slightly elliptical."
  },
  {
    id: "phy-space-012",
    question: "Why does a satellite not fall straight down to Earth?",
    options: [
      "It has sufficient forward velocity",
      "Gravity does not act in space",
      "There is no mass in space",
      "Air pressure supports it"
    ],
    correctIndex: 0,
    explanation: "Its sideways motion keeps missing Earth as it falls."
  },
  {
    id: "phy-space-013",
    question: "What is the main role of gravity in the Universe?",
    options: [
      "Holding objects together",
      "Producing light from stars",
      "Creating nuclear reactions",
      "Generating magnetic fields"
    ],
    correctIndex: 0,
    explanation: "Gravity governs the motion and structure of large objects."
  },
  {
    id: "phy-space-014",
    question: "Which object has the strongest gravitational field?",
    options: [
      "An object with very large mass",
      "An object with high temperature",
      "An object with large volume",
      "An object with fast speed"
    ],
    correctIndex: 0,
    explanation: "Gravitational field strength depends mainly on mass."
  },
  {
    id: "phy-space-015",
    question: "What happens to gravitational force with increasing distance?",
    options: [
      "It decreases",
      "It increases",
      "It stays constant",
      "It becomes repulsive"
    ],
    correctIndex: 0,
    explanation: "Gravity weakens as distance between objects increases."
  },
  {
    id: "phy-space-016",
    question: "What is a star?",
    options: [
      "A massive ball of hot gas",
      "A rocky body with no light",
      "A frozen object in space",
      "A planet reflecting sunlight"
    ],
    correctIndex: 0,
    explanation: "Stars are hot spheres of gas producing energy by fusion."
  },
  {
    id: "phy-space-017",
    question: "What process releases energy in stars?",
    options: [
      "Nuclear fusion",
      "Chemical burning",
      "Radioactive decay",
      "Mechanical compression"
    ],
    correctIndex: 0,
    explanation: "Fusion combines hydrogen nuclei to release energy."
  },
  {
    id: "phy-space-018",
    question: "Which element is most common in stars?",
    options: [
      "Hydrogen",
      "Oxygen",
      "Iron",
      "Carbon"
    ],
    correctIndex: 0,
    explanation: "Stars are mainly composed of hydrogen."
  },
  {
    id: "phy-space-019",
    question: "What balances gravity inside a stable star?",
    options: [
      "Outward pressure from fusion",
      "Magnetic repulsion",
      "Orbital motion",
      "Atmospheric pressure"
    ],
    correctIndex: 0,
    explanation: "Fusion energy creates pressure that balances gravity."
  },
  {
    id: "phy-space-020",
    question: "What happens when gravity overcomes fusion pressure in a star?",
    options: [
      "The star begins to collapse",
      "The star moves faster",
      "The star becomes a planet",
      "The star gains mass"
    ],
    correctIndex: 0,
    explanation: "When fusion decreases, gravity causes collapse."
  },
  {
    id: "phy-space-021",
    question: "What is a supernova?",
    options: [
      "An explosion of a massive star",
      "The birth of a small planet",
      "A collision between galaxies",
      "A comet entering a star"
    ],
    correctIndex: 0,
    explanation: "A supernova occurs when a massive star collapses and explodes."
  },
  {
    id: "phy-space-022",
    question: "Which object can be left after a supernova?",
    options: [
      "Neutron star",
      "Asteroid belt",
      "Gas cloud only",
      "Rocky planet"
    ],
    correctIndex: 0,
    explanation: "Very massive stars may leave neutron stars or black holes."
  },
  {
    id: "phy-space-023",
    question: "What is a black hole?",
    options: [
      "A region with extremely strong gravity",
      "An empty hole in space",
      "A cold star with no mass",
      "A dark planet with no light"
    ],
    correctIndex: 0,
    explanation: "Black holes have gravity so strong that light cannot escape."
  },
  {
    id: "phy-space-024",
    question: "Why can light not escape a black hole?",
    options: [
      "Gravity is extremely strong",
      "There is no energy in space",
      "Light has mass there",
      "Space becomes solid"
    ],
    correctIndex: 0,
    explanation: "The gravitational pull exceeds the speed of light."
  },
  {
    id: "phy-space-025",
    question: "What evidence supports the Big Bang theory?",
    options: [
      "Red-shift of distant galaxies",
      "Daily motion of the Sun",
      "Changing Moon phases",
      "Earth’s magnetic field"
    ],
    correctIndex: 0,
    explanation: "Red-shift shows galaxies moving away from each other."
  },
  {
    id: "phy-space-026",
    question: "What does red-shift indicate?",
    options: [
      "Objects are moving away",
      "Objects are getting hotter",
      "Objects are slowing down",
      "Objects are getting closer"
    ],
    correctIndex: 0,
    explanation: "Red-shift occurs when light is stretched as objects move away."
  },
  {
    id: "phy-space-027",
    question: "What does the Big Bang theory describe?",
    options: [
      "The origin and expansion of the Universe",
      "The formation of the Solar System only",
      "The birth of individual stars",
      "The movement of planets"
    ],
    correctIndex: 0,
    explanation: "The Big Bang explains how the Universe began and expanded."
  },
  {
    id: "phy-space-028",
    question: "What has happened to the Universe since the Big Bang?",
    options: [
      "It has been expanding",
      "It has been shrinking",
      "It has stayed the same size",
      "It has collapsed fully"
    ],
    correctIndex: 0,
    explanation: "Observations show the Universe is expanding."
  },
  {
    id: "phy-space-029",
    question: "What is cosmic microwave background radiation?",
    options: [
      "Radiation left over from the early Universe",
      "Energy from the Sun",
      "Radio waves from planets",
      "Heat from stars forming now"
    ],
    correctIndex: 0,
    explanation: "This radiation is evidence of the early hot Universe."
  },
  {
    id: "phy-space-030",
    question: "Why is the Big Bang theory widely accepted?",
    options: [
      "Multiple lines of evidence support it",
      "It explains gravity completely",
      "It predicts planet positions exactly",
      "It requires no experimental data"
    ],
    correctIndex: 0,
    explanation: "Red-shift, background radiation and expansion support the theory."
  }
]
,
  "required-practicals": [
  {
    id: "phy-rp-001",
    question: "Why are required practicals assessed in GCSE Physics?",
    options: [
      "To test practical skills and understanding",
      "To replace written exams completely",
      "To memorise apparatus names only",
      "To avoid using calculations in physics"
    ],
    correctIndex: 0,
    explanation: "Required practicals assess both practical technique and scientific understanding."
  },
  {
    id: "phy-rp-002",
    question: "Which skill is essential in all physics required practicals?",
    options: [
      "Making accurate measurements",
      "Writing long descriptions",
      "Using advanced mathematics only",
      "Working without safety rules"
    ],
    correctIndex: 0,
    explanation: "Accurate measurement is central to all practical investigations."
  },
  {
    id: "phy-rp-003",
    question: "Why should experiments be repeated?",
    options: [
      "To improve reliability of results",
      "To make results change more",
      "To increase random error",
      "To avoid using calculations"
    ],
    correctIndex: 0,
    explanation: "Repeats help identify anomalies and improve reliability."
  },
  {
    id: "phy-rp-004",
    question: "What is an independent variable?",
    options: [
      "The variable you change",
      "The variable you measure",
      "The variable you keep the same",
      "The result you calculate"
    ],
    correctIndex: 0,
    explanation: "The independent variable is deliberately changed."
  },
  {
    id: "phy-rp-005",
    question: "What is a dependent variable?",
    options: [
      "The variable you measure",
      "The variable you change",
      "The variable you control",
      "The variable you ignore"
    ],
    correctIndex: 0,
    explanation: "The dependent variable is the one you measure."
  },
  {
    id: "phy-rp-006",
    question: "Why must control variables be kept the same?",
    options: [
      "To ensure a fair test",
      "To increase uncertainty",
      "To speed up the experiment",
      "To change the outcome"
    ],
    correctIndex: 0,
    explanation: "Keeping control variables constant ensures valid results."
  },
  {
    id: "phy-rp-007",
    question: "Which piece of equipment measures potential difference?",
    options: [
      "Voltmeter",
      "Ammeter",
      "Thermometer",
      "Stopwatch"
    ],
    correctIndex: 0,
    explanation: "A voltmeter measures potential difference."
  },
  {
    id: "phy-rp-008",
    question: "Which piece of equipment measures current?",
    options: [
      "Ammeter",
      "Voltmeter",
      "Balance",
      "Ruler"
    ],
    correctIndex: 0,
    explanation: "An ammeter measures electric current."
  },
  {
    id: "phy-rp-009",
    question: "Why should a voltmeter be connected in parallel?",
    options: [
      "To measure potential difference across a component",
      "To measure total current in the circuit",
      "To reduce resistance in the circuit",
      "To prevent current flow"
    ],
    correctIndex: 0,
    explanation: "Parallel connection measures voltage across a component."
  },
  {
    id: "phy-rp-010",
    question: "Why is an ammeter connected in series?",
    options: [
      "So the same current flows through it",
      "So it reduces circuit voltage",
      "So it increases resistance",
      "So it measures energy transfer"
    ],
    correctIndex: 0,
    explanation: "Series connection ensures accurate current measurement."
  },
  {
    id: "phy-rp-011",
    question: "In the resistance practical, what must be kept constant for a fair test?",
    options: [
      "Temperature of the resistor",
      "Length of connecting wires",
      "Colour of the resistor",
      "Power supply brand"
    ],
    correctIndex: 0,
    explanation: "Resistance depends on temperature, so it must be controlled."
  },
  {
    id: "phy-rp-012",
    question: "What graph is plotted in the resistance practical?",
    options: [
      "Potential difference against current",
      "Current against time",
      "Resistance against length",
      "Voltage against temperature"
    ],
    correctIndex: 0,
    explanation: "A V–I graph shows resistance behaviour."
  },
  {
    id: "phy-rp-013",
    question: "What does the gradient of a V–I graph represent?",
    options: [
      "Resistance",
      "Current",
      "Power",
      "Energy"
    ],
    correctIndex: 0,
    explanation: "For a resistor, gradient equals resistance."
  },
  {
    id: "phy-rp-014",
    question: "Why is a low voltage used in resistance practicals?",
    options: [
      "To limit heating of the component",
      "To increase current sharply",
      "To damage the resistor safely",
      "To remove uncertainty"
    ],
    correctIndex: 0,
    explanation: "Low voltage reduces heating effects."
  },
  {
    id: "phy-rp-015",
    question: "Which practical investigates density?",
    options: [
      "Measuring mass and volume",
      "Measuring force and distance",
      "Measuring current and voltage",
      "Measuring time and speed"
    ],
    correctIndex: 0,
    explanation: "Density is found using mass divided by volume."
  },
  {
    id: "phy-rp-016",
    question: "How is volume of an irregular object measured?",
    options: [
      "Using displacement in a measuring cylinder",
      "Using a ruler only",
      "Using a balance",
      "Using a stopwatch"
    ],
    correctIndex: 0,
    explanation: "Water displacement measures irregular volume."
  },
  {
    id: "phy-rp-017",
    question: "Why should eye level be used when reading scales?",
    options: [
      "To reduce parallax error",
      "To increase accuracy randomly",
      "To avoid calibration errors",
      "To reduce systematic error only"
    ],
    correctIndex: 0,
    explanation: "Eye-level reading avoids parallax error."
  },
  {
    id: "phy-rp-018",
    question: "Which practical investigates energy transfer by heating?",
    options: [
      "Specific heat capacity experiment",
      "Resistance practical",
      "Force and extension experiment",
      "IV characteristics experiment"
    ],
    correctIndex: 0,
    explanation: "Specific heat capacity studies heating effects."
  },
  {
    id: "phy-rp-019",
    question: "Which equation is used in the specific heat capacity practical?",
    options: [
      "E = m × c × ΔT",
      "E = m × g × h",
      "P = V × I",
      "F = m × a"
    ],
    correctIndex: 0,
    explanation: "This equation links energy, mass, temperature change and c."
  },
  {
    id: "phy-rp-020",
    question: "Why is insulation used in heating experiments?",
    options: [
      "To reduce heat loss to surroundings",
      "To increase electrical resistance",
      "To raise current levels",
      "To improve stopwatch accuracy"
    ],
    correctIndex: 0,
    explanation: "Insulation reduces unwanted heat loss."
  },
  {
    id: "phy-rp-021",
    question: "What is the main safety risk in heating practicals?",
    options: [
      "Burns from hot equipment",
      "Electric shock from low voltage",
      "Radiation exposure",
      "Magnetic interference"
    ],
    correctIndex: 0,
    explanation: "Hot apparatus can cause burns."
  },
  {
    id: "phy-rp-022",
    question: "Which practical investigates Hooke’s law?",
    options: [
      "Force and extension experiment",
      "Density experiment",
      "Resistance experiment",
      "Wave speed experiment"
    ],
    correctIndex: 0,
    explanation: "Hooke’s law links force and extension."
  },
  {
    id: "phy-rp-023",
    question: "What does the gradient of a force–extension graph show?",
    options: [
      "Spring constant",
      "Mass of the load",
      "Weight of the spring",
      "Elastic limit"
    ],
    correctIndex: 0,
    explanation: "Gradient represents the spring constant."
  },
  {
    id: "phy-rp-024",
    question: "Why should a spring not be overstretched?",
    options: [
      "It may exceed the elastic limit",
      "It becomes lighter",
      "It increases mass",
      "It improves accuracy"
    ],
    correctIndex: 0,
    explanation: "Beyond the elastic limit, Hooke’s law no longer applies."
  },
  {
    id: "phy-rp-025",
    question: "Which practical measures wave speed?",
    options: [
      "Ripple tank experiment",
      "Resistance experiment",
      "Density experiment",
      "Specific heat capacity experiment"
    ],
    correctIndex: 0,
    explanation: "Ripple tanks are used to study wave behaviour."
  },
  {
    id: "phy-rp-026",
    question: "How is wavelength measured in a ripple tank?",
    options: [
      "Distance between wave crests",
      "Height of a single crest",
      "Time between waves",
      "Water depth only"
    ],
    correctIndex: 0,
    explanation: "Wavelength is crest-to-crest distance."
  },
  {
    id: "phy-rp-027",
    question: "Which equation is used to calculate wave speed?",
    options: [
      "v = f × λ",
      "v = λ ÷ f",
      "v = f + λ",
      "v = f − λ"
    ],
    correctIndex: 0,
    explanation: "Wave speed equals frequency times wavelength."
  },
  {
    id: "phy-rp-028",
    question: "What is the purpose of plotting graphs in practicals?",
    options: [
      "To identify relationships between variables",
      "To replace calculations",
      "To make results look complex",
      "To remove uncertainty"
    ],
    correctIndex: 0,
    explanation: "Graphs reveal trends and relationships."
  },
  {
    id: "phy-rp-029",
    question: "Which type of error varies unpredictably?",
    options: [
      "Random error",
      "Systematic error",
      "Zero error",
      "Calibration error"
    ],
    correctIndex: 0,
    explanation: "Random errors vary between measurements."
  },
  {
    id: "phy-rp-030",
    question: "How can systematic errors be reduced?",
    options: [
      "By calibrating equipment correctly",
      "By repeating measurements many times",
      "By ignoring anomalous results",
      "By increasing range of values"
    ],
    correctIndex: 0,
    explanation: "Calibration helps reduce systematic errors."
  }
]
,
};
