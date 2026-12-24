import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { RevisionCompare } from "./RevisionCompare";

it("shows both versions and marks only changed content", () => {
  const base = { title: "Email", category: null, tags: ["draft"], content: "Write five lines" };
  render(<RevisionCompare current={base} earlier={{ ...base, content: "Write two lines", tags: [] }} categories={[]} />);
  expect(screen.getByText("five")).toBeInTheDocument();
  expect(screen.getByText("two")).toBeInTheDocument();
  expect(screen.getByText("draft")).toBeInTheDocument();
  expect(screen.queryByText("Email")).not.toBeInTheDocument();
});
it("handles identical revisions", () => {
  const base = { title: "Email", category: null, tags: [], content: "" };
  render(<RevisionCompare current={base} earlier={base} categories={[]} />);
  expect(screen.getByText(/already matches/)).toBeInTheDocument();
});
