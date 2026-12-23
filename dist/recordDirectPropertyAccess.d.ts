import { ts, type SourceFile } from "ts-morph";
import type { PropertyAccesses } from "./types.js";
/** Records native symbol reads and property names in bindings, contextual literals, and JSX attributes. */
export declare function recordDirectPropertyAccess(node: ts.Node, accesses: PropertyAccesses, checker: ts.TypeChecker, sourceFile: SourceFile): void;
