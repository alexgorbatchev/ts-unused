import { type Project } from "typescript/async";
import type { DuplicateTypeScopeFn } from "./createDuplicateTypeScope.js";
import type { IDuplicateTypeResult } from "./types.js";
export declare function analyzeNativeDuplicateTypes(project: Project, files: string[], tsConfigDir: string, ignoreTypes: string[], scopeOf: DuplicateTypeScopeFn, targetFilePath?: string): Promise<IDuplicateTypeResult[]>;
