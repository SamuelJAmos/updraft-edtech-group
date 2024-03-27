import '@testing-library/jest-dom'
import { render, screen, cleanup } from '@testing-library/react'
import { Button } from "@/components/button"

afterEach(() => {
  cleanup()
})

test('Button renders without crashing', () => {
  render(<Button />)
})

test('Button applies correct CSS classes for invert prop', () => {
    const { rerender } = render(<Button invert={false} />)
    let button = screen.getByRole('button')
    expect(button).toHaveClass('bg-neutral-950 text-white hover:bg-neutral-800')
  
    rerender(<Button invert={true} />)
    button = screen.getByRole('button')
    expect(button).toHaveClass('bg-white text-neutral-950 hover:bg-neutral-200')
  })

test('Button renders as a button or a link based on href prop', () => {
  render(<Button />)
  let button = screen.getByRole('button')
  expect(button.tagName).toBe('BUTTON')

  render(<Button href="/test" />)
  let link = screen.getByRole('link')
  expect(link.tagName).toBe('A')
})