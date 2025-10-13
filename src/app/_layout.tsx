import { client, prefetchPokemons } from '@/services/queryClient';
import { QueryClientProvider } from '@tanstack/react-query';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';

SplashScreen.setOptions({
  fade: true,
  duration: 500,
});

SplashScreen.preventAutoHideAsync();

const AppLayout = () => {
  useEffect(() => {
    const initialLoad = async () => {
      await prefetchPokemons();
      await SplashScreen.hideAsync();
    };
    initialLoad();
  }, []);

  return (
    <Stack
      screenOptions={{
        headerTransparent: true,
        headerBlurEffect: 'light',
        headerBackButtonDisplayMode: 'minimal',
      }}
    >
      <Stack.Screen name="index" options={{ title: 'Pokemons' }} />
      <Stack.Screen
        name="details/[key]"
        options={{ title: 'Pokemon Details' }}
      />
    </Stack>
  );
};

export default function RootLayout() {
  return (
    <QueryClientProvider client={client}>
      <AppLayout />
    </QueryClientProvider>
  );
}
