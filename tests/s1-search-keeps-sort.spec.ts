import { test, expect } from '@playwright/test';
import { ProductsPage } from '../pages/ProductsPage';

// S1 in docs/test-plan.md, risk 1.
// Expected result: after sorting by Price (Low - High) and then searching,
// the results are in rising price order and the sort box still shows Price (Low - High).
// Source: product owner's answers, 10 December: search, filters and sort all apply together,
// and sort applies to all results. Brief lines 1 and 3 (R5, R6 in the plan).
test('S1: search keeps the sort, Price (Low - High)', async ({ page }) => {
  // Known defect D1: search ignores the sort the shopper chose.
  // The sort box still shows Price (Low - High), but the results come back unsorted.
  // The UI sends only {"q":"drill"} to /products/search, and the API ignores sort on search.
  // Confirmed by hand and by this test on 10 December. Remove this line when D1 is fixed.
  test.fail(true, 'D1: search ignores the sort the shopper chose');

  const products = new ProductsPage(page);
  const term = 'drill';

  await products.open();
  await products.sortBy('Price (Low - High)');
  await products.search(term);

  await expect(products.searchCaption).toContainText(term);

  // Wait until the list shows the search results, not the old home page list.
  // An empty list fails here, so the order check below always has something to check.
  await expect
    .poll(
      async () => {
        const names = await products.names();
        return names.length > 0 && names.every((name) => name.toLowerCase().includes(term));
      },
      { message: `the list should show only products with "${term}" in the name` },
    )
    .toBe(true);

  const prices = await products.prices();
  expect(prices.length, `"${term}" should find at least 2 products, so the order means something`).toBeGreaterThan(1);
  expect(prices, 'prices should be in rising order').toEqual([...prices].sort((a, b) => a - b));
  await expect(products.sortSelect).toHaveValue('price,asc');
});
