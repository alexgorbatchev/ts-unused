import { type SourceFile } from "ts-morph";
/**
 * Returns the files that use a namespace import of this module as a whole value, for example `register(ns)`,
 * `Object.keys(ns)`, `typeof ns`, or `export { ns }`. Such a use can reach every export at runtime, so it counts as
 * usage of each of them. Member accesses such as `ns.a` count only for `a`, and an unreferenced namespace import
 * counts for nothing. The result is computed once per module and cached.
 */
export declare function getWholeNamespaceImporters(sourceFile: SourceFile): SourceFile[];
