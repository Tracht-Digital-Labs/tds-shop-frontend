// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { CART_KEY, readCart } from "../lib/cart";
import Cart from "./Cart";

afterEach(() => {
  cleanup();
  window.localStorage.clear();
});

function quote(quantity: number) {
  return {
    lines: [{ slug: "router", title: "Router", quantity, netCents: 1000, taxCents: 190, grossCents: 1190, requiresShipping: false }],
    shipping: { netCents: 0, taxCents: 0, grossCents: 0, required: false, freeFromCents: 0 },
    netCents: 1000,
    taxCents: 190,
    grossCents: 1190,
    currency: "EUR",
    withdrawalRegime: "digital",
    withdrawalConsentRequired: true,
    addressRequired: false,
  };
}

describe("Cart quantity field", () => {
  it("keeps the line while the field is cleared to type a new number", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => new Response(JSON.stringify(quote(2)), { status: 200 })));
    window.localStorage.setItem(CART_KEY, JSON.stringify([{ slug: "router", quantity: 2 }]));

    render(<Cart lang="de" checkoutHref="/kasse" />);
    const input = await screen.findByRole("spinbutton");

    fireEvent.change(input, { target: { value: "" } });
    expect(readCart()).toEqual([{ slug: "router", quantity: 2 }]);

    fireEvent.change(input, { target: { value: "5" } });
    expect(readCart()).toEqual([{ slug: "router", quantity: 5 }]);

    fireEvent.change(input, { target: { value: "500" } });
    expect(readCart()).toEqual([{ slug: "router", quantity: 99 }]);

    // Let the debounced quote settle so no state update lands after cleanup.
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 300));
    });
  });

  it("does not call a failed quote an unavailable item", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => new Response("{}", { status: 503 })));
    window.localStorage.setItem(CART_KEY, JSON.stringify([{ slug: "router", quantity: 1 }]));

    render(<Cart lang="de" checkoutHref="/kasse" />);
    const alert = await screen.findByRole("alert", undefined, { timeout: 2000 });
    expect(alert.textContent).toContain("nicht berechnet");
  });
});

describe("Cart when empty", () => {
  it("offers the catalogue and the contact page, once each", async () => {
    render(<Cart lang="de" checkoutHref="/kasse" contactHref="https://example.test/kontakt" contactLabel="Unverbindlich anfragen" />);
    expect(await screen.findByText("Ihr Warenkorb ist leer.")).toBeTruthy();
    expect(screen.getByRole("link", { name: "Weiter einkaufen" }).getAttribute("href")).toBe("/");
    expect(screen.getByRole("link", { name: "Unverbindlich anfragen" }).getAttribute("href")).toBe(
      "https://example.test/kontakt",
    );
  });
});

describe("Cart for keyboard and screen-reader users", () => {
  function twoLines() {
    const body = quote(1);
    body.lines.push({ ...body.lines[0]!, slug: "switch", title: "Switch" });
    return body;
  }

  it("names each remove button after its product", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => new Response(JSON.stringify(twoLines()), { status: 200 })));
    window.localStorage.setItem(CART_KEY, JSON.stringify([{ slug: "router", quantity: 1 }, { slug: "switch", quantity: 1 }]));
    render(<Cart lang="de" checkoutHref="/kasse" />);
    expect(await screen.findByRole("button", { name: "Entfernen: Router" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Entfernen: Switch" })).toBeTruthy();
  });

  it("moves focus to the next row after a removal, and to the empty basket after the last", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => new Response(JSON.stringify(twoLines()), { status: 200 })));
    window.localStorage.setItem(CART_KEY, JSON.stringify([{ slug: "router", quantity: 1 }, { slug: "switch", quantity: 1 }]));
    render(<Cart lang="de" checkoutHref="/kasse" />);
    fireEvent.click(await screen.findByRole("button", { name: "Entfernen: Router" }));
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 250));
    });
    expect(document.activeElement?.textContent).toContain("Switch");

    fireEvent.click(document.activeElement as HTMLElement);
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 250));
    });
    expect(document.activeElement?.classList.contains("shop-empty__title")).toBe(true);
    expect(screen.getByRole("status").textContent).toContain("entfernt");
  });

  it("ends the announcement of a change with the new total", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => new Response(JSON.stringify(quote(1)), { status: 200 })));
    window.localStorage.setItem(CART_KEY, JSON.stringify([{ slug: "router", quantity: 1 }]));
    render(<Cart lang="de" checkoutHref="/kasse" />);
    await screen.findByText("Router");
    fireEvent.change(screen.getByRole("spinbutton"), { target: { value: "2" } });
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 400));
    });
    expect(screen.getByRole("status").textContent).toMatch(/^Router: Menge 2\. Gesamt: 11,90\s€\.$/);
  });
});
