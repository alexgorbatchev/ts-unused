import { ts } from "ts-morph";
import type { TypeDeclaration } from "./types.js";
/** Compare resolved structures, including modifiers deliberately ignored by assignability. */
export declare class TypeComparison {
    private readonly checker;
    private readonly parameters;
    private readonly active;
    private readonly expanding;
    constructor(checker: ts.TypeChecker);
    compareDeclarations(left: TypeDeclaration, right: TypeDeclaration): boolean;
    private compareParameters;
    private getNodeType;
    private compareOptional;
    private compare;
    private compareUnions;
    private compareTypeLists;
    private compareObjects;
    /**
     * Whether comparing the members of this pair would expand the same pair of declarations for the
     * MAX_EXPANSION_DEPTH-th nested time with new type arguments, which TypeScript's isDeeplyNestedType
     * also treats as a match. Instantiations nested in the type arguments of an enclosing pair are finite
     * and do not count.
     */
    private isExpandingRecursively;
    /** The declarations a type is instantiated from: its alias, its symbol, or those of its intersected parts. */
    private getRecursionIdentities;
    private hasSameIdentities;
    private isTypeArgumentOf;
    private compareMembers;
    private isReference;
    private compareTuples;
    private getReadonlyProperties;
    private compareSymbols;
    private compareSignatures;
    private compareThisParameters;
    private compareParameter;
}
