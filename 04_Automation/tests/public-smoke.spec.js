const { test, expect } = require("@playwright/test");

test("public homepage loads and exposes the main audience sections", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/CampusPe.*Jobs, internships and colleges/i);
  await expect(page.getByRole("heading", { name: /Connect 10X Faster/i })).toBeVisible();
  await expect(page.getByRole("heading", { name: /I'm Looking for a Job/i })).toBeVisible();
  await expect(page.getByRole("heading", { name: /I'm Hiring/i })).toBeVisible();
});

test("signup presents the advertised account roles", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Sign Up" }).click();

  const dialog = page.getByRole("dialog", { name: "Welcome to CampusPe" });
  await expect(dialog.getByRole("button", { name: /Candidate/ })).toBeVisible();
  await expect(dialog.getByRole("button", { name: /I Represent a College/ })).toBeVisible();
  await expect(dialog.getByRole("button", { name: /I'm Hiring|I’m Hiring/ })).toBeVisible();
});

test("candidate registration form shows the expected input controls", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Sign Up" }).click();
  await page.getByRole("dialog", { name: "Welcome to CampusPe" })
    .getByRole("button", { name: /^Candidate/ }).click();

  const dialog = page.getByRole("dialog", { name: "Create Account" });
  await expect(dialog.getByRole("textbox", { name: "Name" })).toBeVisible();
  await expect(dialog.getByRole("textbox", { name: /Mobile/ })).toBeVisible();
  await expect(dialog.getByRole("textbox", { name: "Email" })).toBeVisible();
  await expect(dialog.getByRole("textbox", { name: "Password" })).toBeVisible();
  await expect(dialog.getByRole("button", { name: "Create Account" })).toBeDisabled();
});

test("sign-in dialog exposes email, password, remember-me, and recovery controls", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Sign In" }).click();

  const dialog = page.getByRole("dialog", { name: /Welcome Back/ });
  await expect(dialog.getByRole("textbox", { name: "Email Address" })).toBeVisible();
  await expect(dialog.getByRole("textbox", { name: "Password" })).toBeVisible();
  await expect(dialog.getByRole("checkbox", { name: "Remember me" })).toBeVisible();
  await expect(dialog.getByRole("button", { name: "Forgot password?" })).toBeVisible();
  await expect(dialog.getByRole("button", { name: "Sign In" })).toBeDisabled();
});

test("password visibility control toggles the registration password input", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Sign Up" }).click();
  await page.getByRole("dialog", { name: "Welcome to CampusPe" })
    .getByRole("button", { name: /^Candidate/ }).click();

  const dialog = page.getByRole("dialog", { name: "Create Account" });
  const password = dialog.getByRole("textbox", { name: "Password" });
  await expect(password).toHaveAttribute("type", "password");
  await dialog.getByRole("button", { name: "Show password" }).click();
  await expect(dialog.getByRole("textbox", { name: "Password" })).toHaveAttribute("type", "text");
});

test("registration email input identifies malformed email without submitting", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Sign Up" }).click();
  await page.getByRole("dialog", { name: "Welcome to CampusPe" })
    .getByRole("button", { name: /^Candidate/ }).click();

  const dialog = page.getByRole("dialog", { name: "Create Account" });
  const email = dialog.getByRole("textbox", { name: "Email" });
  await email.fill("not-an-email");
  expect(await email.evaluate(input => input.validity.typeMismatch)).toBe(true);
  await expect(dialog.getByRole("button", { name: "Create Account" })).toBeDisabled();
});

test("landing page has no horizontal overflow at target viewport widths", async ({ page }) => {
  await page.goto("/");
  for (const width of [320, 375, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(scrollWidth, `horizontal overflow at ${width}px`).toBeLessThanOrEqual(width);
    await expect(page.getByRole("heading", { name: /Connect 10X Faster/i })).toBeVisible();
  }
});

test("signup dialog supports keyboard traversal and Escape dismissal", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Sign Up" }).click();
  await page.getByRole("dialog", { name: "Welcome to CampusPe" })
    .getByRole("button", { name: /^Candidate/ }).click();

  const dialog = page.getByRole("dialog", { name: "Create Account" });
  await page.keyboard.press("Tab");
  await expect(dialog.getByRole("button", { name: "Close" })).toBeFocused();
  for (let index = 0; index < 8; index += 1) {
    await page.keyboard.press("Tab");
  }
  expect(await page.evaluate(() => Boolean(document.activeElement?.closest('[role="dialog"]')))).toBe(true);
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
});

test("public opportunity preview shows mixed college and career cards", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "CampusPe Opportunity Feed" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "IIM Bangalore" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Product Intern" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Marketing Gig" })).toBeVisible();
});
