export function buildImageKey(userId: string, itemId: string): string {
  return `${userId}/${itemId}.jpg`;
}
