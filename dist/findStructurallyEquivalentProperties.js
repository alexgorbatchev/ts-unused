import { SyntaxKind } from "ts-morph";
function checkInterfaceProperties(iface, propName, propType, originalProp, equivalentProps) {
    const properties = iface.getProperties();
    for (const p of properties) {
        if (p === originalProp) {
            continue;
        }
        if (p.getName() === propName) {
            const pType = p.getType().getText();
            if (pType === propType) {
                equivalentProps.push(p);
            }
        }
    }
}
function checkTypeAliasProperties(typeAlias, propName, propType, originalProp, equivalentProps) {
    const typeNode = typeAlias.getTypeNode();
    if (!typeNode || typeNode.getKind() !== SyntaxKind.TypeLiteral) {
        return;
    }
    const properties = typeNode.getChildren().filter((child) => child.getKind() === SyntaxKind.PropertySignature);
    for (const p of properties) {
        if (p === originalProp) {
            continue;
        }
        if (p.getKind() === SyntaxKind.PropertySignature && p.getName() === propName) {
            const pType = p.getType().getText();
            if (pType === propType) {
                equivalentProps.push(p);
            }
        }
    }
}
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
export function findStructurallyEquivalentProperties(prop, project) {
    const propName = prop.getName();
    const propType = prop.getType().getText();
    const equivalentProps = [];
    const sourceFiles = project.getSourceFiles();
    for (const sourceFile of sourceFiles) {
        const interfaces = sourceFile.getInterfaces();
        for (const iface of interfaces) {
            checkInterfaceProperties(iface, propName, propType, prop, equivalentProps);
        }
        const typeAliases = sourceFile.getTypeAliases();
        for (const typeAlias of typeAliases) {
            checkTypeAliasProperties(typeAlias, propName, propType, prop, equivalentProps);
        }
    }
    return equivalentProps;
}
