import { type Node } from "typescript/ast";
import type { Project } from "typescript/async";
export declare function getReferenceLocation(node: Node): Node | undefined;
export declare function findNativeReferenceNodes(project: Project, declaration: Node): Promise<Node[]>;
