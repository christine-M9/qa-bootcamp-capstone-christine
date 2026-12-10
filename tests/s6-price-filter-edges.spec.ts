import { test, expect } from '@playwright/test';
import { productsAllPages } from './helpers/toolshop-api';

// S6 in docs/test-plan.md, risks 5 and 12.
// Expected result: a product priced exactly at the min or the max of the price filter is in
// the results, and no product is outside the range.
// Source: product owner's answers, 10 December: both ends of the price range are included.
// The edge price is read from the API at run time, so no price is hard coded.
// Read only: nothing is created, so there is nothing to clean up.

test('S6: price filter includes both edges', async ({ request }) => {
  // Pick a real product from the middle of the price sorted catalogue
  const sorted = await productsAllPages(request, { sort: 'price,asc' });
  expect(sorted.length, 'the catalogue should have at least 3 products').toBeGreaterThanOrEqual(3);
  const lowest = Number(sorted[0].price);
  const highest = Number(sorted[sorted.length - 1].price);
  const edge = sorted[Math.floor(sorted.length / 2)];
  const price = Number(edge.price);

  const ranges = [
    { name: 'as the min', min: price, max: highest },
    { name: 'as the max', min: lowest, max: price },
    { name: 'as both min and max', min: price, max: price },
  ];

  for (const range of ranges) {
    await test.step(`price ${price} used ${range.name}`, async () => {
      const found = await productsAllPages(request, { between: `price,${range.min},${range.max}` });
      const ids = found.map((product) => product.id);
      expect(ids, `${edge.name} (${price}) should be in the results when its price is used ${range.name}`).toContain(
        edge.id,
      );

      const outside = found
        .filter((product) => Number(product.price) < range.min || Number(product.price) > range.max)
        .map((product) => `${product.name} (${product.price})`);
      expect(outside, `no product should be outside ${range.min} to ${range.max}`).toEqual([]);
    });
  }
});
