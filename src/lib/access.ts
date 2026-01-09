// src/lib/access.ts
export type SubjectKey = "maths" | "english" | "science";

/**
 * Free rules:
 * - Maths: first 3 subtopics free in topic "number"
 * - English: first 3 subtopics free in topic "reading"
 * - Science: first 1 subtopic free in each topic "biology" | "chemistry" | "physics"
 */
const FREE_COUNTS: Record<SubjectKey, Record<string, number>> = {
  maths: {
    number: 3,
  },
  english: {
    reading: 3,
  },
  science: {
    biology: 1,
    chemistry: 1,
    physics: 1,
  },
};

export function getFreeCount(subject: SubjectKey, topicId: string): number {
  return FREE_COUNTS[subject]?.[topicId] ?? 0;
}

export function canAccessSubtopic(args: {
  isPro: boolean;
  subject: SubjectKey;
  topicId: string;
  subtopicIndex: number;
}): boolean {
  const { isPro, subject, topicId, subtopicIndex } = args;
  if (isPro) return true;

  const freeCount = getFreeCount(subject, topicId);
  return subtopicIndex >= 0 && subtopicIndex < freeCount;
}

export function isSubtopicLocked(args: {
  isPro: boolean;
  subject: SubjectKey;
  topicId: string;
  subtopicIndex: number;
}): boolean {
  return !canAccessSubtopic(args);
}
