import { render, screen } from '@testing-library/react'
import Contact from '@/components/contact'

test('Contact component renders without crashing', () => {
  render(<Contact />)
})

test('Contact component contains correct text', () => {
  render(<Contact />)
  expect(screen.getByText('Get in touch')).toBeInTheDocument()
  expect(
    screen.getByText(
      'Quam nunc nunc eu sed. Sed rhoncus quis ultricies ac pellentesque.',
    ),
  ).toBeInTheDocument()
  expect(screen.getByText('Collaborate')).toBeInTheDocument()
  expect(screen.getByText('Press')).toBeInTheDocument()
})
