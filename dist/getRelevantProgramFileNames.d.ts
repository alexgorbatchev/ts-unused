import type { Project } from "typescript/async";
/**
 * Returns program files that can reference project declarations: all non-`node_modules` files plus any
 * `node_modules` files that directly or transitively import outside `node_modules` (or symlink outside it).
 */
export declare function getRelevantProgramFileNames(project: Project): Promise<string[]>;
