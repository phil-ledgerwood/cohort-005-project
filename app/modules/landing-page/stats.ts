export type LandingStatIcon = "courses" | "categories" | "pace";

export type LandingStat = {
  icon: LandingStatIcon;
  value: string;
  label: string;
};

export type LandingStatsInput = {
  totalCourses: number;
  totalCategories: number;
};

/**
 * The figures in the landing page's stats band, left to right.
 *
 * Labels follow the count, so a catalogue with one course does not claim
 * "1 Available Courses".
 */
export function landingStats({
  totalCourses,
  totalCategories,
}: LandingStatsInput): LandingStat[] {
  return [
    {
      icon: "courses",
      value: String(totalCourses),
      label: totalCourses === 1 ? "Available course" : "Available courses",
    },
    {
      icon: "categories",
      value: String(totalCategories),
      label: totalCategories === 1 ? "Category" : "Categories",
    },
    { icon: "pace", value: "Self-paced", label: "Learn on your schedule" },
  ];
}
