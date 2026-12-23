import { getLeadingCommentRanges } from "typescript/ast";
/**
 * Extracts TODO comment text from the leading comments of a node.
 * Returns undefined if no TODO comment is found.
 */
export function extractTodoComment(node) {
    const { text } = node.getSourceFile();
    const leadingComments = getLeadingCommentRanges(text, node.getFullStart()) ?? [];
    for (const comment of leadingComments) {
        const commentText = text.slice(comment.pos, comment.end);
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
/**
 * Extracts the reason from a @ts-unused-ignore comment, or returns undefined if not found/empty.
 */
export function extractIgnoreComment(node) {
    const { text } = node.getSourceFile();
    const leadingComments = getLeadingCommentRanges(text, node.getFullStart()) ?? [];
    for (const comment of leadingComments) {
        const commentText = text.slice(comment.pos, comment.end);
        // Match single-line comments: // @ts-unused-ignore <reason>
        const singleLineMatch = commentText.match(/\/\/\s*@ts-unused-ignore\s+(.+)/i);
        if (singleLineMatch) {
            const reason = singleLineMatch[1];
            if (reason && reason.trim().length > 0) {
                return reason.trim();
            }
        }
        // Match multi-line comments: /* @ts-unused-ignore <reason> */ or /** @ts-unused-ignore <reason> */
        const multiLineMatch = commentText.match(/\/\*+\s*@ts-unused-ignore\s+(.+?)\*\//is);
        if (multiLineMatch) {
            const reason = multiLineMatch[1];
            if (reason && reason.trim().length > 0) {
                return reason.trim().replace(/\s+/g, " ");
            }
        }
    }
    return undefined;
}
