import { test, expect } from "@playwright/test";
import { isCorrectNumberAnswer } from "../src/components/mainContent/tests/oneTimeTest/shared/numberAnswer";
import { buildResultDetails } from "../src/components/mainContent/tests/oneTimeTest/test/utils/oneTimeTestScoring";

test("Equivalent numeric answers use the same rule for review and scoring", () => {
  for (const answer of ["2,5", "2.50", " 2.5 "]) {
    expect(isCorrectNumberAnswer(answer, "2.5")).toBe(true);
    expect(buildResultDetails({
      "1": { typeOfTask: "openAnswer", task: { text: "" }, correctAnswer: "2.5" },
    }, { "1": answer }).pointsForTasks["1"]).toBe(2);
  }
  expect(isCorrectNumberAnswer("-3,5", "-3.50")).toBe(true);
  expect(isCorrectNumberAnswer("0", "0.0")).toBe(true);
  expect(isCorrectNumberAnswer("2.6", "2.5")).toBe(false);
});

test("Blank and invalid answers do not count as zero", () => {
  for (const answer of ["", "  ", undefined, null, "abc", "Infinity", {}]) {
    expect(isCorrectNumberAnswer(answer, "0")).toBe(false);
    expect(buildResultDetails({
      "1": { typeOfTask: "openAnswer", task: { text: "" }, correctAnswer: "0" },
    }, { "1": answer }).pointsForTasks["1"]).toBe(0);
  }
  expect(isCorrectNumberAnswer("0", "")).toBe(false);
});
