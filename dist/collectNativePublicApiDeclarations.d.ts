import { type Node, type SourceFile } from "typescript/ast";
import { type Project } from "typescript/async";
interface IPackageApi {
    publicDeclarations: Set<Node>;
    publicApiDeclarations: Set<Node>;
}
export declare function collectNativePublicApiDeclarations(project: Project, entryPoints: SourceFile[], projectFiles: SourceFile[]): Promise<IPackageApi>;
export {};
