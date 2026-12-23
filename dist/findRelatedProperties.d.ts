import type { Project } from "ts-morph";
import type { ClassifyUsageSourceFn, PropertyNode, UsageSource } from "./types.js";
interface IRelatedProperty {
    property: PropertyNode;
    /** The closest-to-production source of the value flows that reach the property, such as test for flows in tests. */
    usageSource: UsageSource;
}
/**
 * Follow explicit inheritance and contextual value flows rather than coincidentally matching shapes. A flow through a
 * story or test file lowers the usage source of everything it reaches; each property keeps its best path.
 */
export declare function findRelatedProperties(prop: PropertyNode, project: Project, classifyUsageSource: ClassifyUsageSourceFn): IRelatedProperty[];
export {};
