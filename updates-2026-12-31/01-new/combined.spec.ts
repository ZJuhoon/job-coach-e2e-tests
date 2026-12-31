import { randomUUID } from "node:crypto";
import { test, expect, type Page } from "@playwright/test";

async function openSampleDiagnosis(page: Page, projectName: string) {
  const email = `e2e-${projectName}-${randomUUID()}@example.com`;
  await page.goto("/login");
  await page.getByPlaceholder("you@example.com").fill(email);
  await page.getByPlaceholder("PILOT2026").fill("PILOT2026");
  await page.getByRole("button", { name: "Send magic link" }).click();
  await page.getByTestId("magic-link").click();
  await expect(page).toHaveURL(/\/home/);

  await page.getByRole("link", { name: /get started|start/i }).first().click();
  const consent = page.getByTestId("consent-checkbox");
  const agree = page.getByRole("button", { name: "I agree, continue" });
  // The native checkbox can change before React attaches its consent handler.
  await expect(async () => {
    await consent.uncheck();
    await consent.check();
    await expect(agree).toBeEnabled({ timeout: 1_000 });
  }).toPass({ timeout: 15_000 });
  await agree.click();

  await page.getByTestId("fixture-select").selectOption("02-priya-backend.txt");
  await page.locator("#role").selectOption("backend_engineer");
  await page.getByRole("button", { name: "Fill sample JD" }).click();
  await expect(page.locator("#jd")).not.toHaveValue("");
  await page.getByRole("button", { name: "Run my diagnosis" }).click();
  await expect(page).toHaveURL(/\/diagnosis\//, { timeout: 90_000 });
  await expect(page.getByText("Priority gaps")).toBeVisible();
}
test("new career tools",async({page},info)=>{
 await openSampleDiagnosis(page, info.project.name);
 const target=page.url();
 await page.getByText(/JD keyword check/).click();
 await expect(page.getByText(/Matches use the role/)).toBeVisible();
 await page.getByText("Draft application materials").click();
 await page.getByLabel("Language",{exact:true}).selectOption("中文");
 await page.getByText("Generate draft").click();
 await expect(page.getByLabel("Editable draft")).toHaveValue(/您好/);
 await page.goto("/home");
 await page.getByText("Get a 15-minute AI plan").click();
 await expect(page.locator("aside ol li")).toHaveCount(3);
 await page.getByText("Hide for today").click();
 await expect(page.locator("aside")).toHaveCount(0);
 await page.getByText("Compare roles").click();
 await expect(page.locator("article")).toHaveCount(3);
 await page.getByRole("combobox").selectOption("business_ops");
 await page.goto(target);
  await page.getByRole("link", { name: /Next: my plan/ }).click();
  await page.getByRole("button", { name: "Generate my plan" }).click();
  await expect(page.getByText("Portfolio project").first()).toBeVisible({ timeout: 60_000 });

  await page.getByRole("link", { name: /Next: mock interview/ }).click();
  await page.getByRole("button", { name: "Start interview" }).click();
  const answer =
    "In my internship I first clarified the requirements with my mentor, then I designed the API endpoints and the database schema, because we needed to prevent double bookings. I wrote unit tests and integration tests, and the result was that the feature shipped on time with no bugs reported in the first month.";
  for (let q = 0; q < 6; q++) {
    await page.getByTestId("answer-box").fill(answer);
    await page.getByRole("button", { name: "Send answer" }).click();
    await expect(page.getByTestId("answer-box")).toHaveValue("", { timeout: 60_000 }).catch(() => {});
  }
  await expect(page.getByText("Interview score")).toBeVisible({ timeout: 60_000 });
 await page.getByText(/Review weak answers/).click();
 await page.locator("summary").first().click();
 await page.getByLabel("Practice answer").first().fill(answer);
 await page.getByText("Score retry").first().click();
 await expect(page.getByText(/Retry ·/).first()).toBeVisible();
});
