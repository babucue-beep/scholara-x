import { test, expect } from "@playwright/test";

test.describe("Scholara X Smoke Tests", () => {
  test("home page loads pilot chapters without horizontal overflow on mobile", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto("/");

    await expect(page.getByText("Scholara X Live Classroom")).toBeVisible();
    await expect(page.getByText("Quadratic Equations")).toBeVisible();
    await expect(page.getByText("Light – Reflection & Refraction")).toBeVisible();

    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(hasOverflow).toBe(false);
  });

  test("pilot classrooms render interactive SVG widgets and Mistake Mirror", async ({
    page,
  }) => {
    await page.goto("/modules/math-ch04-quadratic-equations");
    await expect(page.getByRole("img", { name: "Parabola graph" })).toBeVisible();
    await expect(page.getByText("Live Poll & Mistake Mirror")).toBeVisible();

    await page.goto("/modules/sci-ch09-light-reflection-refraction");
    await expect(
      page.getByRole("img", { name: "Spherical mirror ray diagram" })
    ).toBeVisible();
  });

  test("exam runner auto-saves answers across reload and populates 72h digest", async ({
    page,
  }) => {
    await page.goto("/exam/math-ch04-quadratic-equations");
    await page.getByRole("button", { name: "No real roots" }).click();

    await page.reload();
    await expect(
      page.getByRole("button", { name: "No real roots" })
    ).toHaveClass(/border-indigo-600/);

    await page.getByRole("button", { name: "Submit Module Exam" }).click();
    await expect(page.getByText(/Exam Result:/)).toBeVisible();

    await page.goto("/digest");
    await expect(page.getByText("72-Hour Remediation Queue")).toBeVisible();
  });
});
