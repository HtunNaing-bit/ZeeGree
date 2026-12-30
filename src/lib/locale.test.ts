import { describe, expect, it } from "vitest";
import { localize } from "@/types/locale";
import { resolveLocale, switchLocalePath } from "./locale";

describe("language switching", () => {
  it("defaults unknown locales to Myanmar", () => {
    expect(resolveLocale("fr")).toBe("my");
    expect(resolveLocale("en")).toBe("en");
  });

  it("falls back Rakhine product text to Myanmar", () => {
    expect(localize({ en: "Rice", my: "ဆန်" }, "rk")).toBe("ဆန်");
  });

  it("preserves the current path when switching language", () => {
    expect(switchLocalePath("/cart", "en")).toEqual({ pathname: "/cart", locale: "en" });
  });
});
