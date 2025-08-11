import { marked } from 'marked';

// Configure marked for better formatting
marked.setOptions({
  breaks: true, // Convert line breaks to <br>
  gfm: true, // GitHub Flavored Markdown
});

/**
 * Process markdown content to HTML
 * @param content - Raw markdown string
 * @returns Processed HTML string
 */
export function processMarkdown(content: string): string {
  if (!content) return '';
  
  // Process the markdown
  return marked(content);
}

/**
 * Check if a string contains markdown syntax
 * @param content - String to check
 * @returns Boolean indicating if content has markdown
 */
export function hasMarkdown(content: string): boolean {
  if (!content) return false;
  
  // Check for common markdown patterns
  const markdownPatterns = [
    /\*\*.*?\*\*/,     // Bold
    /\*.*?\*/,         // Italic
    /^#{1,6}\s/m,      // Headers
    /^\s*[-*+]\s/m,    // Unordered lists
    /^\s*\d+\.\s/m,    // Ordered lists
    /\[.*?\]\(.*?\)/,  // Links
    /`.*?`/,           // Inline code
    /^```/m,           // Code blocks
  ];
  
  return markdownPatterns.some(pattern => pattern.test(content));
}