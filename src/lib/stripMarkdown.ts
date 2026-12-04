/** Plain text for speech synthesis. */
export function stripMarkdown(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[*`#>]/g, "")
    .replace(/https?:\/\/\S+/g, "the link")
    .replace(/⚠/g, "");
}
