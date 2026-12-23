import { type ExportSpecifier, type ImportClause, type ImportSpecifier, type NamespaceImport } from "typescript/ast";
import { type ISourceEdit } from "./sourceEdits.js";
export type RemovableSpecifier = ExportSpecifier | ImportClause | ImportSpecifier | NamespaceImport;
export declare function planSpecifierEdits(nodes: ReadonlySet<RemovableSpecifier>): ISourceEdit[];
