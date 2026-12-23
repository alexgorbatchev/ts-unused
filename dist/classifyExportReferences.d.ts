import { type ExportSpecifier, type ImportClause, type ImportSpecifier, type Node } from "typescript/ast";
export type NamingSpecifier = ExportSpecifier | ImportSpecifier | ImportClause;
export declare function classifyExportReferences(references: readonly Node[]): {
    usages: Node[];
    specifiers: NamingSpecifier[];
};
