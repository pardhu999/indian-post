/**
 * Utility function to copy text to clipboard with multiple fallbacks
 * Handles permissions policy errors and provides robust cross-browser support
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  // Try modern Clipboard API first (if permissions allow)
  if (navigator.clipboard) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (err) {
      // Silently fall through to fallback methods
      // This catches NotAllowedError and other permission issues
      console.debug('Clipboard API not available, using fallback');
    }
  }

  // Fallback method 1: execCommand with textarea
  try {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    
    // Make the textarea invisible but still focusable
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    textArea.style.opacity = '0';
    textArea.style.pointerEvents = 'none';
    textArea.setAttribute('readonly', '');
    
    document.body.appendChild(textArea);
    
    // For iOS devices
    if (navigator.userAgent.match(/ipad|ipod|iphone/i)) {
      textArea.contentEditable = 'true';
      textArea.readOnly = false;
      const range = document.createRange();
      range.selectNodeContents(textArea);
      const selection = window.getSelection();
      if (selection) {
        selection.removeAllRanges();
        selection.addRange(range);
      }
      textArea.setSelectionRange(0, text.length);
    } else {
      textArea.select();
      textArea.focus();
    }
    
    const successful = document.execCommand('copy');
    document.body.removeChild(textArea);
    
    if (successful) {
      return true;
    }
  } catch (err) {
    console.debug('execCommand fallback failed:', err);
  }

  // Fallback method 2: Create an input element
  try {
    const input = document.createElement('input');
    input.value = text;
    input.style.position = 'fixed';
    input.style.left = '-999999px';
    input.style.opacity = '0';
    
    document.body.appendChild(input);
    input.select();
    input.setSelectionRange(0, text.length);
    
    const successful = document.execCommand('copy');
    document.body.removeChild(input);
    
    if (successful) {
      return true;
    }
  } catch (err) {
    console.debug('Input fallback failed:', err);
  }

  console.error('All clipboard methods failed');
  return false;
}
