export function hasNoCheck(fullText) {
    const firstLine = fullText.split("\n")[0];
    if (!firstLine) {
        return false;
    }
    return firstLine.trim() === "// @ts-nocheck";
}
