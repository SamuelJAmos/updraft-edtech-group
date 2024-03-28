// FILEPATH: /Users/samamos/Desktop/updraft/app/updraft-edtech-group/src/__tests__/components/blockquote/blockquote.test.tsx

import { render, screen } from '@testing-library/react';
import { BlockquoteWithoutImage } from "@/components/blockquote";

describe('BlockquoteWithoutImage', () => {
  const mockProps = {
    author: { name: 'Test Author', role: 'Test Role' },
    children: 'Test quote',
  };

  test('renders correctly', () => {
    render(<BlockquoteWithoutImage {...mockProps} />);
    const quote = screen.getByText('Test quote');
    expect(quote).toBeInTheDocument();
  });

  test('displays correct author name and role', () => {
    render(<BlockquoteWithoutImage {...mockProps} />);
    const author = screen.getByText('Test Author, Test Role');
    expect(author).toBeInTheDocument();
  });

  test('renders children correctly when children is a string', () => {
    render(<BlockquoteWithoutImage {...mockProps} />);
    const children = screen.getByText('Test quote');
    expect(children).toBeInTheDocument();
  });

  test('renders children correctly when children is a React node', () => {
    const mockPropsWithNode = {
      ...mockProps,
      children: <div>Test node</div>,
    };
    render(<BlockquoteWithoutImage {...mockPropsWithNode} />);
    const children = screen.getByText('Test node');
    expect(children).toBeInTheDocument();
  });
});