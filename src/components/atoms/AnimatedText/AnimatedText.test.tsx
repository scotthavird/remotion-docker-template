import { render } from '@testing-library/react';
import { AnimatedText } from './index';

// Mock the colors theme
jest.mock('../../../theme/colors', () => ({
  colors: {
    text: {
      inverse: '#ffffff',
    },
  },
}));

describe('AnimatedText', () => {
  it('renders with custom font size', () => {
    const { container } = render(<AnimatedText text="Test" fontSize={80} />);
    const textElement = container.firstChild as HTMLElement;
    expect(textElement).toHaveStyle({ fontSize: '80px' });
  });

  it('renders with custom color', () => {
    const { container } = render(<AnimatedText text="Test" color="#ff0000" />);
    const textElement = container.firstChild as HTMLElement;
    expect(textElement).toHaveStyle({ color: '#ff0000' });
  });

  it('applies correct styles', () => {
    const { container } = render(<AnimatedText text="Test" />);
    const textElement = container.firstChild as HTMLElement;
    
    expect(textElement).toHaveStyle({
      fontWeight: 'bold',
      textAlign: 'center',
      transform: 'scale(1)',
    });
  });
}); 