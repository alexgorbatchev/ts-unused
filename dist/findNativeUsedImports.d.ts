import { type Project } from "typescript/async";
import type { ClassifyUsageSourceFn } from "./types.js";
export declare function declarationLocation(file: string, start: number): string;
/** Finds original export declarations reached through live named or default imports. */
export declare function findNativeUsedImports(project: Project, classify: ClassifyUsageSourceFn): Promise<Set<string>>;
