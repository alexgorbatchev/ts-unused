import { isIdentifier, isImportDeclaration, isNamedImports, isExportDeclaration, isPropertyAccessExpression, } from "typescript/ast";
import { SymbolFlags } from "typescript/async";
import { USAGE_SOURCE } from "./constants.js";
import { resolveNativeExport } from "./getNativeExports.js";
export function declarationLocation(file, start) {
    return `${file}:${start}`;
}
/** Finds original export declarations reached through live named or default imports. */
export async function findNativeUsedImports(project, classify) {
    const used = new Set();
    for (const file of await project.program.getSourceFileNames()) {
        if (/\.d\.[cm]?ts$/i.test(file) || classify(file) !== USAGE_SOURCE.PRODUCTION)
            continue;
        const source = await project.program.getSourceFile(file);
        if (!source)
            continue;
        const bindings = new Map();
        for (const statement of source.statements) {
            if (!isImportDeclaration(statement) || !statement.importClause)
                continue;
            const clause = statement.importClause;
            if (clause.name)
                bindings.set(clause.name.text, clause.name);
            if (clause.namedBindings && isNamedImports(clause.namedBindings)) {
                for (const specifier of clause.namedBindings.elements) {
                    bindings.set(specifier.name.text, specifier.name);
                }
            }
        }
        if (!bindings.size)
            continue;
        const candidates = [];
        const visit = (node) => {
            if (isImportDeclaration(node) || isExportDeclaration(node))
                return;
            if (isIdentifier(node)) {
                const parent = node.parent;
                if (bindings.has(node.text) && !(isPropertyAccessExpression(parent) && parent.name === node)) {
                    candidates.push(node);
                }
            }
            else {
                node.forEachChild(visit);
            }
        };
        source.forEachChild(visit);
        if (!candidates.length)
            continue;
        const [bindingSymbols, usages] = await Promise.all([
            project.checker.getSymbolAtLocation([...bindings.values()]),
            project.checker.getSymbolAtLocation(candidates),
        ]);
        const local = new Set(bindingSymbols.flatMap((symbol) => (symbol ? [symbol.id] : [])));
        const symbols = new Map(usages.flatMap((symbol) => symbol && symbol.flags & SymbolFlags.Alias && local.has(symbol.id) ? [[symbol.id, symbol]] : []));
        await Promise.all([...symbols.values()].map(async (symbol) => {
            const targets = await resolveNativeExport(project, symbol);
            for (const target of targets) {
                const declaration = await target.resolve();
                if (declaration)
                    used.add(declarationLocation(declaration.getSourceFile().fileName, declaration.getStart()));
            }
        }));
    }
    return used;
}
