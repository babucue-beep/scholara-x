import { test, expect } from "@playwright/test";

test.describe("Scholara X Smoke Tests", () => {
  test("all routes have zero horizontal overflow across mobile, tablet, and desktop", async ({
    page,
  }) => {
    const viewports = [
      { width: 360, height: 800 },
      { width: 768, height: 1024 },
      { width: 1280, height: 800 },
    ];
    const routes = [
      "/",
      "/onboarding",
      "/syllabus",
      "/planner",
      "/demo",
      "/squad",
      "/scheduler",
      "/profile",
      "/digest",
      "/modules/math-ch04-quadratic-equations",
    ];

    for (const vp of viewports) {
      await page.setViewportSize(vp);
      for (const route of routes) {
        await page.goto(route);
        const hasOverflow = await page.evaluate(
          () => document.documentElement.scrollWidth > window.innerWidth
        );
        expect(hasOverflow, `Overflow on ${route} at ${vp.width}x${vp.height}`).toBe(false);
      }
    }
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
