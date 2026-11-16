import { useEffect, useRef, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

/** useState that is kept on the device, so it survives closing the app. */
export function useStoredState(key, initial) {
  const [value, setValue] = useState(initial);
  const loaded = useRef(false);

  useEffect(() => {
    AsyncStorage.getItem(key)
      .then((saved) => {
        if (saved !== null) setValue(JSON.parse(saved));
      })
      .catch(() => {})
      .finally(() => {
        loaded.current = true;
      });
  }, [key]);

  useEffect(() => {
    if (loaded.current) AsyncStorage.setItem(key, JSON.stringify(value)).catch(() => {});
  }, [key, value]);

  return [value, setValue];
}
