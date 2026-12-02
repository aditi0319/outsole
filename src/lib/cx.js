/** Join class names, skipping falsy values. cx('a', on && 'b') */
export function cx(...names) {
  return names.filter(Boolean).join(' ');
}
