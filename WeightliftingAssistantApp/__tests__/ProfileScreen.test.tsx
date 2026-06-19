import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import ProfileScreen from '../app/ProfileScreen';

describe('ProfileScreen', () => {
  it('renders correctly with initial data', () => {
    const { getByText, getByPlaceholderText } = render(<ProfileScreen />);

    expect(getByText('Profile')).toBeTruthy();
    expect(getByText('Manage your account details and preferences')).toBeTruthy();
    expect(getByText('Gyumin Kim')).toBeTruthy();
    expect(getByText('email@example.com')).toBeTruthy();

    expect(getByPlaceholderText('Weight (kg)')).toBeTruthy();
    expect(getByPlaceholderText('Muscle Mass (%)')).toBeTruthy();
    expect(getByPlaceholderText('Body Fat (%)')).toBeTruthy();
    expect(getByText('Add Record')).toBeTruthy();
  });

  it('adds a new record and clears inputs', () => {
    const { getByPlaceholderText, getByText } = render(<ProfileScreen />);

    const weightInput = getByPlaceholderText('Weight (kg)');
    const muscleInput = getByPlaceholderText('Muscle Mass (%)');
    const fatInput = getByPlaceholderText('Body Fat (%)');

    fireEvent.changeText(weightInput, '75');
    fireEvent.changeText(muscleInput, '33');
    fireEvent.changeText(fatInput, '17');

    fireEvent.press(getByText('Add Record'));

    expect(weightInput.props.value).toBe('');
    expect(muscleInput.props.value).toBe('');
    expect(fatInput.props.value).toBe('');
  });
});
