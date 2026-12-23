export declare const SEVERITY: Readonly<{
    ERROR: "error";
    WARNING: "warning";
    INFO: "info";
}>;
export declare const RULE_SEVERITY: Readonly<{
    ERROR: "error";
    WARNING: "warning";
    INFO: "info";
    OFF: "off";
}>;
export declare const RULE_NAME: Readonly<{
    UNUSED_EXPORTS: "unusedExports";
    UNUSED_PROPERTIES: "unusedProperties";
    UNUSED_FILES: "unusedFiles";
    NEVER_RETURNED_TYPES: "neverReturnedTypes";
    DUPLICATE_TYPES: "duplicateTypes";
    TODO_COMMENTS: "todoComments";
    IGNORE_COMMENTS: "ignoreComments";
    STORY_ONLY_USAGE: "storyOnlyUsage";
}>;
export declare const DUPLICATE_TYPES_SCOPE: Readonly<{
    AUTO: "auto";
    PACKAGE: "package";
    PROJECT: "project";
}>;
export declare const COMMENT_KIND: Readonly<{
    TODO: "todo";
    IGNORE: "ignore";
}>;
export declare const USAGE_SOURCE: Readonly<{
    PRODUCTION: "production";
    STORY: "story";
    TEST: "test";
}>;
export declare const EXPORT_KIND: Readonly<{
    FUNCTION: "function";
    CLASS: "class";
    INTERFACE: "interface";
    TYPE: "type";
    CONST: "const";
    VARIABLE: "variable";
    ENUM: "enum";
    NAMESPACE: "namespace";
    EXPORT: "export";
}>;
