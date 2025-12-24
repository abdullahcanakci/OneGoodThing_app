import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import Animated, { 
  useAnimatedStyle, 
  useSharedValue, 
  withSpring, 
  withDelay 
} from 'react-native-reanimated';
import thing_service from '@/services/thing_service';

interface DotClusterProps {
  visible?: boolean;
}

export default function DotCluster({ visible = true }: DotClusterProps) {
  const [streak, setStreak] = useState(0);
  
  useEffect(() => {
    loadStreak();
  }, []);

  const loadStreak = async () => {
    try {
      const currentStreak = await thing_service.getCurrentStreak();
      setStreak(30);
    } catch (error) {
      console.error('Failed to load streak:', error);
    }
  };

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

function Dot({ x, y, size, opacity, delay }: DotProps) {
  const scale = useSharedValue(0);
  const dotOpacity = useSharedValue(0);
  
  useEffect(() => {
    // Gentle fade in animation
    scale.value = withDelay(delay, withSpring(1, { 
      damping: 15, 
      stiffness: 150 
    }));
    dotOpacity.value = withDelay(delay, withSpring(opacity, { 
      damping: 15, 
      stiffness: 150 
    }));
  }, [delay, opacity, scale, dotOpacity]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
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