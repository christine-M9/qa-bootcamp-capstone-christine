import { test, expect } from '@playwright/test';
import { ProductsPage } from '../pages/ProductsPage';
import { searchAllPages, subCategoryNames } from './helpers/toolshop-api';

// S2 in docs/test-plan.md, risk 2.
// Expected result: after ticking Power Tools and then searching, Power Tools is still ticked,
// and every result is a power tool. The expected products come from the API.
// Source: product owner's answers, 10 December: search, category and price filters all apply together.
// I search "saw" because it matches a hand tool (Wood Saw) and a power tool (Circular Saw),
// so a dropped category filter shows up in the results.
test('S2: search keeps the category filter, Power Tools', async ({ page, request }) => {
  // Known defect D2: search clears the category filter.
  // After the search, Power Tools is no longer ticked, and hand tools such as Wood Saw show.
  // Confirmed by hand and by this test on 10 December. Remove this line when D2 is fixed.
  test.fail(true, 'D2: search clears the category filter');

  const products = new ProductsPage(page);
  const category = 'Power Tools';
  const term = 'saw';

  // Expected: the search results whose category sits under Power Tools
  const powerToolCategories = await subCategoryNames(request, category);
  const found = await searchAllPages(request, term);
  const expectedNames = found
    .filter((product) => powerToolCategories.includes(product.category?.name ?? ''))
    .map((product) => product.name)
    .sort();
  expect(expectedNames.length, `"${term}" should find at least one power tool`).toBeGreaterThan(0);
  expect(found.length, `"${term}" should also find products outside ${category}`).toBeGreaterThan(expectedNames.length);

  await products.open();
  await products.filterByCategory(category);
  await products.search(term);
  await expect(products.searchCaption).toContainText(term);

  // Soft check, so the run also reports which products show
  await expect.soft(products.categoryCheckbox(category), `${category} should still be ticked`).toBeChecked();
  await expect
    .poll(async () => (await products.names()).sort(), { message: `only power tools that match "${term}" should show` })
    .toEqual(expectedNames);
});
