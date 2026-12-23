import { ts, type SourceFile } from "ts-morph";
import type { PropertyAccesses } from "./types.js";
/** Records actual property uses, following native symbol origins and explicit class/interface heritage. */
export declare function recordPropertySymbols(accesses: PropertyAccesses, checker: ts.TypeChecker, symbols: readonly ts.Symbol[], sourceFile: SourceFile): void;
