import type { DuplicateTypesScope } from "./types.js";
/** Maps a source file to the comparison scope its type declarations belong to. */
export type DuplicateTypeScopeFn = (fileName: string) => string;
/**
 * Creates the scope function for duplicate-type analysis. Under the package scope each file belongs to the package
 * of its nearest directory containing a package.json; files outside any package share one scope. Under the project
 * scope every file shares one scope.
 */
export declare function createDuplicateTypeScope(rootDir: string, scope: DuplicateTypesScope): DuplicateTypeScopeFn;
