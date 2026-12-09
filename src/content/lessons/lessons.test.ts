import { describe, expect, it } from "vitest";
import { LESSONS } from ".";

it("has unique lesson ids", () => {
  const ids = LESSONS.map((lesson) => lesson.id);

  expect(new Set(ids).size).toBe(ids.length);
});

describe.each(LESSONS)("lesson $id", (lesson) => {
  it("has a title, content and a stated source", () => {
    expect(lesson.title.trim()).not.toBe("");
    expect(lesson.blocks.length).toBeGreaterThan(0);
    expect(lesson.references.length).toBeGreaterThan(0);
  });

  it("never points the learner to a class or material they do not have", () => {
    const text = JSON.stringify(lesson).toLowerCase();

    expect(text).not.toMatch(/da aula|como vimos|na aula|em sala/);
  });

});
