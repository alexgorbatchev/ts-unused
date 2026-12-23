import type { Project } from "ts-morph";
import { type CheckExportOptions } from "./checkExportUsage";
import type { IsTestFileFn, UnusedExportResult } from "./types";
export interface FindUnusedExportsOptions extends CheckExportOptions {
    ignoreFilePatterns?: string[];
}
export declare function findUnusedExports(project: Project, tsConfigDir: string, isTestFile: IsTestFileFn, onProgress?: (filePath: string) => void, targetFilePath?: string, options?: FindUnusedExportsOptions): UnusedExportResult[];
