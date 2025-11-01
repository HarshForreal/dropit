/**
 * Copies text to clipboard with user feedback
 * @param text - Text to copy to clipboard
 * @returns Promise that resolves when copy is successful, rejects on failure
 */
export const copyToClipboard = async (text: string): Promise<void> => {
  try {
    await navigator.clipboard.writeText(text);
    alert("Copied ✅");
  } catch {
    alert("Failed to copy");
  }
};
