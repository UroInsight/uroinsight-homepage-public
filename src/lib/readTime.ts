/**
 * globals.css에 시간으로 등록한 값(예: 0.09s, 90ms)을 밀리초 숫자로 읽는다.
 * @property로 <time>을 등록해 두어야 calc()가 계산된 값으로 읽힌다.
 */
export function readTime(name: string) {
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const number = parseFloat(value) || 0;
  return value.endsWith("ms") ? number : number * 1000;
}
