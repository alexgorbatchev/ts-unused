var __addDisposableResource = (this && this.__addDisposableResource) || function (env, value, async) {
    if (value !== null && value !== void 0) {
        if (typeof value !== "object" && typeof value !== "function") throw new TypeError("Object expected.");
        var dispose, inner;
        if (async) {
            if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
            dispose = value[Symbol.asyncDispose];
        }
        if (dispose === void 0) {
            if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
            dispose = value[Symbol.dispose];
            if (async) inner = dispose;
        }
        if (typeof dispose !== "function") throw new TypeError("Object not disposable.");
        if (inner) dispose = function() { try { inner.call(this); } catch (e) { return Promise.reject(e); } };
        env.stack.push({ value: value, dispose: dispose, async: async });
    }
    else if (async) {
        env.stack.push({ async: true });
    }
    return value;
};
var __disposeResources = (this && this.__disposeResources) || (function (SuppressedError) {
    return function (env) {
        function fail(e) {
            env.error = env.hasError ? new SuppressedError(e, env.error, "An error was suppressed during disposal.") : e;
            env.hasError = true;
        }
        var r, s = 0;
        function next() {
            while (r = env.stack.pop()) {
                try {
                    if (!r.async && s === 1) return s = 0, env.stack.push(r), Promise.resolve().then(next);
                    if (r.dispose) {
                        var result = r.dispose.call(r.value);
                        if (r.async) return s |= 2, Promise.resolve(result).then(next, function(e) { fail(e); return next(); });
                    }
                    else s |= 1;
                }
                catch (e) {
                    fail(e);
                }
            }
            if (s === 1) return env.hasError ? Promise.reject(env.error) : Promise.resolve();
            if (env.hasError) throw env.error;
        }
        return next();
    };
})(typeof SuppressedError === "function" ? SuppressedError : function (error, suppressed, message) {
    var e = new Error(message);
    return e.name = "SuppressedError", e.error = error, e.suppressed = suppressed, e;
});
import { RULE_NAME, RULE_SEVERITY, USAGE_SOURCE } from "./constants.js";
import { existsSync, realpathSync } from "node:fs";
import path from "node:path";
import {} from "typescript/ast";
import { API } from "typescript/async";
import { analyzeFunctionReturnTypes } from "./analyzeFunctionReturnTypes.js";
import { analyzeNativeDuplicateTypes } from "./analyzeNativeDuplicateTypes.js";
import { analyzeProperties } from "./analyzeProperties.js";
import { checkExportUsage } from "./checkExportUsage.js";
import { createIsCsfExport } from "./createIsCsfExport.js";
import { createDuplicateTypeScope } from "./createDuplicateTypeScope.js";
import { collectNativePublicApiDeclarations } from "./collectNativePublicApiDeclarations.js";
import { mergeConfig } from "./config.js";
import { applyRuleSeverities } from "./applyRuleSeverities.js";
import { hasNoCheck } from "./hasNoCheck.js";
import { declarationLocation, findNativeUsedImports } from "./findNativeUsedImports.js";
import { findNativeReferenceNodes } from "./findNativeReferenceNodes.js";
import { findNativeSpecialImports } from "./findNativeSpecialImports.js";
import { createNativePropertyUsage } from "./createNativePropertyUsage.js";
import { getNativeExports } from "./getNativeExports.js";
import { findEmittedDeclarationFiles } from "./findEmittedDeclarationFiles.js";
import { createIsTestFile, isTestFile as defaultIsTestFile } from "./isTestFile.js";
import { getProjectFiles, loadProject, resolveConfigPath } from "./loadProject.js";
import { findPackageJson, getPackageEntryTargets, resolvePackageEntryPoints } from "./packageEntryPoints.js";
import { isIgnoredFile } from "./isIgnoredFile.js";
import { createClassifyUsageSource } from "./usageSourceUtils.js";
export async function analyzeProject(tsConfigPath, onProgress, targetFilePath, isTestFileOrOptions) {
    const env_1 = { stack: [], error: void 0, hasError: false };
    try {
        const configPath = resolveConfigPath(tsConfigPath);
        const target = targetFilePath && existsSync(targetFilePath) ? realpathSync(targetFilePath) : targetFilePath;
        const api = __addDisposableResource(env_1, new API(), true);
        const loaded = __addDisposableResource(env_1, await loadProject(api, configPath), true);
        const projectFiles = await getProjectFiles(loaded.project);
        return await analyzeSnapshot(loaded.project, configPath, projectFiles, onProgress, target, isTestFileOrOptions);
    }
    catch (e_1) {
        env_1.error = e_1;
        env_1.hasError = true;
    }
    finally {
        const result_1 = __disposeResources(env_1);
        if (result_1)
            await result_1;
    }
}
export async function analyzeSnapshot(project, configPath, projectFiles, onProgress, target, isTestFileOrOptions) {
    // Handle backward compatibility: can pass IsTestFileFn directly or options object
    let options = {};
    if (typeof isTestFileOrOptions === "function") {
        options = { isTestFile: isTestFileOrOptions };
    }
    else if (isTestFileOrOptions) {
        options = isTestFileOrOptions;
    }
    const config = mergeConfig(options.config ?? {});
    // Determine the isTestFile function
    const isTestFile = options.isTestFile
        ? options.isTestFile
        : config.testFilePatterns
            ? createIsTestFile(config.testFilePatterns)
            : defaultIsTestFile;
    const tsConfigDir = path.dirname(configPath);
    const classifyUsageSource = createClassifyUsageSource(isTestFile, config.storyFilePatterns, tsConfigDir);
    function getEntryTargets() {
        if (!config.packageMode)
            return undefined;
        const packageJsonPath = findPackageJson(tsConfigDir);
        if (!packageJsonPath) {
            throw new Error(`Package mode is enabled but no package.json was found. ` + `Searched from: ${tsConfigDir}`);
        }
        const targets = getPackageEntryTargets(packageJsonPath);
        if (targets.length === 0) {
            throw new Error(`Package mode is enabled but package.json has no entry points. ` +
                `Expected 'main', 'module', 'types', or 'exports' field in: ${packageJsonPath}`);
        }
        return targets;
    }
    const entryTargets = getEntryTargets();
    // Get total file count for progress reporting
    const filesToAnalyze = projectFiles.filter((sf) => {
        if (isTestFile(sf.fileName)) {
            return false;
        }
        if (hasNoCheck(sf.text)) {
            return false;
        }
        return !isIgnoredFile(sf.fileName, tsConfigDir, config.ignoreFilePatterns);
    });
    const targetFiles = target ? filesToAnalyze.filter((sf) => sf.fileName === target) : filesToAnalyze;
    const totalFiles = targetFiles.length;
    let currentFile = 0;
    // Build options for analysis
    const exportCheckOptions = {
        ignoreExports: config.ignoreExports,
        ignoreModuleAugmentations: config.ignoreModuleAugmentations,
    };
    // Results arrays
    const unusedExports = [];
    const unusedProperties = [];
    const neverReturnedTypes = [];
    const hasCommentRules = config.rules[RULE_NAME.TODO_COMMENTS] !== RULE_SEVERITY.OFF ||
        config.rules[RULE_NAME.IGNORE_COMMENTS] !== RULE_SEVERITY.OFF;
    const analyzeExports = config.analyzeExports &&
        (config.rules[RULE_NAME.UNUSED_EXPORTS] !== RULE_SEVERITY.OFF ||
            hasCommentRules ||
            (config.detectUnusedFiles && config.rules[RULE_NAME.UNUSED_FILES] !== RULE_SEVERITY.OFF));
    const analyzeReturns = config.analyzeNeverReturnedTypes && config.rules[RULE_NAME.NEVER_RETURNED_TYPES] !== RULE_SEVERITY.OFF;
    const analyzePropertyUsage = config.analyzeProperties && (config.rules[RULE_NAME.UNUSED_PROPERTIES] !== RULE_SEVERITY.OFF || hasCommentRules);
    const analyzeDuplicates = config.analyzeDuplicateTypes && config.rules[RULE_NAME.DUPLICATE_TYPES] !== RULE_SEVERITY.OFF;
    let duplicateTypes = [];
    const exportCounts = new Map();
    let sideEffectImports;
    if (config.packageMode ||
        (targetFiles.length && (analyzeExports || analyzeReturns || analyzePropertyUsage || analyzeDuplicates))) {
        let packageApi;
        if (entryTargets) {
            const entryPoints = await resolvePackageEntryPoints(tsConfigDir, entryTargets, project, configPath, projectFiles, config.packageEntryPointSources);
            if (entryPoints.length === 0) {
                throw new Error(`Package mode is enabled but no package.json entry point resolves to a project source file: ${entryTargets.join(", ")}`);
            }
            packageApi = await collectNativePublicApiDeclarations(project, entryPoints, projectFiles);
        }
        if (analyzeExports) {
            const findReferences = (declaration) => findNativeReferenceNodes(project, declaration);
            // Even a single-file check can reach its target through a different module's namespace.
            const specialImports = await findNativeSpecialImports(project, new Set(projectFiles.map((file) => file.fileName)));
            sideEffectImports = specialImports.sideEffects;
            const usedImports = targetFiles.length > 1 ? await findNativeUsedImports(project, classifyUsageSource) : undefined;
            for (const sourceFile of targetFiles) {
                // Storybook reads the meta and the stories of a story file, so they are used without any reference
                const exports = await getNativeExports(project, sourceFile);
                const isCsfExport = classifyUsageSource(sourceFile.fileName) === USAGE_SOURCE.STORY
                    ? createIsCsfExport(exports.get("default")?.[0])
                    : undefined;
                exportCounts.set(sourceFile.fileName, exports.size);
                for (const [exportName, declarations] of exports.entries()) {
                    const first = declarations[0];
                    if ((first && usedImports?.has(declarationLocation(first.getSourceFile().fileName, first.getStart()))) ||
                        isCsfExport?.(exportName, declarations)) {
                        continue;
                    }
                    const unusedExport = await checkExportUsage(exportName, declarations, sourceFile, tsConfigDir, classifyUsageSource, {
                        ...exportCheckOptions,
                        findReferences,
                        wholeNamespaceImporters: first && specialImports.wholeNamespaces.get(first),
                        publicDeclarations: packageApi?.publicDeclarations,
                    });
                    if (unusedExport) {
                        unusedExports.push(unusedExport);
                    }
                }
            }
        }
        if (analyzeReturns) {
            for (const sourceFile of targetFiles) {
                neverReturnedTypes.push(...(await analyzeFunctionReturnTypes(project.checker, sourceFile, tsConfigDir)));
            }
        }
        if (analyzePropertyUsage) {
            const propertyUsage = await createNativePropertyUsage(project, classifyUsageSource);
            for (const sourceFile of targetFiles) {
                onProgress?.(++currentFile, totalFiles, path.relative(tsConfigDir, sourceFile.fileName));
                await analyzeProperties(sourceFile, tsConfigDir, unusedProperties, {
                    ignoreProperties: config.ignoreProperties,
                    ignoreTypes: config.ignoreTypes,
                    publicApiDeclarations: packageApi?.publicApiDeclarations,
                    propertyUsage,
                });
            }
        }
        if (analyzeDuplicates) {
            const emitted = await findEmittedDeclarationFiles(project, configPath, projectFiles);
            duplicateTypes = await analyzeNativeDuplicateTypes(project, filesToAnalyze.filter((source) => !emitted.has(source)).map((source) => source.fileName), tsConfigDir, config.ignoreTypes, createDuplicateTypeScope(tsConfigDir, config.duplicateTypesScope), target);
        }
    }
    if (!analyzePropertyUsage && onProgress) {
        for (const sourceFile of targetFiles) {
            onProgress(++currentFile, totalFiles, path.relative(tsConfigDir, sourceFile.fileName));
        }
    }
    // Identify completely unused files (where all exports are unused)
    const unusedFiles = [];
    if (config.detectUnusedFiles && config.rules[RULE_NAME.UNUSED_FILES] !== RULE_SEVERITY.OFF) {
        const fileExportCounts = new Map();
        // Count total exports per file
        for (const sourceFile of targetFiles) {
            const filePath = path.relative(tsConfigDir, sourceFile.fileName);
            const totalExports = exportCounts.get(sourceFile.fileName) ?? 0;
            if (totalExports > 0) {
                fileExportCounts.set(filePath, { sourceFile, total: totalExports, unused: 0, protectedExports: 0 });
            }
        }
        // Count unused exports per file
        for (const unusedExport of unusedExports) {
            const counts = fileExportCounts.get(unusedExport.filePath);
            if (counts) {
                counts.unused++;
                if (unusedExport.onlyUsedInTests || unusedExport.onlyUsedInStories || unusedExport.todoComment !== undefined) {
                    counts.protectedExports++;
                }
            }
        }
        // Keep TODO/ignore, test-only, and story-only exports, and files imported for side effects, out of deletion
        // candidates.
        for (const [filePath, counts] of fileExportCounts.entries()) {
            const allExportsUnused = counts.total > 0 && counts.unused === counts.total;
            const hasProtectedExports = counts.protectedExports > 0;
            if (allExportsUnused && !hasProtectedExports && !sideEffectImports?.has(counts.sourceFile.fileName)) {
                unusedFiles.push(filePath);
            }
        }
    }
    const results = {
        unusedExports,
        unusedProperties,
        unusedFiles,
        neverReturnedTypes,
        duplicateTypes,
    };
    return applyRuleSeverities(results, config.rules);
}
