import { type Node, type SourceFile } from "typescript/ast";
import type { ClassifyUsageSourceFn, IUnusedExportResult } from "./types.js";
export interface ICheckExportOptions {
    ignoreExports?: string[];
    ignoreModuleAugmentations?: boolean;
    /** Declarations exported from package entry points in package mode */
    publicDeclarations?: Set<Node>;
    findReferences: (declaration: Node) => Node[] | Promise<Node[]>;
    wholeNamespaceImporters?: (file: SourceFile) => readonly string[];
}
export declare function checkExportUsage(exportName: string, declarations: readonly Node[], sourceFile: SourceFile, tsConfigDir: string, classifyUsageSource: ClassifyUsageSourceFn, options: ICheckExportOptions): Promise<IUnusedExportResult | null>;
