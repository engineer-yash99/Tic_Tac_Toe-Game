import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

test('renders Tic Tac Toe title', () => {
  render(<App />);
  const titleElement = screen.getByText(/Tic Tac Toe/i);
  expect(titleElement).toBeInTheDocument();
});

test('renders game board with 9 squares', () => {
  render(<App />);
  const squares = screen.getAllByRole('button');
  // Should have 9 squares + 2 buttons (New Game and Reset Scores)
  expect(squares.length).toBe(11);
});

test('allows players to make moves', () => {
  render(<App />);
  const squares = screen.getAllByRole('button').filter(btn =>
    btn.className.includes('square')
  );

  // Click first square
  fireEvent.click(squares[0]);
  expect(squares[0]).toHaveTextContent('X');

  // Click second square
  fireEvent.click(squares[1]);
  expect(squares[1]).toHaveTextContent('O');
});

test('shows player turn status', () => {
  render(<App />);
  const statusElement = screen.getByText(/Player X's Turn/i);
  expect(statusElement).toBeInTheDocument();
});

test('has reset game button', () => {
  render(<App />);
  const resetButton = screen.getByText(/New Game/i);
  expect(resetButton).toBeInTheDocument();
});
