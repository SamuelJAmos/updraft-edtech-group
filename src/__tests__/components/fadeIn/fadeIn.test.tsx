import { render, screen } from '@testing-library/react'
import { FadeIn } from "@/components/fadeIn"

beforeAll(() => {
  global.IntersectionObserver = class IntersectionObserver {
    constructor() {}

    disconnect() {
      return null;
    }

    observe() {
      return null;
    }

    takeRecords() {
      return [];
    }

    unobserve() {
      return null;
    }

    root = null;
    rootMargin = '';
    thresholds = [0];
  }
})

test('FadeIn component renders without crashing', () => {
  render(<FadeIn />)
})

test('FadeIn component renders its children', () => {
  render(
    <FadeIn>
      <div>Test Child</div>
    </FadeIn>
  )
  expect(screen.getByText('Test Child')).toBeInTheDocument()
})