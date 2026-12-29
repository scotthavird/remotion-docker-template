import React from 'react';
import { AbsoluteFill, interpolate, Sequence, useCurrentFrame, useVideoConfig } from 'remotion';
import { colors } from '../../../theme/colors';
import { ContentSection } from '../../molecules/ContentSection';
import { IntroSection } from '../../molecules/IntroSection';
import { OutroSection } from '../../molecules/OutroSection';
import { HelloWorldCompositionProps } from './types';

export const HelloWorldComposition: React.FC<HelloWorldCompositionProps> = ({
  title = "Hello World",
  subtitle = "Welcome to Remotion",
  contentHeader = "Discover More",
  outroMessage = "Thank You!"
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  // Define timing for sections (in seconds) - Total 8 seconds
  const introEnd = 2.5; // 0-2.5 seconds
  const contentEnd = 5.5; // 2.5-5.5 seconds  
  const outroEnd = 8; // 5.5-8 seconds
  const overlap = 0.3; // Each section starts fading in this long before the previous one ends
  const contentStart = introEnd - overlap;
  const outroStart = contentEnd - overlap;
  
  const introOpacity = interpolate(
    frame,
    [0, introEnd * fps - 20, introEnd * fps],
    [1, 1, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );
  
  const contentOpacity = interpolate(
    frame,
    [contentStart * fps, introEnd * fps, contentEnd * fps - 20, contentEnd * fps],
    [0, 1, 1, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );
  
  const outroOpacity = interpolate(
    frame,
    [outroStart * fps, contentEnd * fps, outroEnd * fps],
    [0, 1, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );
  
  return (
    <AbsoluteFill
      style={{
        background: colors.gradients.hero,
      }}
    >
      <AbsoluteFill style={{ opacity: introOpacity }}>
        <IntroSection
          title={title}
          subtitle={subtitle}
          titleDelay={0.2}
          subtitleDelay={0.6}
          circleDelay={0.8}
        />
      </AbsoluteFill>
      
      {/* Sequence restarts the frame count, so the delays below count from the section's start. */}
      <Sequence from={Math.round(contentStart * fps)} style={{ opacity: contentOpacity }}>
        <ContentSection
          duration={contentEnd - contentStart}
          headerText={contentHeader}
          headerDelay={0.2}
        />
      </Sequence>
      
      <Sequence from={Math.round(outroStart * fps)} style={{ opacity: outroOpacity }}>
        <OutroSection
          message={outroMessage}
          delay={0.3}
          circleDelay={0.6}
        />
      </Sequence>
    </AbsoluteFill>
  );
}; 