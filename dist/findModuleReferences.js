import { isExportDeclaration, isImportDeclaration, isModuleBlock, isModuleDeclaration, isStringLiteral, } from "typescript/ast";
export async function findModuleReferences(project, targets) {
    const references = new Map();
    for (const name of await project.program.getSourceFileNames()) {
        const source = await project.program.getSourceFile(name);
        if (!source)
            continue;
        const statements = [];
        function collect(node) {
            if (isModuleDeclaration(node) || isModuleBlock(node)) {
                node.forEachChild(collect);
            }
            else if (isImportDeclaration(node) || isExportDeclaration(node)) {
                statements.push(node);
            }
        }
        source.forEachChild(collect);
        await Promise.all(statements.map(async (statement) => {
            const specifier = statement.moduleSpecifier;
            if (!specifier || !isStringLiteral(specifier))
                return;
            const resolved = await project.program.getResolvedModuleFromModuleSpecifier(specifier, source.fileName);
            const target = resolved?.resolvedFileName;
            if (!target || !targets.has(target) || target === source.fileName)
                return;
            const existing = references.get(target);
            if (existing)
                existing.push({ source, statement });
            else
                references.set(target, [{ source, statement }]);
        }));
    }
    return references;
}
