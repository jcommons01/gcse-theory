export type MCQQuestion = {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

export type TopicQuestionMap = Record<
  string, // subtopicId
  MCQQuestion[]
>;

export type MathsQuestionsByTopic = Record<
  string, // topicId
  TopicQuestionMap
>;
