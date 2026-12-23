import type { Project, SourceFile } from "ts-morph";
import type { ClassifyUsageSourceFn, IAnalyzePropertiesOptions, IUnusedPropertyResult } from "./types.js";
export declare function analyzeInterfaces(sourceFile: SourceFile, tsConfigDir: string, classifyUsageSource: ClassifyUsageSourceFn, results: IUnusedPropertyResult[], project: Project, options?: IAnalyzePropertiesOptions): void;
