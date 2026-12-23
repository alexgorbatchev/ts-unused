import type { Project } from "typescript/async";
interface ISpecialImports {
    sideEffects: Set<string>;
    wholeNamespaces: Map<string, Set<string>>;
}
export declare function findNativeSpecialImports(project: Project, targets: ReadonlySet<string>): Promise<ISpecialImports>;
export {};
