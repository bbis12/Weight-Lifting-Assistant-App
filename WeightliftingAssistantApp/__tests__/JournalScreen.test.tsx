import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import JournalScreen from '../app/JournalScreen';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert } from 'react-native';

jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn(() => Promise.resolve(null)),
  setItem: jest.fn(),
  removeItem: jest.fn(),
}));

jest.spyOn(Alert, 'alert');

describe('JournalScreen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders correctly', async () => {
    const { getByPlaceholderText, getByText } = render(<JournalScreen />);

    expect(getByText('📝 Workout Journal')).toBeTruthy();
    expect(
      getByPlaceholderText('What did you do today? How did it feel?')
    ).toBeTruthy();
    expect(getByText('Add Entry')).toBeTruthy();
    expect(getByText('🗑️ Reset Journal')).toBeTruthy();
  });

  it('adds a journal entry', async () => {
    const { getByPlaceholderText, getByText, getByDisplayValue } = render(<JournalScreen />);
    const input = getByPlaceholderText('What did you do today? How did it feel?');
    fireEvent.changeText(input, 'Test workout entry');

    fireEvent.press(getByText('Add Entry'));

    await waitFor(() => {
      expect(AsyncStorage.setItem).toHaveBeenCalled();
    });
  });

  it('prevents adding empty entry', async () => {
    const { getByText } = render(<JournalScreen />);
    fireEvent.press(getByText('Add Entry'));

    expect(Alert.alert).toHaveBeenCalledWith(
      'Empty Entry',
      'Please write something about your workout day.'
    );
  });

  it('resets journal with confirmation', async () => {
    const { getByText } = render(<JournalScreen />);
    fireEvent.press(getByText('🗑️ Reset Journal'));

    expect(Alert.alert).toHaveBeenCalledWith(
      'Reset Journal',
      'Are you sure you want to delete all journal entries?',
      expect.any(Array)
    );
  });

  it('deletes a journal entry', async () => {
    // Simulate a journal entry
    AsyncStorage.getItem = jest.fn(() =>
      Promise.resolve(
        JSON.stringify([
          { id: '1', date: '2024-01-01', text: 'First entry' },
        ])
      )
    );

    const { getByText, findByText } = render(<JournalScreen />);

    const deleteButton = await findByText('Delete');
    fireEvent.press(deleteButton);

    await waitFor(() => {
      expect(AsyncStorage.setItem).toHaveBeenCalled();
    });
  });
});
