import { render, screen } from '@testing-library/react'
import { Blockquote } from '@/components/blockquote'

test('renders BlockquoteWithImage when image prop is provided', () => {
  const mockProps = {
    author: { name: 'Test Author', role: 'Test Role' },
    children: 'Test quote',
    image: { src: '/test-image.jpg', width: 500, height: 300 },
  }

  render(<Blockquote {...mockProps} />)

  // Check if an image is rendered
  const image = screen.getByRole('img') as HTMLImageElement
  expect(image).toBeInTheDocument()
})

test('renders BlockquoteWithoutImage when image prop is not provided', () => {
  const mockProps = {
    author: { name: 'Test Author', role: 'Test Role' },
    children: 'Test quote',
  }

  render(<Blockquote {...mockProps} />)

  // Check if an image is not rendered
  const images = screen.queryAllByRole('img')
  expect(images).toHaveLength(0)
})
