import { type IUnusedConfig } from "./config.js";
/**
 * Loads configuration from the target directory.
 * Looks for `unused.config.ts` in the specified directory.
 * If not found, returns default configuration.
 *
 * @param targetDir - The directory to look for the config file
 * @param configPath - Optional explicit path to config file
 * @returns The merged configuration
 */
export declare function loadConfig(targetDir: string, configPath?: string): Promise<Required<IUnusedConfig>>;
/**
 * Synchronous version of loadConfig using the runtime's module loader.
 * Supports Node.js and Bun configurations without top-level await.
 *
 * @param targetDir - The directory to look for the config file
 * @param configPath - Optional explicit path to config file
 * @returns The merged configuration
 */
export declare function loadConfigSync(targetDir: string, configPath?: string): Required<IUnusedConfig>;
