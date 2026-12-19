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

/**
 * Returns a preview image URL for a file. Google Drive links (including PDFs)
 * are converted to the Drive thumbnail endpoint so they can be shown in cards.
 * Returns an empty string when no preview is possible.
 */
export function getFileThumbUrl(url?: string | null, size = 800): string {
  const value = url?.trim();
  if (!value) return '';

  const idMatch = value.match(/[?&]id=([-\w]{10,})/) ?? value.match(/\/file\/d\/([-\w]{10,})/);
  if (/drive\.google\.com/i.test(value) && idMatch) {
    return `https://drive.google.com/thumbnail?id=${idMatch[1]}&sz=w${size}`;
  }

  if (/\.(png|jpe?g|webp|gif|avif)(\?.*)?$/i.test(value)) {
    return value;
  }

  return '';
}
