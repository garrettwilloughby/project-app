import { Tabs } from 'expo-router/js-tabs';
import { BookOpen, ListTodo, Settings, Sprout } from 'lucide-react-native';
import { TreeRouter } from '@/features/trees/TreeRouter';
import { BottomNav } from '@/nav/BottomNav';
import { CaptureIcon } from '@/nav/CaptureIcon';

// Icon per tab, keyed by route (file) name. Capture uses our own flower-head icon (nav/CaptureIcon).
const icons = {
  index: Sprout,
  journal: BookOpen,
  capture: CaptureIcon,
  reminders: ListTodo,
  settings: Settings,
};

// Tab order = the order of the <Tabs.Screen> entries below. Keep Capture in the middle:
// the bar's notch is always centered. The Feed tab returns in the Cloudflare phase.
// `title` is shown in the header and read out by screen readers (the bar has no text labels).
export default function TabLayout() {
  return (
    <Tabs tabBar={(props) => <BottomNav {...props} icons={icons} centerRoute="capture" />}>
      <Tabs.Screen name="index" options={{ title: 'Trees', headerRight: () => <TreeRouter /> }} />
      <Tabs.Screen name="journal" options={{ title: 'Journal' }} />
      <Tabs.Screen name="capture" options={{ title: 'Capture' }} />
      <Tabs.Screen name="reminders" options={{ title: 'Reminders' }} />
      <Tabs.Screen name="settings" options={{ title: 'Settings' }} />
    </Tabs>
  );
}
