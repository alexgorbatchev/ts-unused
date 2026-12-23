import { type Node } from "typescript/ast";
/**
 * Extracts TODO comment text from the leading comments of a node.
 * Returns undefined if no TODO comment is found.
 */
export declare function extractTodoComment(node: Node): string | undefined;
/**
 * Extracts the reason from a @ts-unused-ignore comment, or returns undefined if not found/empty.
 */
export declare function extractIgnoreComment(node: Node): string | undefined;
