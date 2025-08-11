import React from 'react';
import { render, screen } from '@testing-library/react';
import Register from './Register';

test('renders Register heading', () => {
    render(<Register />);
    expect(screen.getAllByText('Register')[0]).toBeInTheDocument();
});
   

test('renders username input', () => {
    render(<Register />);
    expect(screen.getByPlaceholderText('Username')).toBeInTheDocument();
    });
test('renders password input', () => {
    render(<Register />);
    expect(screen.getByPlaceholderText('Password')).toBeInTheDocument();
});
test('renders Register button', () => {
    render(<Register />);
    expect(screen.getByRole('button', { name: /Register/i })).toBeInTheDocument();
});