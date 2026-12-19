/**
 * Some file hosts (like Google Drive `uc?id=` links) start a download instead of
 * opening in the browser. Convert those to viewer links so "عرض" opens the file.
 */
export function getFileViewUrl(url?: string | null): string {
  const value = url?.trim();
  if (!value) return '';

  const idMatch = value.match(/[?&]id=([-\w]{10,})/) ?? value.match(/\/file\/d\/([-\w]{10,})/);
  if (/drive\.google\.com/i.test(value) && idMatch) {
    return `https://drive.google.com/file/d/${idMatch[1]}/view`;
  }

  return value;
}
