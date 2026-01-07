import { TopicQuestionMap } from "../types";

export const geometryQuestions: TopicQuestionMap = {
  "angle-facts": [
  {
    id: "af1",
    question: "What is the sum of angles on a straight line?",
    options: ["90°", "180°", "270°", "360°"],
    correctIndex: 1,
    explanation: "Angles on a straight line always add up to 180°."
  },
  {
    id: "af2",
    question: "What is the sum of angles around a point?",
    options: ["180°", "270°", "360°", "450°"],
    correctIndex: 2,
    explanation: "A full turn around a point is 360°."
  },
  {
    id: "af3",
    question: "Two angles are complementary. One is 35°. What is the other?",
    options: ["45°", "55°", "65°", "145°"],
    correctIndex: 1,
    explanation: "Complementary angles add up to 90°, so 90 − 35 = 55°."
  },
  {
    id: "af4",
    question: "Two angles are supplementary. One is 110°. What is the other?",
    options: ["70°", "80°", "90°", "290°"],
    correctIndex: 0,
    explanation: "Supplementary angles add up to 180°, so 180 − 110 = 70°."
  },
  {
    id: "af5",
    question: "What is the value of an angle vertically opposite to a 48° angle?",
    options: ["42°", "48°", "132°", "180°"],
    correctIndex: 1,
    explanation: "Vertically opposite angles are always equal."
  },
  {
    id: "af6",
    question: "If one vertically opposite angle is x°, what is the opposite angle?",
    options: ["180 − x", "x", "2x", "90 − x"],
    correctIndex: 1,
    explanation: "Vertically opposite angles are equal, so it is x°."
  },
  {
    id: "af7",
    question: "Two angles form a straight line. One is x°, the other is 40°. What is x?",
    options: ["140°", "100°", "80°", "40°"],
    correctIndex: 0,
    explanation: "Angles on a straight line add to 180°, so x = 180 − 40 = 140°."
  },
  {
    id: "af8",
    question: "Which statement is always true?",
    options: [
      "Corresponding angles are equal",
      "Alternate angles are supplementary",
      "Vertically opposite angles add to 180°",
      "Adjacent angles are equal"
    ],
    correctIndex: 0,
    explanation: "Corresponding angles are equal when lines are parallel."
  },
  {
    id: "af9",
    question: "Two parallel lines are crossed by a transversal. One corresponding angle is 72°. What is the matching angle?",
    options: ["72°", "108°", "36°", "144°"],
    correctIndex: 0,
    explanation: "Corresponding angles are equal when lines are parallel."
  },
  {
    id: "af10",
    question: "Alternate angles are formed when a transversal crosses which type of lines?",
    options: ["Intersecting lines", "Parallel lines", "Perpendicular lines", "Curved lines"],
    correctIndex: 1,
    explanation: "Alternate angles occur when a transversal crosses parallel lines."
  },
  {
    id: "af11",
    question: "If two alternate angles are equal, what can be concluded?",
    options: [
      "The lines are perpendicular",
      "The lines are parallel",
      "The angles add to 180°",
      "The angles are adjacent"
    ],
    correctIndex: 1,
    explanation: "Equal alternate angles show the lines are parallel."
  },
  {
    id: "af12",
    question: "An interior angle on one side of a transversal is 65°. What is the co-interior angle on the same side?",
    options: ["65°", "115°", "125°", "180°"],
    correctIndex: 1,
    explanation: "Co-interior angles add up to 180°, so 180 − 65 = 115°."
  },
  {
    id: "af13",
    question: "Which pair of angles always add up to 180° when lines are parallel?",
    options: [
      "Corresponding angles",
      "Alternate angles",
      "Vertically opposite angles",
      "Co-interior angles"
    ],
    correctIndex: 3,
    explanation: "Co-interior angles on the same side of a transversal sum to 180°."
  },
  {
    id: "af14",
    question: "If a corresponding angle is 128°, what is the alternate angle?",
    options: ["52°", "128°", "64°", "180°"],
    correctIndex: 1,
    explanation: "Alternate angles are equal when lines are parallel."
  },
  {
    id: "af15",
    question: "One angle in a full turn is 215°. What is the remaining angle?",
    options: ["145°", "155°", "165°", "175°"],
    correctIndex: 0,
    explanation: "Angles around a point add to 360°, so 360 − 215 = 145°."
  },
  {
    id: "af16",
    question: "An angle is repeated four times around a point. What is the size of each angle?",
    options: ["45°", "60°", "90°", "120°"],
    correctIndex: 2,
    explanation: "360° ÷ 4 = 90°."
  },
  {
    id: "af17",
    question: "Two straight lines intersect. One angle is 37°. What is the largest angle formed?",
    options: ["37°", "53°", "143°", "180°"],
    correctIndex: 2,
    explanation: "The supplementary angle is 180 − 37 = 143°."
  },
  {
    id: "af18",
    question: "Which angle fact explains why opposite angles are equal?",
    options: [
      "Angles on a straight line",
      "Angles around a point",
      "Vertically opposite angles",
      "Corresponding angles"
    ],
    correctIndex: 2,
    explanation: "Vertically opposite angles are always equal."
  },
  {
    id: "af19",
    question: "If two angles add to 90°, what are they called?",
    options: ["Supplementary", "Co-interior", "Complementary", "Reflex"],
    correctIndex: 2,
    explanation: "Complementary angles sum to 90°."
  },
  {
    id: "af20",
    question: "If two angles add to 180°, what are they called?",
    options: ["Complementary", "Supplementary", "Alternate", "Corresponding"],
    correctIndex: 1,
    explanation: "Supplementary angles add up to 180°."
  },
  {
    id: "af21",
    question: "An angle is 3x° and its supplementary angle is 117°. What is x?",
    options: ["21", "39", "63", "117"],
    correctIndex: 0,
    explanation: "3x + 117 = 180, so 3x = 63 and x = 21."
  },
  {
    id: "af22",
    question: "Two vertically opposite angles are (4x)° and 68°. What is x?",
    options: ["13", "17", "34", "72"],
    correctIndex: 1,
    explanation: "Vertically opposite angles are equal, so 4x = 68 and x = 17."
  },
  {
    id: "af23",
    question: "An alternate angle is (2x + 10)° and the matching angle is 50°. What is x?",
    options: ["15", "20", "25", "30"],
    correctIndex: 0,
    explanation: "Alternate angles are equal, so 2x + 10 = 50 and x = 15."
  },
  {
    id: "af24",
    question: "Co-interior angles are x° and (2x − 30)°. What is x?",
    options: ["70", "80", "90", "105"],
    correctIndex: 1,
    explanation: "Co-interior angles sum to 180°, so x + (2x − 30) = 180, giving x = 80."
  },
  {
    id: "af25",
    question: "Which angle is greater than 180° but less than 360°?",
    options: ["Acute", "Obtuse", "Right", "Reflex"],
    correctIndex: 3,
    explanation: "A reflex angle is between 180° and 360°."
  },
  {
    id: "af26",
    question: "A reflex angle is 270°. What is the smaller angle at the point?",
    options: ["45°", "90°", "135°", "180°"],
    correctIndex: 1,
    explanation: "360 − 270 = 90°."
  },
  {
    id: "af27",
    question: "Which fact proves two lines are parallel?",
    options: [
      "Adjacent angles are equal",
      "Vertically opposite angles are equal",
      "Alternate angles are equal",
      "Angles around a point add to 360°"
    ],
    correctIndex: 2,
    explanation: "Equal alternate angles show lines are parallel."
  },
  {
    id: "af28",
    question: "An angle is 7x° and its complementary angle is 34°. What is x?",
    options: ["4", "6", "8", "10"],
    correctIndex: 0,
    explanation: "7x + 34 = 90, so 7x = 56 and x = 4."
  },
  {
    id: "af29",
    question: "Two straight lines intersect. One angle is x° and the opposite angle is (5x − 12)°. What is x?",
    options: ["3", "6", "12", "18"],
    correctIndex: 1,
    explanation: "Vertically opposite angles are equal, so x = 5x − 12, giving x = 6."
  },
  {
    id: "af30",
    question: "Parallel lines are cut by a transversal. One interior angle is 112°. What is the co-interior angle?",
    options: ["68°", "78°", "112°", "248°"],
    correctIndex: 0,
    explanation: "Co-interior angles add to 180°, so 180 − 112 = 68°."
  }
]
,
  "polygons": [
  {
    id: "poly-1",
    question: "What is a polygon?",
    options: [
      "A closed shape made from straight lines",
      "Any shape with curved sides",
      "A shape with only one side",
      "An open shape made from straight lines"
    ],
    correctIndex: 0,
    explanation: "A polygon is a closed 2D shape made entirely from straight line segments."
  },
  {
    id: "poly-2",
    question: "Which of these shapes is a polygon?",
    options: [
      "Circle",
      "Triangle",
      "Semi-circle",
      "Oval"
    ],
    correctIndex: 1,
    explanation: "A triangle has straight sides and is fully closed, so it is a polygon."
  },
  {
    id: "poly-3",
    question: "How many sides does a pentagon have?",
    options: [
      "4",
      "5",
      "6",
      "8"
    ],
    correctIndex: 1,
    explanation: "The prefix 'penta' means five."
  },
  {
    id: "poly-4",
    question: "How many sides does a hexagon have?",
    options: [
      "5",
      "6",
      "7",
      "8"
    ],
    correctIndex: 1,
    explanation: "The prefix 'hexa' means six."
  },
  {
    id: "poly-5",
    question: "Which polygon has 8 sides?",
    options: [
      "Heptagon",
      "Octagon",
      "Nonagon",
      "Decagon"
    ],
    correctIndex: 1,
    explanation: "An octagon has 8 sides."
  },
  {
    id: "poly-6",
    question: "What is a regular polygon?",
    options: [
      "A polygon with equal sides and equal angles",
      "A polygon with only equal sides",
      "A polygon with only equal angles",
      "Any polygon with more than four sides"
    ],
    correctIndex: 0,
    explanation: "A regular polygon has all sides and all interior angles equal."
  },
  {
    id: "poly-7",
    question: "Which of these is a regular polygon?",
    options: [
      "A rectangle",
      "A scalene triangle",
      "A square",
      "A trapezium"
    ],
    correctIndex: 2,
    explanation: "A square has equal sides and equal angles, so it is regular."
  },
  {
    id: "poly-8",
    question: "How many sides does a decagon have?",
    options: [
      "8",
      "9",
      "10",
      "12"
    ],
    correctIndex: 2,
    explanation: "The prefix 'deca' means ten."
  },
  {
    id: "poly-9",
    question: "Which of these shapes is NOT a polygon?",
    options: [
      "Pentagon",
      "Triangle",
      "Circle",
      "Hexagon"
    ],
    correctIndex: 2,
    explanation: "A circle has a curved edge, so it is not a polygon."
  },
  {
    id: "poly-10",
    question: "What is the name of a polygon with 7 sides?",
    options: [
      "Hexagon",
      "Heptagon",
      "Octagon",
      "Nonagon"
    ],
    correctIndex: 1,
    explanation: "A heptagon has 7 sides."
  },
  {
    id: "poly-11",
    question: "Which statement about regular polygons is correct?",
    options: [
      "All sides are equal but angles can differ",
      "All angles are equal but sides can differ",
      "All sides and angles are equal",
      "Only opposite sides are equal"
    ],
    correctIndex: 2,
    explanation: "Regular polygons have equal sides and equal interior angles."
  },
  {
    id: "poly-12",
    question: "How many sides does a nonagon have?",
    options: [
      "7",
      "8",
      "9",
      "10"
    ],
    correctIndex: 2,
    explanation: "The prefix 'nona' means nine."
  },
  {
    id: "poly-13",
    question: "Which of these is an irregular polygon?",
    options: [
      "Equilateral triangle",
      "Square",
      "Rectangle",
      "Regular pentagon"
    ],
    correctIndex: 2,
    explanation: "A rectangle has equal angles but not all sides equal, so it is irregular."
  },
  {
    id: "poly-14",
    question: "How many sides does a quadrilateral have?",
    options: [
      "3",
      "4",
      "5",
      "6"
    ],
    correctIndex: 1,
    explanation: "A quadrilateral is any polygon with four sides."
  },
  {
    id: "poly-15",
    question: "Which of these is a quadrilateral?",
    options: [
      "Triangle",
      "Pentagon",
      "Rectangle",
      "Hexagon"
    ],
    correctIndex: 2,
    explanation: "A rectangle has four sides, so it is a quadrilateral."
  },
  {
    id: "poly-16",
    question: "What is the sum of interior angles of a triangle?",
    options: [
      "90°",
      "180°",
      "270°",
      "360°"
    ],
    correctIndex: 1,
    explanation: "The interior angles of any triangle add up to 180°."
  },
  {
    id: "poly-17",
    question: "What is the sum of interior angles of a quadrilateral?",
    options: [
      "180°",
      "270°",
      "360°",
      "450°"
    ],
    correctIndex: 2,
    explanation: "The interior angles of a quadrilateral add up to 360°."
  },
  {
    id: "poly-18",
    question: "Which formula gives the sum of interior angles of a polygon?",
    options: [
      "(n − 2) × 180°",
      "(n + 2) × 180°",
      "n × 180°",
      "(n − 1) × 180°"
    ],
    correctIndex: 0,
    explanation: "The formula for the interior angle sum is (n − 2) × 180°."
  },
  {
    id: "poly-19",
    question: "What is the sum of interior angles of a pentagon?",
    options: [
      "360°",
      "450°",
      "540°",
      "600°"
    ],
    correctIndex: 2,
    explanation: "(5 − 2) × 180° = 540°."
  },
  {
    id: "poly-20",
    question: "What is the sum of interior angles of a hexagon?",
    options: [
      "540°",
      "600°",
      "720°",
      "900°"
    ],
    correctIndex: 2,
    explanation: "(6 − 2) × 180° = 720°."
  },
  {
    id: "poly-21",
    question: "What is the size of each interior angle in a regular pentagon?",
    options: [
      "90°",
      "108°",
      "120°",
      "135°"
    ],
    correctIndex: 1,
    explanation: "540° ÷ 5 = 108°."
  },
  {
    id: "poly-22",
    question: "What is the size of each interior angle in a regular hexagon?",
    options: [
      "100°",
      "110°",
      "120°",
      "135°"
    ],
    correctIndex: 2,
    explanation: "720° ÷ 6 = 120°."
  },
  {
    id: "poly-24",
    question: "How many sides does a polygon have if the sum of its interior angles is 900°?",
    options: [
      "6",
      "7",
      "8",
      "9"
    ],
    correctIndex: 1,
    explanation: "900 ÷ 180 = 5, so n − 2 = 5 and n = 7."
  },
  {
    id: "poly-25",
    question: "What is the exterior angle of a regular hexagon?",
    options: [
      "30°",
      "45°",
      "60°",
      "90°"
    ],
    correctIndex: 2,
    explanation: "Exterior angles of a regular polygon add to 360°, so 360 ÷ 6 = 60°."
  },
  {
    id: "poly-26",
    question: "What is the exterior angle of a regular pentagon?",
    options: [
      "60°",
      "72°",
      "90°",
      "108°"
    ],
    correctIndex: 1,
    explanation: "360 ÷ 5 = 72°."
  },
  {
    id: "poly-27",
    question: "What is the sum of exterior angles of any polygon?",
    options: [
      "180°",
      "270°",
      "360°",
      "540°"
    ],
    correctIndex: 2,
    explanation: "The exterior angles of any polygon always add up to 360°."
  },
  {
    id: "poly-29",
    question: "A regular polygon has an exterior angle of 40°. How many sides does it have?",
    options: [
      "8",
      "9",
      "10",
      "12"
    ],
    correctIndex: 1,
    explanation: "360 ÷ 40 = 9 sides."
  },
  {
    id: "poly-30",
    question: "What is the interior angle of a regular polygon with 12 sides?",
    options: [
      "120°",
      "135°",
      "150°",
      "165°"
    ],
    correctIndex: 2,
    explanation: "Interior angle = 180 − (360 ÷ 12) = 150°."
  }
]
,
  "parallel-lines": [
  {
    id: "pl1",
    question: "Two parallel lines are cut by a transversal. Which angles are equal?",
    options: [
      "Corresponding angles",
      "Adjacent angles",
      "Vertically opposite angles",
      "Angles on a straight line"
    ],
    correctIndex: 0,
    explanation: "Corresponding angles are equal when parallel lines are crossed by a transversal."
  },
  {
    id: "pl2",
    question: "Which pair of angles add up to 180° when parallel lines are cut by a transversal?",
    options: [
      "Corresponding angles",
      "Alternate angles",
      "Co-interior angles",
      "Vertically opposite angles"
    ],
    correctIndex: 2,
    explanation: "Co-interior angles lie on the same side of the transversal and sum to 180°."
  },
  {
    id: "pl3",
    question: "If two lines are parallel, what can you say about alternate angles?",
    options: [
      "They add to 180°",
      "They are equal",
      "They are vertically opposite",
      "They are always acute"
    ],
    correctIndex: 1,
    explanation: "Alternate angles are equal when lines are parallel."
  },
  {
    id: "pl4",
    question: "Which angle relationship proves that two lines are parallel?",
    options: [
      "Vertically opposite angles are equal",
      "Corresponding angles are equal",
      "Angles around a point sum to 360°",
      "Angles on a straight line sum to 180°"
    ],
    correctIndex: 1,
    explanation: "Equal corresponding angles show that two lines are parallel."
  },
  {
    id: "pl5",
    question: "If a corresponding angle is 65°, what is the matching corresponding angle?",
    options: [
      "65°",
      "115°",
      "125°",
      "180°"
    ],
    correctIndex: 0,
    explanation: "Corresponding angles are equal, so the angle is 65°."
  },
  {
    id: "pl6",
    question: "Alternate angles are formed when a transversal crosses two parallel lines. Where are they found?",
    options: [
      "On the same side of the transversal",
      "Between the parallel lines on opposite sides",
      "Outside the parallel lines on the same side",
      "Next to each other"
    ],
    correctIndex: 1,
    explanation: "Alternate angles lie between the lines on opposite sides of the transversal."
  },
  {
    id: "pl7",
    question: "If one co-interior angle is 110°, what is the other co-interior angle?",
    options: [
      "70°",
      "110°",
      "90°",
      "180°"
    ],
    correctIndex: 0,
    explanation: "Co-interior angles add up to 180°, so 180 − 110 = 70°."
  },
  {
    id: "pl8",
    question: "Which angle pair is always equal, even if lines are not parallel?",
    options: [
      "Corresponding angles",
      "Alternate angles",
      "Co-interior angles",
      "Vertically opposite angles"
    ],
    correctIndex: 3,
    explanation: "Vertically opposite angles are always equal."
  },
  {
    id: "pl9",
    question: "A transversal crosses two parallel lines. One alternate angle is 48°. What is the other alternate angle?",
    options: [
      "48°",
      "132°",
      "90°",
      "180°"
    ],
    correctIndex: 0,
    explanation: "Alternate angles are equal, so the angle is 48°."
  },
  {
    id: "pl10",
    question: "Which angle relationship only applies when lines are parallel?",
    options: [
      "Angles around a point",
      "Vertically opposite angles",
      "Corresponding angles",
      "Angles on a straight line"
    ],
    correctIndex: 2,
    explanation: "Corresponding angles are only equal when the lines are parallel."
  },
  {
    id: "pl11",
    question: "If two corresponding angles are not equal, what does this mean?",
    options: [
      "The lines are parallel",
      "The angles are vertically opposite",
      "The lines are not parallel",
      "The transversal is curved"
    ],
    correctIndex: 2,
    explanation: "Unequal corresponding angles show the lines are not parallel."
  },
  {
    id: "pl12",
    question: "A straight line crosses two parallel lines. One interior angle is 95°. What is the adjacent co-interior angle?",
    options: [
      "85°",
      "95°",
      "75°",
      "180°"
    ],
    correctIndex: 0,
    explanation: "Co-interior angles sum to 180°, so 180 − 95 = 85°."
  },
  {
    id: "pl13",
    question: "Which statement about alternate angles is correct?",
    options: [
      "They add up to 180°",
      "They are equal if lines are parallel",
      "They are next to each other",
      "They are always reflex"
    ],
    correctIndex: 1,
    explanation: "Alternate angles are equal when the lines are parallel."
  },
  {
    id: "pl14",
    question: "If an angle on a straight line is 37°, what is the angle next to it?",
    options: [
      "37°",
      "143°",
      "180°",
      "90°"
    ],
    correctIndex: 1,
    explanation: "Angles on a straight line add to 180°, so 180 − 37 = 143°."
  },
  {
    id: "pl15",
    question: "Which angle pair lies inside the parallel lines on the same side of the transversal?",
    options: [
      "Alternate angles",
      "Corresponding angles",
      "Vertically opposite angles",
      "Co-interior angles"
    ],
    correctIndex: 3,
    explanation: "Co-interior angles are inside the lines on the same side of the transversal."
  },
  {
    id: "pl16",
    question: "A corresponding angle is 120°. What is the co-interior angle on the same side?",
    options: [
      "60°",
      "120°",
      "90°",
      "180°"
    ],
    correctIndex: 0,
    explanation: "Co-interior angles add to 180°, so 180 − 120 = 60°."
  },
  {
    id: "pl17",
    question: "Which angle fact is used to find missing angles in parallel line diagrams?",
    options: [
      "Pythagoras’ theorem",
      "Circle theorems",
      "Angle relationships",
      "Trigonometric ratios"
    ],
    correctIndex: 2,
    explanation: "Angle relationships are used with parallel lines."
  },
  {
    id: "pl18",
    question: "If alternate angles are equal, what can you conclude?",
    options: [
      "The angles are obtuse",
      "The transversal is horizontal",
      "The lines are parallel",
      "The angles are co-interior"
    ],
    correctIndex: 2,
    explanation: "Equal alternate angles prove the lines are parallel."
  },
  {
    id: "pl19",
    question: "Two parallel lines are cut by a transversal. One exterior angle is 40°. What is the corresponding interior angle?",
    options: [
      "40°",
      "140°",
      "90°",
      "180°"
    ],
    correctIndex: 0,
    explanation: "Corresponding angles are equal, so the angle is 40°."
  },
  {
    id: "pl20",
    question: "Which angle relationship involves angles on opposite sides of the intersection?",
    options: [
      "Corresponding angles",
      "Co-interior angles",
      "Vertically opposite angles",
      "Alternate angles"
    ],
    correctIndex: 2,
    explanation: "Vertically opposite angles are opposite each other at an intersection."
  },
  {
    id: "pl21",
    question: "A transversal cuts two parallel lines. One angle is 72°. What is the alternate angle?",
    options: [
      "72°",
      "108°",
      "36°",
      "180°"
    ],
    correctIndex: 0,
    explanation: "Alternate angles are equal, so the angle is 72°."
  },
  {
    id: "pl22",
    question: "Which fact can be used to show two lines are parallel?",
    options: [
      "Angles on a straight line sum to 180°",
      "Vertically opposite angles are equal",
      "Corresponding angles are equal",
      "Angles around a point sum to 360°"
    ],
    correctIndex: 2,
    explanation: "Equal corresponding angles show the lines are parallel."
  },
  {
    id: "pl23",
    question: "If one co-interior angle is x°, the other is (180 − x)°. Why?",
    options: [
      "They are vertically opposite",
      "They are corresponding",
      "They lie on a straight line",
      "They add up to 180°"
    ],
    correctIndex: 3,
    explanation: "Co-interior angles always sum to 180°."
  },
  {
    id: "pl24",
    question: "A diagram shows two parallel lines with a transversal. Which angles are equal?",
    options: [
      "Co-interior angles",
      "Corresponding angles",
      "Angles on a straight line",
      "Adjacent angles"
    ],
    correctIndex: 1,
    explanation: "Corresponding angles are equal in parallel lines."
  },
  {
    id: "pl25",
    question: "Which angle relationship is sometimes called ‘Z-angles’?",
    options: [
      "Corresponding angles",
      "Co-interior angles",
      "Alternate angles",
      "Vertically opposite angles"
    ],
    correctIndex: 2,
    explanation: "Alternate angles form a Z shape and are equal."
  },
  {
    id: "pl26",
    question: "Which angle relationship is sometimes called ‘C-angles’?",
    options: [
      "Alternate angles",
      "Corresponding angles",
      "Vertically opposite angles",
      "Co-interior angles"
    ],
    correctIndex: 1,
    explanation: "Corresponding angles form a C shape."
  },
  {
    id: "pl27",
    question: "If a corresponding angle is obtuse, what must the matching angle be?",
    options: [
      "Acute",
      "Reflex",
      "Obtuse",
      "Right"
    ],
    correctIndex: 2,
    explanation: "Corresponding angles are equal, so both are obtuse."
  },
  {
    id: "pl28",
    question: "Two parallel lines are cut by a transversal. One angle is 150°. What is the interior angle on the same side?",
    options: [
      "30°",
      "150°",
      "60°",
      "180°"
    ],
    correctIndex: 0,
    explanation: "Co-interior angles add to 180°, so 180 − 150 = 30°."
  },
  {
    id: "pl29",
    question: "Which angle fact helps find missing angles first in most parallel line problems?",
    options: [
      "Angles around a point",
      "Vertically opposite angles",
      "Alternate and corresponding angles",
      "Circle theorems"
    ],
    correctIndex: 2,
    explanation: "Alternate and corresponding angles are key in parallel line questions."
  },
  {
    id: "pl30",
    question: "Why must corresponding angles be equal for lines to be parallel?",
    options: [
      "They are always adjacent",
      "It is a defining property of parallel lines",
      "They add to 180°",
      "They are vertically opposite"
    ],
    correctIndex: 1,
    explanation: "Equal corresponding angles are a defining property of parallel lines."
  }
]
,
  "bearings": [
  {
    id: "bearings-1",
    question: "What is the bearing of East?",
    options: ["090°", "180°", "000°", "270°"],
    correctIndex: 0,
    explanation: "Bearings are measured clockwise from North. East is 090°."
  },
  {
    id: "bearings-2",
    question: "What is the bearing of South?",
    options: ["090°", "180°", "270°", "360°"],
    correctIndex: 1,
    explanation: "South is directly opposite North, so the bearing is 180°."
  },
  {
    id: "bearings-3",
    question: "What is the bearing of West?",
    options: ["090°", "180°", "270°", "000°"],
    correctIndex: 2,
    explanation: "West is three-quarters of a full turn clockwise from North, which is 270°."
  },
  {
    id: "bearings-4",
    question: "Which bearing represents North?",
    options: ["360°", "000°", "Both 000° and 360°", "180°"],
    correctIndex: 2,
    explanation: "North can be written as either 000° or 360° in bearings."
  },
  {
    id: "bearings-5",
    question: "A boat travels on a bearing of 045°. In which direction is it travelling?",
    options: ["North East", "North West", "South East", "South West"],
    correctIndex: 0,
    explanation: "045° is halfway between North (000°) and East (090°), which is North East."
  },
  {
    id: "bearings-6",
    question: "A plane flies on a bearing of 135°. What direction is this?",
    options: ["North East", "South East", "South West", "North West"],
    correctIndex: 1,
    explanation: "135° lies between East (090°) and South (180°), which is South East."
  },
  {
    id: "bearings-7",
    question: "What is the bearing of South West?",
    options: ["225°", "135°", "315°", "045°"],
    correctIndex: 0,
    explanation: "South West is halfway between South (180°) and West (270°), which is 225°."
  },
  {
    id: "bearings-8",
    question: "A ship sails on a bearing of 300°. Which direction is this closest to?",
    options: ["North West", "South West", "North East", "South East"],
    correctIndex: 0,
    explanation: "300° is between West (270°) and North (360°), closest to North West."
  },
  {
    id: "bearings-9",
    question: "The bearing of B from A is 070°. What does this mean?",
    options: [
      "B is 70° clockwise from North at A",
      "B is 70° anticlockwise from North at A",
      "A is 70° clockwise from North at B",
      "A is 70° anticlockwise from North at B"
    ],
    correctIndex: 0,
    explanation: "Bearings are always measured clockwise from North at the starting point."
  },
  {
    id: "bearings-10",
    question: "Which angle must always be used when giving a bearing?",
    options: ["Acute angle", "Right angle", "Obtuse angle", "Three-digit angle"],
    correctIndex: 3,
    explanation: "Bearings are always written as three-digit angles."
  },
  {
    id: "bearings-11",
    question: "A hiker walks on a bearing of 210°. Which direction is this?",
    options: ["South East", "South West", "North West", "North East"],
    correctIndex: 1,
    explanation: "210° is between South (180°) and West (270°), so it is South West."
  },
  {
    id: "bearings-12",
    question: "The bearing of A from B is 120°. What is the bearing of B from A?",
    options: ["300°", "240°", "060°", "120°"],
    correctIndex: 0,
    explanation: "Reverse bearings differ by 180°. 120° + 180° = 300°."
  },
  {
    id: "bearings-13",
    question: "The bearing of a lighthouse from a boat is 085°. What is the reverse bearing?",
    options: ["265°", "175°", "095°", "275°"],
    correctIndex: 0,
    explanation: "Add 180° to find the reverse bearing: 85° + 180° = 265°."
  },
  {
    id: "bearings-14",
    question: "A bearing is measured from which direction?",
    options: ["East", "West", "South", "North"],
    correctIndex: 3,
    explanation: "All bearings are measured clockwise from North."
  },
  {
    id: "bearings-15",
    question: "Which of these could NOT be a bearing?",
    options: ["045°", "120°", "270°", "75°"],
    correctIndex: 3,
    explanation: "Bearings must be written as three-digit angles, so 75° is incorrect."
  },
  {
    id: "bearings-16",
    question: "The bearing of B from A is 340°. Which direction is this closest to?",
    options: ["North", "North West", "North East", "West"],
    correctIndex: 0,
    explanation: "340° is very close to 360°, which is North."
  },
  {
    id: "bearings-17",
    question: "A car travels on a bearing of 160°. What general direction is this?",
    options: ["South East", "South", "South West", "North East"],
    correctIndex: 0,
    explanation: "160° lies between East (090°) and South (180°), so it is South East."
  },
  {
    id: "bearings-18",
    question: "What is the bearing of North West?",
    options: ["315°", "225°", "135°", "045°"],
    correctIndex: 0,
    explanation: "North West is halfway between West (270°) and North (360°), which is 315°."
  },
  {
    id: "bearings-19",
    question: "The bearing of B from A is 030°. How far clockwise from North is this?",
    options: ["30°", "60°", "150°", "330°"],
    correctIndex: 0,
    explanation: "030° means 30° clockwise from North."
  },
  {
    id: "bearings-20",
    question: "A point is directly East of another point. What is the bearing?",
    options: ["090°", "270°", "000°", "180°"],
    correctIndex: 0,
    explanation: "East is 90° clockwise from North, written as 090°."
  },
  {
    id: "bearings-21",
    question: "The bearing of a tower from a field is 250°. Which direction is this?",
    options: ["South West", "North West", "South East", "North East"],
    correctIndex: 0,
    explanation: "250° lies between South (180°) and West (270°), which is South West."
  },
  {
    id: "bearings-22",
    question: "Which statement about bearings is correct?",
    options: [
      "They are measured anticlockwise from North",
      "They are measured clockwise from North",
      "They are measured clockwise from East",
      "They are measured from South"
    ],
    correctIndex: 1,
    explanation: "Bearings are always measured clockwise from North."
  },
  {
    id: "bearings-23",
    question: "The bearing of A from B is 090°. Where is A relative to B?",
    options: ["East", "West", "North", "South"],
    correctIndex: 0,
    explanation: "A bearing of 090° means directly East."
  },
  {
    id: "bearings-24",
    question: "A cyclist travels on a bearing of 315°. What direction is this?",
    options: ["North West", "South West", "North East", "South East"],
    correctIndex: 0,
    explanation: "315° is North West."
  },
  {
    id: "bearings-25",
    question: "What must you always draw first when working out a bearing on a diagram?",
    options: ["A compass", "A North line", "A scale", "A protractor"],
    correctIndex: 1,
    explanation: "Bearings are measured from a North line, so this must be drawn first."
  },
  {
    id: "bearings-26",
    question: "The bearing of a town from a village is 200°. What is the reverse bearing?",
    options: ["020°", "380°", "160°", "200°"],
    correctIndex: 0,
    explanation: "Add or subtract 180°. 200° − 180° = 020°."
  },
  {
    id: "bearings-27",
    question: "Which bearing represents South East?",
    options: ["135°", "045°", "225°", "315°"],
    correctIndex: 0,
    explanation: "South East is halfway between East (090°) and South (180°), which is 135°."
  },
  {
    id: "bearings-28",
    question: "A bearing of 000° points in which direction?",
    options: ["North", "South", "East", "West"],
    correctIndex: 0,
    explanation: "000° represents North."
  },
  {
    id: "bearings-29",
    question: "Why are bearings written with three digits?",
    options: [
      "To avoid confusion with angles",
      "To make them easier to measure",
      "To show they are clockwise",
      "To include decimal places"
    ],
    correctIndex: 0,
    explanation: "Three digits ensure clarity and avoid confusion with other angles."
  },
  {
    id: "bearings-30",
    question: "The bearing of B from A is 075°. Which diagram would correctly show this?",
    options: [
      "B is 75° clockwise from North at A",
      "B is 75° anticlockwise from North at A",
      "A is 75° clockwise from North at B",
      "B is 105° clockwise from North at A"
    ],
    correctIndex: 0,
    explanation: "Bearings are measured clockwise from North at the starting point."
  }
]
,
  "perimeter-area": [
  {
    id: "pa1",
    question: "What is the perimeter of a square with side length 5 cm?",
    options: ["10 cm", "15 cm", "20 cm", "25 cm"],
    correctIndex: 2,
    explanation: "A square has four equal sides, so 4 × 5 = 20 cm."
  },
  {
    id: "pa2",
    question: "What is the area of a rectangle that is 6 cm long and 4 cm wide?",
    options: ["10 cm²", "20 cm²", "24 cm²", "48 cm²"],
    correctIndex: 2,
    explanation: "Area of a rectangle is length × width, so 6 × 4 = 24 cm²."
  },
  {
    id: "pa3",
    question: "Which formula is used to find the perimeter of a rectangle?",
    options: ["2(l + w)", "l × w", "4l", "l²"],
    correctIndex: 0,
    explanation: "The perimeter of a rectangle is found by adding all sides: 2(l + w)."
  },
  {
    id: "pa4",
    question: "A rectangle has a perimeter of 18 cm. One side is 4 cm. What is the length of the other side?",
    options: ["5 cm", "6 cm", "7 cm", "8 cm"],
    correctIndex: 0,
    explanation: "18 ÷ 2 = 9, so the sides add to 9 cm. The other side is 9 − 4 = 5 cm."
  },
  {
    id: "pa5",
    question: "What is the area of a square with side length 7 cm?",
    options: ["14 cm²", "28 cm²", "49 cm²", "56 cm²"],
    correctIndex: 2,
    explanation: "Area of a square is side × side, so 7 × 7 = 49 cm²."
  },
  {
    id: "pa6",
    question: "What is the perimeter of a rectangle measuring 9 cm by 3 cm?",
    options: ["18 cm", "21 cm", "24 cm", "27 cm"],
    correctIndex: 2,
    explanation: "Perimeter = 2(9 + 3) = 24 cm."
  },
  {
    id: "pa7",
    question: "A shape has an area of 15 cm² and a width of 3 cm. What is its length?",
    options: ["4 cm", "5 cm", "6 cm", "9 cm"],
    correctIndex: 1,
    explanation: "Area = length × width, so 15 ÷ 3 = 5 cm."
  },
  {
    id: "pa8",
    question: "Which unit is used for measuring area?",
    options: ["cm", "cm²", "m", "mm"],
    correctIndex: 1,
    explanation: "Area is measured in square units such as cm²."
  },
  {
    id: "pa9",
    question: "What is the perimeter of an equilateral triangle with sides of 8 cm?",
    options: ["16 cm", "20 cm", "24 cm", "32 cm"],
    correctIndex: 2,
    explanation: "An equilateral triangle has three equal sides, so 3 × 8 = 24 cm."
  },
  {
    id: "pa10",
    question: "What is the area of a triangle with base 10 cm and height 6 cm?",
    options: ["30 cm²", "60 cm²", "16 cm²", "20 cm²"],
    correctIndex: 0,
    explanation: "Area of a triangle is ½ × base × height, so ½ × 10 × 6 = 30 cm²."
  },
  {
    id: "pa11",
    question: "A rectangle has an area of 40 cm² and a length of 8 cm. What is its width?",
    options: ["4 cm", "5 cm", "6 cm", "8 cm"],
    correctIndex: 1,
    explanation: "Width = area ÷ length = 40 ÷ 8 = 5 cm."
  },
  {
    id: "pa12",
    question: "What is the area of a parallelogram with base 9 cm and height 4 cm?",
    options: ["18 cm²", "26 cm²", "36 cm²", "72 cm²"],
    correctIndex: 2,
    explanation: "Area of a parallelogram is base × height, so 9 × 4 = 36 cm²."
  },
  {
    id: "pa13",
    question: "Which measurement stays the same if a shape is enlarged?",
    options: ["Perimeter", "Area", "Angles", "Side lengths"],
    correctIndex: 2,
    explanation: "Enlargement keeps angles the same size."
  },
  {
    id: "pa14",
    question: "What is the perimeter of a regular hexagon with side length 6 cm?",
    options: ["24 cm", "30 cm", "36 cm", "42 cm"],
    correctIndex: 2,
    explanation: "A regular hexagon has 6 equal sides, so 6 × 6 = 36 cm."
  },
  {
    id: "pa15",
    question: "A square has a perimeter of 32 cm. What is the length of one side?",
    options: ["6 cm", "7 cm", "8 cm", "9 cm"],
    correctIndex: 2,
    explanation: "32 ÷ 4 = 8 cm."
  },
  {
    id: "pa16",
    question: "What is the area of a rectangle with sides 12 cm and 5 cm?",
    options: ["17 cm²", "30 cm²", "60 cm²", "120 cm²"],
    correctIndex: 2,
    explanation: "Area = 12 × 5 = 60 cm²."
  },
  {
    id: "pa17",
    question: "Which shape always has equal perimeter and equal area when the side length is fixed?",
    options: ["Rectangle", "Square", "Triangle", "Parallelogram"],
    correctIndex: 1,
    explanation: "A square has all sides equal, fixing both perimeter and area."
  },
  {
    id: "pa18",
    question: "A rectangle has length 10 cm and width 2 cm. What is its area?",
    options: ["12 cm²", "20 cm²", "24 cm²", "40 cm²"],
    correctIndex: 1,
    explanation: "Area = 10 × 2 = 20 cm²."
  },
  {
    id: "pa19",
    question: "A shape has perimeter 20 cm. All sides are equal. How many sides could it have if each side is 5 cm?",
    options: ["3", "4", "5", "6"],
    correctIndex: 1,
    explanation: "20 ÷ 5 = 4 sides."
  },
  {
    id: "pa20",
    question: "What is the area of a triangle with base 14 cm and height 5 cm?",
    options: ["35 cm²", "70 cm²", "19 cm²", "140 cm²"],
    correctIndex: 0,
    explanation: "½ × 14 × 5 = 35 cm²."
  },
  {
    id: "pa21",
    question: "A rectangle has perimeter 30 cm. Its length is 9 cm. What is its width?",
    options: ["6 cm", "7 cm", "8 cm", "12 cm"],
    correctIndex: 0,
    explanation: "30 ÷ 2 = 15, so width = 15 − 9 = 6 cm."
  },
  {
    id: "pa22",
    question: "What happens to the area of a shape if all lengths are doubled?",
    options: ["It doubles", "It triples", "It quadruples", "It stays the same"],
    correctIndex: 2,
    explanation: "Doubling lengths multiplies area by 2² = 4."
  },
  {
    id: "pa23",
    question: "What is the perimeter of a rectangle with area 24 cm² and width 4 cm?",
    options: ["20 cm", "24 cm", "28 cm", "32 cm"],
    correctIndex: 0,
    explanation: "Length = 24 ÷ 4 = 6; perimeter = 2(6 + 4) = 20 cm."
  },
  {
    id: "pa24",
    question: "Which formula gives the area of a trapezium?",
    options: [
      "½(a + b)h",
      "a × b",
      "½bh",
      "2(a + b)"
    ],
    correctIndex: 0,
    explanation: "Area of a trapezium is half the sum of the parallel sides multiplied by the height."
  },
  {
    id: "pa25",
    question: "A square has area 81 cm². What is its perimeter?",
    options: ["18 cm", "27 cm", "36 cm", "81 cm"],
    correctIndex: 2,
    explanation: "Side length is √81 = 9, so perimeter = 4 × 9 = 36 cm."
  },
  {
    id: "pa26",
    question: "Which shape can have the same area but different perimeters?",
    options: ["Square", "Circle", "Rectangle", "Equilateral triangle"],
    correctIndex: 2,
    explanation: "Rectangles can have the same area with different side lengths."
  },
  {
    id: "pa27",
    question: "What is the area of a parallelogram with base 7 cm and height 10 cm?",
    options: ["35 cm²", "70 cm²", "140 cm²", "17 cm²"],
    correctIndex: 1,
    explanation: "Area = base × height = 7 × 10 = 70 cm²."
  },
  {
    id: "pa28",
    question: "A rectangle has sides in the ratio 2:5 and perimeter 28 cm. What is the longer side?",
    options: ["5 cm", "8 cm", "10 cm", "12 cm"],
    correctIndex: 2,
    explanation: "L + W = 28 ÷ 2 = 14; 2k + 5k = 7k = 14 ⇒ k = 2; longer side = 5 × 2 = 10 cm."
  },
  {
    id: "pa29",
    question: "Which change increases the perimeter but not the area of a rectangle?",
    options: [
      "Increasing length and width",
      "Stretching one side only",
      "Doubling all sides",
      "Scaling equally"
    ],
    correctIndex: 1,
    explanation: "Changing one side alters the perimeter without necessarily increasing area."
  },
  {
    id: "pa30",
    question: "A shape has area 50 cm². Which could be its dimensions?",
    options: [
      "5 cm by 10 cm",
      "4 cm by 12 cm",
      "6 cm by 7 cm",
      "8 cm by 5 cm"
    ],
    correctIndex: 0,
    explanation: "5 × 10 = 50 cm²."
  }
]
,
  "volume": [
  {
    id: "vol-1",
    question: "What does volume measure?",
    options: [
      "The amount of space an object takes up",
      "The length around an object",
      "The total surface of an object",
      "The weight of an object"
    ],
    correctIndex: 0,
    explanation: "Volume is the amount of space occupied by a 3D object."
  },
  {
    id: "vol-2",
    question: "What unit is volume usually measured in?",
    options: [
      "cm",
      "cm²",
      "cm³",
      "kg"
    ],
    correctIndex: 2,
    explanation: "Volume is measured in cubic units such as cm³."
  },
  {
    id: "vol-3",
    question: "What is the formula for the volume of a cuboid?",
    options: [
      "length × width",
      "length × width × height",
      "2(length + width + height)",
      "length × height"
    ],
    correctIndex: 1,
    explanation: "Volume of a cuboid is found by multiplying length, width, and height."
  },
  {
    id: "vol-4",
    question: "What is the volume of a cuboid with length 4 cm, width 3 cm, and height 5 cm?",
    options: [
      "12 cm³",
      "20 cm³",
      "60 cm³",
      "120 cm³"
    ],
    correctIndex: 2,
    explanation: "4 × 3 × 5 = 60 cm³."
  },
  {
    id: "vol-5",
    question: "What is the volume of a cube with side length 6 cm?",
    options: [
      "36 cm³",
      "108 cm³",
      "216 cm³",
      "324 cm³"
    ],
    correctIndex: 2,
    explanation: "Volume of a cube is side³, so 6³ = 216 cm³."
  },
  {
    id: "vol-6",
    question: "Which shape has the formula volume = πr²h?",
    options: [
      "Cone",
      "Sphere",
      "Cylinder",
      "Pyramid"
    ],
    correctIndex: 2,
    explanation: "The volume of a cylinder is π × radius² × height."
  },
  {
    id: "vol-7",
    question: "What is the volume of a cylinder with radius 3 cm and height 10 cm?",
    options: [
      "30π cm³",
      "60π cm³",
      "90π cm³",
      "180π cm³"
    ],
    correctIndex: 2,
    explanation: "π × 3² × 10 = 90π cm³."
  },
  {
    id: "vol-8",
    question: "Which formula gives the volume of a cone?",
    options: [
      "πr²h",
      "⅓πr²h",
      "4πr³",
      "⅔πr²h"
    ],
    correctIndex: 1,
    explanation: "The volume of a cone is one third of a cylinder: ⅓πr²h."
  },
  {
    id: "vol-9",
    question: "What is the volume of a cone with radius 3 cm and height 6 cm?",
    options: [
      "18π cm³",
      "36π cm³",
      "54π cm³",
      "108π cm³"
    ],
    correctIndex: 1,
    explanation: "⅓ × π × 3² × 6 = 36π cm³."
  },
  {
    id: "vol-10",
    question: "Which formula gives the volume of a sphere?",
    options: [
      "πr²h",
      "4πr²",
      "⅔πr³",
      "⁴⁄₃πr³"
    ],
    correctIndex: 3,
    explanation: "The volume of a sphere is ⁴⁄₃πr³."
  },
  {
    id: "vol-11",
    question: "What is the volume of a sphere with radius 3 cm?",
    options: [
      "12π cm³",
      "27π cm³",
      "36π cm³",
      "54π cm³"
    ],
    correctIndex: 2,
    explanation: "⁴⁄₃ × π × 3³ = 36π cm³."
  },
  {
    id: "vol-12",
    question: "Which solid has the smallest volume if all have the same base and height?",
    options: [
      "Cuboid",
      "Cylinder",
      "Cone",
      "Prism"
    ],
    correctIndex: 2,
    explanation: "A cone has one third the volume of a cylinder with the same base and height."
  },
  {
    id: "vol-13",
    question: "What is the volume of a prism?",
    options: [
      "area of cross-section × length",
      "perimeter × height",
      "½ base × height",
      "area × width"
    ],
    correctIndex: 0,
    explanation: "Volume of a prism is area of cross-section multiplied by length."
  },
  {
    id: "vol-14",
    question: "A triangular prism has a cross-section area of 12 cm² and a length of 5 cm. What is its volume?",
    options: [
      "17 cm³",
      "30 cm³",
      "60 cm³",
      "120 cm³"
    ],
    correctIndex: 2,
    explanation: "12 × 5 = 60 cm³."
  },
  {
    id: "vol-15",
    question: "What happens to the volume of a cube if the side length is doubled?",
    options: [
      "It doubles",
      "It triples",
      "It increases by a factor of 4",
      "It increases by a factor of 8"
    ],
    correctIndex: 3,
    explanation: "Volume is proportional to the cube of the length, so 2³ = 8."
  },
  {
    id: "vol-16",
    question: "If all dimensions of a shape are halved, what happens to the volume?",
    options: [
      "It halves",
      "It quarters",
      "It becomes one eighth",
      "It stays the same"
    ],
    correctIndex: 2,
    explanation: "½³ = ⅛, so the volume becomes one eighth."
  },
  {
    id: "vol-17",
    question: "What is the volume of a cuboid measuring 10 cm by 4 cm by 2 cm?",
    options: [
      "40 cm³",
      "80 cm³",
      "160 cm³",
      "200 cm³"
    ],
    correctIndex: 1,
    explanation: "10 × 4 × 2 = 80 cm³."
  },
  {
    id: "vol-18",
    question: "Which unit could be used to measure the volume of a swimming pool?",
    options: [
      "cm³",
      "m³",
      "mm³",
      "cm²"
    ],
    correctIndex: 1,
    explanation: "Large volumes are usually measured in cubic metres (m³)."
  },
  {
    id: "vol-19",
    question: "1 litre is equal to how many cubic centimetres?",
    options: [
      "10 cm³",
      "100 cm³",
      "500 cm³",
      "1000 cm³"
    ],
    correctIndex: 3,
    explanation: "1 litre is equal to 1000 cm³."
  },
  {
    id: "vol-20",
    question: "What is the volume of water in a 2 litre bottle in cm³?",
    options: [
      "200 cm³",
      "500 cm³",
      "1000 cm³",
      "2000 cm³"
    ],
    correctIndex: 3,
    explanation: "2 × 1000 = 2000 cm³."
  },
  {
    id: "vol-21",
    question: "Which shape has volume but no flat faces?",
    options: [
      "Cube",
      "Cylinder",
      "Cone",
      "Sphere"
    ],
    correctIndex: 3,
    explanation: "A sphere has volume but no flat faces."
  },
  {
    id: "vol-22",
    question: "What is the volume of a cylinder with diameter 8 cm and height 5 cm?",
    options: [
      "80π cm³",
      "160π cm³",
      "320π cm³",
      "640π cm³"
    ],
    correctIndex: 0,
    explanation: "Radius is 4 cm, so π × 4² × 5 = 80π cm³."
  },
  {
    id: "vol-23",
    question: "A cube has a volume of 125 cm³. What is the length of one side?",
    options: [
      "3 cm",
      "4 cm",
      "5 cm",
      "6 cm"
    ],
    correctIndex: 2,
    explanation: "The cube root of 125 is 5."
  },
  {
    id: "vol-24",
    question: "What is the volume of a cone with the same base and height as a cylinder of volume 150 cm³?",
    options: [
      "50 cm³",
      "75 cm³",
      "100 cm³",
      "150 cm³"
    ],
    correctIndex: 0,
    explanation: "A cone has one third the volume of a cylinder."
  },
  {
    id: "vol-25",
    question: "Which calculation would find the volume of a triangular prism?",
    options: [
      "½ × base × height",
      "base × height × length",
      "area of triangle × length",
      "perimeter × length"
    ],
    correctIndex: 2,
    explanation: "Volume of a prism is area of cross-section multiplied by length."
  },
  {
    id: "vol-26",
    question: "What is the volume of a cuboid with dimensions 2.5 cm, 4 cm, and 6 cm?",
    options: [
      "30 cm³",
      "45 cm³",
      "60 cm³",
      "100 cm³"
    ],
    correctIndex: 2,
    explanation: "2.5 × 4 × 6 = 60 cm³."
  },
  {
    id: "vol-27",
    question: "Which change will NOT affect the volume of a cuboid?",
    options: [
      "Doubling the height",
      "Halving the width",
      "Changing the colour",
      "Increasing the length"
    ],
    correctIndex: 2,
    explanation: "Changing colour does not change the volume."
  },
  {
    id: "vol-28",
    question: "A solid has volume measured in cm³. What does the ³ mean?",
    options: [
      "Squared units",
      "Cubed units",
      "Three dimensions",
      "Three faces"
    ],
    correctIndex: 1,
    explanation: "The power of 3 shows the units are cubed."
  },
  {
    id: "vol-29",
    question: "If the radius of a sphere is doubled, what happens to its volume?",
    options: [
      "It doubles",
      "It triples",
      "It increases by a factor of 4",
      "It increases by a factor of 8"
    ],
    correctIndex: 3,
    explanation: "Volume depends on r³, so doubling gives 2³ = 8 times the volume."
  },
  {
    id: "vol-30",
    question: "Which formula finds the volume of a pyramid?",
    options: [
      "base area × height",
      "⅓ × base area × height",
      "½ × base × height",
      "πr²h"
    ],
    correctIndex: 1,
    explanation: "The volume of a pyramid is one third of base area × height."
  }
]
,
  "surface-area": [
  {
    id: "sa1",
    question: "What does surface area measure?",
    options: [
      "The distance around a shape",
      "The total area of all the faces of a 3D shape",
      "The space inside a shape",
      "The length of the longest edge"
    ],
    correctIndex: 1,
    explanation: "Surface area is the total area of all the faces of a 3D shape."
  },
  {
    id: "sa2",
    question: "Which unit is used for surface area?",
    options: [
      "cm",
      "cm³",
      "cm²",
      "m³"
    ],
    correctIndex: 2,
    explanation: "Surface area is measured in square units such as cm²."
  },
  {
    id: "sa3",
    question: "How many faces does a cube have?",
    options: [
      "4",
      "5",
      "6",
      "8"
    ],
    correctIndex: 2,
    explanation: "A cube has 6 square faces."
  },
  {
    id: "sa4",
    question: "What is the surface area of a cube with side length 3 cm?",
    options: [
      "18 cm²",
      "27 cm²",
      "36 cm²",
      "54 cm²"
    ],
    correctIndex: 3,
    explanation: "Surface area = 6 × 3² = 6 × 9 = 54 cm²."
  },
  {
    id: "sa5",
    question: "Which net could form a cube?",
    options: [
      "Six squares connected edge to edge",
      "Four rectangles and two triangles",
      "Three rectangles and two circles",
      "One square and four triangles"
    ],
    correctIndex: 0,
    explanation: "A cube is made from six square faces joined together."
  },
  {
    id: "sa6",
    question: "A cuboid has dimensions 4 cm, 3 cm and 2 cm. Which faces have the same area?",
    options: [
      "4 × 3 and 4 × 2",
      "3 × 2 and 4 × 2",
      "4 × 3 and 3 × 2",
      "Each pair of opposite faces"
    ],
    correctIndex: 3,
    explanation: "In a cuboid, opposite faces are always equal in area."
  },
  {
    id: "sa7",
    question: "What is the area of one face of a cube with side 5 cm?",
    options: [
      "10 cm²",
      "20 cm²",
      "25 cm²",
      "125 cm²"
    ],
    correctIndex: 2,
    explanation: "One face is a square: 5 × 5 = 25 cm²."
  },
  {
    id: "sa8",
    question: "What is the surface area of a cuboid with dimensions 2 cm, 4 cm and 6 cm?",
    options: [
      "48 cm²",
      "72 cm²",
      "88 cm²",
      "96 cm²"
    ],
    correctIndex: 2,
    explanation: "Surface area = 2(2×4 + 2×6 + 4×6) = 2(8 + 12 + 24) = 88 cm²."
  },
  {
    id: "sa9",
    question: "Which shape has a curved surface?",
    options: [
      "Cube",
      "Cuboid",
      "Cylinder",
      "Square-based pyramid"
    ],
    correctIndex: 2,
    explanation: "A cylinder has one curved surface and two flat circular faces."
  },
  {
    id: "sa10",
    question: "What is needed to find the curved surface area of a cylinder?",
    options: [
      "Radius and height",
      "Diameter only",
      "Height only",
      "Radius only"
    ],
    correctIndex: 0,
    explanation: "The curved surface area depends on both the radius and height."
  },
  {
    id: "sa11",
    question: "Which formula gives the curved surface area of a cylinder?",
    options: [
      "πr²",
      "2πr",
      "2πrh",
      "πd²"
    ],
    correctIndex: 2,
    explanation: "Curved surface area = circumference × height = 2πr × h."
  },
  {
    id: "sa12",
    question: "A cylinder has radius 7 cm and height 10 cm. What is its curved surface area?",
    options: [
      "70π cm²",
      "140π cm²",
      "490π cm²",
      "700π cm²"
    ],
    correctIndex: 1,
    explanation: "Curved surface area = 2πrh = 2π × 7 × 10 = 140π cm²."
  },
  {
    id: "sa13",
    question: "Which extra areas must be added to find the total surface area of a cylinder?",
    options: [
      "Two rectangles",
      "One square",
      "Two circles",
      "One triangle"
    ],
    correctIndex: 2,
    explanation: "A cylinder has two circular ends that must be included."
  },
  {
    id: "sa14",
    question: "What is the area of a circle with radius 4 cm?",
    options: [
      "8π cm²",
      "12π cm²",
      "16π cm²",
      "32π cm²"
    ],
    correctIndex: 2,
    explanation: "Area = πr² = π × 4² = 16π cm²."
  },
  {
    id: "sa15",
    question: "Which shape has exactly five faces?",
    options: [
      "Cube",
      "Cuboid",
      "Triangular prism",
      "Square-based pyramid"
    ],
    correctIndex: 3,
    explanation: "A square-based pyramid has 4 triangular faces and 1 square base."
  },
  {
    id: "sa16",
    question: "What information is needed to find the surface area of a triangular prism?",
    options: [
      "Area of triangle and length of prism",
      "Radius and height",
      "Side length only",
      "Volume and height"
    ],
    correctIndex: 0,
    explanation: "You need the area of the triangular faces and the rectangular faces."
  },
  {
    id: "sa17",
    question: "Which statement is correct?",
    options: [
      "Surface area uses cubic units",
      "Surface area includes curved and flat faces",
      "Only flat faces count for surface area",
      "Surface area is the same as volume"
    ],
    correctIndex: 1,
    explanation: "Surface area includes all faces, including curved ones."
  },
  {
    id: "sa18",
    question: "A cube has surface area 96 cm². What is the length of one side?",
    options: [
      "2 cm",
      "3 cm",
      "4 cm",
      "6 cm"
    ],
    correctIndex: 2,
    explanation: "Each face = 96 ÷ 6 = 16 cm², so side length = √16 = 4 cm."
  },
  {
    id: "sa19",
    question: "Which shape always has a net made of rectangles only?",
    options: [
      "Cube",
      "Cylinder",
      "Triangular prism",
      "Cuboid"
    ],
    correctIndex: 3,
    explanation: "All faces of a cuboid are rectangles."
  },
  {
    id: "sa20",
    question: "Why is surface area important in real life?",
    options: [
      "To measure weight",
      "To calculate cost of materials like paint or wrapping",
      "To find speed",
      "To measure angles"
    ],
    correctIndex: 1,
    explanation: "Surface area is used to work out materials needed to cover objects."
  },
  {
    id: "sa21",
    question: "A cuboid has surface area 94 cm². Which set of dimensions is possible?",
    options: [
      "1, 1, 23",
      "2, 3, 7",
      "2, 2, 10",
      "3, 3, 4"
    ],
    correctIndex: 0,
    explanation: "Surface area = 2(1×1 + 1×23 + 1×23) = 2(1 + 23 + 23) = 94 cm²."
  },
  {
    id: "sa22",
    question: "What happens to surface area if all dimensions of a cube are doubled?",
    options: [
      "It doubles",
      "It triples",
      "It becomes four times larger",
      "It becomes eight times larger"
    ],
    correctIndex: 2,
    explanation: "Surface area depends on area, so it scales by a factor of 4."
  },
  {
    id: "sa23",
    question: "Which is the correct first step when finding surface area?",
    options: [
      "Add all edge lengths",
      "Identify all faces",
      "Find the volume",
      "Square the dimensions"
    ],
    correctIndex: 1,
    explanation: "You must identify every face before finding their areas."
  },
  {
    id: "sa24",
    question: "A cylinder has diameter 10 cm. What is its radius?",
    options: [
      "2 cm",
      "5 cm",
      "10 cm",
      "20 cm"
    ],
    correctIndex: 1,
    explanation: "Radius is half the diameter, so 10 ÷ 2 = 5 cm."
  },
  {
    id: "sa25",
    question: "Which formula gives the total surface area of a cube with side length a?",
    options: [
      "a³",
      "4a²",
      "5a²",
      "6a²"
    ],
    correctIndex: 3,
    explanation: "A cube has 6 square faces, each with area a²."
  },
  {
    id: "sa26",
    question: "Which shape has one curved surface and one flat face?",
    options: [
      "Cone",
      "Cylinder",
      "Sphere",
      "Cube"
    ],
    correctIndex: 0,
    explanation: "A cone has one curved surface and one circular base."
  },
  {
    id: "sa27",
    question: "Why does a sphere not have a net?",
    options: [
      "It has no faces",
      "It has no edges",
      "It has only a curved surface",
      "It is too large"
    ],
    correctIndex: 2,
    explanation: "A sphere has only a curved surface, so it cannot be laid flat."
  },
  {
    id: "sa28",
    question: "Which measurement is NOT needed to find surface area?",
    options: [
      "Length",
      "Width",
      "Height",
      "Mass"
    ],
    correctIndex: 3,
    explanation: "Mass is not used when calculating surface area."
  },
  {
    id: "sa29",
    question: "A cube has side length 8 cm. What is its surface area?",
    options: [
      "192 cm²",
      "256 cm²",
      "384 cm²",
      "512 cm²"
    ],
    correctIndex: 2,
    explanation: "Surface area = 6 × 8² = 6 × 64 = 384 cm²."
  },
  {
    id: "sa30",
    question: "Which statement about surface area is true?",
    options: [
      "It measures space inside a shape",
      "It is measured in square units",
      "It only applies to cubes",
      "It is always larger than volume"
    ],
    correctIndex: 1,
    explanation: "Surface area is always measured in square units."
  }
]
,
  "circles": [
  {
    id: "circles-1",
    question: "What is the name of the distance from the centre of a circle to its edge?",
    options: ["Diameter", "Radius", "Circumference", "Chord"],
    correctIndex: 1,
    explanation: "The radius is the distance from the centre of a circle to the edge."
  },
  {
    id: "circles-2",
    question: "What is the name of a straight line that goes through the centre of a circle and touches both sides?",
    options: ["Radius", "Chord", "Diameter", "Arc"],
    correctIndex: 2,
    explanation: "The diameter goes through the centre and reaches both sides of the circle."
  },
  {
    id: "circles-3",
    question: "How many radii make one diameter?",
    options: ["1", "2", "3", "4"],
    correctIndex: 1,
    explanation: "A diameter is made of two radii."
  },
  {
    id: "circles-4",
    question: "Which word describes the distance around a circle?",
    options: ["Area", "Radius", "Diameter", "Circumference"],
    correctIndex: 3,
    explanation: "The circumference is the distance all the way around a circle."
  },
  {
    id: "circles-5",
    question: "Which formula is used to find the circumference of a circle?",
    options: ["πr²", "2πr", "πd²", "r²"],
    correctIndex: 1,
    explanation: "The circumference of a circle is calculated using 2πr."
  },
  {
    id: "circles-6",
    question: "Which formula is used to find the area of a circle?",
    options: ["2πr", "πd", "πr²", "2r²"],
    correctIndex: 2,
    explanation: "The area of a circle is found using πr²."
  },
  {
    id: "circles-7",
    question: "What does π (pi) represent in circle calculations?",
    options: [
      "The ratio of radius to diameter",
      "The ratio of circumference to diameter",
      "The ratio of area to radius",
      "The ratio of diameter to radius"
    ],
    correctIndex: 1,
    explanation: "Pi is the ratio of the circumference of a circle to its diameter."
  },
  {
    id: "circles-8",
    question: "Which value is commonly used for π in GCSE calculations?",
    options: ["3", "3.1", "3.14", "3.5"],
    correctIndex: 2,
    explanation: "At GCSE, π is usually taken as 3.14 unless stated otherwise."
  },
  {
    id: "circles-9",
    question: "A circle has a radius of 4 cm. What is its diameter?",
    options: ["4 cm", "6 cm", "8 cm", "16 cm"],
    correctIndex: 2,
    explanation: "The diameter is twice the radius: 2 × 4 = 8 cm."
  },
  {
    id: "circles-10",
    question: "A circle has a diameter of 10 cm. What is its radius?",
    options: ["2 cm", "5 cm", "10 cm", "20 cm"],
    correctIndex: 1,
    explanation: "The radius is half the diameter: 10 ÷ 2 = 5 cm."
  },
  {
    id: "circles-11",
    question: "Which part of a circle is a straight line joining two points on the circumference but not necessarily through the centre?",
    options: ["Radius", "Diameter", "Chord", "Tangent"],
    correctIndex: 2,
    explanation: "A chord joins two points on the circumference."
  },
  {
    id: "circles-12",
    question: "What is a tangent to a circle?",
    options: [
      "A line that cuts through the circle",
      "A line that touches the circle at one point",
      "A line from the centre to the edge",
      "A curved line around the circle"
    ],
    correctIndex: 1,
    explanation: "A tangent touches a circle at exactly one point."
  },
  {
    id: "circles-13",
    question: "What is the angle between a radius and a tangent at the point of contact?",
    options: ["45°", "60°", "90°", "180°"],
    correctIndex: 2,
    explanation: "A tangent is always perpendicular to the radius, making a right angle."
  },
  {
    id: "circles-14",
    question: "Which of these is NOT a part of a circle?",
    options: ["Radius", "Sector", "Polygon", "Chord"],
    correctIndex: 2,
    explanation: "A polygon is not a specific part of a circle."
  },
  {
    id: "circles-15",
    question: "What is a sector of a circle?",
    options: [
      "A straight line through the centre",
      "A region bounded by two radii and an arc",
      "The distance around a circle",
      "A line touching the circle once"
    ],
    correctIndex: 1,
    explanation: "A sector is the area between two radii and the arc they form."
  },
  {
    id: "circles-16",
    question: "What is an arc of a circle?",
    options: [
      "A straight line across the circle",
      "Part of the circumference",
      "The area inside the circle",
      "A line touching the circle"
    ],
    correctIndex: 1,
    explanation: "An arc is a curved part of the circumference."
  },
  {
    id: "circles-17",
    question: "A circle has a radius of 7 cm. Which calculation gives the correct circumference?",
    options: ["2 × 3.14 × 7", "3.14 × 7²", "3.14 × 14²", "7²"],
    correctIndex: 0,
    explanation: "Circumference is found using 2πr."
  },
  {
    id: "circles-18",
    question: "A circle has a radius of 5 cm. Which calculation gives the correct area?",
    options: ["2 × 3.14 × 5", "3.14 × 5²", "3.14 × 10", "5²"],
    correctIndex: 1,
    explanation: "Area is found using πr²."
  },
  {
    id: "circles-19",
    question: "Which unit is used for the area of a circle?",
    options: ["cm", "cm²", "cm³", "degrees"],
    correctIndex: 1,
    explanation: "Area is measured in square units, such as cm²."
  },
  {
    id: "circles-20",
    question: "Which unit is used for the circumference of a circle?",
    options: ["cm²", "cm³", "cm", "degrees"],
    correctIndex: 2,
    explanation: "Circumference is a length, so it is measured in cm."
  },
  {
    id: "circles-21",
    question: "A semicircle is best described as:",
    options: [
      "Half the circumference",
      "Half the area of a circle",
      "A quarter of a circle",
      "A straight line across a circle"
    ],
    correctIndex: 1,
    explanation: "A semicircle is half of a full circle, including half its area."
  },
  {
    id: "circles-22",
    question: "What fraction of a full circle is a quadrant?",
    options: ["1/2", "1/3", "1/4", "1/5"],
    correctIndex: 2,
    explanation: "A quadrant is one quarter of a full circle."
  },
  {
    id: "circles-23",
    question: "Which angle is formed at the centre of a full circle?",
    options: ["90°", "180°", "270°", "360°"],
    correctIndex: 3,
    explanation: "A full turn around a point is 360°."
  },
  {
    id: "circles-24",
    question: "What is the perimeter of a semicircle made from a circle of radius r?",
    options: [
      "πr",
      "2πr",
      "πr + 2r",
      "πr + r"
    ],
    correctIndex: 2,
    explanation: "The perimeter is half the circumference plus the diameter."
  },
  {
    id: "circles-25",
    question: "Which measurement is needed to calculate the area of a circle?",
    options: ["Diameter only", "Radius only", "Circumference only", "Angle only"],
    correctIndex: 1,
    explanation: "The area formula uses the radius."
  },
  {
    id: "circles-26",
    question: "If the radius of a circle doubles, what happens to the area?",
    options: [
      "It doubles",
      "It triples",
      "It quadruples",
      "It stays the same"
    ],
    correctIndex: 2,
    explanation: "Area depends on r², so doubling the radius makes the area four times larger."
  },
  {
    id: "circles-27",
    question: "If the diameter of a circle doubles, what happens to the circumference?",
    options: [
      "It doubles",
      "It triples",
      "It quadruples",
      "It stays the same"
    ],
    correctIndex: 0,
    explanation: "Circumference is directly proportional to the diameter."
  },
  {
    id: "circles-28",
    question: "Which shape is formed by joining the centre of a circle to two points on the circumference?",
    options: ["Triangle", "Sector", "Segment", "Chord"],
    correctIndex: 1,
    explanation: "A sector is formed by two radii and the arc between them."
  },
  {
    id: "circles-29",
    question: "What is a segment of a circle?",
    options: [
      "The area between a chord and an arc",
      "The area between two radii",
      "Half of a circle",
      "The distance around a circle"
    ],
    correctIndex: 0,
    explanation: "A segment is the region between a chord and the arc it cuts off."
  },
  {
    id: "circles-30",
    question: "Which statement about tangents is correct?",
    options: [
      "A tangent crosses the circle twice",
      "A tangent touches the circle at one point",
      "A tangent always passes through the centre",
      "A tangent is curved"
    ],
    correctIndex: 1,
    explanation: "A tangent touches a circle at exactly one point."
  }
]
,
  "pythagoras": [
  {
    id: "py1",
    question: "Which formula is used in Pythagoras’ theorem?",
    options: ["a² + b² = c²", "a + b = c", "2a + 2b = c", "a² − b² = c²"],
    correctIndex: 0,
    explanation: "In a right-angled triangle, the square of the hypotenuse equals the sum of the squares of the other two sides."
  },
  {
    id: "py2",
    question: "Pythagoras’ theorem can only be used in which type of triangle?",
    options: ["Isosceles", "Equilateral", "Right-angled", "Scalene"],
    correctIndex: 2,
    explanation: "The theorem only works for right-angled triangles."
  },
  {
    id: "py3",
    question: "In a right-angled triangle, which side is the hypotenuse?",
    options: [
      "The shortest side",
      "The side opposite the right angle",
      "The side next to the right angle",
      "The longest vertical side"
    ],
    correctIndex: 1,
    explanation: "The hypotenuse is always opposite the right angle."
  },
  {
    id: "py4",
    question: "A right-angled triangle has legs of 3 cm and 4 cm. What is the hypotenuse?",
    options: ["5 cm", "6 cm", "7 cm", "25 cm"],
    correctIndex: 0,
    explanation: "3² + 4² = 9 + 16 = 25, and √25 = 5."
  },
  {
    id: "py5",
    question: "A right-angled triangle has sides of 5 cm and 12 cm. What is the hypotenuse?",
    options: ["13 cm", "17 cm", "144 cm", "7 cm"],
    correctIndex: 0,
    explanation: "5² + 12² = 25 + 144 = 169, and √169 = 13."
  },
  {
    id: "py6",
    question: "The hypotenuse of a right-angled triangle is 10 cm and one side is 6 cm. What is the other side?",
    options: ["4 cm", "8 cm", "√136 cm", "16 cm"],
    correctIndex: 1,
    explanation: "10² − 6² = 100 − 36 = 64, and √64 = 8."
  },
  {
    id: "py7",
    question: "Which calculation correctly finds the hypotenuse when the other sides are a and b?",
    options: ["√(a² + b²)", "a² + b²", "√(a + b)", "a + b"],
    correctIndex: 0,
    explanation: "The hypotenuse is found by taking the square root of a² + b²."
  },
  {
    id: "py8",
    question: "A right-angled triangle has a hypotenuse of 13 cm and one side of 5 cm. What is the other side?",
    options: ["8 cm", "12 cm", "18 cm", "√194 cm"],
    correctIndex: 1,
    explanation: "13² − 5² = 169 − 25 = 144, and √144 = 12."
  },
  {
    id: "py9",
    question: "Which set of lengths forms a right-angled triangle?",
    options: ["6, 8, 10", "5, 6, 7", "7, 9, 12", "8, 10, 12"],
    correctIndex: 0,
    explanation: "6² + 8² = 36 + 64 = 100, which equals 10²."
  },
  {
    id: "py10",
    question: "Why does 9, 10, 12 not form a right-angled triangle?",
    options: [
      "The sides are too short",
      "The numbers are not integers",
      "a² + b² does not equal c²",
      "There is no hypotenuse"
    ],
    correctIndex: 2,
    explanation: "9² + 10² = 181, which does not equal 12² = 144."
  },
  {
    id: "py11",
    question: "A ladder reaches 8 m up a wall and is 10 m long. How far is the bottom from the wall?",
    options: ["6 m", "18 m", "2 m", "√164 m"],
    correctIndex: 0,
    explanation: "10² − 8² = 100 − 64 = 36, and √36 = 6."
  },
  {
    id: "py12",
    question: "A square has side length 5 cm. What is the length of its diagonal?",
    options: ["5√2 cm", "10 cm", "25 cm", "√10 cm"],
    correctIndex: 0,
    explanation: "The diagonal forms a right-angled triangle: √(5² + 5²) = √50 = 5√2."
  },
  {
    id: "py13",
    question: "Which value of x satisfies x² + 9² = 15²?",
    options: ["12", "6", "18", "9"],
    correctIndex: 0,
    explanation: "15² − 9² = 225 − 81 = 144, so x = 12."
  },
  {
    id: "py14",
    question: "What is the length of the hypotenuse when the other sides are 7 cm and 24 cm?",
    options: ["25 cm", "31 cm", "49 cm", "17 cm"],
    correctIndex: 0,
    explanation: "7² + 24² = 49 + 576 = 625, and √625 = 25."
  },
  {
    id: "py15",
    question: "Which triangle side must be the longest?",
    options: ["The base", "The height", "The hypotenuse", "Any side"],
    correctIndex: 2,
    explanation: "The hypotenuse is always the longest side in a right-angled triangle."
  },
  {
    id: "py16",
    question: "A right-angled triangle has sides 9 cm and 12 cm. What is the hypotenuse?",
    options: ["15 cm", "21 cm", "108 cm", "√225 cm"],
    correctIndex: 0,
    explanation: "9² + 12² = 81 + 144 = 225, and √225 = 15."
  },
  {
    id: "py17",
    question: "Which step comes first when using Pythagoras’ theorem?",
    options: [
      "Take the square root",
      "Square the sides",
      "Add the lengths",
      "Divide the sides"
    ],
    correctIndex: 1,
    explanation: "You must square the relevant sides before adding or subtracting."
  },
  {
    id: "py18",
    question: "The hypotenuse is 17 cm and one side is 8 cm. What is the other side?",
    options: ["15 cm", "9 cm", "√225 cm", "25 cm"],
    correctIndex: 0,
    explanation: "17² − 8² = 289 − 64 = 225, and √225 = 15."
  },
  {
    id: "py19",
    question: "Which situation could Pythagoras’ theorem be used for?",
    options: [
      "Finding the area of a circle",
      "Finding a missing side in a right-angled triangle",
      "Finding angles in any triangle",
      "Finding the perimeter of a square"
    ],
    correctIndex: 1,
    explanation: "Pythagoras’ theorem is used to find unknown side lengths in right-angled triangles."
  },
  {
    id: "py20",
    question: "A right-angled triangle has sides of 11 cm and 60 cm. What is the hypotenuse?",
    options: ["61 cm", "49 cm", "71 cm", "√121 cm"],
    correctIndex: 0,
    explanation: "11² + 60² = 121 + 3600 = 3721, and √3721 = 61."
  },
  {
    id: "py21",
    question: "Which equation correctly finds a shorter side when the hypotenuse is c?",
    options: ["√(c² − a²)", "√(a² + b²)", "c² − a²", "a + b"],
    correctIndex: 0,
    explanation: "To find a shorter side, subtract and then square root."
  },
  {
    id: "py22",
    question: "A triangle has sides 8 cm, 15 cm and 17 cm. Is it right-angled?",
    options: ["Yes", "No", "Only sometimes", "Not enough information"],
    correctIndex: 0,
    explanation: "8² + 15² = 64 + 225 = 289, which equals 17²."
  },
  {
    id: "py23",
    question: "What is the distance between points A and B if the horizontal distance is 9 m and the vertical distance is 12 m?",
    options: ["15 m", "21 m", "3 m", "√225 m"],
    correctIndex: 0,
    explanation: "9² + 12² = 225, and √225 = 15."
  },
  {
    id: "py24",
    question: "Which value is closest to √50?",
    options: ["7.1", "5.5", "6.2", "8.0"],
    correctIndex: 0,
    explanation: "√49 = 7, so √50 is just above 7."
  },
  {
    id: "py25",
    question: "Why must the hypotenuse be identified first?",
    options: [
      "It is always vertical",
      "It is used in the formula",
      "It is always given",
      "It must be squared last"
    ],
    correctIndex: 1,
    explanation: "You need to know which side is the hypotenuse to use the formula correctly."
  },
  {
    id: "py26",
    question: "A right-angled triangle has one side of 20 cm and a hypotenuse of 25 cm. What is the other side?",
    options: ["15 cm", "5 cm", "30 cm", "√225 cm"],
    correctIndex: 0,
    explanation: "25² − 20² = 625 − 400 = 225, and √225 = 15."
  },
  {
    id: "py27",
    question: "Which triangle cannot use Pythagoras’ theorem?",
    options: ["Right-angled", "Scalene", "Isosceles right-angled", "Any non-right-angled"],
    correctIndex: 3,
    explanation: "The theorem only works with right-angled triangles."
  },
  {
    id: "py28",
    question: "What is the diagonal length of a rectangle measuring 9 cm by 12 cm?",
    options: ["15 cm", "21 cm", "√225 cm", "18 cm"],
    correctIndex: 0,
    explanation: "9² + 12² = 225, and √225 = 15."
  },
  {
    id: "py29",
    question: "Which step should be done last when solving a Pythagoras problem?",
    options: [
      "Identify the hypotenuse",
      "Square the sides",
      "Add or subtract the squares",
      "Take the square root"
    ],
    correctIndex: 3,
    explanation: "The square root is taken at the end to find the final length."
  },
  {
    id: "py30",
    question: "A right-angled triangle has sides of x cm, 16 cm and 20 cm. What is x?",
    options: ["12", "8", "4", "36"],
    correctIndex: 0,
    explanation: "20² − 16² = 400 − 256 = 144, and √144 = 12."
  }
]
,
  "trigonometry": [
  {
    id: "trig-1",
    question: "In a right-angled triangle, which side is the hypotenuse?",
    options: [
      "The shortest side",
      "The side opposite the right angle",
      "The side next to the right angle",
      "The vertical side only"
    ],
    correctIndex: 1,
    explanation: "The hypotenuse is always opposite the right angle."
  },
  {
    id: "trig-2",
    question: "Which trigonometric ratio is opposite ÷ hypotenuse?",
    options: [
      "Sine",
      "Cosine",
      "Tangent",
      "Secant"
    ],
    correctIndex: 0,
    explanation: "Sine is defined as opposite divided by hypotenuse."
  },
  {
    id: "trig-3",
    question: "Which trigonometric ratio is adjacent ÷ hypotenuse?",
    options: [
      "Sine",
      "Cosine",
      "Tangent",
      "Cotangent"
    ],
    correctIndex: 1,
    explanation: "Cosine is adjacent divided by hypotenuse."
  },
  {
    id: "trig-4",
    question: "Which trigonometric ratio is opposite ÷ adjacent?",
    options: [
      "Sine",
      "Cosine",
      "Tangent",
      "Cosine squared"
    ],
    correctIndex: 2,
    explanation: "Tangent is opposite divided by adjacent."
  },
  {
    id: "trig-5",
    question: "Which mnemonic helps remember trigonometric ratios?",
    options: [
      "BIDMAS",
      "SOH CAH TOA",
      "HCF LCM",
      "FOIL"
    ],
    correctIndex: 1,
    explanation: "SOH CAH TOA links each ratio to the correct sides."
  },
  {
    id: "trig-6",
    question: "What is sin 30°?",
    options: [
      "0.25",
      "0.5",
      "√3",
      "1"
    ],
    correctIndex: 1,
    explanation: "sin 30° = 0.5."
  },
  {
    id: "trig-7",
    question: "What is cos 60°?",
    options: [
      "0",
      "0.5",
      "√3 ÷ 2",
      "1"
    ],
    correctIndex: 1,
    explanation: "cos 60° = 0.5."
  },
  {
    id: "trig-8",
    question: "What is tan 45°?",
    options: [
      "0",
      "0.5",
      "1",
      "√3"
    ],
    correctIndex: 2,
    explanation: "tan 45° = 1."
  },
  {
    id: "trig-9",
    question: "Which ratio would you use to find an angle when opposite and hypotenuse are known?",
    options: [
      "Cosine",
      "Sine",
      "Tangent",
      "Pythagoras"
    ],
    correctIndex: 1,
    explanation: "Sine uses the opposite and hypotenuse."
  },
  {
    id: "trig-10",
    question: "Which ratio would you use to find a side when adjacent and angle are known?",
    options: [
      "Sine",
      "Cosine",
      "Tangent",
      "Pythagoras"
    ],
    correctIndex: 1,
    explanation: "Cosine links adjacent side and hypotenuse."
  },
  {
    id: "trig-11",
    question: "Which ratio would you use if you know the opposite side and the angle?",
    options: [
      "Cosine",
      "Tangent",
      "Sine",
      "None"
    ],
    correctIndex: 2,
    explanation: "Sine links opposite side and hypotenuse."
  },
  {
    id: "trig-12",
    question: "A triangle has opposite = 5 cm and hypotenuse = 10 cm. What is sin θ?",
    options: [
      "0.25",
      "0.5",
      "2",
      "5"
    ],
    correctIndex: 1,
    explanation: "sin θ = 5 ÷ 10 = 0.5."
  },
  {
    id: "trig-13",
    question: "A triangle has adjacent = 6 cm and hypotenuse = 10 cm. What is cos θ?",
    options: [
      "0.4",
      "0.5",
      "0.6",
      "1.6"
    ],
    correctIndex: 2,
    explanation: "cos θ = 6 ÷ 10 = 0.6."
  },
  {
    id: "trig-14",
    question: "A triangle has opposite = 3 cm and adjacent = 4 cm. What is tan θ?",
    options: [
      "0.5",
      "0.75",
      "1.25",
      "4 ÷ 3"
    ],
    correctIndex: 1,
    explanation: "tan θ = 3 ÷ 4 = 0.75."
  },
  {
    id: "trig-15",
    question: "Which angles can GCSE trigonometry be used for?",
    options: [
      "Any angle",
      "Only obtuse angles",
      "Only right-angled triangles",
      "Only acute angles in right-angled triangles"
    ],
    correctIndex: 3,
    explanation: "GCSE trigonometry is used in right-angled triangles with acute angles."
  },
  {
    id: "trig-16",
    question: "Why cannot trigonometry be used in non-right-angled triangles at GCSE?",
    options: [
      "The formulas do not exist",
      "Angles would be inaccurate",
      "Ratios are only defined for right angles",
      "Calculators cannot solve them"
    ],
    correctIndex: 2,
    explanation: "SOH CAH TOA ratios apply only to right-angled triangles."
  },
  {
    id: "trig-17",
    question: "Which button on a calculator is used to find an angle from a ratio?",
    options: [
      "sin",
      "cos",
      "tan",
      "sin⁻¹ / cos⁻¹ / tan⁻¹"
    ],
    correctIndex: 3,
    explanation: "Inverse trig buttons are used to find angles."
  },
  {
    id: "trig-18",
    question: "If sin θ = 0.5, what is θ (to the nearest degree)?",
    options: [
      "30°",
      "45°",
      "60°",
      "90°"
    ],
    correctIndex: 0,
    explanation: "sin⁻¹(0.5) = 30°."
  },
  {
    id: "trig-19",
    question: "If cos θ = 0.6, what is θ (to the nearest degree)?",
    options: [
      "37°",
      "45°",
      "53°",
      "60°"
    ],
    correctIndex: 2,
    explanation: "cos⁻¹(0.6) ≈ 53°."
  },
  {
    id: "trig-20",
    question: "If tan θ = 1, what is θ?",
    options: [
      "30°",
      "45°",
      "60°",
      "90°"
    ],
    correctIndex: 1,
    explanation: "tan 45° = 1."
  },
  {
    id: "trig-21",
    question: "A ladder leans against a wall making an angle of 60° with the ground. Which side is the ladder?",
    options: [
      "Opposite",
      "Adjacent",
      "Hypotenuse",
      "Vertical"
    ],
    correctIndex: 2,
    explanation: "The ladder is opposite the right angle, so it is the hypotenuse."
  },
  {
    id: "trig-22",
    question: "Which ratio would you use to find the height of a wall if you know the ladder length and angle?",
    options: [
      "Sine",
      "Cosine",
      "Tangent",
      "Pythagoras"
    ],
    correctIndex: 0,
    explanation: "Sine uses opposite (height) and hypotenuse (ladder)."
  },
  {
    id: "trig-23",
    question: "Which ratio would you use to find the distance along the ground if angle and ladder length are known?",
    options: [
      "Sine",
      "Cosine",
      "Tangent",
      "Inverse sine"
    ],
    correctIndex: 1,
    explanation: "Cosine links adjacent side and hypotenuse."
  },
  {
    id: "trig-24",
    question: "Which ratio uses only the opposite and adjacent sides?",
    options: [
      "Sine",
      "Cosine",
      "Tangent",
      "Pythagoras"
    ],
    correctIndex: 2,
    explanation: "Tangent is opposite divided by adjacent."
  },
  {
    id: "trig-25",
    question: "What is tan 30° to 2 decimal places?",
    options: [
      "0.50",
      "0.58",
      "0.73",
      "1.00"
    ],
    correctIndex: 1,
    explanation: "tan 30° ≈ 0.577, which rounds to 0.58."
  },
  {
    id: "trig-26",
    question: "What is cos 45° to 2 decimal places?",
    options: [
      "0.50",
      "0.71",
      "0.87",
      "1.00"
    ],
    correctIndex: 1,
    explanation: "cos 45° ≈ 0.707, which rounds to 0.71."
  },
  {
    id: "trig-27",
    question: "Which trigonometric ratio is always less than or equal to 1?",
    options: [
      "Sine",
      "Cosine",
      "Tangent",
      "Sine and cosine"
    ],
    correctIndex: 3,
    explanation: "Sine and cosine values are always between −1 and 1."
  },
  {
    id: "trig-28",
    question: "Which ratio can be greater than 1?",
    options: [
      "Sine",
      "Cosine",
      "Tangent",
      "Sine and cosine"
    ],
    correctIndex: 2,
    explanation: "Tangent can be greater than 1."
  },
  {
    id: "trig-29",
    question: "Why must the calculator be in degrees for GCSE trigonometry?",
    options: [
      "Radians are not allowed",
      "GCSE angles are given in degrees",
      "Radians give wrong answers",
      "Degrees are more accurate"
    ],
    correctIndex: 1,
    explanation: "GCSE trigonometry questions use degrees."
  },
  {
    id: "trig-30",
    question: "Which step should be done first when solving a trigonometry problem?",
    options: [
      "Use Pythagoras",
      "Choose a trig ratio",
      "Identify the hypotenuse",
      "Find the angle"
    ],
    correctIndex: 2,
    explanation: "You must identify the hypotenuse before choosing the correct ratio."
  }
]
,
  "exact-trig-values-higher": [
  {
    id: "tv1",
    question: "What is the exact value of sin 0°?",
    options: ["0", "1", "1/2", "√3/2"],
    correctIndex: 0,
    explanation: "The sine of 0° is 0."
  },
  {
    id: "tv2",
    question: "What is the exact value of cos 0°?",
    options: ["0", "1", "1/2", "√3/2"],
    correctIndex: 1,
    explanation: "The cosine of 0° is 1."
  },
  {
    id: "tv3",
    question: "What is the exact value of sin 30°?",
    options: ["1/2", "√2/2", "√3/2", "1"],
    correctIndex: 0,
    explanation: "sin 30° = 1/2."
  },
  {
    id: "tv4",
    question: "What is the exact value of cos 60°?",
    options: ["1", "1/2", "√2/2", "√3/2"],
    correctIndex: 1,
    explanation: "cos 60° = 1/2."
  },
  {
    id: "tv5",
    question: "What is the exact value of sin 45°?",
    options: ["1/2", "√3/2", "√2/2", "1"],
    correctIndex: 2,
    explanation: "sin 45° = √2/2."
  },
  {
    id: "tv6",
    question: "What is the exact value of cos 45°?",
    options: ["√3/2", "1/2", "√2/2", "1"],
    correctIndex: 2,
    explanation: "cos 45° = √2/2."
  },
  {
    id: "tv7",
    question: "What is the exact value of sin 60°?",
    options: ["1/2", "√2/2", "√3/2", "1"],
    correctIndex: 2,
    explanation: "sin 60° = √3/2."
  },
  {
    id: "tv8",
    question: "What is the exact value of cos 30°?",
    options: ["1/2", "√2/2", "√3/2", "1"],
    correctIndex: 2,
    explanation: "cos 30° = √3/2."
  },
  {
    id: "tv9",
    question: "What is the exact value of tan 45°?",
    options: ["0", "1/2", "1", "√3"],
    correctIndex: 2,
    explanation: "tan 45° = 1."
  },
  {
    id: "tv10",
    question: "What is the exact value of tan 30°?",
    options: ["1/√3", "√3", "1", "√2"],
    correctIndex: 0,
    explanation: "tan 30° = 1/√3."
  },
  {
    id: "tv11",
    question: "What is the exact value of tan 60°?",
    options: ["1/√3", "√2", "√3", "2"],
    correctIndex: 2,
    explanation: "tan 60° = √3."
  },
  {
    id: "tv12",
    question: "What is the exact value of sin 90°?",
    options: ["0", "1/2", "√2/2", "1"],
    correctIndex: 3,
    explanation: "sin 90° = 1."
  },
  {
    id: "tv13",
    question: "What is the exact value of cos 90°?",
    options: ["0", "1", "1/2", "√2/2"],
    correctIndex: 0,
    explanation: "cos 90° = 0."
  },
  {
    id: "tv14",
    question: "Which exact value equals √2/2?",
    options: ["sin 30°", "cos 45°", "sin 60°", "cos 30°"],
    correctIndex: 1,
    explanation: "cos 45° = √2/2."
  },
  {
    id: "tv15",
    question: "Which exact value equals √3/2?",
    options: ["sin 30°", "cos 45°", "sin 60°", "tan 60°"],
    correctIndex: 2,
    explanation: "sin 60° = √3/2."
  },
  {
    id: "tv16",
    question: "What is the exact value of sin 180°?",
    options: ["-1", "0", "1", "√3/2"],
    correctIndex: 1,
    explanation: "The sine of 180° is 0."
  },
  {
    id: "tv17",
    question: "What is the exact value of cos 180°?",
    options: ["-1", "0", "1/2", "1"],
    correctIndex: 0,
    explanation: "The cosine of 180° is -1."
  },
  {
    id: "tv18",
    question: "What is the exact value of sin 270°?",
    options: ["0", "1", "-1", "√2/2"],
    correctIndex: 2,
    explanation: "The sine of 270° is -1."
  },
  {
    id: "tv19",
    question: "What is the exact value of cos 270°?",
    options: ["0", "-1", "1", "√3/2"],
    correctIndex: 0,
    explanation: "The cosine of 270° is 0."
  },
  {
    id: "tv20",
    question: "What is the exact value of tan 0°?",
    options: ["0", "1", "undefined", "-1"],
    correctIndex: 0,
    explanation: "tan 0° = 0."
  },
  {
    id: "tv21",
    question: "Which exact value is negative?",
    options: ["sin 30°", "cos 60°", "cos 180°", "sin 90°"],
    correctIndex: 2,
    explanation: "cos 180° = -1, which is negative."
  },
  {
    id: "tv22",
    question: "What is the exact value of sin 225°?",
    options: ["-√2/2", "√2/2", "-1/2", "-√3/2"],
    correctIndex: 0,
    explanation: "225° is in the third quadrant where sine is negative, with reference angle 45°."
  },
  {
    id: "tv23",
    question: "What is the exact value of cos 225°?",
    options: ["√2/2", "-√2/2", "-1/2", "1/2"],
    correctIndex: 1,
    explanation: "225° is in the third quadrant where cosine is negative, with reference angle 45°."
  },
  {
    id: "tv24",
    question: "What is the exact value of tan 225°?",
    options: ["1", "-1", "√3", "-√3"],
    correctIndex: 0,
    explanation: "tan 225° = tan 45° = 1."
  },
  {
    id: "tv25",
    question: "What is the exact value of sin 300°?",
    options: ["1/2", "-1/2", "√3/2", "-√3/2"],
    correctIndex: 1,
    explanation: "300° is in the fourth quadrant where sine is negative, with reference angle 60°."
  },
  {
    id: "tv26",
    question: "What is the exact value of cos 300°?",
    options: ["1/2", "-1/2", "√3/2", "-√3/2"],
    correctIndex: 2,
    explanation: "300° is in the fourth quadrant where cosine is positive, with reference angle 60°."
  },
  {
    id: "tv27",
    question: "What is the exact value of tan 300°?",
    options: ["-√3", "-1/√3", "1/√3", "√3"],
    correctIndex: 1,
    explanation: "tan 300° is negative with reference angle 60°, so the value is -1/√3."
  },
  {
    id: "tv28",
    question: "Which angle has an exact sine value of √3/2?",
    options: ["30°", "45°", "60°", "90°"],
    correctIndex: 2,
    explanation: "sin 60° = √3/2."
  },
  {
    id: "tv29",
    question: "Which angle has an exact cosine value of 1/2?",
    options: ["30°", "45°", "60°", "90°"],
    correctIndex: 2,
    explanation: "cos 60° = 1/2."
  },
  {
    id: "tv30",
    question: "Which statement about exact trigonometric values is correct?",
    options: [
      "They are decimal approximations",
      "They use square roots and fractions",
      "They only apply to right-angled triangles",
      "They are only used at Foundation level"
    ],
    correctIndex: 1,
    explanation: "Exact values are written using fractions and surds, not decimals."
  }
]
,
  "similarity": [
  {
    id: "similarity-1",
    question: "What does it mean if two shapes are similar?",
    options: [
      "They are the same size and shape",
      "They have equal areas",
      "They have the same shape but different sizes",
      "They have equal perimeters"
    ],
    correctIndex: 2,
    explanation: "Similar shapes have the same shape but can be different sizes."
  },
  {
    id: "similarity-2",
    question: "Which of these must be true for two shapes to be similar?",
    options: [
      "Corresponding angles are equal",
      "Corresponding sides are equal",
      "Areas are equal",
      "Perimeters are equal"
    ],
    correctIndex: 0,
    explanation: "In similar shapes, all corresponding angles are equal."
  },
  {
    id: "similarity-3",
    question: "If two triangles are similar, what can you say about their angles?",
    options: [
      "All angles are different",
      "Only one angle is the same",
      "Corresponding angles are equal",
      "Angles add to 360°"
    ],
    correctIndex: 2,
    explanation: "Similar triangles have equal corresponding angles."
  },
  {
    id: "similarity-4",
    question: "If two shapes are similar, what is true about the ratios of corresponding sides?",
    options: [
      "They are all different",
      "They are all equal",
      "They add to 1",
      "They are all 1:1"
    ],
    correctIndex: 1,
    explanation: "The ratios of corresponding sides in similar shapes are equal."
  },
  {
    id: "similarity-5",
    question: "Two rectangles are similar. One has sides 4 cm and 6 cm. Which could be the sides of the other?",
    options: ["6 cm and 8 cm", "8 cm and 12 cm", "5 cm and 7 cm", "10 cm and 12 cm"],
    correctIndex: 1,
    explanation: "The scale factor is 2, so 4 × 2 = 8 and 6 × 2 = 12."
  },
  {
    id: "similarity-6",
    question: "What is the scale factor from a shape to an enlargement?",
    options: [
      "The difference between side lengths",
      "The ratio of corresponding side lengths",
      "The sum of all side lengths",
      "The ratio of areas"
    ],
    correctIndex: 1,
    explanation: "The scale factor compares corresponding side lengths."
  },
  {
    id: "similarity-7",
    question: "A triangle is enlarged by a scale factor of 3. What happens to its side lengths?",
    options: [
      "They double",
      "They triple",
      "They stay the same",
      "They increase by 3 cm"
    ],
    correctIndex: 1,
    explanation: "All side lengths are multiplied by the scale factor."
  },
  {
    id: "similarity-8",
    question: "A shape is reduced by a scale factor of 0.5. What does this mean?",
    options: [
      "All sides double",
      "All sides are halved",
      "The area halves",
      "The perimeter stays the same"
    ],
    correctIndex: 1,
    explanation: "A scale factor of 0.5 halves all corresponding lengths."
  },
  {
    id: "similarity-9",
    question: "Which scale factor would produce a smaller similar shape?",
    options: ["2", "1", "0.75", "3"],
    correctIndex: 2,
    explanation: "A scale factor less than 1 produces a reduction."
  },
  {
    id: "similarity-10",
    question: "Two similar shapes have a scale factor of 4. How does the perimeter change?",
    options: [
      "It stays the same",
      "It doubles",
      "It quadruples",
      "It increases by 4 units"
    ],
    correctIndex: 2,
    explanation: "Perimeter changes in the same ratio as side lengths."
  },
  {
    id: "similarity-11",
    question: "Two similar shapes have a scale factor of 3. How does the area change?",
    options: [
      "It triples",
      "It increases by 6",
      "It increases by 9 times",
      "It stays the same"
    ],
    correctIndex: 2,
    explanation: "Area scales by the square of the scale factor: 3² = 9."
  },
  {
    id: "similarity-12",
    question: "If the scale factor is k, how does the area scale?",
    options: [
      "k",
      "2k",
      "k²",
      "k³"
    ],
    correctIndex: 2,
    explanation: "Area is proportional to the square of the scale factor."
  },
  {
    id: "similarity-13",
    question: "Two similar triangles have areas in the ratio 4 : 9. What is the ratio of their side lengths?",
    options: ["2 : 3", "4 : 9", "16 : 81", "3 : 2"],
    correctIndex: 0,
    explanation: "The side length ratio is the square root of the area ratio."
  },
  {
    id: "similarity-14",
    question: "Two shapes are similar with a scale factor of 5 from A to B. Which statement is correct?",
    options: [
      "B is smaller than A",
      "A is five times larger than B",
      "B is five times larger than A",
      "The areas are the same"
    ],
    correctIndex: 2,
    explanation: "A scale factor of 5 means B is enlarged compared to A."
  },
  {
    id: "similarity-15",
    question: "Which of these shapes can always be similar?",
    options: ["Rectangles", "Squares", "Kites", "Trapezia"],
    correctIndex: 1,
    explanation: "All squares are similar because all angles are 90° and sides are proportional."
  },
  {
    id: "similarity-16",
    question: "Which pair of shapes are always similar?",
    options: [
      "Any two rectangles",
      "Any two equilateral triangles",
      "Any two parallelograms",
      "Any two circles"
    ],
    correctIndex: 3,
    explanation: "All circles are similar because they are defined by radius only."
  },
  {
    id: "similarity-17",
    question: "Two triangles are similar. One has sides 3 cm, 4 cm, and 5 cm. Which could be the sides of the other?",
    options: [
      "6 cm, 8 cm, 10 cm",
      "5 cm, 6 cm, 7 cm",
      "3 cm, 5 cm, 7 cm",
      "4 cm, 6 cm, 8 cm"
    ],
    correctIndex: 0,
    explanation: "All sides are multiplied by the same scale factor of 2."
  },
  {
    id: "similarity-18",
    question: "What information is enough to prove two triangles are similar?",
    options: [
      "All three sides equal",
      "Two equal angles",
      "One equal side",
      "Equal perimeters"
    ],
    correctIndex: 1,
    explanation: "If two angles are equal, the third must also be equal."
  },
  {
    id: "similarity-19",
    question: "If two shapes are similar, what happens to their angles after enlargement?",
    options: [
      "They change",
      "They double",
      "They stay the same",
      "They add to 360°"
    ],
    correctIndex: 2,
    explanation: "Angles are unchanged in similar shapes."
  },
  {
    id: "similarity-20",
    question: "A shape has a perimeter of 20 cm. It is enlarged by a scale factor of 1.5. What is the new perimeter?",
    options: ["30 cm", "25 cm", "35 cm", "15 cm"],
    correctIndex: 0,
    explanation: "Perimeter scales by the scale factor: 20 × 1.5 = 30."
  },
  {
    id: "similarity-21",
    question: "A shape has an area of 10 cm². It is enlarged by a scale factor of 2. What is the new area?",
    options: ["20 cm²", "30 cm²", "40 cm²", "100 cm²"],
    correctIndex: 2,
    explanation: "Area scales by the square of the scale factor: 2² = 4."
  },
  {
    id: "similarity-22",
    question: "Two similar shapes have side lengths in the ratio 3 : 5. What is the ratio of their areas?",
    options: ["3 : 5", "6 : 10", "9 : 25", "15 : 25"],
    correctIndex: 2,
    explanation: "Area ratios are found by squaring the side ratio."
  },
  {
    id: "similarity-23",
    question: "Which transformation produces a similar shape?",
    options: ["Reflection", "Rotation", "Translation", "Enlargement"],
    correctIndex: 3,
    explanation: "Only enlargement changes size while keeping shape the same."
  },
  {
    id: "similarity-24",
    question: "A shape is enlarged by a scale factor of 1. What happens?",
    options: [
      "It gets bigger",
      "It gets smaller",
      "It stays the same size",
      "It flips"
    ],
    correctIndex: 2,
    explanation: "A scale factor of 1 leaves the shape unchanged."
  },
  {
    id: "similarity-25",
    question: "Which ratio is used to compare corresponding sides of similar shapes?",
    options: ["Area ratio", "Angle ratio", "Scale factor", "Perimeter difference"],
    correctIndex: 2,
    explanation: "The scale factor compares corresponding side lengths."
  },
  {
    id: "similarity-26",
    question: "Two similar shapes have perimeters in the ratio 4 : 7. What is the scale factor?",
    options: ["4 : 7", "7 : 4", "16 : 49", "2 : 3.5"],
    correctIndex: 0,
    explanation: "Perimeter ratios match the scale factor for similar shapes."
  },
  {
    id: "similarity-27",
    question: "A triangle is reduced by a scale factor of 0.25. What happens to its area?",
    options: [
      "It becomes one quarter",
      "It becomes one sixteenth",
      "It halves",
      "It stays the same"
    ],
    correctIndex: 1,
    explanation: "Area scales by the square of 0.25, which is 0.0625 (1/16)."
  },
  {
    id: "similarity-28",
    question: "Which statement about similar shapes is false?",
    options: [
      "Angles are equal",
      "Side lengths are proportional",
      "Areas are proportional to the scale factor",
      "Perimeters are proportional to the scale factor"
    ],
    correctIndex: 2,
    explanation: "Areas are proportional to the square of the scale factor."
  },
  {
    id: "similarity-29",
    question: "Two shapes are similar. The larger has side length 12 cm, the smaller has side length 4 cm. What is the scale factor?",
    options: ["3", "4", "8", "16"],
    correctIndex: 0,
    explanation: "Scale factor = 12 ÷ 4 = 3."
  },
  {
    id: "similarity-30",
    question: "Why are all circles similar?",
    options: [
      "They all have the same area",
      "They all have equal radii",
      "They differ only by scale factor",
      "They all have circumference 360°"
    ],
    correctIndex: 2,
    explanation: "Any circle can be enlarged or reduced to match another using a scale factor."
  }
]
,
  "constructions-loci": [
  {
    id: "cl1",
    question: "What tool is essential for constructing perpendicular bisectors?",
    options: ["Protractor", "Compass", "Ruler only", "Calculator"],
    correctIndex: 1,
    explanation: "A compass is needed to draw equal arcs when constructing bisectors."
  },
  {
    id: "cl2",
    question: "What is a locus?",
    options: [
      "A fixed point",
      "A construction method",
      "A set of points that satisfy a rule",
      "A straight line only"
    ],
    correctIndex: 2,
    explanation: "A locus is all the points that follow a specific condition."
  },
  {
    id: "cl3",
    question: "Which construction finds points equidistant from two points?",
    options: [
      "Angle bisector",
      "Perpendicular bisector",
      "Parallel line",
      "Circle construction"
    ],
    correctIndex: 1,
    explanation: "The perpendicular bisector shows points the same distance from both points."
  },
  {
    id: "cl4",
    question: "What does an angle bisector do?",
    options: [
      "Divides an angle into two equal angles",
      "Creates a right angle",
      "Finds the midpoint of a line",
      "Draws a parallel line"
    ],
    correctIndex: 0,
    explanation: "An angle bisector splits an angle into two equal parts."
  },
  {
    id: "cl5",
    question: "Which construction is used to draw a line at 90° to another line?",
    options: [
      "Angle bisector",
      "Parallel line",
      "Perpendicular line",
      "Circle arc"
    ],
    correctIndex: 2,
    explanation: "A perpendicular line meets another line at 90°."
  },
  {
    id: "cl6",
    question: "What is the locus of points exactly 4 cm from a fixed point?",
    options: [
      "A straight line",
      "A circle of radius 4 cm",
      "A semicircle",
      "Two intersecting lines"
    ],
    correctIndex: 1,
    explanation: "All points a fixed distance from a point form a circle."
  },
  {
    id: "cl7",
    question: "What is the locus of points equidistant from a line?",
    options: [
      "A circle",
      "Two parallel lines",
      "One perpendicular line",
      "An angle bisector"
    ],
    correctIndex: 1,
    explanation: "Points the same distance from a line form two parallel lines."
  },
  {
    id: "cl8",
    question: "Which tool is used to measure angles accurately?",
    options: ["Ruler", "Compass", "Set square", "Protractor"],
    correctIndex: 3,
    explanation: "A protractor is used to measure angles."
  },
  {
    id: "cl9",
    question: "What is the locus of points equidistant from two intersecting lines?",
    options: [
      "The angle bisectors",
      "Parallel lines",
      "A circle",
      "Perpendicular bisector"
    ],
    correctIndex: 0,
    explanation: "Angle bisectors are equally distant from both lines."
  },
  {
    id: "cl10",
    question: "Which construction finds the midpoint of a line segment?",
    options: [
      "Angle bisector",
      "Perpendicular bisector",
      "Parallel line",
      "Circle"
    ],
    correctIndex: 1,
    explanation: "The perpendicular bisector crosses a line at its midpoint."
  },
  {
    id: "cl11",
    question: "What is the correct first step when constructing a perpendicular bisector?",
    options: [
      "Measure with a ruler",
      "Draw arcs from each endpoint",
      "Use a protractor",
      "Draw a parallel line"
    ],
    correctIndex: 1,
    explanation: "Arcs are drawn from both endpoints using the same compass width."
  },
  {
    id: "cl12",
    question: "Which construction creates a line that never meets another line?",
    options: [
      "Perpendicular line",
      "Angle bisector",
      "Parallel line",
      "Circle"
    ],
    correctIndex: 2,
    explanation: "Parallel lines never intersect."
  },
  {
    id: "cl13",
    question: "What does the locus of points within 3 cm of a point look like?",
    options: [
      "The circumference only",
      "A filled circle",
      "Two circles",
      "A straight line"
    ],
    correctIndex: 1,
    explanation: "All points inside and on the circle are within 3 cm."
  },
  {
    id: "cl14",
    question: "What does 'more than 5 cm from a point' describe?",
    options: [
      "Inside a circle",
      "On the circle",
      "Outside the circle",
      "A diameter"
    ],
    correctIndex: 2,
    explanation: "Points more than a given distance lie outside the circle."
  },
  {
    id: "cl15",
    question: "Which construction is used to copy an angle?",
    options: [
      "Perpendicular bisector",
      "Angle bisector",
      "Compass arc method",
      "Parallel line"
    ],
    correctIndex: 2,
    explanation: "Using arcs with a compass allows an angle to be copied accurately."
  },
  {
    id: "cl16",
    question: "What is the locus of points equidistant from points A and B?",
    options: [
      "Line AB",
      "Angle bisector",
      "Perpendicular bisector of AB",
      "Circle with centre A"
    ],
    correctIndex: 2,
    explanation: "The perpendicular bisector shows points equally distant from A and B."
  },
  {
    id: "cl17",
    question: "Which construction would you use to draw a triangle with given side lengths?",
    options: [
      "Protractor only",
      "Compass and ruler",
      "Set square",
      "Calculator"
    ],
    correctIndex: 1,
    explanation: "A compass and ruler allow accurate side lengths to be drawn."
  },
  {
    id: "cl18",
    question: "What is the locus of points closer to line l than to line m?",
    options: [
      "The perpendicular bisector of the lines",
      "The region between the lines",
      "Outside both lines",
      "Only on one line"
    ],
    correctIndex: 1,
    explanation: "Points between the lines are closer to one line than the other."
  },
  {
    id: "cl19",
    question: "Which construction is used to draw a 60° angle?",
    options: [
      "Angle bisector",
      "Equilateral triangle method",
      "Perpendicular bisector",
      "Parallel line"
    ],
    correctIndex: 1,
    explanation: "An equilateral triangle has angles of 60°."
  },
  {
    id: "cl20",
    question: "What does the shaded region usually represent in a loci diagram?",
    options: [
      "Only one point",
      "All possible solutions",
      "A construction error",
      "The centre point"
    ],
    correctIndex: 1,
    explanation: "Shading shows all points that meet the conditions."
  },
  {
    id: "cl21",
    question: "Which condition describes points at most 4 cm from a point?",
    options: [
      "Outside the circle",
      "On the circle only",
      "Inside and on the circle",
      "Only the diameter"
    ],
    correctIndex: 2,
    explanation: "‘At most’ includes all points inside and on the boundary."
  },
  {
    id: "cl22",
    question: "Which line shows points equidistant from two parallel lines?",
    options: [
      "A circle",
      "An angle bisector",
      "A line halfway between them",
      "A perpendicular line"
    ],
    correctIndex: 2,
    explanation: "The centre line between parallel lines is equally distant from both."
  },
  {
    id: "cl23",
    question: "What is the locus of points exactly 3 cm from a line?",
    options: [
      "One parallel line",
      "Two parallel lines",
      "A circle",
      "A perpendicular bisector"
    ],
    correctIndex: 1,
    explanation: "Points a fixed distance from a line form two parallel lines."
  },
  {
    id: "cl24",
    question: "Why are construction lines usually drawn lightly?",
    options: [
      "To save ink",
      "So they can be erased",
      "To measure angles",
      "To look neat only"
    ],
    correctIndex: 1,
    explanation: "Construction lines are temporary and should be removed."
  },
  {
    id: "cl25",
    question: "Which statement is correct about loci problems?",
    options: [
      "Only straight lines are used",
      "Only circles are used",
      "They show all points that satisfy conditions",
      "They give one exact answer"
    ],
    correctIndex: 2,
    explanation: "Loci represent all possible solutions to a condition."
  },
  {
    id: "cl26",
    question: "What is the locus of points equidistant from three non-collinear points?",
    options: [
      "A straight line",
      "A circle centre",
      "The circumcentre",
      "The midpoint"
    ],
    correctIndex: 2,
    explanation: "The circumcentre is equidistant from all three vertices."
  },
  {
    id: "cl27",
    question: "Which construction helps locate the circumcentre of a triangle?",
    options: [
      "Angle bisectors",
      "Perpendicular bisectors",
      "Parallel lines",
      "Circle arcs only"
    ],
    correctIndex: 1,
    explanation: "Perpendicular bisectors meet at the circumcentre."
  },
  {
    id: "cl28",
    question: "What is the locus of points inside a triangle and equidistant from all sides?",
    options: [
      "Circumcentre",
      "Centroid",
      "Incentre",
      "Midpoint"
    ],
    correctIndex: 2,
    explanation: "The incentre is equally distant from all sides."
  },
  {
    id: "cl29",
    question: "Which construction is needed to find the incentre?",
    options: [
      "Perpendicular bisectors",
      "Angle bisectors",
      "Parallel lines",
      "Circles only"
    ],
    correctIndex: 1,
    explanation: "Angle bisectors meet at the incentre."
  },
  {
    id: "cl30",
    question: "What is the locus of points nearer to A than B?",
    options: [
      "The perpendicular bisector of AB",
      "The region on A’s side of the bisector",
      "A circle centred at A",
      "Line AB"
    ],
    correctIndex: 1,
    explanation: "Points closer to A lie on its side of the perpendicular bisector."
  }
]
,
  "vectors-higher": [
  {
    id: "vec-1",
    question: "What is a vector?",
    options: [
      "A quantity with size only",
      "A quantity with direction only",
      "A quantity with both magnitude and direction",
      "A line with no length"
    ],
    correctIndex: 2,
    explanation: "A vector has both magnitude (size) and direction."
  },
  {
    id: "vec-2",
    question: "Which of these is a vector quantity?",
    options: [
      "Speed",
      "Distance",
      "Mass",
      "Velocity"
    ],
    correctIndex: 3,
    explanation: "Velocity has both size and direction, so it is a vector."
  },
  {
    id: "vec-3",
    question: "How are vectors usually represented in diagrams?",
    options: [
      "By curved arrows",
      "By straight arrows",
      "By dotted lines",
      "By shaded regions"
    ],
    correctIndex: 1,
    explanation: "Vectors are shown as straight arrows to show direction and magnitude."
  },
  {
    id: "vec-4",
    question: "What does the length of a vector arrow represent?",
    options: [
      "Its direction",
      "Its starting point",
      "Its magnitude",
      "Its angle"
    ],
    correctIndex: 2,
    explanation: "The length of the arrow shows the magnitude of the vector."
  },
  {
    id: "vec-5",
    question: "If vector a = (3, 4), what is its magnitude?",
    options: [
      "5",
      "7",
      "12",
      "25"
    ],
    correctIndex: 0,
    explanation: "√(3² + 4²) = √25 = 5."
  },
  {
    id: "vec-6",
    question: "Which calculation finds the magnitude of vector (x, y)?",
    options: [
      "x + y",
      "x² + y²",
      "√(x² + y²)",
      "√(x + y)"
    ],
    correctIndex: 2,
    explanation: "Magnitude is found using √(x² + y²)."
  },
  {
    id: "vec-7",
    question: "What is the vector sum of (2, 3) and (4, 1)?",
    options: [
      "(6, 4)",
      "(2, 4)",
      "(8, 3)",
      "(6, 2)"
    ],
    correctIndex: 0,
    explanation: "Add components: (2+4, 3+1) = (6, 4)."
  },
  {
    id: "vec-8",
    question: "What is the vector difference of (5, 7) − (2, 3)?",
    options: [
      "(3, 4)",
      "(7, 10)",
      "(3, 10)",
      "(−3, −4)"
    ],
    correctIndex: 0,
    explanation: "Subtract components: (5−2, 7−3) = (3, 4)."
  },
  {
    id: "vec-9",
    question: "What is 2 × (3, −1)?",
    options: [
      "(6, −2)",
      "(3, −2)",
      "(6, 1)",
      "(5, −1)"
    ],
    correctIndex: 0,
    explanation: "Multiply each component by 2."
  },
  {
    id: "vec-10",
    question: "Which vector is parallel to (2, 4)?",
    options: [
      "(4, 8)",
      "(3, 5)",
      "(−2, 3)",
      "(1, 3)"
    ],
    correctIndex: 0,
    explanation: "Parallel vectors are scalar multiples of each other."
  },
  {
    id: "vec-11",
    question: "Which vector is in the opposite direction to (3, −5)?",
    options: [
      "(−3, 5)",
      "(3, 5)",
      "(−5, 3)",
      "(5, −3)"
    ],
    correctIndex: 0,
    explanation: "Opposite direction means multiplying by −1."
  },
  {
    id: "vec-12",
    question: "What is the midpoint vector between points A(2, 4) and B(6, 8)?",
    options: [
      "(4, 6)",
      "(8, 12)",
      "(2, 4)",
      "(6, 8)"
    ],
    correctIndex: 0,
    explanation: "Average the coordinates: ((2+6)/2, (4+8)/2)."
  },
  {
    id: "vec-13",
    question: "If vector AB = (5, 2), what is vector BA?",
    options: [
      "(−5, −2)",
      "(5, −2)",
      "(−2, −5)",
      "(2, 5)"
    ],
    correctIndex: 0,
    explanation: "Reversing direction changes the sign of each component."
  },
  {
    id: "vec-14",
    question: "Which statement about vectors is correct?",
    options: [
      "Vectors depend on position",
      "Vectors only show direction",
      "Vectors can be moved parallel without changing",
      "Vectors must start at the origin"
    ],
    correctIndex: 2,
    explanation: "Vectors can be translated without changing their value."
  },
  {
    id: "vec-15",
    question: "What is the column vector form of moving 3 units right and 2 units up?",
    options: [
      "(3, 2)",
      "(2, 3)",
      "(−3, 2)",
      "(3, −2)"
    ],
    correctIndex: 0,
    explanation: "Right is positive x, up is positive y."
  },
  {
    id: "vec-16",
    question: "Which vector represents no movement?",
    options: [
      "(1, 0)",
      "(0, 1)",
      "(0, 0)",
      "(1, 1)"
    ],
    correctIndex: 2,
    explanation: "The zero vector has no magnitude or direction."
  },
  {
    id: "vec-17",
    question: "What is the magnitude of the zero vector?",
    options: [
      "0",
      "1",
      "Undefined",
      "Depends on direction"
    ],
    correctIndex: 0,
    explanation: "The zero vector has magnitude 0."
  },
  {
    id: "vec-18",
    question: "If OA = (4, 6) and OB = (10, 14), what is vector AB?",
    options: [
      "(6, 8)",
      "(14, 20)",
      "(−6, −8)",
      "(4, 6)"
    ],
    correctIndex: 0,
    explanation: "AB = OB − OA = (10−4, 14−6)."
  },
  {
    id: "vec-19",
    question: "Which vector shows a movement left and down?",
    options: [
      "(3, −2)",
      "(−3, 2)",
      "(−3, −2)",
      "(2, 3)"
    ],
    correctIndex: 2,
    explanation: "Left is negative x, down is negative y."
  },
  {
    id: "vec-20",
    question: "If vector a = (2, 5) and vector b = (1, −3), what is a + b?",
    options: [
      "(3, 2)",
      "(1, 8)",
      "(3, 8)",
      "(1, 2)"
    ],
    correctIndex: 0,
    explanation: "Add components: (2+1, 5−3) = (3, 2)."
  },
  {
    id: "vec-21",
    question: "What is 3 × (−2, 4)?",
    options: [
      "(−6, 12)",
      "(−2, 12)",
      "(6, −12)",
      "(−6, 4)"
    ],
    correctIndex: 0,
    explanation: "Multiply each component by 3."
  },
  {
    id: "vec-22",
    question: "Which vector has the same magnitude as (3, 4)?",
    options: [
      "(4, 3)",
      "(6, 8)",
      "(1, 2)",
      "(5, 0)"
    ],
    correctIndex: 0,
    explanation: "Both have magnitude √25 = 5."
  },
  {
    id: "vec-23",
    question: "If OA = (2, 1) and OB = (8, 5), what is vector AB?",
    options: [
      "(6, 4)",
      "(10, 6)",
      "(−6, −4)",
      "(4, 6)"
    ],
    correctIndex: 0,
    explanation: "AB = OB − OA = (8−2, 5−1)."
  },
  {
    id: "vec-24",
    question: "Which vector is a scalar multiple of (1, −2)?",
    options: [
      "(2, −4)",
      "(−2, −4)",
      "(2, 2)",
      "(1, 2)"
    ],
    correctIndex: 0,
    explanation: "Scalar multiples keep the same direction ratio."
  },
  {
    id: "vec-25",
    question: "What happens to a vector when multiplied by −1?",
    options: [
      "It becomes longer",
      "It changes direction only",
      "It becomes zero",
      "It changes magnitude only"
    ],
    correctIndex: 1,
    explanation: "Multiplying by −1 reverses the direction."
  },
  {
    id: "vec-26",
    question: "Which vector represents movement 5 units down?",
    options: [
      "(0, 5)",
      "(5, 0)",
      "(0, −5)",
      "(−5, 0)"
    ],
    correctIndex: 2,
    explanation: "Downwards is a negative y-direction."
  },
  {
    id: "vec-27",
    question: "If a vector has magnitude 10 and is scaled by 0.5, what is the new magnitude?",
    options: [
      "2",
      "5",
      "10",
      "20"
    ],
    correctIndex: 1,
    explanation: "Scaling by 0.5 halves the magnitude."
  },
  {
    id: "vec-28",
    question: "Which vector describes moving 7 units right?",
    options: [
      "(7, 0)",
      "(0, 7)",
      "(−7, 0)",
      "(7, 7)"
    ],
    correctIndex: 0,
    explanation: "Rightwards movement is positive x only."
  },
  {
    id: "vec-29",
    question: "What is the magnitude of vector (6, 8)?",
    options: [
      "10",
      "12",
      "14",
      "48"
    ],
    correctIndex: 0,
    explanation: "√(6² + 8²) = √100 = 10."
  },
  {
    id: "vec-30",
    question: "Which statement is true about parallel vectors?",
    options: [
      "They must have the same magnitude",
      "They must start at the same point",
      "One is a scalar multiple of the other",
      "They must point upwards"
    ],
    correctIndex: 2,
    explanation: "Parallel vectors are scalar multiples of each other."
  }
]
,
};
