import { Node, type SourceFile } from "ts-morph";
/**
 * Traces all exports from package entry point files and builds a set of public declarations.
 * This follows re-exports through barrel files to find the original definitions.
 */
export declare function tracePublicExports(entryPointFiles: SourceFile[]): Set<Node>;
