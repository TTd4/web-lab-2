import { chromium } from "playwright";
const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    viewport: { width: 1280, height: 900 },
  });
  const shot = (name) =>
    page.screenshot({ path: "screenshots/" + name + ".png" });
  await page.goto(process.env.APP_URL || "http://localhost:3000");
  await page.locator("article h2 a").first().waitFor();
  await shot("feed");
  await page.locator("article h2 a").first().click();
  await page.locator("article h1").waitFor();
  await shot("detail");
  await page.getByText("Написать", { exact: false }).first().click();
  const title = page.getByLabel("Заголовок");
  await title.fill("Прогулка по зимней Москве");
  await page
    .getByLabel("Текст")
    .fill("После первого снегопада мы прошли от парка до набережной.");
  await page.getByLabel("Теги через запятую").fill("зима, город");
  await shot("create");
  await page.getByText("Сохранить").click();
  await page
    .getByRole("heading", { name: "Прогулка по зимней Москве" })
    .waitFor();
  await page.getByText("Изменить").click();
  await title.fill("Москва после снегопада");
  await shot("edit");
  await page.getByText("Сохранить").click();
  await page.getByRole("heading", { name: "Москва после снегопада" }).waitFor();
  await shot("saved");
  page.once("dialog", (dialog) => dialog.accept());
  await page.getByText("Удалить").click();
  await page.getByText("Публикация удалена").waitFor();
  await shot("deleted");
} finally {
  await browser.close();
}
