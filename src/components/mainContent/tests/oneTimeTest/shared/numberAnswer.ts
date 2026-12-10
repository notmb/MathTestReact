const normalizeNumberAnswer = (value: unknown): number | null => {
  if (typeof value !== "string" && typeof value !== "number") return null;
  const text = String(value).replace(",", ".").trim();
  if (text === "") return null;
  const number = Number(text);
  return Number.isFinite(number) ? number : null;
};

export const isCorrectNumberAnswer = (answer: unknown, expected: unknown) => {
  const actualNumber = normalizeNumberAnswer(answer);
  const expectedNumber = normalizeNumberAnswer(expected);
  return (
    actualNumber !== null &&
    expectedNumber !== null &&
    actualNumber === expectedNumber
  );
};
