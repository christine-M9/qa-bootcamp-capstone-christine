import { test, expect, APIRequestContext } from '@playwright/test';

// S7 in docs/test-plan.md, risk 6.
// Expected result: when products are sorted by price, the order holds across pages.
// Low to high: the last price on page 1 is not higher than the first price on page 2.
// High to low: it is not lower. Page 2 shows different products from page 1.
// Source: product owner's answers, 10 December: sort applies to all results, not only the
// visible page. Brief line 3 (R5 in the plan).
// Read only: these tests create, change and delete nothing, so there is nothing to clean up.

const apiUrl = process.env.TOOLSHOP_API_URL ?? 'https://api.practicesoftwaretesting.com';

type Product = { id: string; name: string; price: number };
type ProductPage = { data: Product[]; last_page: number };

async function getSortedPage(request: APIRequestContext, sort: string, page: number) {
  const response = await request.get(`${apiUrl}/products`, { params: { sort, page } });
  expect(response.status(), `GET /products?sort=${sort}&page=${page} should return 200`).toBe(200);
  return (await response.json()) as ProductPage;
}

// compare returns a negative number when a should come before b
const directions = [
  { sort: 'price,asc', title: 'low to high', compare: (a: number, b: number) => a - b },
  { sort: 'price,desc', title: 'high to low', compare: (a: number, b: number) => b - a },
];

for (const direction of directions) {
  test(`S7: price sort holds across pages, ${direction.title}`, async ({ request }) => {
    const page1 = await getSortedPage(request, direction.sort, 1);
    const page2 = await getSortedPage(request, direction.sort, 2);

    // The catalogue changes, so I read the page count instead of hard coding it
    expect(page1.last_page, 'the catalogue needs at least 2 pages for this check').toBeGreaterThanOrEqual(2);
    expect(page1.data.length, 'page 1 should have products').toBeGreaterThan(0);
    expect(page2.data.length, 'page 2 should have products').toBeGreaterThan(0);

    // Page 2 must not repeat products from page 1
    const page1Ids = page1.data.map((product) => product.id);
    const repeated = page2.data.filter((product) => page1Ids.includes(product.id)).map((product) => product.name);
    expect(repeated, 'page 2 should not repeat products from page 1').toEqual([]);

    // The edge between the pages: the last product on page 1 and the first on page 2
    const lastOnPage1 = page1.data[page1.data.length - 1];
    const firstOnPage2 = page2.data[0];
    expect(
      direction.compare(Number(lastOnPage1.price), Number(firstOnPage2.price)),
      `last on page 1 (${lastOnPage1.name}, ${lastOnPage1.price}) and first on page 2 ` +
        `(${firstOnPage2.name}, ${firstOnPage2.price}) should be ${direction.title}`,
    ).toBeLessThanOrEqual(0);

    // Every price on both pages, in order
    const prices = [...page1.data, ...page2.data].map((product) => Number(product.price));
    const expected = [...prices].sort(direction.compare);
    expect(prices, `prices on pages 1 and 2 should be ${direction.title}`).toEqual(expected);
  });
}
