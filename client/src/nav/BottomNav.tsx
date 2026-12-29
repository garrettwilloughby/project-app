import { useEffect, useState } from 'react';
import { Keyboard, Platform, Pressable, StyleSheet, View, type ViewStyle } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import type { BottomTabBarProps } from 'expo-router/js-tabs';
import type { ComponentType } from 'react';
import { bottomNav as size, type Colors, useAppTheme } from '@/lib/theme';
import { notchedBarPath } from './bottomNavPath';

/** Any icon component that takes a size and color: Lucide icons, or our own like CaptureIcon. */
type NavIcon = ComponentType<{ size?: number; color?: string }>;

type Props = BottomTabBarProps & {
  /** Icon for each tab, keyed by route name (e.g. { index: Sprout }). */
  icons: Record<string, NavIcon>;
  /** Route name of the raised center button. */
  centerRoute: string;
};

const circleRadius = size.circleSize / 2;

/** Space between the bottom of the screen and the bottom of the bar. */
function useBottomGap() {
  const insets = useSafeAreaInsets();
  // On iPhones with a home indicator, insets.bottom is ~34, so the bar sits just above it.
  return Math.max(insets.bottom, size.minBottomGap);
}

/**
 * Total height the floating nav covers, from the bottom of the screen to the top of the center
 * button. The bar floats over the screens, so a scrolling screen adds this as bottom padding
 * to keep its last item from hiding behind the bar. <Screen bottomNav> does this for you.
 */
export function useBottomNavHeight() {
  return useBottomGap() + size.barHeight + circleRadius - size.circleSink;
}

/** True while the on-screen keyboard is open. Only tracked on Android, where the bar would otherwise ride up on top of the keyboard. */
function useAndroidKeyboardOpen() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (Platform.OS !== 'android') return;
    const show = Keyboard.addListener('keyboardDidShow', () => setOpen(true));
    const hide = Keyboard.addListener('keyboardDidHide', () => setOpen(false));
    return () => {
      show.remove();
      hide.remove();
    };
  }, []);
  return open;
}

/** A soft shadow that follows the bar's notched outline, not its bounding rectangle. */
function shapeShadow(colors: Colors): ViewStyle {
  if (Platform.OS === 'ios') {
    // iOS draws the shadow from whatever is visible inside the view (our SVG shape),
    // because the view itself has no background color.
    return {
      shadowColor: colors.navShadow,
      shadowOpacity: 1,
      shadowRadius: 12,
      shadowOffset: { width: 0, height: 4 },
    };
  }
  // Android 12+ and web: CSS-style drop-shadow, which also follows the visible shape.
  // Older Android just shows no shadow, which is fine for a "very soft" one.
  return { filter: `drop-shadow(0px 4px 12px ${colors.navShadow})` };
}

export function BottomNav({
  state,
  descriptors,
  emitter,
  navigateToTab,
  icons,
  centerRoute,
}: Props) {
  const { colors } = useAppTheme();
  const bottomGap = useBottomGap();
  const keyboardOpen = useAndroidKeyboardOpen();
  const [barWidth, setBarWidth] = useState(0);

  // Slide the dot to the middle of the active slot. All slots are equal width.
  const slotWidth = barWidth / state.routes.length;
  const dotX = (state.index + 0.5) * slotWidth - size.dotSize / 2;
  const dotTranslate = useSharedValue(dotX);
  useEffect(() => {
    // Short, snappy spring. Skip the animation on the first measurement so the dot doesn't fly in from 0.
    dotTranslate.set(
      barWidth === 0 ? dotX : withSpring(dotX, { damping: 18, stiffness: 260, mass: 0.6 }),
    );
  }, [dotX, barWidth, dotTranslate]);

  // Two dots, so neither is ever seen crossing the gap around the Capture button:
  // 1. The sliding dot stays at icon height and fades out as it nears the notch (fully invisible
  //    well before it could overlap the gap), then fades back in on the far side.
  // 2. A fixed dot under the Capture button fades in when Capture is selected.
  const dotRadius = size.dotSize / 2;
  // Distance from the middle where the sliding dot would start to touch the gap: Pythagoras on the
  // notch circle (button + gap + dot) at the dot's height.
  const notchReach = circleRadius + size.notchGap + dotRadius;
  const rise = size.sideDotTop + dotRadius - size.circleSink;
  const hiddenWithin = Math.sqrt(Math.max(0, notchReach * notchReach - rise * rise)) + 4;
  const visibleBeyond = hiddenWithin + 16; // fades over this 16px stretch
  const dotStyle = useAnimatedStyle(() => {
    const fromCenter = Math.abs(dotTranslate.get() + dotRadius - barWidth / 2);
    const t = Math.min(
      1,
      Math.max(0, (fromCenter - hiddenWithin) / (visibleBeyond - hiddenWithin)),
    );
    return {
      opacity: t * t * (3 - 2 * t), // "smoothstep": eases in and out instead of a linear fade
      transform: [{ translateX: dotTranslate.get() }, { translateY: size.sideDotTop }],
    };
  });

  const centerFocused = state.routes[state.index]?.name === centerRoute;
  const centerDotOpacity = useSharedValue(centerFocused ? 1 : 0);
  useEffect(() => {
    // Fade in a moment after the sliding dot has vanished into the notch; fade out right away.
    centerDotOpacity.set(
      centerFocused
        ? withDelay(80, withTiming(1, { duration: 160 }))
        : withTiming(0, { duration: 100 }),
    );
  }, [centerFocused, centerDotOpacity]);
  const centerDotStyle = useAnimatedStyle(() => ({ opacity: centerDotOpacity.get() }));

  // Hooks above must always run, so the early return comes after them.
  if (keyboardOpen) return null;

  const press = (routeKey: string, focused: boolean) => {
    if (Platform.OS !== 'web') {
      // Fire-and-forget: a failed haptic (e.g. Low Power Mode) shouldn't block navigation.
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    }
    // Same steps as the default tab bar: announce the press (screens can listen for it,
    // e.g. to scroll to top), then switch tabs unless something cancelled it.
    const event = emitter.emit({ type: 'tabPress', target: routeKey, canPreventDefault: true });
    if (!focused && !event.defaultPrevented) navigateToTab(routeKey);
  };

  return (
    <View style={[styles.container, { paddingBottom: bottomGap }]}>
      <View
        style={[styles.bar, shapeShadow(colors)]}
        onLayout={(e) => setBarWidth(e.nativeEvent.layout.width)}
        accessibilityRole="tablist"
      >
        {barWidth > 0 && (
          <Svg width={barWidth} height={size.barHeight} style={StyleSheet.absoluteFill}>
            <Path
              d={notchedBarPath({
                width: barWidth,
                height: size.barHeight,
                radius: size.radius,
                circleRadius,
                gap: size.notchGap,
                sink: size.circleSink,
                shoulder: size.notchShoulder,
              })}
              fill={colors.navBar}
            />
          </Svg>
        )}

        <View style={styles.row}>
          {state.routes.map((route, index) => {
            const focused = index === state.index;
            const label = descriptors[route.key]?.options.title ?? route.name;
            const Icon = icons[route.name];
            if (!Icon) return <View key={route.key} style={styles.slot} />;

            return route.name === centerRoute ? (
              <View key={route.key} style={styles.centerSlot}>
                <Pressable
                  onPress={() => press(route.key, focused)}
                  accessibilityRole="tab"
                  accessibilityState={{ selected: focused }}
                  accessibilityLabel={label}
                  style={({ pressed }) => [
                    styles.circle,
                    {
                      backgroundColor: colors.accent,
                      boxShadow: `0px 4px 10px ${colors.navShadow}`,
                    },
                    pressed && styles.pressed,
                  ]}
                >
                  <Icon size={size.centerIconSize} color={colors.onAccent} />
                </Pressable>
              </View>
            ) : (
              <SideTab
                key={route.key}
                Icon={Icon}
                label={label}
                focused={focused}
                colors={colors}
                onPress={() => press(route.key, focused)}
              />
            );
          })}
        </View>

        {barWidth > 0 && (
          <Animated.View style={[styles.dot, { backgroundColor: colors.accent }, dotStyle]} />
        )}
        {barWidth > 0 && (
          <Animated.View
            style={[
              styles.dot,
              styles.centerDot,
              { backgroundColor: colors.accent, left: barWidth / 2 - size.dotSize / 2 },
              centerDotStyle,
            ]}
          />
        )}
      </View>
    </View>
  );
}

type SideTabProps = {
  Icon: NavIcon;
  label: string;
  focused: boolean;
  colors: Colors;
  onPress: () => void;
};

function SideTab({ Icon, label, focused, colors, onPress }: SideTabProps) {
  // Lucide icons can't animate their color, so we stack a gray copy and a green copy
  // and fade the green one in and out.
  const progress = useSharedValue(focused ? 1 : 0);
  useEffect(() => {
    progress.set(withTiming(focused ? 1 : 0, { duration: 180 }));
  }, [focused, progress]);
  const activeStyle = useAnimatedStyle(() => ({ opacity: progress.get() }));

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="tab"
      accessibilityState={{ selected: focused }}
      accessibilityLabel={label}
      style={({ pressed }) => [styles.slot, pressed && styles.pressed]}
    >
      <View style={styles.iconBox}>
        <Icon size={size.iconSize} color={colors.navInactive} />
        <Animated.View style={[StyleSheet.absoluteFill, activeStyle]}>
          <Icon size={size.iconSize} color={colors.accent} />
        </Animated.View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  // Floats over the screens. 'box-none' lets taps in the empty space around the bar
  // reach the screen underneath.
  container: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: size.sideInset,
    alignItems: 'center',
    pointerEvents: 'box-none',
  },
  bar: { width: '100%', maxWidth: size.maxWidth, height: size.barHeight },
  row: { flex: 1, flexDirection: 'row' },
  slot: {
    flex: 1,
    minWidth: size.hitSize,
    alignItems: 'center',
    paddingTop: size.iconTop,
  },
  centerSlot: { flex: 1, alignItems: 'center' },
  iconBox: { width: size.iconSize, height: size.iconSize },
  circle: {
    width: size.circleSize,
    height: size.circleSize,
    borderRadius: circleRadius,
    // Pull the circle up so its middle sits just below the bar's top edge, seated in the notch.
    marginTop: size.circleSink - circleRadius,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: { opacity: 0.7 },
  centerDot: { top: size.centerDotTop },
  dot: {
    position: 'absolute',
    top: 0, // the real height comes from translateY, so it can animate
    left: 0,
    width: size.dotSize,
    height: size.dotSize,
    borderRadius: size.dotSize / 2,
    pointerEvents: 'none', // never steal taps from the tab under it
  },
});
