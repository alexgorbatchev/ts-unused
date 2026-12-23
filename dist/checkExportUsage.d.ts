import { Node, type SourceFile } from "ts-morph";
import type { IsTestFileFn, UnusedExportResult } from "./types";
export interface CheckExportOptions {
    ignoreExports?: string[];
    ignoreModuleAugmentations?: boolean;
}
export declare function checkExportUsage(exportName: string, declarations: readonly Node[], sourceFile: SourceFile, tsConfigDir: string, isTestFile: IsTestFileFn, options?: CheckExportOptions): UnusedExportResult | null;
