import { ts, type SourceFile } from "ts-morph";
import type { PropertyAccesses, PropertyAccessName } from "./types.js";
/** Records contextual writes, preserving branch-specific properties of discriminated unions. */
export declare function recordContextualPropertyAccess(expression: ts.Expression, name: PropertyAccessName, accesses: PropertyAccesses, checker: ts.TypeChecker, sourceFile: SourceFile): void;
