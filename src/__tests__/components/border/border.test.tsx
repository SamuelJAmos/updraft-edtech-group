import { render, screen } from '@testing-library/react'
import { Border } from "@/components/border"

test('Border renders without crashing', () => {
    render(<Border />)
})

test('Border applies correct CSS classes for position prop', () => {
    const { container } = render(<Border position="top" />)
    let border = container.firstChild
    expect(border).toHaveClass('before:left-0 before:top-0 before:h-px before:w-6 after:left-8 after:right-0 after:top-0 after:h-px')

    const { container: secondContainer } = render(<Border position="left" />)
    border = secondContainer.firstChild
    expect(border).toHaveClass('before:left-0 before:top-0 before:h-6 before:w-px after:bottom-0 after:left-0 after:top-8 after:w-px')
})

test('Border applies correct CSS classes for invert prop', () => {
    const { container } = render(<Border invert={false} />)
    let border = container.firstChild
    expect(border).toHaveClass('before:bg-neutral-950 after:bg-neutral-950/10')

    const { container: secondContainer } = render(<Border invert={true} />)
    border = secondContainer.firstChild
    expect(border).toHaveClass('before:bg-white after:bg-white/10')
})