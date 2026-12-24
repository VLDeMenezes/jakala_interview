import { expect, test } from "@playwright/test";

test.describe("catalog journey", () => {
  test("loads the catalog with accessible SEO content", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Flores para llenar de vida tus espacios",
    );
    await expect(page.getByRole("searchbox", { name: "Buscar productos" })).toBeVisible();
    await expect(page.getByRole("region", { name: "Catálogo de flores" })).toBeVisible();
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /flores/i);
  });

  test("filters the catalog through the URL", async ({ page }) => {
    await page.goto("/");

    const search = page.getByRole("searchbox", { name: "Buscar productos" });
    await search.fill("orquídea");

    await expect(page).toHaveURL(/\?q=orqu%C3%ADdea|\?q=orquídea/);
    await expect(search).toHaveValue("orquídea");
    await expect(page.getByRole("heading", { name: "Orquídea" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Rosa de damasco" })).toHaveCount(0);
  });

  test("navigates from a product card to its detail page", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "Ver detalles de Orquídea" }).click();

    await expect(page).toHaveURL(/\/products\/ZmGrkLRPXOTpxsU4jjAcv$/);
    await expect(page.getByRole("heading", { level: 1, name: "Orquídea" })).toBeVisible();
    await expect(page.getByRole("navigation", { name: "Migas de pan" })).toBeVisible();

    const jsonLd = await page.locator('script[type="application/ld+json"]').textContent();
    expect(JSON.parse(jsonLd ?? "{}")).toMatchObject({
      "@type": "Product",
      name: "Orquídea",
      sku: "ZmGrkLRPXOTpxsU4jjAcv",
    });
  });

  test("shows a clear state for an unavailable product", async ({ page }) => {
    await page.goto("/products/not-found");

    await expect(page.getByText("No encontramos este producto.", { exact: true })).toBeVisible();
    await expect(page.getByRole("link", { name: "Volver al catálogo" })).toBeVisible();
    await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(0);
  });
});
