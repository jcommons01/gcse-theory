import { MathsQuestionsByTopic } from "../types";
import { biologyQuestions } from "./biology";
import { chemistryQuestions } from "./chemistry";
import { physicsQuestions } from "./physics";

export const scienceQuestions: MathsQuestionsByTopic = {
  biology: biologyQuestions,
  chemistry: chemistryQuestions,
  physics: physicsQuestions,
};
