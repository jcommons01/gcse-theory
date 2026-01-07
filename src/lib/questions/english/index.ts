import { MathsQuestionsByTopic } from "../types";
import { englishReadingQuestions } from "./reading";
import { englishWritingQuestions } from "./writing";
import { englishSpagQuestions } from "./spag";
import { englishTechniquesQuestions } from "./techniques";

// Reusing the same shape type (topicId -> subtopicId -> questions[])
export const englishQuestions: MathsQuestionsByTopic = {
  reading: englishReadingQuestions,
  writing: englishWritingQuestions,
  spag: englishSpagQuestions,
  techniques: englishTechniquesQuestions,
};
