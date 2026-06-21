import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withDelay, withRepeat, withSequence, withTiming, ZoomIn } from 'react-native-reanimated';
import { SparkleIcon } from '../icons';
import { useAppTheme } from '../theme/ThemeContext';

export function AiBubble({ text }: { text: string }) {
  const { tokens } = useAppTheme();
  return (
    <Animated.View entering={ZoomIn.duration(300)} style={styles.aiRow}>
      <View style={styles.avatar}>
        <SparkleIcon size={15} color="#fff" />
      </View>
      <View
        style={[
          styles.aiBubble,
          { backgroundColor: tokens.surface, borderColor: tokens.outline2, shadowColor: tokens.shadowColor },
        ]}
      >
        <Text style={[styles.text, { color: tokens.onSurface }]}>{text}</Text>
      </View>
    </Animated.View>
  );
}

export function UserBubble({ text }: { text: string }) {
  const { tokens } = useAppTheme();
  return (
    <Animated.View entering={ZoomIn.duration(300)} style={styles.userRowWrap}>
      <View style={[styles.userBubble, { backgroundColor: tokens.primary }]}>
        <Text style={[styles.text, { color: tokens.onPrimary }]}>{text}</Text>
      </View>
    </Animated.View>
  );
}

function Dot({ delay, color }: { delay: number; color: string }) {
  const ty = useSharedValue(0);
  const op = useSharedValue(0.4);
  useEffect(() => {
    ty.value = withDelay(delay, withRepeat(withSequence(withTiming(-5, { duration: 360 }), withTiming(0, { duration: 480 })), -1, false));
    op.value = withDelay(delay, withRepeat(withSequence(withTiming(1, { duration: 360 }), withTiming(0.4, { duration: 480 })), -1, false));
  }, []);
  const style = useAnimatedStyle(() => ({ transform: [{ translateY: ty.value }], opacity: op.value }));
  return <Animated.View style={[styles.dot, { backgroundColor: color }, style]} />;
}

export function TypingDots() {
  const { tokens } = useAppTheme();
  return (
    <View style={styles.aiRow}>
      <View style={styles.avatar}>
        <SparkleIcon size={15} color="#fff" />
      </View>
      <View
        style={[
          styles.typingBubble,
          { backgroundColor: tokens.surface, borderColor: tokens.outline2, shadowColor: tokens.shadowColor },
        ]}
      >
        <Dot delay={0} color={tokens.onSurface3} />
        <Dot delay={200} color={tokens.onSurface3} />
        <Dot delay={400} color={tokens.onSurface3} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  aiRow: { flexDirection: 'row', gap: 9, alignItems: 'flex-end', maxWidth: '84%', alignSelf: 'flex-start' },
  avatar: {
    width: 28,
    height: 28,
    borderRadius: 9,
    backgroundColor: '#4f46e5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  aiBubble: {
    paddingVertical: 13,
    paddingHorizontal: 15,
    borderRadius: 18,
    borderTopLeftRadius: 5,
    borderWidth: 1,
    flexShrink: 1,
  },
  userRowWrap: { alignSelf: 'flex-end', maxWidth: '82%' },
  userBubble: { paddingVertical: 13, paddingHorizontal: 15, borderRadius: 18, borderBottomRightRadius: 5 },
  text: { fontSize: 14, lineHeight: 21 },
  typingBubble: {
    paddingVertical: 15,
    paddingHorizontal: 16,
    borderRadius: 18,
    borderTopLeftRadius: 5,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 5,
  },
  dot: { width: 7, height: 7, borderRadius: 4 },
});
