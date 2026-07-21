import { test, expect } from '@playwright/test';

/**
 * Radix — Contact page HTTP/API test
 *
 * Validates the Contact page endpoint at the HTTP layer:
 * status code, successful response, content type, and that the
 * page markup was returned (contains the "Contato" content and the
 * "nossos-escritorios" section anchor).
 *
 * Production safety: no POST submission is performed. Submitting the
 * form endpoint would risk creating artificial leads in the production
 * CRM, so this test only verifies that the contact page loads.
 */

const CONTACT_URL = 'https://radixeng.com.br/contato';

test.describe('Radix — Contact Page API', () => {
  test('should return a successful response for the contact page', async ({ request }) => {
    const response = await request.get(CONTACT_URL);

    expect(response.status()).toBe(200);
    expect(response.ok()).toBeTruthy();

    const contentType = response.headers()['content-type'];
    expect(contentType).toContain('text/html');

    const body = await response.text();

    // The page title/content references "Contato".
    expect(body).toContain('Contato');

    // The offices section anchor targeted by the contact CTA.
    expect(body).toContain('nossos-escritorios');
  });
});
