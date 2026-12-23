import { ts } from "ts-morph";
import { getKeyProperties } from "./getKeyProperties.js";
/** Resolves a declared property name, including computed keys and JSX namespaces. */
export function getPropertyNameSymbols(name, object, checker) {
    if (ts.isComputedPropertyName(name)) {
        return getKeyProperties(name, object, checker);
    }
    const text = ts.isJsxNamespacedName(name) ? `${name.namespace.text}:${name.name.text}` : name.text;
    const property = checker.getPropertyOfType(object, text);
    return property ? [property] : [];
}
