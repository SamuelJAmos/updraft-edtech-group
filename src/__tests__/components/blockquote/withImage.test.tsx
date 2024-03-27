import { render, screen } from '@testing-library/react'
import { BlockquoteWithImage } from '@/components/blockquote'

test('renders without crashing', () => {
  const mockProps = {
    author: { name: 'Test Author', role: 'Test Role' },
    children: 'Test quote',
    image: { src: '/test-image.jpg', width: 500, height: 300 },
  }

  render(<BlockquoteWithImage {...mockProps} />)

  // Check if the quote is rendered
  expect(screen.getByText('Test quote')).toBeInTheDocument()

  // Check if the author name and role are rendered
  expect(screen.getByText('Test Author')).toBeInTheDocument()
  expect(screen.getByText('Test Role')).toBeInTheDocument()

  // Check if the image is rendered
  const image = screen.getByRole('img') as HTMLImageElement
  expect(image).toBeInTheDocument()
  expect(image.src).toContain('%2Ftest-image.jpg')
})
