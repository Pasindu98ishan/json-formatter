// ============================================
// JSON FORMATTER MODULE
// Advanced JSON formatting, minification, and beautification
// ============================================

// --------------------------------------------
// Lossless layout
//
// JSON.parse turns every number into a 64-bit float, so integers above 2^53
// are rounded (12345678901234567890 -> 12345678901234567000), and JavaScript
// objects move integer-like keys ("2", "10") to the front. A formatter built
// on JSON.parse + JSON.stringify therefore changes the data it shows.
//
// These helpers still run JSON.parse first, so invalid input fails with the
// browser's own error message. Then they lay out the ORIGINAL text token by
// token: every number, string and key comes out exactly as written, in the
// order written. Only the whitespace between tokens changes.
// --------------------------------------------

/**
 * Parse JSON text into a tree that keeps each token's source text.
 * Nodes: {type:'object', members:[{keyRaw, key, value}]},
 *        {type:'array', items:[...]},
 *        {type:'string'|'number'|'boolean'|'null', raw, value?}
 * Assumes the text is valid JSON (call JSON.parse on it first).
 * @param {string} text
 * @returns {object} root node
 */
function parseJSONLossless(text) {
    let i = 0;
    const n = text.length;
    const numberRe = /-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?/y;

    function ws() {
        while (i < n) {
            const c = text.charCodeAt(i);
            if (c === 32 || c === 9 || c === 10 || c === 13) i++;
            else break;
        }
    }
    function fail(what) {
        throw new SyntaxError('Lossless parse: expected ' + what + ' at position ' + i);
    }
    let hadEscape = false;
    function readString() {
        const start = i;
        hadEscape = false;
        i++; // opening quote
        while (i < n) {
            const c = text.charCodeAt(i);
            if (c === 92) { hadEscape = true; i += 2; } // backslash: skip the escaped char
            else if (c === 34) { i++; break; }        // closing quote
            else i++;
        }
        if (text.charCodeAt(i - 1) !== 34 || i - start < 2) fail('end of string');
        return text.slice(start, i);
    }
    // Decoded text of the string just read (JSON.parse only when it has escapes).
    function decode(raw) {
        return hadEscape ? JSON.parse(raw) : raw.slice(1, -1);
    }
    function value() {
        ws();
        const c = text[i];
        if (c === '{') {
            i++;
            const members = [];
            ws();
            if (text[i] === '}') { i++; return { type: 'object', members }; }
            for (;;) {
                ws();
                if (text[i] !== '"') fail('a key');
                const keyRaw = readString();
                const key = decode(keyRaw);
                ws();
                if (text[i] !== ':') fail("':'");
                i++;
                const v = value();
                members.push({ keyRaw, key, value: v });
                ws();
                if (text[i] === ',') { i++; continue; }
                if (text[i] === '}') { i++; return { type: 'object', members }; }
                fail("',' or '}'");
            }
        }
        if (c === '[') {
            i++;
            const items = [];
            ws();
            if (text[i] === ']') { i++; return { type: 'array', items }; }
            for (;;) {
                items.push(value());
                ws();
                if (text[i] === ',') { i++; continue; }
                if (text[i] === ']') { i++; return { type: 'array', items }; }
                fail("',' or ']'");
            }
        }
        if (c === '"') {
            const raw = readString();
            return { type: 'string', raw, value: decode(raw) };
        }
        if (text.startsWith('true', i)) { i += 4; return { type: 'boolean', raw: 'true', value: true }; }
        if (text.startsWith('false', i)) { i += 5; return { type: 'boolean', raw: 'false', value: false }; }
        if (text.startsWith('null', i)) { i += 4; return { type: 'null', raw: 'null', value: null }; }
        numberRe.lastIndex = i;
        const m = numberRe.exec(text);
        if (m && m[0]) { i += m[0].length; return { type: 'number', raw: m[0] }; }
        fail('a value');
    }

    const root = value();
    ws();
    if (i !== n) fail('end of input');
    return root;
}

/**
 * Print a lossless tree with the same layout rules as
 * JSON.stringify(value, null, indent).
 * @param {object} node - from parseJSONLossless
 * @param {number|string} indent - spaces (capped at 10) or an indent string
 * @returns {string}
 */
function printJSONLossless(node, indent) {
    let gap = '';
    if (typeof indent === 'number') gap = ' '.repeat(Math.max(0, Math.min(10, Math.floor(indent))));
    else if (typeof indent === 'string') gap = indent.slice(0, 10);

    function out(nd, pad) {
        if (nd.type === 'object') {
            if (nd.members.length === 0) return '{}';
            if (!gap) return '{' + nd.members.map(m => m.keyRaw + ':' + out(m.value, '')).join(',') + '}';
            const inner = pad + gap;
            return '{\n' + nd.members.map(m => inner + m.keyRaw + ': ' + out(m.value, inner)).join(',\n') + '\n' + pad + '}';
        }
        if (nd.type === 'array') {
            if (nd.items.length === 0) return '[]';
            if (!gap) return '[' + nd.items.map(v => out(v, '')).join(',') + ']';
            const inner = pad + gap;
            return '[\n' + nd.items.map(v => inner + out(v, inner)).join(',\n') + '\n' + pad + ']';
        }
        return nd.raw;
    }
    return out(node, '');
}

/**
 * Sort object keys in a lossless tree (recursively), by UTF-16 code unit
 * order of the decoded key, the same order Array.prototype.sort() gives.
 * Stable, so duplicate keys keep their relative order.
 * @private
 */
function sortLosslessKeys(node) {
    if (node.type === 'array') {
        return { type: 'array', items: node.items.map(sortLosslessKeys) };
    }
    if (node.type === 'object') {
        const members = node.members
            .map(m => ({ keyRaw: m.keyRaw, key: m.key, value: sortLosslessKeys(m.value) }))
            .sort((a, b) => (a.key < b.key ? -1 : a.key > b.key ? 1 : 0));
        return { type: 'object', members };
    }
    return node;
}

/**
 * Validate with JSON.parse (keeps the browser's error messages), then lay out
 * the original text losslessly. Falls back to JSON.stringify only if the
 * lossless pass cannot run (for example, nesting too deep for the call stack).
 * @private
 */
function layoutJSON(jsonString, indent, sortKeys) {
    const trimmed = jsonString.trim();
    if (!trimmed) throw new Error('Empty input');
    const parsed = JSON.parse(trimmed);
    try {
        let tree = parseJSONLossless(trimmed);
        if (sortKeys) tree = sortLosslessKeys(tree);
        return printJSONLossless(tree, indent);
    } catch (e) {
        const value = sortKeys ? sortObjectKeys(parsed) : parsed;
        return JSON.stringify(value, null, indent);
    }
}

/**
 * Format JSON string with 2-space indentation
 * @param {string} jsonString - JSON string to format
 * @returns {string} Formatted JSON string
 */
function formatJSON(jsonString) {
    try {
        return layoutJSON(jsonString, 2, false);
    } catch (error) {
        throw new Error('Invalid JSON: ' + error.message);
    }
}

/**
 * Minify JSON string by removing all unnecessary whitespace
 * @param {string} jsonString - JSON string to minify
 * @returns {string} Minified JSON string
 */
function minifyJSON(jsonString) {
    try {
        return layoutJSON(jsonString, 0, false);
    } catch (error) {
        throw new Error('Invalid JSON: ' + error.message);
    }
}

/**
 * Beautify JSON with custom indentation
 * @param {string} jsonString - JSON string to beautify
 * @param {number} indentation - Number of spaces (2, 4, or 8)
 * @returns {string} Beautified JSON string
 */
function beautifyJSON(jsonString, indentation = 2) {
    try {
        if (![2, 4, 8].includes(indentation)) {
            throw new Error('Indentation must be 2, 4, or 8 spaces');
        }
        return layoutJSON(jsonString, indentation, false);
    } catch (error) {
        throw new Error('Invalid JSON: ' + error.message);
    }
}

/**
 * Format JSON with custom indentation
 * @param {string} jsonString - JSON string to format
 * @param {number} indent - Number of spaces for indentation
 * @returns {string} Formatted JSON string
 */
function formatWithIndent(jsonString, indent = 2) {
    try {
        if (indent < 1 || indent > 8) {
            throw new Error('Indentation must be between 1 and 8 spaces');
        }
        return layoutJSON(jsonString, indent, false);
    } catch (error) {
        throw new Error('Invalid JSON: ' + error.message);
    }
}

/**
 * Format JSON with custom indentation using tabs
 * @param {string} jsonString - JSON string to format
 * @param {number} tabs - Number of tabs for indentation
 * @returns {string} Formatted JSON string with tabs
 */
function formatWithTabs(jsonString, tabs = 1) {
    try {
        return layoutJSON(jsonString, '\t'.repeat(tabs), false);
    } catch (error) {
        throw new Error('Invalid JSON: ' + error.message);
    }
}

/**
 * Sort JSON object keys alphabetically
 * @param {string} jsonString - JSON string to sort
 * @param {number} indent - Number of spaces for indentation (default: 2)
 * @returns {string} Sorted JSON string
 */
function sortJSONKeys(jsonString, indent = 2) {
    try {
        return layoutJSON(jsonString, indent, true);
    } catch (error) {
        throw new Error('Invalid JSON: ' + error.message);
    }
}

/**
 * Recursively sort object keys (plain values; used only as a fallback)
 * @private
 */
function sortObjectKeys(obj) {
    if (Array.isArray(obj)) {
        return obj.map(sortObjectKeys);
    } else if (obj !== null && typeof obj === 'object') {
        const sorted = {};
        Object.keys(obj).sort().forEach(key => {
            sorted[key] = sortObjectKeys(obj[key]);
        });
        return sorted;
    }
    return obj;
}

/**
 * Add syntax highlighting to JSON string
 * @param {string} jsonString - JSON string to highlight
 * @returns {string} HTML-formatted JSON with syntax highlighting
 */
function addSyntaxHighlight(jsonString) {
    return jsonString
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g, function(match) {
            let cls = 'number';
            if (/^"/.test(match)) {
                if (/:$/.test(match)) {
                    cls = 'key';
                } else {
                    cls = 'string';
                }
            } else if (/true|false/.test(match)) {
                cls = 'boolean';
            } else if (/null/.test(match)) {
                cls = 'null';
            }
            return '<span class="json-' + cls + '">' + match + '</span>';
        });
}

/**
 * Escape JSON string for safe display
 * @param {string} jsonString - JSON string to escape
 * @returns {string} Escaped JSON string
 */
function escapeJSON(jsonString) {
    return jsonString
        .replace(/\\/g, '\\\\')
        .replace(/"/g, '\\"')
        .replace(/\n/g, '\\n')
        .replace(/\r/g, '\\r')
        .replace(/\t/g, '\\t');
}

/**
 * Unescape JSON string
 * @param {string} jsonString - Escaped JSON string
 * @returns {string} Unescaped JSON string
 */
function unescapeJSON(jsonString) {
    return jsonString
        .replace(/\\n/g, '\n')
        .replace(/\\r/g, '\r')
        .replace(/\\t/g, '\t')
        .replace(/\\"/g, '"')
        .replace(/\\\\/g, '\\');
}
