import type { IUnusedConfig } from "./config.js";
import type { IAnalysisResults } from "./types.js";
/** Apply policy after analysis so disabling export reports does not disable unused-file detection. */
export declare function applyRuleSeverities(results: IAnalysisResults, rules: IUnusedConfig["rules"]): IAnalysisResults;
