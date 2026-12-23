import { type Node } from "typescript/ast";
/** Whether an export of a story file is read by Storybook. */
export type IsCsfExportFn = (exportName: string, declarations: readonly Node[]) => boolean;
/**
 * Creates the predicate for the exports Storybook reads from a story file: the default export (the CSF meta),
 * `__namedExportsOrder`, and the named variable and function exports that are stories. The indexer treats exported
 * variables and functions as stories (types, classes, and enums are not), keeping those that `includeStories`
 * matches, when set, and that `excludeStories` does not match, as Storybook's `isExportStory` does.
 */
export declare function createIsCsfExport(declaration: Node | undefined): IsCsfExportFn;
