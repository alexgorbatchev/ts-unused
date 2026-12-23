import { type ExportDeclaration, type ImportDeclaration, type SourceFile } from "typescript/ast";
import type { Project } from "typescript/async";
export type ModuleStatement = ImportDeclaration | ExportDeclaration;
interface IModuleReference {
    source: SourceFile;
    statement: ModuleStatement;
}
export declare function findModuleReferences(project: Project, targets: ReadonlySet<string>): Promise<Map<string, IModuleReference[]>>;
export {};
