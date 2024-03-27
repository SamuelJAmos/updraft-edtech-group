import { render, screen } from '@testing-library/react'
import { BlockquoteWithoutImage } from '@/components/blockquote'

test('BlockquoteWithoutImage renders without crashing', () => {
  const mockProps = {
    author: { name: 'Test Author', role: 'Test Role' },
    children: 'Test quote',
  }

  render(<BlockquoteWithoutImage {...mockProps} />)

  // Check if the quote is rendered
  expect(screen.getByText('Test quote')).toBeInTheDocument()

  // Check if the author name and role are rendered
  expect(screen.getByText(/Test Author/i)).toBeInTheDocument()
  expect(screen.getByText(/Test Role/i)).toBeInTheDocument()
})
