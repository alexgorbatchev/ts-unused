import type { Project, PropertyDeclaration, PropertySignature } from "ts-morph";
/**
 * Finds properties that are structurally equivalent to the given property.
 * Two properties are structurally equivalent if they have:
 * - Same property name
 * - Same type signature
 *
 * This handles cases where properties are re-declared across interfaces,
 * such as when one interface extends another and re-declares properties,
 * or when spread operations flow values between structurally similar types.
 */
export declare function findStructurallyEquivalentProperties(prop: PropertySignature | PropertyDeclaration, project: Project): Array<PropertySignature | PropertyDeclaration>;
