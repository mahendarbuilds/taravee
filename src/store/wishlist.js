import { useCallback, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { listingId } from '../api';

const KEY = 'taravee_wishlist';

// Simple pub/sub so all mounted screens stay in sync
const listeners = new Set();
let cache = [];
let loaded = false;

function normalizeIds(list) {
  const seen = new Set();
  const next = [];
  (Array.isArray(list) ? list : []).forEach((value) => {
    const id = listingId(value);
    if (id == null) return;
    const key = String(id);
    if (seen.has(key)) return;
    seen.add(key);
    next.push(id);
  });
  return next;
}

function sameId(a, b) {
  return String(a) === String(b);
}

async function persist(next) {
  cache = next;
  await AsyncStorage.setItem(KEY, JSON.stringify(next));
  listeners.forEach((fn) => fn(next));
}

export async function loadWishlist() {
  if (loaded) return cache;
  try {
    const raw = await AsyncStorage.getItem(KEY);
    cache = normalizeIds(raw ? JSON.parse(raw) : []);
  } catch {
    cache = [];
  }
  loaded = true;
  return cache;
}

export async function toggleWishlist(id) {
  const resolved = listingId(id);
  if (resolved == null) return cache;
  await loadWishlist();
  const next = cache.some((x) => sameId(x, resolved))
    ? cache.filter((x) => !sameId(x, resolved))
    : [...cache, resolved];
  await persist(next);
  return next;
}

export function wishlistHas(ids, id) {
  const resolved = listingId(id);
  if (resolved == null) return false;
  return (ids || []).some((x) => sameId(x, resolved));
}

// React hook
export function useWishlist() {
  const [ids, setIds] = useState(cache);

  useEffect(() => {
    let mounted = true;
    loadWishlist().then((list) => mounted && setIds([...list]));
    const fn = (next) => setIds([...next]);
    listeners.add(fn);
    return () => {
      mounted = false;
      listeners.delete(fn);
    };
  }, []);

  const toggle = useCallback((id) => toggleWishlist(id), []);
  const has = useCallback((id) => wishlistHas(ids, id), [ids]);

  return { ids, toggle, has };
}
