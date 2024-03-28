import { render, screen } from '@testing-library/react';
import { GrayscaleTransitionImage } from "@/components/grayscaleTransitionImage";
import Image from 'next/image';

jest.mock('next/image', () => ({
    __esModule: true,
    default: jest.fn(),
}));

describe('GrayscaleTransitionImage', () => {
    const props = {
        src: '/path/to/image.jpg',
        width: 500,
        height: 300,
        quality: 75,
        className: 'test-class',
        sizes: '100vw',
        priority: true,
        alt: 'Test image'
    };

    test('renders without crashing', () => {
        render(<GrayscaleTransitionImage {...props} />);
        const image = screen.getByAltText('Test image');
        expect(image).toBeInTheDocument();
    });

    test('renders with correct src', () => {
        render(<GrayscaleTransitionImage {...props} />);
        const image = screen.getByAltText('Test image') as HTMLImageElement;
        expect(image.src).toContain('/path/to/image.jpg');
    });

    test('renders with correct class', async () => {
        render(<GrayscaleTransitionImage {...props} />);
        const image = await screen.findByAltText('Test image');
        expect(image).toHaveClass('test-class');
      });

      test('renders with correct sizes', async () => {
        render(<GrayscaleTransitionImage {...props} />);
        const image = await screen.findByAltText('Test image') as HTMLImageElement;
        expect(image.sizes).toBe('100vw');
      });

    test('renders with correct priority', () => {
        render(<GrayscaleTransitionImage {...props} />);
        expect(Image).toHaveBeenCalledWith(expect.objectContaining({ priority: true }), {});
    });
});