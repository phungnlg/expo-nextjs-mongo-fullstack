import { Stack } from 'expo-router';
import { useEffect } from 'react';
import { useStore } from '../src/store';

export default function RootLayout() {
  const hydrate = useStore((s) => s.hydrate);
  useEffect(() => {
    hydrate();
  }, [hydrate]);
  return <Stack />;
}
