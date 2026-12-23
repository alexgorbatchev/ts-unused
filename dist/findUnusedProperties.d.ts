import type { Project } from "ts-morph";
import { type AnalyzeInterfacesOptions } from "./analyzeInterfaces";
import type { IsTestFileFn, UnusedPropertyResult } from "./types";
export interface FindUnusedPropertiesOptions extends AnalyzeInterfacesOptions {
    ignoreFilePatterns?: string[];
}
export declare function findUnusedProperties(project: Project, tsConfigDir: string, isTestFile: IsTestFileFn, onProgress?: (filePath: string) => void, targetFilePath?: string, options?: FindUnusedPropertiesOptions): UnusedPropertyResult[];
