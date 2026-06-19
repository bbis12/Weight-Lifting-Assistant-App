import React from "react";
import { render, fireEvent } from "@testing-library/react-native";
import HomeScreen from "../app/HomeScreen";

describe("HomeScreen", () => {
  it("renders input fields and add button", () => {
    const { getByPlaceholderText, getByText } = render(<HomeScreen />);

    expect(getByPlaceholderText("Weight (kg)")).toBeTruthy();
    expect(getByPlaceholderText("Muscle Mass (%)")).toBeTruthy();
    expect(getByPlaceholderText("Body Fat (%)")).toBeTruthy();
    expect(getByText("Add Record")).toBeTruthy();
  });

  it("allows user to type into inputs", () => {
    const { getByPlaceholderText } = render(<HomeScreen />);

    const weightInput = getByPlaceholderText("Weight (kg)");
    fireEvent.changeText(weightInput, "75");
    expect(weightInput.props.value).toBe("75");
  });

  it("adds new records to the activity log", () => {
    const { getByPlaceholderText, getByText, getAllByText } = render(<HomeScreen />);

    fireEvent.changeText(getByPlaceholderText("Weight (kg)"), "75");
    fireEvent.changeText(getByPlaceholderText("Muscle Mass (%)"), "33");
    fireEvent.changeText(getByPlaceholderText("Body Fat (%)"), "17");
    fireEvent.press(getByText("Add Record"));

    // The new log entry should appear
    expect(getAllByText(/Logged weight: 75kg/).length).toBeGreaterThan(0);
    expect(getAllByText(/Updated muscle mass: 33%/).length).toBeGreaterThan(0);
  });

  it("displays progress tip", () => {
    const { getByText } = render(<HomeScreen />);
    expect(getByText(/Consistency is key!/)).toBeTruthy();
  });
});
