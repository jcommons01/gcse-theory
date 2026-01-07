import { TopicQuestionMap } from "../types";

export const probabilityQuestions: TopicQuestionMap = {
  "basic-probability": [
  {
    id: "bp1",
    question: "What is the probability of an event that is certain to happen?",
    options: ["0", "0.5", "1", "10"],
    correctIndex: 2,
    explanation: "A certain event has a probability of 1."
  },
  {
    id: "bp2",
    question: "What is the probability of an impossible event?",
    options: ["1", "0.5", "−1", "0"],
    correctIndex: 3,
    explanation: "An impossible event has a probability of 0."
  },
  {
    id: "bp3",
    question: "A coin is flipped. What is the probability of getting heads?",
    options: ["0", "1", "1/2", "2"],
    correctIndex: 2,
    explanation: "There are two equally likely outcomes, so the probability is 1 out of 2."
  },
  {
    id: "bp4",
    question: "A fair dice is rolled. What is the probability of rolling a 3?",
    options: ["1/3", "1/6", "1/2", "1/9"],
    correctIndex: 1,
    explanation: "There are 6 equally likely outcomes and only one is a 3."
  },
  {
    id: "bp5",
    question: "Which probability is not possible?",
    options: ["0.2", "0.75", "1.1", "1"],
    correctIndex: 2,
    explanation: "Probabilities must be between 0 and 1 inclusive."
  },
  {
    id: "bp6",
    question: "A bag contains 3 red balls and 7 blue balls. What is the probability of picking a red ball?",
    options: ["3/7", "7/10", "3/10", "1/3"],
    correctIndex: 2,
    explanation: "There are 10 balls in total and 3 are red."
  },
  {
    id: "bp7",
    question: "If the probability of rain tomorrow is 0.4, what is the probability it will not rain?",
    options: ["0.4", "0.6", "1.4", "0"],
    correctIndex: 1,
    explanation: "Probabilities add to 1, so 1 − 0.4 = 0.6."
  },
  {
    id: "bp8",
    question: "A spinner has 4 equal sections numbered 1 to 4. What is the probability of landing on an even number?",
    options: ["1/4", "1/2", "3/4", "2"],
    correctIndex: 1,
    explanation: "There are two even numbers (2 and 4) out of four."
  },
  {
    id: "bp9",
    question: "Which word describes an event with probability 0?",
    options: ["Certain", "Likely", "Impossible", "Even chance"],
    correctIndex: 2,
    explanation: "An impossible event has probability 0."
  },
  {
    id: "bp10",
    question: "Which word describes an event with probability 1?",
    options: ["Impossible", "Unlikely", "Certain", "Random"],
    correctIndex: 2,
    explanation: "A certain event will always happen."
  },
  {
    id: "bp11",
    question: "A card is picked at random from a standard deck of 52 cards. What is the probability of picking a heart?",
    options: ["1/13", "1/4", "1/52", "4/13"],
    correctIndex: 1,
    explanation: "There are 13 hearts out of 52 cards."
  },
  {
    id: "bp12",
    question: "A bag contains only green balls. What is the probability of picking a green ball?",
    options: ["0", "1/2", "1", "Not enough information"],
    correctIndex: 2,
    explanation: "If all balls are green, the probability is 1."
  },
  {
    id: "bp13",
    question: "Which probability is closest to an even chance?",
    options: ["0.1", "0.25", "0.5", "0.9"],
    correctIndex: 2,
    explanation: "An even chance has a probability of 0.5."
  },
  {
    id: "bp14",
    question: "A spinner has 10 equal sections. What is the probability of landing on one specific section?",
    options: ["1/5", "1/10", "1/2", "10"],
    correctIndex: 1,
    explanation: "Each section has a probability of 1 out of 10."
  },
  {
    id: "bp15",
    question: "Which statement is always true?",
    options: [
      "Probability can be negative",
      "Probability is always greater than 1",
      "Probability is between 0 and 1",
      "Probability must be a fraction"
    ],
    correctIndex: 2,
    explanation: "All probabilities lie between 0 and 1 inclusive."
  },
  {
    id: "bp16",
    question: "A bag has 5 red and 5 blue balls. What is the probability of picking a blue ball?",
    options: ["1/5", "1/2", "3/10", "2/5"],
    correctIndex: 1,
    explanation: "There are 10 balls in total and 5 are blue."
  },
  {
    id: "bp17",
    question: "Which event is most likely?",
    options: [
      "Probability 0.2",
      "Probability 0.4",
      "Probability 0.6",
      "Probability 0.1"
    ],
    correctIndex: 2,
    explanation: "A higher probability means the event is more likely."
  },
  {
    id: "bp18",
    question: "A fair dice is rolled. What is the probability of rolling a number greater than 4?",
    options: ["1/6", "1/3", "1/2", "2/3"],
    correctIndex: 1,
    explanation: "Numbers greater than 4 are 5 and 6, so 2 out of 6 = 1/3."
  },
  {
    id: "bp19",
    question: "If an event has probability 0.05, how likely is it?",
    options: ["Very likely", "Certain", "Unlikely", "Even chance"],
    correctIndex: 2,
    explanation: "A probability close to 0 means the event is unlikely."
  },
  {
    id: "bp20",
    question: "What is the probability of picking a vowel from the letters A, B, C, D, E?",
    options: ["1/5", "2/5", "3/5", "1/2"],
    correctIndex: 1,
    explanation: "There are 2 vowels (A and E) out of 5 letters."
  },
  {
    id: "bp21",
    question: "Which probability means an event is more likely than not?",
    options: ["0.2", "0.4", "0.5", "0.7"],
    correctIndex: 3,
    explanation: "Probabilities greater than 0.5 mean the event is more likely than not."
  },
  {
    id: "bp22",
    question: "A spinner has equal red and yellow sections. What is the probability of landing on red?",
    options: ["0", "1/4", "1/2", "1"],
    correctIndex: 2,
    explanation: "Equal sections mean an even chance."
  },
  {
    id: "bp23",
    question: "Which probability represents an unlikely event?",
    options: ["0.9", "0.75", "0.6", "0.1"],
    correctIndex: 3,
    explanation: "A probability close to 0 means unlikely."
  },
  {
    id: "bp24",
    question: "A bag contains 8 balls. One is green. What is the probability of picking the green ball?",
    options: ["1/8", "1/7", "8", "7/8"],
    correctIndex: 0,
    explanation: "There is 1 favourable outcome out of 8."
  },
  {
    id: "bp25",
    question: "What must the total probability of all possible outcomes add up to?",
    options: ["0", "0.5", "1", "10"],
    correctIndex: 2,
    explanation: "All possible outcomes together have a probability of 1."
  },
  {
    id: "bp26",
    question: "A fair dice is rolled. What is the probability of rolling an odd number?",
    options: ["1/6", "1/2", "2/3", "1/3"],
    correctIndex: 1,
    explanation: "Odd numbers are 1, 3 and 5, so 3 out of 6 = 1/2."
  },
  {
    id: "bp27",
    question: "Which probability shows an event is almost certain?",
    options: ["0.2", "0.45", "0.95", "0"],
    correctIndex: 2,
    explanation: "A probability close to 1 means almost certain."
  },
  {
    id: "bp28",
    question: "A card is picked from numbers 1 to 10. What is the probability it is greater than 7?",
    options: ["3/10", "7/10", "1/10", "1/3"],
    correctIndex: 0,
    explanation: "Numbers greater than 7 are 8, 9 and 10, so 3 out of 10."
  },
  {
    id: "bp29",
    question: "Which probability is equally likely to happen or not happen?",
    options: ["0", "0.25", "0.5", "1"],
    correctIndex: 2,
    explanation: "An even chance has a probability of 0.5."
  },
  {
    id: "bp30",
    question: "A bag contains red and blue balls only. The probability of red is 0.3. What is the probability of blue?",
    options: ["0.3", "0.6", "0.7", "1.3"],
    correctIndex: 2,
    explanation: "Probabilities add to 1, so 1 − 0.3 = 0.7."
  }
]
,
  "sample-spaces": [
  {
    id: "ss-1",
    question: "What is a sample space?",
    options: [
      "A list of all possible outcomes of an experiment",
      "A graph showing probability",
      "The most likely outcome",
      "An estimate of results"
    ],
    correctIndex: 0,
    explanation: "A sample space shows every possible outcome of an experiment."
  },
  {
    id: "ss-2",
    question: "Which experiment has a sample space of {H, T}?",
    options: [
      "Rolling a six-sided die",
      "Flipping a coin",
      "Picking a card from a deck",
      "Spinning a spinner with four sections"
    ],
    correctIndex: 1,
    explanation: "A coin can land heads (H) or tails (T)."
  },
  {
    id: "ss-3",
    question: "How many outcomes are there when rolling a fair six-sided die?",
    options: [
      "5",
      "6",
      "7",
      "12"
    ],
    correctIndex: 1,
    explanation: "The possible outcomes are 1 to 6."
  },
  {
    id: "ss-4",
    question: "What is the sample space for rolling a fair six-sided die?",
    options: [
      "{0,1,2,3,4,5}",
      "{1,2,3,4,5,6}",
      "{2,4,6}",
      "{1,3,5}"
    ],
    correctIndex: 1,
    explanation: "A standard die has outcomes from 1 to 6."
  },
  {
    id: "ss-5",
    question: "How many outcomes are there when flipping two coins?",
    options: [
      "2",
      "3",
      "4",
      "6"
    ],
    correctIndex: 2,
    explanation: "The outcomes are HH, HT, TH and TT."
  },
  {
    id: "ss-6",
    question: "Which is the correct sample space for flipping two coins?",
    options: [
      "{H, T}",
      "{HH, TT}",
      "{HH, HT, TH, TT}",
      "{HT, TH}"
    ],
    correctIndex: 2,
    explanation: "Each coin has two outcomes, giving four possible pairs."
  },
  {
    id: "ss-7",
    question: "How many outcomes are there when rolling two fair six-sided dice?",
    options: [
      "12",
      "18",
      "36",
      "72"
    ],
    correctIndex: 2,
    explanation: "Each die has 6 outcomes, so 6 × 6 = 36."
  },
  {
    id: "ss-8",
    question: "What is the probability of rolling a 3 on a fair six-sided die?",
    options: [
      "1/3",
      "1/4",
      "1/6",
      "1/12"
    ],
    correctIndex: 2,
    explanation: "There is one favourable outcome out of six possible outcomes."
  },
  {
    id: "ss-9",
    question: "A spinner has four equal sections numbered 1 to 4. What is the probability of landing on 2?",
    options: [
      "1/2",
      "1/3",
      "1/4",
      "3/4"
    ],
    correctIndex: 2,
    explanation: "There is one favourable outcome out of four."
  },
  {
    id: "ss-10",
    question: "Which event is impossible?",
    options: [
      "Rolling a 7 on a fair six-sided die",
      "Rolling an even number on a die",
      "Getting heads on a coin",
      "Picking a red card from a deck"
    ],
    correctIndex: 0,
    explanation: "A standard die only has numbers 1 to 6."
  },
  {
    id: "ss-11",
    question: "Which event is certain?",
    options: [
      "Rolling a 6 on a die",
      "Rolling a number less than 7 on a die",
      "Getting heads on a coin",
      "Picking an ace from a deck"
    ],
    correctIndex: 1,
    explanation: "All outcomes on a die are less than 7."
  },
  {
    id: "ss-12",
    question: "What is the probability of an impossible event?",
    options: [
      "0",
      "1/2",
      "1",
      "Depends on the experiment"
    ],
    correctIndex: 0,
    explanation: "An impossible event has probability 0."
  },
  {
    id: "ss-13",
    question: "What is the probability of a certain event?",
    options: [
      "0",
      "1/2",
      "1",
      "Greater than 1"
    ],
    correctIndex: 2,
    explanation: "A certain event has probability 1."
  },
  {
    id: "ss-14",
    question: "A bag contains 3 red balls and 2 blue balls. What is the probability of picking a red ball?",
    options: [
      "2/5",
      "3/5",
      "1/2",
      "5/3"
    ],
    correctIndex: 1,
    explanation: "There are 3 red balls out of 5 in total."
  },
  {
    id: "ss-15",
    question: "A bag contains 3 red balls and 2 blue balls. What is the probability of picking a blue ball?",
    options: [
      "1/5",
      "2/5",
      "3/5",
      "1/2"
    ],
    correctIndex: 1,
    explanation: "There are 2 blue balls out of 5 in total."
  },
  {
    id: "ss-16",
    question: "Which probability is written correctly?",
    options: [
      "3",
      "−1/2",
      "7/6",
      "2/5"
    ],
    correctIndex: 3,
    explanation: "Probabilities must be between 0 and 1 inclusive."
  },
  {
    id: "ss-17",
    question: "What must the total probability of all outcomes in a sample space equal?",
    options: [
      "0",
      "1/2",
      "1",
      "100"
    ],
    correctIndex: 2,
    explanation: "All probabilities together must add up to 1."
  },
  {
    id: "ss-18",
    question: "A fair coin is flipped. What is the probability of not getting heads?",
    options: [
      "0",
      "1/4",
      "1/2",
      "1"
    ],
    correctIndex: 2,
    explanation: "Not getting heads means getting tails, which has probability 1/2."
  },
  {
    id: "ss-19",
    question: "Which diagram is often used to show sample spaces clearly?",
    options: [
      "Pie chart",
      "Bar chart",
      "Tree diagram",
      "Histogram"
    ],
    correctIndex: 2,
    explanation: "Tree diagrams are used to list outcomes step by step."
  },
  {
    id: "ss-20",
    question: "How many outcomes are there when flipping three coins?",
    options: [
      "6",
      "8",
      "9",
      "12"
    ],
    correctIndex: 1,
    explanation: "Each coin has 2 outcomes, so 2 × 2 × 2 = 8."
  },
  {
    id: "ss-21",
    question: "Which is the correct sample space for flipping three coins?",
    options: [
      "{H, T}",
      "{HHH, HHT, HTH, HTT, THH, THT, TTH, TTT}",
      "{HH, HT, TH, TT}",
      "{HT, TH, TT}"
    ],
    correctIndex: 1,
    explanation: "All eight possible combinations must be listed."
  },
  {
    id: "ss-22",
    question: "A spinner has five equal sections. What is the probability of landing on any specific number?",
    options: [
      "1/2",
      "1/3",
      "1/4",
      "1/5"
    ],
    correctIndex: 3,
    explanation: "Each outcome is equally likely, so the probability is 1 out of 5."
  },
  {
    id: "ss-23",
    question: "Which outcome has the highest probability in a fair experiment?",
    options: [
      "An impossible event",
      "A certain event",
      "A random event",
      "An unlikely event"
    ],
    correctIndex: 1,
    explanation: "A certain event has probability 1, which is the highest possible."
  },
  {
    id: "ss-24",
    question: "Which outcome has probability 0?",
    options: [
      "A certain event",
      "An impossible event",
      "An even chance event",
      "A likely event"
    ],
    correctIndex: 1,
    explanation: "Impossible events cannot happen."
  },
  {
    id: "ss-25",
    question: "A bag has 4 green balls and 6 yellow balls. How many outcomes are in the sample space?",
    options: [
      "2",
      "4",
      "6",
      "10"
    ],
    correctIndex: 3,
    explanation: "Each ball represents a possible outcome, giving 10 outcomes."
  },
  {
    id: "ss-26",
    question: "A bag has 4 green balls and 6 yellow balls. What is the probability of picking a green ball?",
    options: [
      "2/5",
      "3/5",
      "1/5",
      "1/2"
    ],
    correctIndex: 0,
    explanation: "There are 4 green balls out of 10 in total."
  },
  {
    id: "ss-27",
    question: "Why is listing a sample space helpful?",
    options: [
      "It guarantees the result",
      "It shows all possible outcomes clearly",
      "It changes the probabilities",
      "It makes events more likely"
    ],
    correctIndex: 1,
    explanation: "A sample space ensures no outcomes are missed."
  },
  {
    id: "ss-28",
    question: "Which probability is closest to 0?",
    options: [
      "1",
      "0.8",
      "0.5",
      "0.1"
    ],
    correctIndex: 3,
    explanation: "0.1 is closest to 0."
  },
  {
    id: "ss-29",
    question: "Which probability represents an even chance?",
    options: [
      "0",
      "0.25",
      "0.5",
      "1"
    ],
    correctIndex: 2,
    explanation: "An even chance has probability 0.5."
  },
  {
    id: "ss-30",
    question: "Which statement about probabilities is correct?",
    options: [
      "Probabilities can be negative",
      "Probabilities can be greater than 1",
      "Probabilities are always between 0 and 1 inclusive",
      "Probabilities must be fractions"
    ],
    correctIndex: 2,
    explanation: "All probabilities lie between 0 and 1 inclusive."
  }
]
,
  "tree-diagrams": [
  {
    id: "td1",
    question: "What is a tree diagram mainly used for?",
    options: [
      "Displaying frequencies",
      "Showing all possible outcomes",
      "Comparing averages",
      "Drawing graphs"
    ],
    correctIndex: 1,
    explanation: "Tree diagrams show all possible outcomes of events."
  },
  {
    id: "td2",
    question: "Tree diagrams are most commonly used to work out what?",
    options: [
      "Mean values",
      "Probabilities",
      "Percentages",
      "Ratios"
    ],
    correctIndex: 1,
    explanation: "Tree diagrams help calculate probabilities."
  },
  {
    id: "td3",
    question: "What should the probabilities on each set of branches add up to?",
    options: [
      "0",
      "1",
      "10",
      "100"
    ],
    correctIndex: 1,
    explanation: "Probabilities from one point must total 1."
  },
  {
    id: "td4",
    question: "A coin is flipped once. What probability should be written on each branch?",
    options: [
      "1 and 0",
      "1/3 and 2/3",
      "1/2 and 1/2",
      "1/4 and 3/4"
    ],
    correctIndex: 2,
    explanation: "A fair coin has equal chances of heads and tails."
  },
  {
    id: "td5",
    question: "What does each path through a tree diagram represent?",
    options: [
      "A total",
      "A frequency",
      "A single outcome",
      "An average"
    ],
    correctIndex: 2,
    explanation: "Each path represents one possible outcome."
  },
  {
    id: "td6",
    question: "How do you find the probability of a single path?",
    options: [
      "Add the probabilities",
      "Subtract the probabilities",
      "Multiply the probabilities",
      "Divide the probabilities"
    ],
    correctIndex: 2,
    explanation: "Probabilities along a path are multiplied."
  },
  {
    id: "td7",
    question: "A spinner has probabilities 0.4 for red and 0.6 for blue. What is the probability of red then blue?",
    options: [
      "0.24",
      "0.4",
      "0.6",
      "1.0"
    ],
    correctIndex: 0,
    explanation: "0.4 × 0.6 = 0.24."
  },
  {
    id: "td8",
    question: "Which operation is used to combine probabilities from different branches?",
    options: [
      "Addition",
      "Multiplication",
      "Division",
      "Subtraction"
    ],
    correctIndex: 1,
    explanation: "Probabilities along branches are multiplied."
  },
  {
    id: "td9",
    question: "When are probabilities added in a tree diagram?",
    options: [
      "Along a single branch",
      "At each split",
      "For mutually exclusive outcomes",
      "For independent events only"
    ],
    correctIndex: 2,
    explanation: "Probabilities are added for different possible outcomes."
  },
  {
    id: "td10",
    question: "What type of events have probabilities that do not change?",
    options: [
      "Dependent events",
      "Random events",
      "Independent events",
      "Exclusive events"
    ],
    correctIndex: 2,
    explanation: "Independent events do not affect each other."
  },
  {
    id: "td11",
    question: "Drawing counters from a bag without replacement is an example of what?",
    options: [
      "Independent events",
      "Dependent events",
      "Mutually exclusive events",
      "Impossible events"
    ],
    correctIndex: 1,
    explanation: "The probabilities change after each draw."
  },
  {
    id: "td12",
    question: "A bag has 3 red and 2 blue counters. One counter is taken and not replaced. What is the probability of red first?",
    options: [
      "2/5",
      "3/5",
      "1/2",
      "3/4"
    ],
    correctIndex: 1,
    explanation: "There are 3 red out of 5 counters."
  },
  {
    id: "td13",
    question: "Using the same bag, what is the probability of blue second if a red was taken first?",
    options: [
      "1/4",
      "1/5",
      "2/4",
      "2/5"
    ],
    correctIndex: 2,
    explanation: "After removing a red, 2 blue remain out of 4 counters."
  },
  {
    id: "td14",
    question: "What is the probability of red then blue in this situation?",
    options: [
      "1/5",
      "3/10",
      "3/20",
      "2/5"
    ],
    correctIndex: 1,
    explanation: "3/5 × 2/4 = 6/20 = 3/10."
  },
  {
    id: "td15",
    question: "Which diagram best shows two-stage probability?",
    options: [
      "Bar chart",
      "Pie chart",
      "Tree diagram",
      "Line graph"
    ],
    correctIndex: 2,
    explanation: "Tree diagrams show outcomes in stages."
  },
  {
    id: "td16",
    question: "What does ‘without replacement’ mean?",
    options: [
      "Items are swapped",
      "Items are put back",
      "Items are not returned",
      "Items are ignored"
    ],
    correctIndex: 2,
    explanation: "The item is not returned after being chosen."
  },
  {
    id: "td17",
    question: "Why do probabilities change without replacement?",
    options: [
      "The experiment stops",
      "The total number of outcomes changes",
      "The outcomes become equal",
      "The tree diagram changes shape"
    ],
    correctIndex: 1,
    explanation: "Removing items changes the total possible outcomes."
  },
  {
    id: "td18",
    question: "When tossing a fair coin twice, what is the probability of two heads?",
    options: [
      "1/2",
      "1/3",
      "1/4",
      "3/4"
    ],
    correctIndex: 2,
    explanation: "1/2 × 1/2 = 1/4."
  },
  {
    id: "td19",
    question: "Which outcome has the greatest probability when tossing two fair coins?",
    options: [
      "Two heads",
      "Two tails",
      "One head and one tail",
      "Impossible to tell"
    ],
    correctIndex: 2,
    explanation: "There are two ways to get one head and one tail."
  },
  {
    id: "td20",
    question: "How many possible outcomes are there when a coin is tossed twice?",
    options: [
      "2",
      "3",
      "4",
      "6"
    ],
    correctIndex: 2,
    explanation: "HH, HT, TH and TT make four outcomes."
  },
  {
    id: "td21",
    question: "What is the probability of getting at least one head when tossing two coins?",
    options: [
      "1/4",
      "1/2",
      "3/4",
      "1"
    ],
    correctIndex: 2,
    explanation: "Only TT has no heads, so probability is 3/4."
  },
  {
    id: "td22",
    question: "Which probabilities would show a fair six-sided die?",
    options: [
      "All faces have probability 1/6",
      "Each face has probability 1/5",
      "Some faces are more likely",
      "Probabilities add to 6"
    ],
    correctIndex: 0,
    explanation: "All outcomes are equally likely."
  },
  {
    id: "td23",
    question: "What should you do first when drawing a tree diagram?",
    options: [
      "Multiply probabilities",
      "Identify the stages",
      "Add outcomes",
      "Remove branches"
    ],
    correctIndex: 1,
    explanation: "You must identify each stage of the experiment."
  },
  {
    id: "td24",
    question: "What is the probability of an impossible event?",
    options: [
      "0",
      "1",
      "1/2",
      "Depends on the situation"
    ],
    correctIndex: 0,
    explanation: "Impossible events have probability 0."
  },
  {
    id: "td25",
    question: "What is the probability of a certain event?",
    options: [
      "0",
      "1/2",
      "1",
      "10"
    ],
    correctIndex: 2,
    explanation: "Certain events always happen, so probability is 1."
  },
  {
    id: "td26",
    question: "Which statement about tree diagrams is correct?",
    options: [
      "They only show one outcome",
      "They are used only at Foundation level",
      "They help organise probability calculations",
      "They replace all probability rules"
    ],
    correctIndex: 2,
    explanation: "Tree diagrams clearly organise outcomes and probabilities."
  },
  {
    id: "td27",
    question: "If probabilities on branches do not add to 1, what is wrong?",
    options: [
      "The outcomes are independent",
      "The diagram is incorrect",
      "The event is impossible",
      "The probabilities are equal"
    ],
    correctIndex: 1,
    explanation: "Probabilities from one point must add to 1."
  },
  {
    id: "td28",
    question: "Which situation would need a tree diagram?",
    options: [
      "Finding the mean score",
      "Rolling a die once",
      "Choosing two sweets one after the other",
      "Counting data values"
    ],
    correctIndex: 2,
    explanation: "Tree diagrams show multi-stage events."
  },
  {
    id: "td29",
    question: "How do you find the probability of two different outcomes occurring?",
    options: [
      "Add the probabilities of each path",
      "Multiply then add relevant paths",
      "Subtract probabilities",
      "Divide probabilities"
    ],
    correctIndex: 1,
    explanation: "Multiply along paths, then add the probabilities."
  },
  {
    id: "td30",
    question: "Why are tree diagrams useful in probability?",
    options: [
      "They reduce calculations",
      "They show outcomes clearly step by step",
      "They remove the need for fractions",
      "They guarantee correct answers"
    ],
    correctIndex: 1,
    explanation: "Tree diagrams clearly show stages and outcomes."
  }
]
,
  "combined-probability": [
  {
    id: "combined-probability-1",
    question: "What is meant by combined probability?",
    options: [
      "The probability of one event happening",
      "The probability of two or more events happening",
      "The probability of the most likely event",
      "The probability of an impossible event"
    ],
    correctIndex: 1,
    explanation: "Combined probability involves more than one event."
  },
  {
    id: "combined-probability-2",
    question: "If two events are independent, what does this mean?",
    options: [
      "They always happen together",
      "One event affects the other",
      "One event does not affect the other",
      "They have the same probability"
    ],
    correctIndex: 2,
    explanation: "Independent events do not affect each other."
  },
  {
    id: "combined-probability-3",
    question: "Which operation is used to find the probability of two independent events both happening?",
    options: ["Add", "Subtract", "Multiply", "Divide"],
    correctIndex: 2,
    explanation: "Probabilities of independent events are multiplied."
  },
  {
    id: "combined-probability-4",
    question: "A coin is flipped and a dice is rolled. What is the probability of getting heads and a 6?",
    options: ["1/12", "1/6", "1/2", "1/36"],
    correctIndex: 0,
    explanation: "P(heads) = 1/2 and P(6) = 1/6, so 1/2 × 1/6 = 1/12."
  },
  {
    id: "combined-probability-5",
    question: "Which diagram is commonly used to show combined probability?",
    options: ["Bar chart", "Venn diagram", "Tree diagram", "Pie chart"],
    correctIndex: 2,
    explanation: "Tree diagrams are used to show combined probabilities."
  },
  {
    id: "combined-probability-6",
    question: "A bag contains 3 red and 2 blue counters. One counter is picked at random. What is the probability it is red?",
    options: ["3/5", "2/5", "1/2", "1/3"],
    correctIndex: 0,
    explanation: "There are 3 red counters out of 5 in total."
  },
  {
    id: "combined-probability-7",
    question: "A bag contains 3 red and 2 blue counters. One counter is picked and replaced, then another is picked. What is the probability of two reds?",
    options: ["6/25", "9/25", "3/10", "1/5"],
    correctIndex: 1,
    explanation: "With replacement: 3/5 × 3/5 = 9/25."
  },
  {
    id: "combined-probability-8",
    question: "Why does replacement matter in probability?",
    options: [
      "It changes the sample size",
      "It makes events dependent or independent",
      "It changes the outcome labels",
      "It removes outcomes"
    ],
    correctIndex: 1,
    explanation: "Replacement affects whether probabilities change between events."
  },
  {
    id: "combined-probability-9",
    question: "A card is drawn from a standard deck and replaced. Another card is drawn. Are the events independent?",
    options: ["Yes", "No", "Sometimes", "Only if a red card is drawn"],
    correctIndex: 0,
    explanation: "With replacement, the probabilities stay the same."
  },
  {
    id: "combined-probability-10",
    question: "A card is drawn from a standard deck and not replaced. Another card is drawn. Are the events independent?",
    options: ["Yes", "No", "Always", "Only if the first is black"],
    correctIndex: 1,
    explanation: "Without replacement, the first event affects the second."
  },
  {
    id: "combined-probability-11",
    question: "A bag has 5 green and 1 yellow ball. Two balls are taken without replacement. What is the probability both are green?",
    options: ["2/3", "5/36", "1/6", "1/3"],
    correctIndex: 0,
    explanation: "5/6 × 4/5 = 20/30 = 2/3."
  },
  {
    id: "combined-probability-11",
    question: "A bag has 5 green and 1 yellow ball. Two balls are taken without replacement. What is the probability both are green?",
    options: ["2/3", "5/36", "1/6", "1/3"],
    correctIndex: 0,
    explanation: "5/6 × 4/5 = 20/30 = 2/3."
  },
  {
    id: "combined-probability-12",
    question: "What is the probability of an event that is impossible?",
    options: ["0", "1", "1/2", "-1"],
    correctIndex: 0,
    explanation: "An impossible event has probability 0."
  },
  {
    id: "combined-probability-13",
    question: "What is the probability of a certain event?",
    options: ["0", "1/2", "1", "2"],
    correctIndex: 2,
    explanation: "A certain event has probability 1."
  },
  {
    id: "combined-probability-14",
    question: "If P(A) = 0.4 and P(B) = 0.5, and A and B are independent, what is P(A and B)?",
    options: ["0.9", "0.1", "0.2", "0.45"],
    correctIndex: 2,
    explanation: "0.4 × 0.5 = 0.2."
  },
  {
    id: "combined-probability-15",
    question: "Which probabilities should be multiplied on a tree diagram?",
    options: [
      "Along each branch",
      "Across the diagram",
      "Only the first level",
      "Only the last level"
    ],
    correctIndex: 0,
    explanation: "Probabilities are multiplied along the branches."
  },
  {
    id: "combined-probability-16",
    question: "What must the probabilities on each set of branches from a point add up to?",
    options: ["0", "1", "2", "100"],
    correctIndex: 1,
    explanation: "All possible outcomes must total 1."
  },
  {
    id: "combined-probability-17",
    question: "A spinner has 4 equal sections numbered 1 to 4. It is spun twice. What is the probability of getting a 3 both times?",
    options: ["1/8", "1/4", "1/16", "1/2"],
    correctIndex: 2,
    explanation: "1/4 × 1/4 = 1/16."
  },
  {
    id: "combined-probability-18",
    question: "Which situation shows dependent events?",
    options: [
      "Rolling two dice",
      "Flipping two coins",
      "Taking two cards without replacement",
      "Spinning a spinner twice"
    ],
    correctIndex: 2,
    explanation: "Without replacement, probabilities change."
  },
  {
    id: "combined-probability-19",
    question: "Which situation shows independent events?",
    options: [
      "Taking socks from a drawer without replacement",
      "Choosing marbles without replacement",
      "Rolling a dice and flipping a coin",
      "Taking cards from a deck"
    ],
    correctIndex: 2,
    explanation: "The dice and coin do not affect each other."
  },
  {
    id: "combined-probability-20",
    question: "If P(A) = 0.7, what is P(not A)?",
    options: ["0.3", "1.7", "0.7", "0"],
    correctIndex: 0,
    explanation: "Probabilities must add up to 1."
  },
  {
    id: "combined-probability-21",
    question: "A coin is flipped twice. What is the probability of getting one head and one tail?",
    options: ["1/4", "1/2", "3/4", "1"],
    correctIndex: 1,
    explanation: "HT or TH are favourable outcomes: 2 out of 4."
  },
  {
    id: "combined-probability-22",
    question: "Which outcome is shown by the path H → T on a tree diagram?",
    options: [
      "Tail then head",
      "Two heads",
      "Head then tail",
      "Two tails"
    ],
    correctIndex: 2,
    explanation: "The order shows head first, then tail."
  },
  {
    id: "combined-probability-23",
    question: "Why are tree diagrams useful?",
    options: [
      "They show averages",
      "They organise multiple outcomes clearly",
      "They replace calculations",
      "They only show one event"
    ],
    correctIndex: 1,
    explanation: "Tree diagrams clearly show combined outcomes."
  },
  {
    id: "combined-probability-24",
    question: "If the probability of rain is 0.2 each day, what is the probability it rains on both Monday and Tuesday?",
    options: ["0.4", "0.2", "0.04", "0.8"],
    correctIndex: 2,
    explanation: "0.2 × 0.2 = 0.04."
  },
  {
    id: "combined-probability-25",
    question: "Which rule applies to independent events?",
    options: [
      "Add the probabilities",
      "Multiply the probabilities",
      "Subtract the probabilities",
      "Square the probabilities"
    ],
    correctIndex: 1,
    explanation: "Independent probabilities are multiplied."
  },
  {
    id: "combined-probability-26",
    question: "A spinner shows red with probability 0.3. It is spun twice. What is the probability of no reds?",
    options: ["0.09", "0.49", "0.7", "0.21"],
    correctIndex: 1,
    explanation: "P(no red) = 0.7 × 0.7 = 0.49."
  },
  {
    id: "combined-probability-27",
    question: "What is the probability of at least one head when flipping two coins?",
    options: ["1/4", "1/2", "3/4", "1"],
    correctIndex: 2,
    explanation: "All except TT: 3 outcomes out of 4."
  },
  {
    id: "combined-probability-28",
    question: "Which calculation gives the probability of A then B?",
    options: ["P(A) + P(B)", "P(A) × P(B)", "P(A) − P(B)", "P(B) ÷ P(A)"],
    correctIndex: 1,
    explanation: "Multiply along the branches for combined probability."
  },
  {
    id: "combined-probability-29",
    question: "A fair dice is rolled twice. What is the probability of getting two even numbers?",
    options: ["1/4", "1/6", "1/2", "1/9"],
    correctIndex: 0,
    explanation: "Even numbers: 3/6 each time, so 1/2 × 1/2 = 1/4."
  },
  {
    id: "combined-probability-30",
    question: "What is the total probability of all possible outcomes in a combined experiment?",
    options: ["0", "1/2", "1", "2"],
    correctIndex: 2,
    explanation: "All probabilities together must add up to 1."
  }
]
,
  "conditional-probability-higher": [
  {
    id: "cph-1",
    question: "What does P(A | B) mean?",
    options: [
      "The probability of A and B happening together",
      "The probability of A given that B has happened",
      "The probability of A or B happening",
      "The probability that B happens after A"
    ],
    correctIndex: 1,
    explanation: "P(A | B) means the probability of event A occurring given that B has already occurred."
  },
  {
    id: "cph-2",
    question: "Which formula represents conditional probability?",
    options: [
      "P(A ∪ B) = P(A) + P(B)",
      "P(A | B) = P(A) ÷ P(B)",
      "P(A | B) = P(A ∩ B) ÷ P(B)",
      "P(A ∩ B) = P(A) − P(B)"
    ],
    correctIndex: 2,
    explanation: "Conditional probability is calculated using P(A ∩ B) ÷ P(B)."
  },
  {
    id: "cph-3",
    question: "If P(B) = 0.4 and P(A ∩ B) = 0.1, what is P(A | B)?",
    options: [
      "0.04",
      "0.25",
      "0.4",
      "2.5"
    ],
    correctIndex: 1,
    explanation: "P(A | B) = 0.1 ÷ 0.4 = 0.25."
  },
  {
    id: "cph-4",
    question: "Which condition must be true to calculate P(A | B)?",
    options: [
      "P(A) = 0",
      "P(B) > 0",
      "A and B are independent",
      "A happens before B"
    ],
    correctIndex: 1,
    explanation: "You can only divide by P(B) if it is greater than zero."
  },
  {
    id: "cph-5",
    question: "If two events are independent, what is true about P(A | B)?",
    options: [
      "It equals P(A ∩ B)",
      "It equals P(B)",
      "It equals P(A)",
      "It equals 1"
    ],
    correctIndex: 2,
    explanation: "For independent events, knowing B has happened does not change the probability of A."
  },
  {
    id: "cph-6",
    question: "A card is drawn from a standard deck. What is P(Heart | Red)?",
    options: [
      "1/4",
      "1/2",
      "1/13",
      "3/4"
    ],
    correctIndex: 1,
    explanation: "There are 26 red cards and 13 are hearts, so the probability is 13 ÷ 26 = 1/2."
  },
  {
    id: "cph-7",
    question: "Which situation involves conditional probability?",
    options: [
      "Rolling a fair die",
      "Tossing two coins",
      "Choosing a student given they passed an exam",
      "Picking a random number from 1 to 10"
    ],
    correctIndex: 2,
    explanation: "The probability is affected by the condition that the student passed the exam."
  },
  {
    id: "cph-8",
    question: "If P(A ∩ B) = 0.18 and P(B) = 0.6, what is P(A | B)?",
    options: [
      "0.12",
      "0.3",
      "0.42",
      "0.78"
    ],
    correctIndex: 1,
    explanation: "0.18 ÷ 0.6 = 0.3."
  },
  {
    id: "cph-9",
    question: "Why is a tree diagram useful for conditional probability?",
    options: [
      "It removes the need for calculations",
      "It shows outcomes in order with probabilities",
      "It only works for independent events",
      "It always gives exact answers"
    ],
    correctIndex: 1,
    explanation: "Tree diagrams show how probabilities change after each event."
  },
  {
    id: "cph-10",
    question: "A bag has 3 red and 2 blue balls. One ball is taken and not replaced. What is P(Blue | Red first)?",
    options: [
      "2/5",
      "1/2",
      "2/4",
      "1/5"
    ],
    correctIndex: 2,
    explanation: "After removing a red ball, 2 blue balls remain out of 4 total, so the probability is 2/4."
  },
  {
    id: "cph-11",
    question: "What does P(A ∩ B) represent?",
    options: [
      "A or B happens",
      "A happens given B",
      "Both A and B happen",
      "Neither A nor B happens"
    ],
    correctIndex: 2,
    explanation: "P(A ∩ B) is the probability that both events occur."
  },
  {
    id: "cph-12",
    question: "If P(A | B) = 0.5 and P(B) = 0.4, what is P(A ∩ B)?",
    options: [
      "0.1",
      "0.2",
      "0.4",
      "0.9"
    ],
    correctIndex: 1,
    explanation: "P(A ∩ B) = 0.5 × 0.4 = 0.2."
  },
  {
    id: "cph-13",
    question: "When are two events dependent?",
    options: [
      "When they cannot both happen",
      "When one event affects the probability of the other",
      "When they have the same outcomes",
      "When both probabilities are equal"
    ],
    correctIndex: 1,
    explanation: "Dependent events affect each other’s probabilities."
  },
  {
    id: "cph-14",
    question: "Which probability changes when events are dependent?",
    options: [
      "The total probability",
      "The conditional probability",
      "The sample space size",
      "The number of outcomes"
    ],
    correctIndex: 1,
    explanation: "Conditional probability changes when one event affects another."
  },
  {
    id: "cph-15",
    question: "A box contains 5 pens, 2 of which are black. One pen is removed and is black. What is P(Black | first was black)?",
    options: [
      "1/5",
      "1/4",
      "2/5",
      "1/2"
    ],
    correctIndex: 1,
    explanation: "After one black pen is removed, 1 black pen remains out of 4 pens, so the probability is 1/4."
  },
  {
    id: "cph-16",
    question: "Which expression is equivalent to P(A ∩ B)?",
    options: [
      "P(A | B) × P(B)",
      "P(A) + P(B)",
      "P(A) ÷ P(B)",
      "P(A | B) − P(B)"
    ],
    correctIndex: 0,
    explanation: "Rearranging the formula gives P(A ∩ B) = P(A | B) × P(B)."
  },
  {
    id: "cph-17",
    question: "Why must probabilities on a tree diagram multiply along branches?",
    options: [
      "They represent independent events only",
      "They show conditional steps",
      "They simplify fractions",
      "They avoid overlap"
    ],
    correctIndex: 1,
    explanation: "Each branch shows a conditional probability, so they are multiplied."
  },
  {
    id: "cph-18",
    question: "If events A and B are independent and P(A) = 0.3, what is P(A | B)?",
    options: [
      "0",
      "0.15",
      "0.3",
      "0.6"
    ],
    correctIndex: 2,
    explanation: "For independent events, P(A | B) = P(A)."
  },
  {
    id: "cph-19",
    question: "Which value could NOT be a conditional probability?",
    options: [
      "0.25",
      "1",
      "−0.2",
      "0.8"
    ],
    correctIndex: 2,
    explanation: "Probabilities cannot be negative."
  },
  {
    id: "cph-20",
    question: "A class has 10 boys and 15 girls. If a student is known to be a girl, what is P(Year 11 | Girl) information missing?",
    options: [
      "Total students",
      "Number of boys",
      "Number of Year 11 girls",
      "Number of girls"
    ],
    correctIndex: 2,
    explanation: "You need to know how many girls are in Year 11 to calculate the conditional probability."
  },
  {
    id: "cph-21",
    question: "Which probability is needed to calculate P(A | B)?",
    options: [
      "P(A)",
      "P(A ∪ B)",
      "P(B | A)",
      "P(A ∩ B)"
    ],
    correctIndex: 3,
    explanation: "You must know the probability of both A and B happening."
  },
  {
    id: "cph-22",
    question: "What happens to probabilities on a tree diagram after an item is not replaced?",
    options: [
      "They stay the same",
      "They become equal",
      "They change",
      "They sum to more than 1"
    ],
    correctIndex: 2,
    explanation: "Without replacement, the probabilities change after each event."
  },
  {
    id: "cph-23",
    question: "If P(A ∩ B) = P(A) × P(B), what can you conclude?",
    options: [
      "Events are dependent",
      "Events are mutually exclusive",
      "Events are independent",
      "Events cannot happen together"
    ],
    correctIndex: 2,
    explanation: "This is the condition for independent events."
  },
  {
    id: "cph-24",
    question: "Why is conditional probability useful in real life?",
    options: [
      "It removes uncertainty",
      "It ignores previous outcomes",
      "It updates probabilities using known information",
      "It only works with numbers"
    ],
    correctIndex: 2,
    explanation: "Conditional probability adjusts outcomes when extra information is known."
  },
  {
    id: "cph-25",
    question: "Which situation makes events dependent?",
    options: [
      "Rolling two dice",
      "Replacing a ball after drawing",
      "Drawing cards without replacement",
      "Tossing a fair coin twice"
    ],
    correctIndex: 2,
    explanation: "Without replacement, the first outcome affects the next probability."
  },
  {
    id: "cph-26",
    question: "If P(B) = 0.5 and P(A | B) = 0.4, what is P(A ∩ B)?",
    options: [
      "0.2",
      "0.4",
      "0.45",
      "0.9"
    ],
    correctIndex: 0,
    explanation: "0.4 × 0.5 = 0.2."
  },
  {
    id: "cph-27",
    question: "Which statement is always true?",
    options: [
      "P(A | B) = P(B | A)",
      "P(A | B) ≤ 1",
      "P(A | B) ≥ P(A)",
      "P(A | B) = 0"
    ],
    correctIndex: 1,
    explanation: "All probabilities must be between 0 and 1."
  },
  {
    id: "cph-28",
    question: "Why are conditional probabilities often shown on the second branches of a tree diagram?",
    options: [
      "They depend on the first event",
      "They are always smaller",
      "They must add to 1",
      "They are optional"
    ],
    correctIndex: 0,
    explanation: "The second probabilities depend on what happened first."
  },
  {
    id: "cph-29",
    question: "If P(A | B) is larger than P(A), what does this suggest?",
    options: [
      "A and B are independent",
      "B increases the chance of A",
      "A prevents B",
      "A and B cannot happen together"
    ],
    correctIndex: 1,
    explanation: "Knowing B has occurred makes A more likely."
  },
  {
    id: "cph-30",
    question: "What is the final step when finding a conditional probability using a tree diagram?",
    options: [
      "Add all branch probabilities",
      "Multiply along the required path",
      "Divide by the total probability of the condition",
      "Square the probabilities"
    ],
    correctIndex: 2,
    explanation: "You divide by the probability of the given condition to find the conditional probability."
  }
]
,
};
