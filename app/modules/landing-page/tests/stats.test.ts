import { describe, it, expect } from "vitest";
import { landingStats } from "../stats";

describe("landingStats", () => {
  it("lists courses, categories, then pace", () => {
    expect(landingStats({ totalCourses: 12, totalCategories: 4 })).toEqual([
      { icon: "courses", value: "12", label: "Available courses" },
      { icon: "categories", value: "4", label: "Categories" },
      { icon: "pace", value: "Self-paced", label: "Learn on your schedule" },
    ]);
  });

  it("uses the singular for a count of one", () => {
    const [courses, categories] = landingStats({
      totalCourses: 1,
      totalCategories: 1,
    });
    expect(courses.label).toBe("Available course");
    expect(categories.label).toBe("Category");
  });

  it("uses the plural for a count of zero", () => {
    const [courses, categories] = landingStats({
      totalCourses: 0,
      totalCategories: 0,
    });
    expect(courses).toMatchObject({ value: "0", label: "Available courses" });
    expect(categories).toMatchObject({ value: "0", label: "Categories" });
  });
});
