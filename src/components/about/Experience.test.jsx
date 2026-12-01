import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import Experience from "./Experience";

test("selecting an experience updates the details and selected state", () => {
  render(<Experience />);

  const upwork = screen.getByRole("button", { name: /upwork freelancing/i });
  const rewardStyle = screen.getByRole("button", { name: /rewardstyle/i });
  const bitwise = screen.getByRole("button", { name: /bitwise industries/i });

  expect(upwork.getAttribute("aria-pressed")).toBe("true");
  fireEvent.click(rewardStyle);
  expect(rewardStyle.getAttribute("aria-pressed")).toBe("true");
  expect(upwork.getAttribute("aria-pressed")).toBe("false");
  expect(screen.getByRole("heading", { name: "Mid-level Full Stack Developer" })).toBeTruthy();
  expect(screen.getByAltText("Illustration of a modern web application and admin dashboard")).toBeTruthy();
  expect(screen.getByLabelText("Technologies used").textContent).toContain("Nuxt.js");

  fireEvent.click(bitwise);
  expect(bitwise.getAttribute("aria-pressed")).toBe("true");
  expect(screen.getByRole("heading", { name: "Junior Back-end Developer" })).toBeTruthy();
  expect(screen.getByAltText("Illustration of backend services connecting an API, application, and database")).toBeTruthy();
});
