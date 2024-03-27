// import { render, screen } from '@testing-library/react';
// import Footer from '@/components/footer';

// test('Footer component renders without crashing', () => {
//     render(<Footer />);
// });

// test('Footer component renders expected text', () => {
//     render(<Footer />);
//     expect(screen.getByText(/© \d{4} My Company/)).toBeInTheDocument();
// });
import { render, screen } from '@testing-library/react';
import Footer from '@/components/footer';

test('Footer component renders without crashing', () => {
  render(<Footer />);
});

test('Footer component renders copyright symbol', () => {
  render(<Footer />);
  const copyright = screen.getByText(/© \d{4}/);
  expect(copyright).toBeInTheDocument();
});

test('Footer component renders at least one link', () => {
  render(<Footer />);
  const links = screen.getAllByRole('link');
  expect(links.length).toBeGreaterThan(0);
});

test('Footer component is accessible', () => {
  render(<Footer />);
  const footer = screen.getByRole('contentinfo');
  expect(footer).toBeInTheDocument();
});