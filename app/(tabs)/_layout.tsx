import { StyleSheet } from 'react-native';
import { Tabs } from 'expo-router';
import { Home, FolderOpen, User } from 'lucide-react-native';
import { colors } from '@/constants/colors';
import { spacing, typography } from '@/constants/theme';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary[500],
        tabBarInactiveTintColor: colors.neutral[400],
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.tabBarLabel,
        tabBarIconStyle: styles.tabBarIcon,
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => (
            <Home size={22} color={color} strokeWidth={2} />
          ),
        }}
      />
      <Tabs.Screen
        name="files"
        options={{
          title: 'My Files',
          tabBarIcon: ({ color }) => (
            <FolderOpen size={22} color={color} strokeWidth={2} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color }) => (
            <User size={22} color={color} strokeWidth={2} />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: colors.neutral[0],
    borderTopWidth: 1,
    borderTopColor: colors.neutral[200],
    paddingTop: spacing.xs,
    paddingBottom: spacing.xs,
    height: 60,
  },
  tabBarLabel: {
    fontFamily: typography.medium,
    fontSize: 11,
  },
  tabBarIcon: {
    marginBottom: 2,
  },
});
