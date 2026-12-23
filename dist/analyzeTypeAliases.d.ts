import { type Project, type SourceFile, type TypeAliasDeclaration, type TypeElementTypes } from "ts-morph";
import type { ClassifyUsageSourceFn, IAnalyzePropertiesOptions, IUnusedPropertyResult } from "./types.js";
export declare function analyzeTypeLiteralMember(member: TypeElementTypes, typeName: string, sourceFile: SourceFile, tsConfigDir: string, classifyUsageSource: ClassifyUsageSourceFn, results: IUnusedPropertyResult[], project: Project, options?: IAnalyzePropertiesOptions): void;
export declare function analyzeTypeAlias(typeAlias: TypeAliasDeclaration, sourceFile: SourceFile, tsConfigDir: string, classifyUsageSource: ClassifyUsageSourceFn, results: IUnusedPropertyResult[], project: Project, options?: IAnalyzePropertiesOptions): void;
export declare function analyzeTypeAliases(sourceFile: SourceFile, tsConfigDir: string, classifyUsageSource: ClassifyUsageSourceFn, results: IUnusedPropertyResult[], project: Project, options?: IAnalyzePropertiesOptions): void;
