import { render, screen } from '@testing-library/react'
import { BlockquoteWithImage } from "@/components/blockquote"

describe('BlockquoteWithImage', () => {
  test('renders correctly with provided props', () => {
    const props = {
      author: { name: 'Test Author', role: 'Test Role' },
      children: 'Test quote',
      image: { src: '/test-image.jpg', width: 500, height: 300, alt: '' },
      className: 'test-class',
    };

    render(<BlockquoteWithImage {...props} />);
    const blockquoteElement = screen.getByRole('blockquote');
    expect(blockquoteElement).toBeInTheDocument();
    expect(blockquoteElement).toHaveClass('test-class');
  });

  test('displays author name and role correctly', () => {
    const props = {
      author: { name: 'Test Author', role: 'Test Role' },
      children: 'Test quote',
      image: { src: '/test-image.jpg', width: 500, height: 300, alt: '' },
    };

    render(<BlockquoteWithImage {...props} />);
    const authorName = screen.getByText('Test Author');
    const authorRole = screen.getByText('Test Role');
    expect(authorName).toBeInTheDocument();
    expect(authorRole).toBeInTheDocument();
  });

  test('displays image correctly', () => {
    const props = {
      author: { name: 'Test Author', role: 'Test Role' },
      children: 'Test quote',
      image: { src: '/test-image.jpg', width: 500, height: 300, alt: '' },
    };

    render(<BlockquoteWithImage {...props} />);
    const image = screen.getByRole('img');
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute('src', '/test-image.jpg');
  });
});