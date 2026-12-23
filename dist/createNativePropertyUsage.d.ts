import type { Project } from "typescript/async";
import type { ClassifyUsageSourceFn, PropertyUsageLookup } from "./types.js";
export declare function createNativePropertyUsage(project: Project, classify: ClassifyUsageSourceFn): Promise<PropertyUsageLookup>;
