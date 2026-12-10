import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import Experience from "./Experience";

test("selecting an experience updates the details and selected state", () => {
  render(<Experience />);

  const sacAi = screen.getByRole("button", { name: /sac ai receptionist/i });
  const fastvan = screen.getByRole("button", { name: /fastvan technologies/i });
  const bitwise = screen.getByRole("button", { name: /bitwise industries/i });

  expect(sacAi.getAttribute("aria-pressed")).toBe("true");
  fireEvent.click(fastvan);
  expect(fastvan.getAttribute("aria-pressed")).toBe("true");
  expect(sacAi.getAttribute("aria-pressed")).toBe("false");
  expect(screen.getByRole("heading", { name: "Senior Full-Stack Developer" })).toBeTruthy();
  expect(screen.getByAltText("Illustration of a modern web application and admin dashboard")).toBeTruthy();
  expect(screen.getByLabelText("Technologies used").textContent).toContain("Nuxt.js");

  fireEvent.click(bitwise);
  expect(bitwise.getAttribute("aria-pressed")).toBe("true");
  expect(screen.getByRole("heading", { name: "Junior Backend Developer" })).toBeTruthy();
  expect(screen.getByAltText("Illustration of backend services connecting an API, application, and database")).toBeTruthy();
});
