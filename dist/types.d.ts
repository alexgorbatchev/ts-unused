import type { Node, PropertyDeclaration, PropertySignatureDeclaration } from "typescript/ast";
import { COMMENT_KIND, DUPLICATE_TYPES_SCOPE, EXPORT_KIND, RULE_NAME, RULE_SEVERITY, SEVERITY, USAGE_SOURCE } from "./constants.js";
export interface IPropertyUsageResult {
    isUnusedOrTestOnly: boolean;
    onlyUsedInTests: boolean;
    onlyUsedInStories: boolean;
}
export interface IAnalyzePropertiesOptions {
    ignoreProperties?: string[];
    ignoreTypes?: string[];
    /** Declarations visible through the package public API in package mode; their properties count as used. */
    publicApiDeclarations?: Set<Node>;
    propertyUsage: PropertyUsageLookup;
}
export type PropertyNode = PropertySignatureDeclaration | PropertyDeclaration;
export type PropertyUsageLookup = (property: PropertyNode) => Promise<IPropertyUsageResult>;
export type Severity = (typeof SEVERITY)[keyof typeof SEVERITY];
export type RuleSeverity = (typeof RULE_SEVERITY)[keyof typeof RULE_SEVERITY];
export type RuleName = (typeof RULE_NAME)[keyof typeof RULE_NAME];
export type DuplicateTypesScope = (typeof DUPLICATE_TYPES_SCOPE)[keyof typeof DUPLICATE_TYPES_SCOPE];
export type CommentKind = (typeof COMMENT_KIND)[keyof typeof COMMENT_KIND];
export type ExportKind = (typeof EXPORT_KIND)[keyof typeof EXPORT_KIND];
/** Where a reference comes from: production code, a Storybook story file, or a test file. */
export type UsageSource = (typeof USAGE_SOURCE)[keyof typeof USAGE_SOURCE];
export interface IUnusedExportResult {
    filePath: string;
    exportName: string;
    line: number;
    character: number;
    endCharacter: number;
    kind: ExportKind;
    todoComment?: string;
    commentKind?: CommentKind;
    severity: Severity;
    onlyUsedInTests: boolean;
    /** Declared outside story files and used by story files but not by production code; tests may use it as well. */
    onlyUsedInStories: boolean;
}
export interface IUnusedPropertyResult {
    filePath: string;
    typeName: string;
    propertyName: string;
    line: number;
    character: number;
    endCharacter: number;
    todoComment?: string;
    commentKind?: CommentKind;
    severity: Severity;
    onlyUsedInTests: boolean;
    /** Declared outside story files and used by story files but not by production code; tests may use it as well. */
    onlyUsedInStories: boolean;
}
export interface INeverReturnedTypeResult {
    filePath: string;
    functionName: string;
    neverReturnedType: string;
    line: number;
    character: number;
    endCharacter: number;
    severity: Severity;
}
export interface IAnalysisResults {
    unusedExports: IUnusedExportResult[];
    unusedProperties: IUnusedPropertyResult[];
    unusedFiles: string[];
    /** Severity shared by completely unused files; omitted means error. */
    unusedFileSeverity?: Severity;
    neverReturnedTypes?: INeverReturnedTypeResult[];
    duplicateTypes?: IDuplicateTypeResult[];
}
export interface ITypeLocation {
    filePath: string;
    typeName: string;
    line: number;
    character: number;
    endCharacter: number;
}
export interface IDuplicateTypeResult extends ITypeLocation {
    duplicateOf: ITypeLocation;
    severity: Severity;
}
export type IsTestFileFn = (absoluteFilePath: string) => boolean;
/** Classifies the references in a file; a file matching both test and story patterns is a test file. */
export type ClassifyUsageSourceFn = (absoluteFilePath: string) => UsageSource;
