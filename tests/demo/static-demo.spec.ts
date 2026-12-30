import { test, expect } from "@playwright/test";
for (const viewport of [
  { width: 1440, height: 900 },
  { width: 390, height: 844 },
  { width: 768, height: 900 },
]) {
  test(`public pages and demo flows ${viewport.width}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    const external: string[] = [];
    page.on("request", (r) => {
      if (
        !r.url().startsWith("http://127.0.0.1:4361") &&
        !r.url().startsWith("data:")
      )
        external.push(r.url());
    });
    await page.goto("/");
    await expect(
      page.getByRole("link", { name: "Acceso del equipo" }),
    ).toHaveCount(0);
    await expect(page.locator(".demo-disclosure")).toHaveCount(0);
    await expect(
      page.getByText("Contenido de ejemplo. No se realizan trámites reales.", {
        exact: true,
      }),
    ).toBeVisible();
    await expect(
      page.getByRole("link", {
        name: "Ver curso: Análisis de datos con Python",
      }),
    ).toBeVisible();
    await page.goto("/cursos/");
    await expect(
      page.getByRole("link", { name: "Acceso del equipo" }),
    ).toHaveCount(0);
    await expect(
      page.getByRole("link", {
        name: "Ver curso: Análisis de datos con Python",
      }),
    ).toBeVisible();
    await page
      .getByRole("link", { name: "Ver curso: Análisis de datos con Python" })
      .click();
    await expect(
      page.getByRole("heading", {
        name: "Análisis de datos con Python",
        exact: true,
      }),
    ).toBeVisible();
    await page
      .getByRole("button", { name: "Simular registro de interés" })
      .click();
    await expect(
      page.getByText("Registro de ejemplo creado.", { exact: false }),
    ).toBeVisible();
    await page.goto("/certificados/verificar/");
    await expect(
      page.getByRole("link", { name: "Acceso del equipo" }),
    ).toHaveCount(0);
    await page
      .getByRole("button", { name: "Usar código de ejemplo:", exact: false })
      .click();
    await page.getByRole("button", { name: "Verificar", exact: true }).click();
    await expect(
      page.getByText("Credencial de ejemplo encontrada"),
    ).toBeVisible();
    await page.goto("/login/");
    await page.getByRole("link", { name: /Administración/ }).click();
    await expect(
      page.getByRole("heading", { name: "Cursos", exact: true }),
    ).toBeVisible();
    await page.getByRole("button", { name: "Preinscripciones" }).click();
    await page
      .getByRole("button", { name: "Confirmar inscripción", exact: true })
      .click();
    await expect(
      page.getByText("Cambio guardado en esta demostración."),
    ).toBeVisible();
    await page.getByRole("button", { name: "Instructor", exact: true }).click();
    await expect(
      page.getByRole("heading", { name: "Asistencia", exact: true }),
    ).toBeVisible();
    await page.getByRole("checkbox").nth(1).check();
    await expect(page.getByRole("checkbox").nth(1)).toBeChecked();
    await page.getByRole("button", { name: "Restablecer demo" }).click();
    await expect(page.getByRole("checkbox").nth(1)).not.toBeChecked();
    expect(external).toEqual([]);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth + 1,
      ),
    ).toBe(true);
  });
}
