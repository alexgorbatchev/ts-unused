import { type SourceFile } from "typescript/ast";
import type { IAnalyzePropertiesOptions, IUnusedPropertyResult } from "./types.js";
export declare function analyzeProperties(sourceFile: SourceFile, tsConfigDir: string, results: IUnusedPropertyResult[], options: IAnalyzePropertiesOptions): Promise<void>;
