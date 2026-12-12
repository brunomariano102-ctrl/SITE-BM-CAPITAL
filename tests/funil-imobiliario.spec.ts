import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.route("https://dattacrm.com.br/form/**", async (route) =>
    route.fulfill({
      status: 200,
      contentType: "text/html; charset=utf-8",
      body: "<!doctype html><html lang=\"pt-BR\"><body><main>Datta form fixture</main></body></html>",
    }),
  );
});

test("landing imobiliária apresenta o CTA e incorpora o formulário Datta", async ({
  page,
}) => {
  await page.goto("/saindo-do-aluguel-com-consorcio");

  await expect(
    page.getByRole("heading", { name: "Seu próximo endereço pode ser seu." }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Solicite o contato de um especialista" }).first(),
  ).toHaveAttribute("href", "#contato");
  await expect(
    page.getByRole("heading", { name: "Solicite o contato de um especialista" }),
  ).toBeVisible();
  await expect(
    page.getByTitle("Formulário para solicitar contato da BM Capital"),
  ).toBeVisible();
  await expect(page.frameLocator("iframe").getByText("Datta form fixture")).toBeVisible();
  await expect(page.getByText(/Não pedimos CPF ou RG/)).toBeVisible();
});

test("o iframe leva origem sem copiar respostas ou IDs de publicidade", async ({
  page,
}) => {
  await page.goto(
    "/saindo-do-aluguel-com-consorcio?utm_source=teste&utm_campaign=ficticia&fbclid=fake-click&name=Bruno%20Teste&phone=73999999999",
  );

  const frame = page.getByTitle("Formulário para solicitar contato da BM Capital");
  await expect(frame).toBeVisible();
  const src = new URL((await frame.getAttribute("src")) ?? "");

  expect(src.hostname).toBe("dattacrm.com.br");
  expect(src.searchParams.get("crm_embed")).toBe("1");
  expect(src.searchParams.get("utm_source")).toBe("teste");
  expect(src.searchParams.get("utm_campaign")).toBe("ficticia");
  expect(src.searchParams.has("fbclid")).toBe(false);
  expect(src.searchParams.has("name")).toBe(false);
  expect(src.searchParams.has("phone")).toBe(false);
  expect(src.searchParams.has("ga_client_id")).toBe(false);
  expect(src.searchParams.has("session_key")).toBe(false);
});

test("a landing não cria rolagem horizontal em largura estreita", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 780 });
  await page.goto("/saindo-do-aluguel-com-consorcio");
  await expect(page.getByRole("heading", { name: "Solicite o contato de um especialista" })).toBeVisible();

  const widths = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    content: document.documentElement.scrollWidth,
  }));
  expect(widths.content).toBeLessThanOrEqual(widths.viewport);
});

test("link alternativo conserva UTMs sem repassar campos do visitante", async ({ page }) => {
  await page.goto("/saindo-do-aluguel-com-consorcio?utm_source=ig&utm_medium=paid_social&utm_campaign=bm_saindo_aluguel_01&utm_content=video01&phone=000&fbclid=teste&utm_term=teste%40example.org");
  const link = page.getByRole("link", { name: "abri-lo em outra aba" });
  await expect(link).toHaveAttribute("href", /utm_content=video01/);
  const url = new URL((await link.getAttribute("href"))!);
  expect(Object.fromEntries(url.searchParams)).toEqual({
    utm_source: "ig", utm_medium: "paid_social", utm_campaign: "bm_saindo_aluguel_01", utm_content: "video01"
  });
});
