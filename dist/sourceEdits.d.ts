import { type Node, type SourceFile } from "typescript/ast";
export interface ISourceEdit {
    start: number;
    end: number;
    text: string;
}
/** Remove a statement or member and its leading trivia without removing the previous line's comment. */
export declare function removeSourceNode(node: Node, source: SourceFile): ISourceEdit;
/** Remove groups of comma-separated elements, keeping each retained element's text and order. */
export declare function removeListElements(nodes: readonly Node[], removed: ReadonlySet<Node>, source: SourceFile): ISourceEdit[];
/** Apply offsets from a single source snapshot. A containing removal supersedes edits inside it. */
export declare function applySourceEdits(source: string, edits: ISourceEdit[]): string;
