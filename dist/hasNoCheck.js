export function hasNoCheck(sourceFile) {
    const fullText = sourceFile.getFullText();
    const firstLine = fullText.split("\n")[0];
    if (!firstLine) {
        return false;
    }
    return firstLine.trim() === "// @ts-nocheck";
}
