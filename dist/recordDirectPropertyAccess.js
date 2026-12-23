import { ts } from "ts-morph";
import { recordPropertySymbols } from "./recordPropertySymbols.js";
import { getPropertyNameSymbols } from "./getPropertyNameSymbols.js";
import { isAssignmentPattern } from "./isAssignmentPattern.js";
import { recordContextualPropertyAccess } from "./recordContextualPropertyAccess.js";
function recordNamedAccess(name, object, checker, accesses, sourceFile) {
    if (!object) {
        return;
    }
    recordPropertySymbols(accesses, checker, getPropertyNameSymbols(name, object, checker), sourceFile);
}
/** Records native symbol reads and property names in bindings, contextual literals, and JSX attributes. */
export function recordDirectPropertyAccess(node, accesses, checker, sourceFile) {
    if (ts.isIdentifier(node) || ts.isPrivateIdentifier(node) || ts.isStringLiteral(node) || ts.isNumericLiteral(node)) {
        const parent = node.parent;
        const isDefinition = (ts.isPropertySignature(parent) || ts.isPropertyDeclaration(parent)) && parent.name === node;
        if (!isDefinition) {
            const symbol = checker.getSymbolAtLocation(node);
            if (symbol) {
                recordPropertySymbols(accesses, checker, [symbol], sourceFile);
            }
        }
    }
    if (ts.isBindingElement(node) && ts.isObjectBindingPattern(node.parent)) {
        const key = node.propertyName ?? node.name;
        if (ts.isIdentifier(key)) {
            recordNamedAccess(key, checker.getTypeAtLocation(node.parent), checker, accesses, sourceFile);
        }
    }
    if ((ts.isPropertyAssignment(node) ||
        ts.isShorthandPropertyAssignment(node) ||
        ts.isMethodDeclaration(node) ||
        ts.isGetAccessorDeclaration(node) ||
        ts.isSetAccessorDeclaration(node)) &&
        ts.isObjectLiteralExpression(node.parent)) {
        if (isAssignmentPattern(node.parent)) {
            recordNamedAccess(node.name, checker.getTypeOfAssignmentPattern(node.parent), checker, accesses, sourceFile);
        }
        else {
            recordContextualPropertyAccess(node.parent, node.name, accesses, checker, sourceFile);
        }
    }
    if (ts.isJsxAttribute(node)) {
        recordContextualPropertyAccess(node.parent, node.name, accesses, checker, sourceFile);
    }
}
