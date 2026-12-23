import { type IsTestFileFnOrOptions } from "./analyzeProject.js";
export type FixProgressCallback = (message: string) => void;
export interface IFixResults {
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
export declare function fixProject(tsConfigPath: string, onProgress?: FixProgressCallback, isTestFileOrOptions?: IsTestFileFnOrOptions): Promise<IFixResults>;
