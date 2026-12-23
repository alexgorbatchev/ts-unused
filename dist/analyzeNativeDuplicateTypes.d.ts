import { type Project } from "typescript/async";
import type { IDuplicateTypeResult } from "./types.js";
export declare function analyzeNativeDuplicateTypes(project: Project, files: string[], tsConfigDir: string, ignoreTypes: string[], targetFilePath?: string): Promise<IDuplicateTypeResult[]>;
