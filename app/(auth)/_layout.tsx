import { Text, View, StyleSheet } from 'react-native';
import { Stack } from 'expo-router';
import { colors } from '@/constants/colors';
import { spacing, typography } from '@/constants/theme';

export default function AuthLayout() {
  return (
    <View style={styles.bg}>
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.primary[500] },
        }}
      >
        <Stack.Screen name="login" />
        <Stack.Screen name="register" />
      </Stack>
    </View>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
  },
});
