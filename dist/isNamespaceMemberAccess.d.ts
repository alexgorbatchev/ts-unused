import { type Node } from "typescript/ast";
/**
 * Whether a reference to a namespace import names one member: `ns.a`, `ns.Type`, `typeof ns.a`, or `ns["a"]`.
 * The language service already reports these as references to that member's declaration.
 */
export declare function isNamespaceMemberAccess(reference: Node): boolean;
