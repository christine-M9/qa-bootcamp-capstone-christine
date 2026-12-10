import { test, expect } from '@playwright/test';
import { ProductsPage } from '../pages/ProductsPage';
import { searchAllPages } from './helpers/toolshop-api';

// S3 in docs/test-plan.md, risk 3.
// Expected result: after setting a price range and then searching, every result costs
// between the range's min and max, both ends included. The expected products come from the API.
// Source: product owner's answers, 10 December: search, category and price filters all apply
// together, and both ends of the price range are included.
// I move the slider with the keyboard (PageDown), not by dragging, so the test stays stable.
test('S3: search keeps the price range', async ({ page, request }) => {
  // Known defect D3: search ignores the price range.
  // With the max set to 80, searching "drill" also shows drills at 119.24 and 125.23,
  // and the slider jumps back to the default max of 100.
  // Confirmed by this test on 10 December. Remove this line when D3 is fixed.
  test.fail(true, 'D3: search ignores the price range');

  const products = new ProductsPage(page);
  const term = 'drill';

  await products.open();
  await products.lowerMaxPrice();
  const range = await products.priceRange();

  // Expected: the search results inside the range the slider shows
  const found = await searchAllPages(request, term);
  const expectedNames = found
    .filter((product) => Number(product.price) >= range.min && Number(product.price) <= range.max)
    .map((product) => product.name)
    .sort();
  expect(expectedNames.length, `"${term}" should find a product inside ${range.min} to ${range.max}`).toBeGreaterThan(0);
  expect(found.length, `"${term}" should also find a product outside ${range.min} to ${range.max}`).toBeGreaterThan(
    expectedNames.length,
  );

  await products.search(term);
  await expect(products.searchCaption).toContainText(term);

  // Soft check, so the run also reports which products show
  expect.soft(await products.priceRange(), 'the slider should still show the same range').toEqual(range);
  await expect
    .poll(async () => (await products.names()).sort(), {
      message: `only products from ${range.min} to ${range.max} that match "${term}" should show`,
    })
    .toEqual(expectedNames);
});
