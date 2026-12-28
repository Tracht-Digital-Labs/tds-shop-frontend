import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const fetched: string[] = [];
let answer: { status: number; url?: string } = { status: 200, url: "https://partner.example/?tag=9" };

beforeEach(() => {
  fetched.length = 0;
  answer = { status: 200, url: "https://partner.example/?tag=9" };
  vi.stubGlobal("fetch", vi.fn(async (url: string) => {
    fetched.push(new URL(url).pathname);
    return new Response(JSON.stringify({ url: answer.url }), { status: answer.status });
  }));
});
afterEach(() => vi.unstubAllGlobals());

async function go(id: string): Promise<Response> {
  const { GET } = await import("../pages/go/[id]");
  return GET({ params: { id }, url: new URL(`https://shop.test/go/${id}`) } as never) as Promise<Response>;
}

describe("/go/", () => {
  it.each([
    ["12", "/content/shop/offer/12/target"],
    ["hosting-2", "/content/shop/link/hosting-2/target"],
  ])("%s asks %s", async (id, path) => {
    const res = await go(id);
    expect(fetched).toEqual([path]);
    expect(res.status).toBe(302);
    expect(res.headers.get("location")).toBe("https://partner.example/?tag=9");
    expect(res.headers.get("x-robots-tag")).toBe("noindex, nofollow");
    expect(res.headers.get("cache-control")).toBe("no-store");
  });

  it("answers 404 for an unknown link and never redirects to a relative or script target", async () => {
    answer = { status: 404 };
    expect((await go("weg")).status).toBe(404);
    for (const url of ["/intern", "javascript:alert(1)"]) {
      answer = { status: 200, url };
      expect((await go("boese")).status).toBe(404);
    }
  });

  it("asks nothing for a key that cannot exist", async () => {
    expect((await go("a%2Fb")).status).toBe(404);
    expect(fetched).toEqual([]);
  });
});
