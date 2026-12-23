/**
 * Extracts TODO comment text from the leading comments of a property.
 * Returns undefined if no TODO comment is found.
 */
export function extractTodoComment(prop) {
    const leadingComments = prop.getLeadingCommentRanges();
    for (const comment of leadingComments) {
        const commentText = comment.getText();
        // Match single-line comments: // TODO ...
        const singleLineMatch = commentText.match(/\/\/\s*TODO\s+(.+)/i);
        if (singleLineMatch) {
            const todoText = singleLineMatch[1];
            if (todoText) {
                return todoText.trim();
            }
        }
        // Match multi-line comments: /* TODO ... */ or /** TODO ... */
        const multiLineMatch = commentText.match(/\/\*+\s*TODO\s+(.+?)\*\//is);
        if (multiLineMatch) {
            const todoText = multiLineMatch[1];
            if (todoText) {
                return todoText.trim().replace(/\s+/g, " ");
            }
        }
    }
    return undefined;
}
