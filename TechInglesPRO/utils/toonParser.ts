/**
 * A simple parser for a subset of TOON (Token-Oriented Object Notation) format.
 * This parser is designed to handle the specific syntax:
 * objects(field1, field2, ...): ["value1", "value2", ...] ["valueA", "valueB", ...]
 * It assumes all values within the brackets are double-quoted strings.
 */
export function parseToon(toonString: string): { name: string, data: any[] } {
    const mainRegex = /(\w+)\s*\(([^)]+)\):\s*([\s\S]*)/;
    const match = toonString.trim().match(mainRegex);

    if (!match) {
        throw new Error("Invalid TOON format: Main structure `objects(fields): ...` not found.");
    }

    const objectName = match[1];
    const fields = match[2].split(',').map(f => f.trim());
    const dataString = match[3].trim();

    if (fields.length === 0) {
        throw new Error("Invalid TOON format: No fields defined in parentheses.");
    }
    
    const entries: any[] = [];
    // Regex to find each top-level value array: [...]
    const entryRegex = /\[([^\]]*)\]/g;
    let entryMatch;

    while ((entryMatch = entryRegex.exec(dataString)) !== null) {
        const valuesString = entryMatch[1];
        
        // Regex to extract all double-quoted strings from the value list.
        // This is simple but assumes all values are properly quoted.
        const values = [...valuesString.matchAll(/"((?:\\.|[^"\\])*)"/g)].map(m => m[1].replace(/\\"/g, '"'));

        if (values.length !== fields.length) {
            console.warn(`TOON Parse Warning: Mismatch between field count (${fields.length}) and value count (${values.length}). Row will be skipped. Raw values: [${valuesString}]`);
            continue; // Skip rows that don't match the schema
        }

        const obj: { [key: string]: any } = {};
        fields.forEach((field, index) => {
            obj[field] = values[index];
        });
        entries.push(obj);
    }
    
    return { name: objectName, data: entries };
}