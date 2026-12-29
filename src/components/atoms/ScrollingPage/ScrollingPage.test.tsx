import { render } from '@testing-library/react';
import { ScrollingPage } from './index';

jest.mock('../../../theme/colors', () => ({
  colors: {
    background: {
      primary: '#ffffff',
    },
    text: {
      primary: '#000000',
    },
    neutral: {
      200: '#e5e7eb',
    },
  },
}));

describe('ScrollingPage', () => {
  it('renders with custom background color', () => {
    const { container } = render(<ScrollingPage backgroundColor="#f0f0f0" />);
    const pageElement = container.firstChild as HTMLElement;
    expect(pageElement).toHaveStyle({ backgroundColor: '#f0f0f0' });
  });

  it('renders with custom text color', () => {
    const { getByText } = render(<ScrollingPage textColor="#333333" />);
    expect(getByText('Build videos programmatically')).toHaveStyle({ color: '#333333' });
  });

  it('applies correct container styles', () => {
    const { container } = render(<ScrollingPage />);
    const pageElement = container.firstChild as HTMLElement;
    
    expect(pageElement).toHaveStyle({
      position: 'absolute',
      overflow: 'hidden',
    });
  });

  it('scrolls without a CSS transition, which lags behind the frame', () => {
    const { getByText } = render(<ScrollingPage />);
    const scroller = getByText('Build videos programmatically').parentElement as HTMLElement;
    expect(scroller.style.transform).toBe('translateY(0px)');
    expect(scroller.style.transition).toBe('');
  });

  it('renders the content list', () => {
    const { getByText } = render(<ScrollingPage />);
    
    expect(getByText('Build videos programmatically')).toBeInTheDocument();
  });
}); 