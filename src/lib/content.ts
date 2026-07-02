/** isPublic: true のものだけを order 昇順で返す共通ヘルパー */
export function visible<T extends { isPublic: boolean; order: number }>(
  items: T[]
): T[] {
  return items
    .filter((item) => item.isPublic)
    .sort((a, b) => a.order - b.order);
}
