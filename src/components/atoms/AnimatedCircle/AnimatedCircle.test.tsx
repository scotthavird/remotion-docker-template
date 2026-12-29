import { render } from '@testing-library/react';
import { AnimatedCircle } from './index';

jest.mock('../../../theme/colors', () => ({
  colors: {
    secondary: {
      500: '#6366f1',
    },
  },
}));

describe('AnimatedCircle', () => {
  it('renders with custom size', () => {
    const { container } = render(<AnimatedCircle size={200} />);
    const circle = container.firstChild as HTMLElement;
    expect(circle).toHaveStyle({ width: '200px', height: '200px' });
  });

  it('renders with custom color', () => {
    const { container } = render(<AnimatedCircle color="#ff0000" />);
    const circle = container.firstChild as HTMLElement;
    expect(circle).toHaveStyle({ background: '#ff0000' });
  });

  it('renders with custom position', () => {
    const { container } = render(<AnimatedCircle position="center" />);
    const circle = container.firstChild as HTMLElement;
    expect(circle).toHaveStyle({ top: '490px' }); // (1080 - 100) / 2 - 50
  });

  it('applies correct styles', () => {
    const { container } = render(<AnimatedCircle />);
    const circle = container.firstChild as HTMLElement;
    
    expect(circle).toHaveStyle({
      position: 'absolute',
      left: '50%',
      borderRadius: '50%',
      transform: 'translateX(-50%) scale(1)',
    });
  });
}); 