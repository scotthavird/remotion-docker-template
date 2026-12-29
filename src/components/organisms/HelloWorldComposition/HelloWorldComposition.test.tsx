import { render } from '@testing-library/react';
import { renderToStaticMarkup } from 'react-dom/server';
import { colors } from '../../../theme/colors';
import { HelloWorldComposition } from './index';

jest.mock('remotion', () => ({
  useCurrentFrame: () => 30,
  useVideoConfig: () => ({ fps: 30, width: 1920, height: 1080 }),
  interpolate: jest.fn((frame, input, output) => output[1]),
  spring: jest.fn(() => 1),
  AbsoluteFill: ({ children, style }: any) => <div style={style}>{children}</div>,
  Sequence: ({ children, from }: any) => (
    <div data-testid="sequence" data-from={from}>{children}</div>
  ),
}));

describe('HelloWorldComposition', () => {
  it('renders with default props', () => {
    const { getByText } = render(<HelloWorldComposition />);
    expect(getByText('Hello World')).toBeInTheDocument();
    expect(getByText('Welcome to Remotion')).toBeInTheDocument();
    expect(getByText('Discover More')).toBeInTheDocument();
    expect(getByText('Thank You!')).toBeInTheDocument();
  });

  it('renders with custom props', () => {
    const { getByText } = render(
      <HelloWorldComposition 
        title="Custom Title"
        subtitle="Custom Subtitle"
        contentHeader="Custom Header"
        outroMessage="Custom Outro"
      />
    );
    expect(getByText('Custom Title')).toBeInTheDocument();
    expect(getByText('Custom Subtitle')).toBeInTheDocument();
    expect(getByText('Custom Header')).toBeInTheDocument();
    expect(getByText('Custom Outro')).toBeInTheDocument();
  });

  it('starts the content and outro animations when their section appears', () => {
    const { getAllByTestId } = render(<HelloWorldComposition />);
    const [content, outro] = getAllByTestId('sequence');
    expect(content).toHaveAttribute('data-from', '66');
    expect(content).toHaveTextContent('Discover More');
    expect(outro).toHaveAttribute('data-from', '156');
    expect(outro).toHaveTextContent('Thank You!');
  });

  it('applies hero gradient background', () => {
    // jsdom drops linear-gradient() from inline styles, so assert on the server-rendered markup.
    const rootTag = renderToStaticMarkup(<HelloWorldComposition />).split('>')[0];
    expect(rootTag).toContain(`background:${colors.gradients.hero}`);
  });
});
