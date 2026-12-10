import { test, expect } from '@playwright/test';
import { apiUrl } from './helpers/toolshop-api';

// S11 in docs/test-plan.md, risk 10.
// Expected result: an unknown sort field is bad input from the client, so the API answers
// with a client error (4xx) and a message, not a server error (5xx).
// Source: the HTTP standard, RFC 9110 sections 15.5 and 15.6: 4xx means the client sent
// something wrong, 5xx means the server failed. My assumption A17 (400 with a clear message)
// is narrower and not yet confirmed by the product owner, so the test only checks for a 4xx.
// Read only: nothing is created, so there is nothing to clean up.
test('S11: unknown sort field gives a client error, not a server error', async ({ request }) => {
  // Known defect D4: GET /products?sort=bogus,asc returns 500 "Something went wrong".
  // Confirmed with curl and by this test on 10 December. Remove this line when D4 is fixed.
  test.fail(true, 'D4: unknown sort field returns 500');

  const response = await request.get(`${apiUrl}/products`, { params: { sort: 'bogus,asc' } });
  const body = await response.json();

  // Soft check, so the run also reports the message the API sent
  expect.soft(response.status(), 'an unknown sort field should give a 4xx client error').toBeGreaterThanOrEqual(400);
  expect.soft(response.status(), 'an unknown sort field should not give a 5xx server error').toBeLessThan(500);
  expect(body.message, 'the API should say what was wrong with the request').not.toBe('Something went wrong');
});
