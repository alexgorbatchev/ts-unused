import { type TypeParameterDeclaration } from "typescript/ast";
import { type Checker, type Type } from "typescript/async";
export declare class NativeTypeComparison {
    private readonly checker;
    private readonly parameters;
    private readonly parameterSymbols;
    private readonly active;
    private readonly expanding;
    constructor(checker: Checker);
    compareDeclarations(left: Type, right: Type, leftParameters: readonly TypeParameterDeclaration[], rightParameters: readonly TypeParameterDeclaration[]): Promise<boolean>;
    private compareParameters;
    private compareNodes;
    private compareOptional;
    private bindParameter;
    private compareParameter;
    private compare;
    private compareTypeLists;
    private compareUnions;
    /** Compare types that still depend on generic parameters. */
    private compareDeferred;
    private declarations;
    private mappedSyntax;
    private conditionalSyntax;
    private restoreParameters;
    private compareObjects;
    private getIdentities;
    private isExpandingRecursively;
    private isArgumentOf;
    private compareMembers;
    private compareSymbols;
    private compareSignatures;
    private compareSignature;
}
