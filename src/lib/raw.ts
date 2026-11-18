// t.raw() with a loosely typed key: the typed message keys do not accept some object-valued keys.
// The shape is checked by the key-parity script (scripts/check-messages.mjs) and by the page that reads it.
export function raw<T>(t: { raw: (key: never) => unknown }, key: string): T {
  return (t.raw as (k: string) => unknown)(key) as T;
}
