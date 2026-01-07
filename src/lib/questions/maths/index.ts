import { MathsQuestionsByTopic } from "../types";
import { algebraQuestions } from "./algebra";
import { numberQuestions } from "./number";
import { ratioQuestions } from "./ratio";
import { geometryQuestions } from "./geometry";
import { probabilityQuestions } from "./probability";
import { statisticsQuestions } from "./statistics";

export const mathsQuestions: MathsQuestionsByTopic = {
  algebra: algebraQuestions,
  number: numberQuestions,
  "ratio-proportion-and-rates": ratioQuestions,
  "geometry-and-measures": geometryQuestions,
  probability: probabilityQuestions,
  statistics: statisticsQuestions,
};
