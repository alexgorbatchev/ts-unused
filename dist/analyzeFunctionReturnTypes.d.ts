import { type Node, type SourceFile } from "typescript/ast";
import { type Checker, type Type } from "typescript/async";
import type { INeverReturnedTypeResult } from "./types.js";
export declare function descendants(node: Node): Iterable<Node>;
export declare function unwrapPromise(checker: Checker, type: Type): Promise<Type>;
export declare function getDisplayName(checker: Checker, type: Type): Promise<string>;
/** Reports annotated union branches that are absent from every return expression. */
export declare function analyzeFunctionReturnTypes(checker: Checker, source: SourceFile, tsConfigDir: string): Promise<INeverReturnedTypeResult[]>;
