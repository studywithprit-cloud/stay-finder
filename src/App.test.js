import { filterHomes } from "./App";
test("search ignores case and whitespace and includes exact prices", () => {
  expect(filterHomes(" GOA ", "5000").some(h=>h.title==="Beachside Villa")).toBe(true);
  expect(filterHomes("Beachside Villa","4999")).toHaveLength(0);
  expect(filterHomes("unknown destination","")).toHaveLength(0);
  expect(filterHomes("","").length).toBeGreaterThan(1);
});
