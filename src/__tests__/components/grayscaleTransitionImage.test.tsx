import { render } from '@testing-library/react';
import { GrayscaleTransitionImage } from "@/components/grayscaleTransitionImage";

describe('GrayscaleTransitionImage', () => {
    it('renders without crashing', async () => {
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
    
        const { findAllByAltText } = render(<GrayscaleTransitionImage {...props} />);
    
        const images = await findAllByAltText('Test image');
    
        expect(images.length).toBe(2);
    });
});