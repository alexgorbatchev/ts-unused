import { Node } from "ts-morph";
/** Finds reference nodes without asking the language service to format their symbols' inferred types. */
export declare function findReferenceNodes(declaration: Node): Node[];
