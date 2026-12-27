import { describe, expect, it } from "vitest";

import { filterProjects, projects } from "@/data/projects";

describe("project filters", () => {
  it("shows every project for All Projects", () => {
    expect(filterProjects(projects, undefined)).toHaveLength(5);
  });

  it("shows only the two image classification projects for that filter", () => {
    expect(filterProjects(projects, "Image Classification").map((p) => p.title)).toEqual([
      "Palm Oil Leaf Disease Detection",
      "Spice Image Classification",
    ]);
  });

  it("shows one project each for MLOps, ETL and Recommendation System", () => {
    expect(filterProjects(projects, "MLOps").map((p) => p.title)).toEqual([
      "Diabetes Prediction MLOps",
    ]);
    expect(filterProjects(projects, "ETL")).toHaveLength(1);
    expect(filterProjects(projects, "Recommendation System")).toHaveLength(1);
  });

  it("falls back to all projects for an unknown filter", () => {
    expect(filterProjects(projects, "Nonsense")).toHaveLength(5);
  });
});
