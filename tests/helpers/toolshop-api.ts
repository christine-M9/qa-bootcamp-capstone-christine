import { APIRequestContext, expect } from '@playwright/test';

// Small helpers that read expected data from the Toolshop API at run time,
// so the tests never hard code product counts, ids or prices.

export const apiUrl = process.env.TOOLSHOP_API_URL ?? 'https://api.practicesoftwaretesting.com';

export type Product = { id: string; name: string; price: number; category?: { name: string } };
type Category = { name: string; sub_categories: { name: string }[] };

// Names of the sub categories under a top category, such as "Power Tools"
export async function subCategoryNames(request: APIRequestContext, parentName: string): Promise<string[]> {
  const response = await request.get(`${apiUrl}/categories/tree`);
  expect(response.status(), 'GET /categories/tree should return 200').toBe(200);
  const tree = (await response.json()) as Category[];
  const parent = tree.find((category) => category.name === parentName);
  expect(parent, `category "${parentName}" should exist`).toBeDefined();
  return parent!.sub_categories.map((category) => category.name);
}

// Every product GET /products returns for the given parameters, across all pages
export async function productsAllPages(
  request: APIRequestContext,
  params: Record<string, string>,
): Promise<Product[]> {
  const products: Product[] = [];
  for (let page = 1; ; page++) {
    const response = await request.get(`${apiUrl}/products`, { params: { ...params, page } });
    expect(response.status(), `GET /products ${JSON.stringify(params)} page ${page} should return 200`).toBe(200);
    const body = (await response.json()) as { data: Product[]; last_page: number };
    products.push(...body.data);
    if (page >= body.last_page) return products;
  }
}

// Every product the search API finds for a term, across all pages
export async function searchAllPages(request: APIRequestContext, term: string): Promise<Product[]> {
  const products: Product[] = [];
  for (let page = 1; ; page++) {
    const response = await request.get(`${apiUrl}/products/search`, { params: { q: term, page } });
    expect(response.status(), `GET /products/search?q=${term}&page=${page} should return 200`).toBe(200);
    const body = (await response.json()) as { data: Product[]; last_page: number };
    products.push(...body.data);
    if (page >= body.last_page) return products;
  }
}
