import type { SourceFile } from "ts-morph";
import type { IDuplicateTypeResult } from "./types.js";
export declare function analyzeDuplicateTypes(sourceFiles: SourceFile[], tsConfigDir: string, ignoreTypes?: string[], targetFilePath?: string): IDuplicateTypeResult[];
