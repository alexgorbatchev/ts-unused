import { isImportDeclaration, isModuleBlock, isModuleDeclaration, isNamespaceImport, isSourceFile, } from "typescript/ast";
import { findNativeReferenceNodes } from "./findNativeReferenceNodes.js";
import { getRelevantProgramFileNames } from "./getRelevantProgramFileNames.js";
import { isNamespaceMemberAccess } from "./isNamespaceMemberAccess.js";
export async function findNativeSpecialImports(project, targets) {
    const sideEffects = new Set();
    const wholeNamespaces = new Map();
    for (const name of await getRelevantProgramFileNames(project)) {
        const source = await project.program.getSourceFile(name);
        if (!source)
            continue;
        const imports = [];
        const visit = (node) => {
            if (isModuleDeclaration(node) || isModuleBlock(node))
                node.forEachChild(visit);
            if (!isImportDeclaration(node))
                return;
            const binding = node.importClause?.namedBindings;
            if (!node.importClause || (binding && isNamespaceImport(binding)))
                imports.push(node);
        };
        source.forEachChild(visit);
        if (!imports.length)
            continue;
        const symbols = await project.checker.getSymbolAtLocation(imports.map((node) => node.moduleSpecifier));
        for (const [index, node] of imports.entries()) {
            const target = await symbols[index]?.declarations[0]?.resolve();
            if (!target || !isSourceFile(target) || target === source || !targets.has(target.fileName))
                continue;
            const binding = node.importClause?.namedBindings;
            if (!binding || !isNamespaceImport(binding)) {
                sideEffects.add(target.fileName);
                continue;
            }
            const references = await findNativeReferenceNodes(project, binding.name);
            if (references.some((reference) => reference !== binding.name && !isNamespaceMemberAccess(reference))) {
                const importers = wholeNamespaces.get(target.fileName) ?? new Set();
                importers.add(source.fileName);
                wholeNamespaces.set(target.fileName, importers);
            }
        }
    }
    return { sideEffects, wholeNamespaces };
}
