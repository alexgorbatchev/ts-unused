import type { Project } from "ts-morph";
import type { IsTestFileFn, NeverReturnedTypeResult } from "./types";
export interface FindNeverReturnedTypesOptions {
    ignoreFilePatterns?: string[];
}
export declare function findNeverReturnedTypes(project: Project, tsConfigDir: string, isTestFile: IsTestFileFn, onProgress?: (filePath: string) => void, targetFilePath?: string, options?: FindNeverReturnedTypesOptions): NeverReturnedTypeResult[];
