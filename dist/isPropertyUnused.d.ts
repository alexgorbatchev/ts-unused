import type { Project, PropertyDeclaration, PropertySignature } from "ts-morph";
import type { IsTestFileFn } from "./types";
export interface PropertyUsageResult {
    isUnusedOrTestOnly: boolean;
    onlyUsedInTests: boolean;
}
export declare function isPropertyUnused(prop: PropertySignature | PropertyDeclaration, isTestFile: IsTestFileFn, project: Project): PropertyUsageResult;
