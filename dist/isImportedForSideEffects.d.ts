import { type SourceFile } from "ts-morph";
/**
 * Whether another file imports this module only to run it (`import "./setup"`). A side-effect import uses no
 * export, so the exports are still reported one by one, but it needs the file itself: deleting the file would
 * break the importer and drop the side effects.
 */
export declare function isImportedForSideEffects(sourceFile: SourceFile): boolean;
