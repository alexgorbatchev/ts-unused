import { type SourceFile } from "typescript/ast";
import { type Project } from "typescript/async";
import { type IUnusedConfig } from "./config.js";
import type { IAnalysisResults, IsTestFileFn } from "./types.js";
export type ProgressCallback = (current: number, total: number, filePath: string) => void;
export interface IAnalyzeProjectOptions {
    /**
     * Configuration options for the analysis.
     */
    config?: IUnusedConfig;
    /**
     * Custom test file detection function (overrides config.testFilePatterns).
     */
    isTestFile?: IsTestFileFn;
}
export type IsTestFileFnOrOptions = IsTestFileFn | IAnalyzeProjectOptions;
export declare function analyzeProject(tsConfigPath: string, onProgress?: ProgressCallback, targetFilePath?: string, isTestFileOrOptions?: IsTestFileFnOrOptions): Promise<IAnalysisResults>;
export declare function analyzeSnapshot(project: Project, configPath: string, projectFiles: SourceFile[], onProgress?: ProgressCallback, target?: string, isTestFileOrOptions?: IsTestFileFnOrOptions): Promise<IAnalysisResults>;
