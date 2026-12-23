import { type Node } from "typescript/ast";
import { type NodeHandle, type Project, type Symbol, type Type } from "typescript/async";
export type NativePropertyAccesses = Map<string, Set<string>>;
export declare function handleLocation(handle: NodeHandle): string;
export declare function getKeySymbols(project: Project, type: Type, key: Node, computed: boolean): Promise<Symbol[]>;
export declare function findNativePropertyAccesses(project: Project): Promise<NativePropertyAccesses>;
