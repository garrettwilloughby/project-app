import { Tabs } from 'expo-router/js-tabs';
import { BookOpen, Flower2, ListTodo, Sprout, Users } from 'lucide-react-native';
import { BottomNav } from '@/nav/BottomNav';
import { SettingsButton } from '@/nav/SettingsButton';

// Icon per tab, keyed by route (file) name. Lucide has no lotus icon, so Capture uses Flower2.
const icons = {
  feed: Users,
  index: Sprout,
  capture: Flower2,
  reminders: ListTodo,
  journal: BookOpen,
};

// Tab order = the order of the <Tabs.Screen> entries below.
// `title` is shown in the header and read out by screen readers (the bar has no text labels).
export default function TabLayout() {
  return (
    <Tabs tabBar={(props) => <BottomNav {...props} icons={icons} centerRoute="capture" />}>
      <Tabs.Screen name="feed" options={{ title: 'Feed' }} />
      <Tabs.Screen
        name="index"
        options={{ title: 'Trees', headerRight: () => <SettingsButton /> }}
      />
      <Tabs.Screen name="capture" options={{ title: 'Capture' }} />
      <Tabs.Screen name="reminders" options={{ title: 'Reminders' }} />
      <Tabs.Screen name="journal" options={{ title: 'Journal' }} />
    </Tabs>
  );
}
