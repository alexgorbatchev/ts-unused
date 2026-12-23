import { ts } from "ts-morph";
/**
 * Mirrors TypeScript's `isArrayLiteralOrObjectLiteralDestructuringPattern`, which is not part of the public API.
 * Matches exactly the positions `checker.getTypeOfAssignmentPattern` accepts.
 */
export declare function isAssignmentPattern(node: ts.Node): node is ts.AssignmentPattern;
