import { type Node, type SourceFile } from "typescript/ast";
import { type Project, type Symbol, type NodeHandle } from "typescript/async";
export declare function resolveNativeExport(project: Project, symbol: Symbol): Promise<readonly NodeHandle[]>;
export declare function getNativeExports(project: Project, sourceFile: SourceFile): Promise<Map<string, Node[]>>;
/** Follow the module's visible exports, including nested namespace re-exports. */
export declare function getNativeExportDeclarations(project: Project, entryPoints: Iterable<SourceFile>, files?: ReadonlySet<string>): Promise<Set<Node>>;
