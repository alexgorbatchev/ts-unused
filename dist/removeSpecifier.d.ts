import { type NamespaceImport } from "ts-morph";
import type { NamingSpecifier } from "./classifyExportReferences.js";
/** A specifier fix removes when the declaration or file it names is removed. */
export type RemovableSpecifier = NamingSpecifier | NamespaceImport;
/**
 * Removes an export specifier, import specifier, default import, or namespace import that names a removed
 * declaration or a deleted file. Removes the whole export/import declaration when nothing else is left in it,
 * because ts-morph would otherwise leave an empty `export {} from "./a"` or `import {} from "./a"` behind.
 */
export declare function removeSpecifier(node: RemovableSpecifier): void;
