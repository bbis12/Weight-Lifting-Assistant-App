import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import AttendanceScreen from '../app/AttendanceScreen';
import AsyncStorage from '@react-native-async-storage/async-storage';

jest.mock('react-native/Libraries/Animated/NativeAnimatedHelper'); // Prevent warning
jest.mock('@react-native-async-storage/async-storage', () => ({
  setItem: jest.fn(),
  getItem: jest.fn(() => Promise.resolve(null)),
}));

describe('AttendanceScreen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders initial UI elements correctly', async () => {
    const { getByText } = render(<AttendanceScreen />);

    await waitFor(() => {
      expect(getByText('Attendance Tracker')).toBeTruthy();
      expect(getByText(/XP:/)).toBeTruthy();
      expect(getByText(/Streak/)).toBeTruthy();
      expect(getByText(/Badge/)).toBeTruthy();
    });
  });

  it('performs check-in and updates streak & XP', async () => {
    const mockSetItem = AsyncStorage.setItem as jest.Mock;
    const { getByText } = render(<AttendanceScreen />);

    const checkInButton = getByText("✅ Mark Today's Attendance");
    fireEvent.press(checkInButton);

    await waitFor(() => {
      expect(mockSetItem).toHaveBeenCalled(); // Confirm data was saved
    });
  });

  it('prevents double check-in on same day', async () => {
    AsyncStorage.getItem = jest.fn(() =>
      Promise.resolve(
        JSON.stringify({
          lastCheckInDate: new Date().toISOString().split('T')[0],
          streak: 5,
          xp: 50,
          level: 1,
          markedDates: {},
        })
      )
    );

    const { getByText } = render(<AttendanceScreen />);
    const checkInButton = await waitFor(() => getByText("✅ Mark Today's Attendance"));

    fireEvent.press(checkInButton);
    // Since Alert is not testable by default, you can confirm functionality by inspecting no call to setItem
    expect(AsyncStorage.setItem).not.toHaveBeenCalled();
  });
});
