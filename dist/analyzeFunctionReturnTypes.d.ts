import { type FunctionDeclaration, type SourceFile } from "ts-morph";
import type { INeverReturnedTypeResult } from "./types.js";
/**
 * Analyzes a function to detect union type branches in the return type that are never actually returned
 */
export declare function analyzeFunctionReturnTypes(func: FunctionDeclaration, sourceFile: SourceFile, tsConfigDir: string): INeverReturnedTypeResult[];
