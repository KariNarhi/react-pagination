import { getPageItems } from "./pagination";

describe("getPageItems", () => {
  it("returns every page when siblings is Infinity", () => {
    expect(getPageItems(5, 10, Infinity)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  });

  it("windows around the current page in the middle", () => {
    expect(getPageItems(5, 10, 1)).toEqual([1, "start-ellipsis", 4, 5, 6, "end-ellipsis", 10]);
  });

  it("windows at the start and the end", () => {
    expect(getPageItems(1, 10, 1)).toEqual([1, 2, "end-ellipsis", 10]);
    expect(getPageItems(10, 10, 1)).toEqual([1, "start-ellipsis", 9, 10]);
  });

  it("supports a window of just the current page", () => {
    expect(getPageItems(5, 10, 0)).toEqual([1, "start-ellipsis", 5, "end-ellipsis", 10]);
  });

  it("shows a page instead of an ellipsis that would hide only one page", () => {
    expect(getPageItems(4, 10, 1)).toEqual([1, 2, 3, 4, 5, "end-ellipsis", 10]);
    expect(getPageItems(7, 10, 1)).toEqual([1, "start-ellipsis", 6, 7, 8, 9, 10]);
  });

  it("handles zero, one and few pages", () => {
    expect(getPageItems(1, 0, 1)).toEqual([]);
    expect(getPageItems(1, 1, 1)).toEqual([1]);
    expect(getPageItems(2, 3, 1)).toEqual([1, 2, 3]);
  });
});
