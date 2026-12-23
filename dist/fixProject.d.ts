import type { IsTestFileFn } from "./types";
export interface FixResults {
    fixedExports: number;
    fixedProperties: number;
    fixedNeverReturnedTypes: number;
    deletedFiles: number;
    skippedFiles: string[];
    errors: Array<{
        file: string;
        error: string;
    }>;
}
export declare function fixProject(tsConfigPath: string, onProgress?: (message: string) => void, isTestFile?: IsTestFileFn): FixResults;
