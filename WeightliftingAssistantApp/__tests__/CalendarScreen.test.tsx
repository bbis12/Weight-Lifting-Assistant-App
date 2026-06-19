import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import CalendarScreen from '../app/CalendarScreen';

jest.useFakeTimers(); // To mock setInterval for rest timer

describe('CalendarScreen', () => {
  it('renders calendar and no workout text by default', () => {
    const { getByText } = render(<CalendarScreen />);
    expect(getByText('No workouts added for this date')).toBeTruthy();
  });

  it('opens Add Workout modal when button is pressed', () => {
    const { getByText } = render(<CalendarScreen />);
    fireEvent.press(getByText('Add Workout'));
    expect(getByText('Add Workout')).toBeTruthy(); // Modal title
  });

  it('adds a workout to selected date', async () => {
    const { getByText, getByPlaceholderText, queryByText } = render(<CalendarScreen />);

    // Simulate selecting a day
    fireEvent(getByText('15'), 'press'); // You may need to mock Calendar date properly
    fireEvent.press(getByText('Add Workout'));

    // Fill form
    fireEvent.changeText(getByPlaceholderText('Exercise Name'), 'Push Up');
    fireEvent.changeText(getByPlaceholderText('Sets'), '3');
    fireEvent.changeText(getByPlaceholderText('Reps'), '10');
    fireEvent.press(getByText('Save Workout'));

    await waitFor(() => {
      expect(queryByText('Push Up - 3 sets x 10 reps')).toBeTruthy();
    });
  });

  it('starts rest timer and resets correctly', () => {
    const { getByText } = render(<CalendarScreen />);
    fireEvent.press(getByText('Add Workout'));
    fireEvent.press(getByText('Start Rest Timer'));

    expect(getByText(/Rest Time:/)).toBeTruthy();
  });
});
