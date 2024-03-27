import { render, screen } from '@testing-library/react'
import { Container } from "@/components/container"

test('Container renders without crashing', () => {
    render(<Container>Test</Container>)
})

test('Container applies correct CSS classes', () => {
    render(<Container className="test-class">Test</Container>)
    const container = screen.getByText('Test')
    expect(container).toHaveClass('mx-auto px-6 lg:px-8 test-class')
})

test('Container renders as the correct element type based on as prop', () => {
    render(<Container as="section">Test</Container>)
    const container = screen.getByText('Test')
    expect(container.tagName).toBe('SECTION')
})