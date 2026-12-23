import { type UnusedConfig } from "./config";
import type { AnalysisResults, IsTestFileFn } from "./types";
export interface AnalyzeProjectOptions {
    /**
     * Configuration options for the analysis.
     */
    config?: UnusedConfig;
    /**
     * Custom test file detection function (overrides config.testFilePatterns).
     */
    isTestFile?: IsTestFileFn;
}
export declare function analyzeProject(tsConfigPath: string, onProgress?: (current: number, total: number, filePath: string) => void, targetFilePath?: string, isTestFileOrOptions?: IsTestFileFn | AnalyzeProjectOptions): AnalysisResults;
