import { ts } from "ts-morph";
/**
 * Resolves the properties of `objectType` a key can stand for: the property named by a literal key, or one
 * property per string literal, number literal, or `unique symbol` in the type of a computed key. Keys of a wider
 * type (e.g. `string` or `symbol`) name no specific property.
 */
export declare function getKeyProperties(key: ts.Node, objectType: ts.Type, checker: ts.TypeChecker): ts.Symbol[];
