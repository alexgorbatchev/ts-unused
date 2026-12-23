import { type Project } from "ts-morph";
import type { PropertyAccesses } from "./types.js";
/**
 * Indexes property uses with the existing compiler checker, avoiding a second semantic program for reference queries.
 * The result is computed once per project and cached.
 */
export declare function getPropertyAccesses(project: Project): PropertyAccesses;
