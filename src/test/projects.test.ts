import { describe, expect, it } from "vitest";

import { filterProjects, projects } from "@/data/projects";

describe("project filters", () => {
  it("shows every project for All Projects", () => {
    expect(filterProjects(projects, undefined)).toHaveLength(5);
  });

  it("shows only the two image classification projects for that filter", () => {
    expect(filterProjects(projects, "Image Classification").map((p) => p.title)).toEqual([
      "Multi-Class Spice Image Classification",
      "Palm Oil Leaf Disease Detection",
    ]);
  });

  it("shows one project each for MLOps, ETL and Recommendation System", () => {
    expect(filterProjects(projects, "MLOps").map((p) => p.title)).toEqual([
      "Diabetes Prediction MLOps",
    ]);
    expect(filterProjects(projects, "ETL")).toHaveLength(1);
    expect(filterProjects(projects, "Recommendation System")).toHaveLength(1);
  });

  it("gives every project a GitHub link, and Diabetes Prediction MLOps two repositories", () => {
    expect(projects.every((p) => p.githubUrl?.startsWith("https://github.com/apriliaaamelani"))).toBe(true);
    const diabetes = projects.find((p) => p.title === "Diabetes Prediction MLOps");
    expect(diabetes?.repositories.map((r) => r.label)).toEqual([
      "Data Pipeline & CI",
      "Training, Tracking & Observability",
    ]);
    expect(diabetes?.githubUrl).toBe(diabetes?.repositories[0]?.url);
  });

  it("fills all nine detail sections for every project", () => {
    for (const { title, details } of projects) {
      const texts = [
        details.problem,
        details.objectives,
        details.dataset,
        details.methodology,
        details.contribution,
        details.results,
        ...details.screenshots.map((shot) => shot.caption),
      ];
      expect(details.screenshots.length, title).toBeGreaterThan(0);
      expect(texts.every((text) => Boolean(text?.trim())), title).toBe(true);
      expect(details.workflow.length, title).toBeGreaterThanOrEqual(5);
      expect(details.technologies.length, title).toBeGreaterThan(0);
    }
  });

  it("falls back to all projects for an unknown filter", () => {
    expect(filterProjects(projects, "Nonsense")).toHaveLength(5);
  });
});
