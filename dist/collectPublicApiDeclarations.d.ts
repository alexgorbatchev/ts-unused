import { Node, type SourceFile, type TypeChecker } from "ts-morph";
/**
 * Collects the declarations whose shape package consumers can see: the declarations exported from package entry
 * points plus every project declaration their emitted signatures reference, directly or through inferred types.
 * A type that is not exported by name but appears in a public signature (for example the parameter type of an
 * exported function) is part of the public API, because the declaration emit includes it and consumers read and
 * write its properties.
 */
export declare function collectPublicApiDeclarations(exportedDeclarations: Set<Node>, projectFiles: SourceFile[], checker: TypeChecker): Set<Node>;
