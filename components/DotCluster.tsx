import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import Animated, { 
  useAnimatedStyle, 
  useSharedValue, 
  withSpring, 
  withDelay,
  withRepeat,
  withTiming,
  withSequence
} from 'react-native-reanimated';
import useStreak from '@/hooks/useStreak';

interface DotClusterProps {
  visible?: boolean;
}

export default function DotCluster({ visible = true }: DotClusterProps) {
  const streak = useStreak()

  console.log('streak', streak)
  // Don't render if no streak or not visible
  if (streak === 0 || !visible) {
    return null;
  }

  // Generate organic cluster positions
  const generateDotPositions = (count: number) => {
    const dots = [];
    const baseSize = 8;
    const clusterWidth = 200; // Max width of cluster
    const clusterHeight = 40;
    
    for (let i = 0; i < count; i++) {
      // Organic positioning - not grid-like
      const angle = (i * 2.3) + Math.sin(i * 0.7) * 0.5; // Slight randomness
      const distance = (i % 3) * 20 + Math.cos(i * 1.2) * 10; // Varying distance
      
      const x = (clusterWidth / 2) + Math.cos(angle) * distance;
      const y = (clusterHeight / 2) + Math.sin(angle) * (distance * 0.3);
      console.log(x,y)
      // Newer dots slightly more visible; older dots fade gently
      const opacity = Math.max(0.3, 1 - (i * 0.05));
      const size = baseSize - Math.min(i * 0.3, 2); // Slightly smaller for older dots
      
      dots.push({
        x: x,
        y: y,
        opacity,
        size,
        index: i
      });
    }
    
    return dots;
  };

  const dotPositions = generateDotPositions(streak);

  return (
    <View 
      className="items-center justify-center mb-4"
    >
      <View className='w-52 h-10 relative'>
        {dotPositions.map((dot) => (
          <Dot
            key={dot.index}
            x={dot.x}
            y={dot.y}
            size={dot.size}
            opacity={dot.opacity}
            delay={dot.index * 50} 
          />
        ))}
      </View>
    </View>
  );
}

interface DotProps {
  x: number;
  y: number;
  size: number;
  opacity: number;
  delay: number;
}

// Animation constants
const DRIFT_RANGE_X = 12;        // ±12px horizontal drift
const DRIFT_RANGE_Y = 18;        // ±18px vertical drift  
const DRIFT_DURATION_BASE = 3000; // Base duration for drift animation
const DRIFT_DURATION_VARIANCE = 2000; // Random variance added

const SCALE_GROW = 0.20;        // Maximum scale increase (20%)
const SCALE_SHRINK = 0.15;       // Maximum scale decrease (15%)
const SCALE_DURATION_BASE = 4000; // Base duration for scale animation
const SCALE_DURATION_VARIANCE = 3000; // Random variance added

const OPACITY_VARIATION = 0.2;   // Maximum opacity change (±20%)
const OPACITY_DURATION_BASE = 3500; // Base duration for opacity animation
const OPACITY_DURATION_VARIANCE = 2500; // Random variance added

const ANIMATION_START_DELAY = 500; // Delay before floating starts

function Dot({ x, y, size, opacity, delay }: DotProps) {
  const scale = useSharedValue(0);
  const dotOpacity = useSharedValue(0);
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  
  useEffect(() => {
    // Initial fade in animation
    scale.value = withDelay(delay, withSpring(1, { 
      damping: 15, 
      stiffness: 150 
    }));
    dotOpacity.value = withDelay(delay, withSpring(opacity, { 
      damping: 15, 
      stiffness: 150 
    }));

    // Start floating animation after fade in
    setTimeout(() => {
      // Gentle floating movement
      translateX.value = withRepeat(
        withSequence(
          withTiming(Math.random() * DRIFT_RANGE_X - DRIFT_RANGE_X/2, { 
            duration: DRIFT_DURATION_BASE + Math.random() * DRIFT_DURATION_VARIANCE 
          }),
          withTiming(Math.random() * DRIFT_RANGE_X - DRIFT_RANGE_X/2, { 
            duration: DRIFT_DURATION_BASE + Math.random() * DRIFT_DURATION_VARIANCE 
          })
        ),
        -1,
        true
      );

      translateY.value = withRepeat(
        withSequence(
          withTiming(Math.random() * DRIFT_RANGE_Y - DRIFT_RANGE_Y/2, { 
            duration: DRIFT_DURATION_BASE - 500 + Math.random() * DRIFT_DURATION_VARIANCE 
          }),
          withTiming(Math.random() * DRIFT_RANGE_Y - DRIFT_RANGE_Y/2, { 
            duration: DRIFT_DURATION_BASE - 500 + Math.random() * DRIFT_DURATION_VARIANCE 
          })
        ),
        -1,
        true
      );

      // Subtle size variations
      scale.value = withRepeat(
        withSequence(
          withTiming(1 + Math.random() * SCALE_GROW, { 
            duration: SCALE_DURATION_BASE + Math.random() * SCALE_DURATION_VARIANCE 
          }),
          withTiming(1 - Math.random() * SCALE_SHRINK, { 
            duration: SCALE_DURATION_BASE + Math.random() * SCALE_DURATION_VARIANCE 
          })
        ),
        -1,
        true
      );

      // Subtle opacity variations
      dotOpacity.value = withRepeat(
        withSequence(
          withTiming(Math.min(1, opacity + Math.random() * OPACITY_VARIATION), {
            duration: OPACITY_DURATION_BASE + Math.random() * OPACITY_DURATION_VARIANCE
          }),
          withTiming(Math.max(0.1, opacity - Math.random() * OPACITY_VARIATION), {
            duration: OPACITY_DURATION_BASE + Math.random() * OPACITY_DURATION_VARIANCE
          })
        ),
        -1,
        true
      );
    }, delay + ANIMATION_START_DELAY);
  }, [delay, opacity, scale, dotOpacity, translateX, translateY]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { scale: scale.value },
        { translateX: translateX.value },
        { translateY: translateY.value }
      ],
      opacity: dotOpacity.value,
    };
  });

  return (
    <Animated.View
      style={[
        {
          position: 'absolute',
          left: x - size / 2,
          top: y - size / 2,
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: '#C1A58A', // accent color
        },
        animatedStyle,
      ]}
    />
  );
}