import { render, screen } from '@testing-library/react';
import { Blockquote, BlockquoteWithImage, BlockquoteWithoutImage } from "@/components/blockquote";

describe('Blockquote', () => {
  test('renders BlockquoteWithImage when image prop is provided', () => {
    const props = {
      author: { name: 'Test Author', role: 'Test Role' },
      children: 'Test quote',
      image: { src: '/test-image.jpg', width: 500, height: 300 },
    };

    render(<Blockquote {...props} />);
    const image = screen.getByRole('img');
    expect(image).toBeInTheDocument();
  });

  test('renders BlockquoteWithoutImage when image prop is not provided', () => {
    const props = {
      author: { name: 'Test Author', role: 'Test Role' },
      children: 'Test quote',
    };

    render(<Blockquote {...props} />);
    const images = screen.queryAllByRole('img');
    expect(images).toHaveLength(0);
  });
});

describe('BlockquoteWithImage', () => {
  test('renders with correct props', () => {
    const props = {
      author: { name: 'Test Author', role: 'Test Role' },
      children: 'Test quote',
      image: { src: '/test-image.jpg', width: 500, height: 300 },
    };

    render(<BlockquoteWithImage {...props} />);
    const image = screen.getByRole('img');
    const quote = screen.getByText('Test quote');
    expect(image).toBeInTheDocument();
    expect(quote).toBeInTheDocument();
  });
});

describe('BlockquoteWithoutImage', () => {
  test('renders with correct props', () => {
    const props = {
      author: { name: 'Test Author', role: 'Test Role' },
      children: 'Test quote',
    };

    render(<BlockquoteWithoutImage {...props} />);
    const quote = screen.getByText('Test quote');
    expect(quote).toBeInTheDocument();
  });
});