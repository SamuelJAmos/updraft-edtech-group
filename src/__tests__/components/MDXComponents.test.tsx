// import { render, screen } from '@testing-library/react';
// import { MDXComponents } from '@/components/MDXComponents';

// describe('MDXComponents', () => {
//     it('renders Blockquote with correct class', () => {
//         render(
//             <MDXComponents.Blockquote
//                 className="test-class"
//                 author={{ name: 'Author Name', role: 'Author Role' }}
//                 image={{ src: 'image.jpg', alt: 'Image description' }}
//             >
//                 Blockquote content
//             </MDXComponents.Blockquote>
//         );
//         const blockquote = screen.getByRole('blockquote');
//         expect(blockquote).toHaveClass('my-32 test-class');
//     });

//     it('renders img with correct class', () => {
//         <MDXComponents.img className="test-class" src="path/to/your/image.jpg" />
//         const img = screen.getByRole('img');
//         expect(img).toHaveClass('group isolate my-10 overflow-hidden rounded-4xl bg-neutral-100 max-sm:-mx-6 test-class');
//     });

//     it('renders StatList with correct class', () => {
//         render(
//             <MDXComponents.StatList className="test-class">
//                 <MDXComponents.StatItem>Item 1</MDXComponents.StatItem>
//                 <MDXComponents.StatItem>Item 2</MDXComponents.StatItem>
//             </MDXComponents.StatList>
//         );
//         const statList = screen.getByRole('list');
//         expect(statList).toHaveClass('my-32 !max-w-none test-class');
//     });

//     it('renders table with correct class', () => {
//         render(<MDXComponents.table className="test-class" />);
//         const table = screen.getByRole('table');
//         expect(table).toHaveClass('my-10 max-sm:-mx-6 max-sm:flex max-sm:overflow-x-auto test-class');
//     });

//     it('renders TagList with correct class', () => {
//         render(<MDXComponents.TagList className="test-class" />);
//         const tagList = screen.getByRole('list');
//         expect(tagList).toHaveClass('my-6 test-class');
//     });

//     it('renders TopTip with correct class', () => {
//         render(<MDXComponents.TopTip className="test-class">Test</MDXComponents.TopTip>);
//         const topTip = screen.getByText('Top tip');
//         expect(topTip).toHaveClass('font-display text-sm font-bold uppercase tracking-widest text-neutral-950');
//     });

//     it('renders Typography with correct class', () => {
//         render(<MDXComponents.Typography className="test-class" />);
//         const typography = screen.getByRole('div');
//         expect(typography).toHaveClass('typography test-class');
//     });

//     it('renders wrapper with correct class', () => {
//         render(<MDXComponents.wrapper className="test-class" />);
//         const wrapper = screen.getByRole('div');
//         expect(wrapper).toHaveClass('[&>*]:mx-auto [&>*]:max-w-3xl [&>:first-child]:!mt-0 [&>:last-child]:!mb-0 test-class');
//     });
// });