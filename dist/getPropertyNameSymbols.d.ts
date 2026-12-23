import { ts } from "ts-morph";
import type { PropertyAccessName } from "./types.js";
/** Resolves a declared property name, including computed keys and JSX namespaces. */
export declare function getPropertyNameSymbols(name: PropertyAccessName, object: ts.Type, checker: ts.TypeChecker): ts.Symbol[];
