import { fireEvent, render, screen } from "@testing-library/react";
import App from "./App";

test("renders learn react link", () => {
  render(<App />);
  const linkElement = screen.getByText(/learn react/i);
  expect(linkElement).toBeInTheDocument();
});

test("renders click me button", () => {
  render(<App />);
  const linkElement = screen.getByText(/click me/i);
  expect(linkElement).toBeInTheDocument();
  fireEvent.click(linkElement);
});

test(" clicks button", () => {
  render(<App />);
  const linkElement = screen.getByText(/click me/i);
  expect(linkElement).toBeInTheDocument();
  fireEvent.click(linkElement);
});
