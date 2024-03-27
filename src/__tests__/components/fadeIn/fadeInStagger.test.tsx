import { render, screen } from '@testing-library/react'
import { FadeInStagger } from "@/components/fadeIn"

beforeAll(() => {
    global.IntersectionObserver = class IntersectionObserver {
        constructor() { }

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

test('FadeInStagger component renders without crashing', () => {
    render(<FadeInStagger />)
})

test('FadeInStagger component renders its children', () => {
    render(
        <FadeInStagger>
            <div>Test Child</div>
        </FadeInStagger>
    )
    expect(screen.getByText('Test Child')).toBeInTheDocument()
})