import { ts } from "ts-morph";
type CompareTypes = (left: ts.Type, right: ts.Type) => boolean;
/** Compare types whose structure still depends on generic parameters. */
export declare function compareDeferredTypes(left: ts.Type, right: ts.Type, checker: ts.TypeChecker, parameters: Map<ts.Type, ts.Type>, compare: CompareTypes): boolean | undefined;
export {};
