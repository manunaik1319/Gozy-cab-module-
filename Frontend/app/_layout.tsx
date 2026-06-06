import { DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { AppProvider } from '@/src/context/app-context';
import { colors } from '@/src/theme/tokens';

export default function RootLayout() {
  const theme = {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      background: colors.canvas,
      border: colors.line,
      card: colors.surface,
      primary: colors.sky,
      text: colors.text,
    },
  };

  return (
    <AppProvider>
      <ThemeProvider value={theme}>
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.canvas } }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="(auth)" />
          <Stack.Screen name="(home)" />
          <Stack.Screen name="assistant" />
          <Stack.Screen name="busbooking" />
          <Stack.Screen name="bus-results" />
          <Stack.Screen name="govt-bus/[operatorId]" />
          <Stack.Screen name="govt-bus-results" />
          <Stack.Screen name="bookings" />
          <Stack.Screen name="(cab-module)" />
          <Stack.Screen name="cart" />
          <Stack.Screen name="entertainment" />
          <Stack.Screen name="event-booking" />
          <Stack.Screen name="event-confirmation" />
          <Stack.Screen name="(food-module)" />
          <Stack.Screen name="(movies-module)" />
          <Stack.Screen name="notifications" />
          <Stack.Screen name="product-detail" />
          <Stack.Screen name="sections" />
          <Stack.Screen name="shopping" />
          <Stack.Screen name="shopping-checkout" />
          <Stack.Screen name="shopping-tracking" />
          <Stack.Screen name="train" />
          <Stack.Screen name="train-booking" />
          <Stack.Screen name="train-cancel-review" />
          <Stack.Screen name="train-cancellation" />
          <Stack.Screen name="train-confirmation" />
          <Stack.Screen name="train-payment-add-giftcard" />
          <Stack.Screen name="train-payment-cards" />
          <Stack.Screen name="train-payment-emi" />
          <Stack.Screen name="train-payment-giftcards" />
          <Stack.Screen name="train-payment-netbanking" />
          <Stack.Screen name="train-payment-pay-later" />
          <Stack.Screen name="train-payment-upi" />
          <Stack.Screen name="train-payment" />
          <Stack.Screen name="train-review" />
          <Stack.Screen name="train-results" />
          <Stack.Screen name="train-station" />
          <Stack.Screen name="travel" />
          <Stack.Screen name="travel-confirmation" />
          <Stack.Screen name="travel-payment" />
          <Stack.Screen name="travel-results" />
          <Stack.Screen name="travel-review" />
          <Stack.Screen name="wallet" />
          <Stack.Screen name="wishlist" />
        </Stack>
        <StatusBar style="dark" />
      </ThemeProvider>
    </AppProvider>
  );
}
