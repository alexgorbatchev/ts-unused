import { Node, type SourceFile } from "ts-morph";
import type { ClassifyUsageSourceFn, IUnusedExportResult } from "./types.js";
export interface ICheckExportOptions {
    ignoreExports?: string[];
    ignoreModuleAugmentations?: boolean;
    /** Declarations exported from package entry points in package mode */
    publicDeclarations?: Set<Node>;
}
export declare function checkExportUsage(exportName: string, declarations: readonly Node[], sourceFile: SourceFile, tsConfigDir: string, classifyUsageSource: ClassifyUsageSourceFn, options?: ICheckExportOptions): IUnusedExportResult | null;
