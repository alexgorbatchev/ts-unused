import type { SourceFile } from "typescript/ast";
import { type CompilerOptions } from "typescript/async";
export declare function toComparablePath(filePath: string): string;
export declare function mapBuildOutputsToSources(configPath: string, options: CompilerOptions, projectFiles: readonly SourceFile[], programFiles: readonly string[]): Map<string, SourceFile>;
