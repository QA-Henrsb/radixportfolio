import { test, expect, Page } from '@playwright/test';

/**
 * Radix — Contact form E2E
 *
 * Target: https://radixeng.com.br/contato (WordPress + Elementor, PT-BR).
 * The contact form is a HubSpot form embedded in an iframe
 * (iframe.hs-form-iframe), so it is accessed with Playwright's
 * `frameLocator`. Fields are targeted by their stable `name` attribute.
 *
 * Production safety: the form is filled but intentionally NOT submitted,
 * to avoid creating artificial leads in the production CRM. The full
 * submission scenario is documented via `test.skip` at the end.
 */

const CONTACT_URL = 'https://radixeng.com.br/contato';

/** Dismiss the cookie/consent banner if it is shown. */
async function acceptCookiesIfPresent(page: Page) {
  const consent = page
    .getByRole('button', { name: /aceitar tudo|aceitar|concordo|aceito/i })
    .first();

  if (await consent.isVisible().catch(() => false)) {
    await consent.click().catch(() => {});
  }
}

/** Locator for the HubSpot form iframe. */
function form(page: Page) {
  return page.frameLocator('iframe.hs-form-iframe');
}

test.describe('Radix — Contact Form', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://radixeng.com.br/');
    await acceptCookiesIfPresent(page);
  });

  test('should navigate to the contact page through the "Contato" menu link', async ({ page }) => {
    const contactLink = page
      .getByRole('link', { name: /^contato$/i })
      .first();

    await expect(contactLink).toBeVisible();
    await contactLink.click();

    await expect(page).toHaveURL(/\/contato/);
    await expect(
      page.getByRole('heading', { name: /contato/i }).first()
    ).toBeVisible();
  });

  test('should display the contact form with its main fields', async ({ page }) => {
    await page.goto(CONTACT_URL);
    await acceptCookiesIfPresent(page);

    const f = form(page);

    // Wait for the HubSpot form (inside the iframe) to load.
    await expect(f.locator('input[name="firstname"]')).toBeVisible({ timeout: 15000 });
    await expect(f.locator('input[name="lastname"]')).toBeVisible();
    await expect(f.locator('input[name="email"]')).toBeVisible();
    await expect(f.locator('input[name="company"]')).toBeVisible();
    await expect(f.locator('input[name="mobilephone"]')).toBeVisible();
    await expect(f.locator('select[name="select_your_position"]')).toBeVisible();
    await expect(f.locator('select[name="select_your_industry"]')).toBeVisible();
    await expect(f.locator('select[name="assunto_de_interesse"]')).toBeVisible();
    await expect(f.locator('textarea[name="message"]')).toBeVisible();
    await expect(f.locator('input[type="submit"]')).toBeVisible();
  });

  test('should fill the contact form with valid data without submitting', async ({ page }) => {
    await page.goto(CONTACT_URL);
    await acceptCookiesIfPresent(page);

    const f = form(page);

    const firstName = f.locator('input[name="firstname"]');
    const lastName = f.locator('input[name="lastname"]');
    const email = f.locator('input[name="email"]');
    const phone = f.locator('input[name="mobilephone"]');
    const company = f.locator('input[name="company"]');
    const position = f.locator('select[name="select_your_position"]');
    const industry = f.locator('select[name="select_your_industry"]');
    const subject = f.locator('select[name="assunto_de_interesse"]');
    const message = f.locator('textarea[name="message"]');

    // Wait for the HubSpot form to load.
    await expect(firstName).toBeVisible({ timeout: 15000 });

    // Fill the contact form.
    await firstName.fill('QA');
    await lastName.fill('Portfolio Test');
    await email.fill('qa.portfolio@example.com');
    await phone.fill('+5521999999999');
    await company.fill('QA Portfolio');
    await position.selectOption('Engineer');
    await industry.selectOption('Power & Gas');
    await subject.selectOption('Atendimento Comercial');
    await message.fill('Automated QA portfolio test — not submitted.');

    // Validate that the entered values were populated correctly.
    await expect(firstName).toHaveValue('QA');
    await expect(lastName).toHaveValue('Portfolio Test');
    await expect(email).toHaveValue('qa.portfolio@example.com');
    await expect(phone).toHaveValue('+5521999999999');
    await expect(company).toHaveValue('QA Portfolio');
    await expect(position).toHaveValue('Engineer');
    await expect(industry).toHaveValue('Power & Gas');
    await expect(subject).toHaveValue('Atendimento Comercial');
    await expect(message).toHaveValue('Automated QA portfolio test — not submitted.');

    // The form is intentionally NOT submitted (production CRM safety).
  });

  test.skip('should submit the contact form and display the success message', async ({ page }) => {
    await page.goto(CONTACT_URL);
    await acceptCookiesIfPresent(page);

    const f = form(page);

    const firstName = f.locator('input[name="firstname"]');
    await expect(firstName).toBeVisible({ timeout: 15000 });

    await firstName.fill('QA');
    await f.locator('input[name="lastname"]').fill('Portfolio Test');
    await f.locator('input[name="email"]').fill('qa.portfolio@example.com');
    await f.locator('input[name="mobilephone"]').fill('+5521999999999');
    await f.locator('input[name="company"]').fill('QA Portfolio');
    await f.locator('select[name="select_your_position"]').selectOption('Engineer');
    await f.locator('select[name="select_your_industry"]').selectOption('Power & Gas');
    await f.locator('select[name="assunto_de_interesse"]').selectOption('Atendimento Comercial');
    await f.locator('textarea[name="message"]').fill('Automated QA portfolio test.');

    // Required legal consent checkbox.
    await f.locator('input[type="checkbox"]').first().check();

    // NOTE: the form is protected by reCAPTCHA, so an automated submission
    // is not expected to complete without solving the challenge. This test
    // documents the flow and remains skipped for production CRM safety.
    await f.locator('input[type="submit"]').click();

    await expect(
      f.getByText(/obrigad|recebemos|sucesso|em breve/i).first()
    ).toBeVisible({ timeout: 15000 });
  });
});
