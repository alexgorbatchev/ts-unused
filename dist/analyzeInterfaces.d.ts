import type { Project, SourceFile } from "ts-morph";
import type { IsTestFileFn, UnusedPropertyResult } from "./types";
export interface AnalyzeInterfacesOptions {
    ignoreProperties?: string[];
    ignoreTypes?: string[];
}
export declare function analyzeInterfaces(sourceFile: SourceFile, tsConfigDir: string, isTestFile: IsTestFileFn, results: UnusedPropertyResult[], project: Project, options?: AnalyzeInterfacesOptions): void;
