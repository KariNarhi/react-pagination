import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axios from "axios";
import App from "./App";
import type { Post } from "./types";

vi.mock("axios");

const posts: Post[] = Array.from({ length: 25 }, (_, i) => ({
  userId: 1,
  id: i + 1,
  title: `Post title ${i + 1}`,
  body: `Post body ${i + 1}`
}));

test("loads posts and paginates", async () => {
  vi.mocked(axios).get.mockResolvedValue({ data: posts });
  const user = userEvent.setup();
  render(<App />);

  expect(screen.getByText("Loading...")).toBeInTheDocument();
  expect(await screen.findByText("Post title 1")).toBeInTheDocument();
  expect(screen.getAllByRole("link", { name: /^\d+$/ })).toHaveLength(3);
  expect(screen.getByRole("link", { name: "1" })).toHaveAttribute("aria-current", "page");

  await user.click(screen.getByRole("link", { name: "2" }));

  expect(screen.getByRole("link", { name: "2" })).toHaveAttribute("aria-current", "page");
  expect(screen.getByText("Post title 11")).toBeInTheDocument();
  expect(screen.queryByText("Post title 1")).not.toBeInTheDocument();
});

test("previous and next buttons move between pages and disable at the ends", async () => {
  vi.mocked(axios).get.mockResolvedValue({ data: posts });
  const user = userEvent.setup();
  render(<App />);
  await screen.findByText("Post title 1");

  expect(screen.getByRole("link", { name: "Previous page" })).toHaveAttribute("aria-disabled", "true");

  await user.click(screen.getByRole("link", { name: "Next page" }));
  expect(screen.getByRole("link", { name: "2" })).toHaveAttribute("aria-current", "page");
  expect(screen.getByText("Post title 11")).toBeInTheDocument();

  await user.click(screen.getByRole("link", { name: "Next page" }));
  expect(screen.getByRole("link", { name: "3" })).toHaveAttribute("aria-current", "page");
  expect(screen.getByRole("link", { name: "Next page" })).toHaveAttribute("aria-disabled", "true");

  await user.click(screen.getByRole("link", { name: "Next page" }));
  expect(screen.getByRole("link", { name: "3" })).toHaveAttribute("aria-current", "page");

  await user.click(screen.getByRole("link", { name: "Previous page" }));
  expect(screen.getByRole("link", { name: "2" })).toHaveAttribute("aria-current", "page");
});
