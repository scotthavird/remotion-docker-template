import { render } from '@testing-library/react';
import React from 'react';
import { TransitionsDemo } from './index';

jest.mock('remotion', () => ({
  useCurrentFrame: () => 0,
  useVideoConfig: () => ({ fps: 30, width: 1920, height: 1080 }),
  interpolate: jest.fn((_v, _i, output) => output[1]),
  spring: jest.fn(() => 1),
  AbsoluteFill: ({ children, ...props }: any) =>
    React.createElement('div', { 'data-testid': 'absolute-fill', ...props }, children),
  Sequence: ({ children }: any) => React.createElement('div', null, children),
}));

jest.mock('@remotion/transitions', () => ({
  TransitionSeries: Object.assign(
    ({ children }: any) =>
      React.createElement('div', { 'data-testid': 'transition-series' }, children),
    {
      Sequence: ({ children }: any) =>
        React.createElement('div', { 'data-testid': 'ts-sequence' }, children),
      Transition: ({ presentation, motionBlur }: any) =>
        React.createElement('div', {
          'data-testid': 'ts-transition',
          'data-presentation': presentation.name,
          'data-motion-blur': motionBlur && JSON.stringify(motionBlur),
        }),
    },
  ),
  linearTiming: jest.fn(() => ({})),
}));

jest.mock('@remotion/transitions/fade', () => ({ fade: jest.fn(() => ({ name: 'fade' })) }));
jest.mock('@remotion/transitions/slide', () => ({ slide: jest.fn(() => ({ name: 'slide' })) }));

describe('TransitionsDemo', () => {
  const defaultProps = {
    sceneOneText: 'Welcome',
    sceneTwoText: 'Built with Remotion',
    sceneThreeText: 'Render Anywhere',
  };

  it('renders without crashing', () => {
    render(<TransitionsDemo {...defaultProps} />);
  });

  it('renders all three scene texts', () => {
    const { getByText } = render(<TransitionsDemo {...defaultProps} />);
    expect(getByText('Welcome')).toBeInTheDocument();
    expect(getByText('Built with Remotion')).toBeInTheDocument();
    expect(getByText('Render Anywhere')).toBeInTheDocument();
  });

  it('renders three TransitionSeries.Sequence wrappers', () => {
    const { getAllByTestId } = render(<TransitionsDemo {...defaultProps} />);
    expect(getAllByTestId('ts-sequence')).toHaveLength(3);
  });

  it('renders two transitions between the scenes', () => {
    const { getAllByTestId } = render(<TransitionsDemo {...defaultProps} />);
    expect(getAllByTestId('ts-transition')).toHaveLength(2);
  });

  it('blurs the slide transition but not the fade', () => {
    const { getAllByTestId } = render(<TransitionsDemo {...defaultProps} />);
    const [fadeTransition, slideTransition] = getAllByTestId('ts-transition');

    expect(fadeTransition).toHaveAttribute('data-presentation', 'fade');
    expect(fadeTransition).not.toHaveAttribute('data-motion-blur');

    expect(slideTransition).toHaveAttribute('data-presentation', 'slide');
    expect(slideTransition).toHaveAttribute(
      'data-motion-blur',
      JSON.stringify({ shutterAngle: 180, samples: 16 }),
    );
  });
});
