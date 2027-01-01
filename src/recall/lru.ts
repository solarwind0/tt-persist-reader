// Map iteration follows insertion order. Refresh only on the accesses that count for each cache.
export function remember<K, V>(cache: Map<K, V>, key: K, value: V, capacity: number) {
  cache.delete(key);
  cache.set(key, value);
  if (cache.size > capacity) cache.delete(cache.keys().next().value!);
  return value;
}
