import type { PropertyDeclaration, PropertySignature } from "ts-morph";
/**
 * Extracts TODO comment text from the leading comments of a property.
 * Returns undefined if no TODO comment is found.
 */
export declare function extractTodoComment(prop: PropertySignature | PropertyDeclaration): string | undefined;
