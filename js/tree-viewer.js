// JSON Tree Viewer Component
class JSONTreeViewer {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        if (!this.container) {
            console.error(`Container with id "${containerId}" not found`);
        }
    }

    render(jsonString) {
        if (!this.container) return;

        try {
            // Build the tree from the original tokens (js/formatter.js), so large
            // integers, key order and duplicate keys show exactly as written.
            JSON.parse(jsonString); // validate
            const data = (typeof parseJSONLossless === 'function')
                ? parseJSONLossless(jsonString.trim())
                : JSONTreeViewer.fromValue(JSON.parse(jsonString));
            this.container.innerHTML = '';
            
            const tree = document.createElement('div');
            tree.className = 'json-tree';
            tree.appendChild(this.createNode(data, 'root', true));
            
            this.container.appendChild(tree);
        } catch (error) {
            this.container.innerHTML = '<p class="tree-error">Invalid JSON - Cannot generate tree view</p>';
        }
    }

    // Wrap a plain parsed value in the node shape parseJSONLossless returns.
    static fromValue(v) {
        if (Array.isArray(v)) return { type: 'array', items: v.map(JSONTreeViewer.fromValue) };
        if (v !== null && typeof v === 'object') {
            return { type: 'object', members: Object.keys(v).map(k => ({ key: k, value: JSONTreeViewer.fromValue(v[k]) })) };
        }
        if (typeof v === 'string') return { type: 'string', raw: JSON.stringify(v), value: v };
        return { type: v === null ? 'null' : typeof v, raw: String(v), value: v };
    }

    createNode(value, key, isRoot = false) {
        const node = document.createElement('div');
        node.className = 'tree-node';

        const content = document.createElement('div');
        content.className = 'tree-content';

        const type = this.getType(value);
        let label = isRoot ? 'root' : key;
        let isExpandable = type === 'object' || type === 'array';

        // Create the toggle + label
        const header = document.createElement('div');
        header.className = 'tree-header';

        if (isExpandable) {
            const toggle = document.createElement('span');
            toggle.className = 'tree-toggle expanded';
            toggle.textContent = '▼';
            toggle.style.cursor = 'pointer';
            header.appendChild(toggle);

            header.addEventListener('click', (e) => {
                if (e.target === toggle) {
                    const body = node.querySelector('.tree-body');
                    const isExpanded = body.style.display !== 'none';
                    body.style.display = isExpanded ? 'none' : 'block';
                    toggle.classList.toggle('expanded');
                    toggle.textContent = isExpanded ? '▶' : '▼';
                }
            });
        } else {
            const space = document.createElement('span');
            space.className = 'tree-space';
            space.textContent = '  ';
            header.appendChild(space);
        }

        // Create label (clickable to copy)
        const labelSpan = document.createElement('span');
        labelSpan.className = 'tree-key tree-copyable';
        labelSpan.textContent = isRoot ? '' : label;
        labelSpan.title = `Click to copy: "${label}"`;
        labelSpan.style.cursor = 'pointer';
        
        if (!isRoot) {
            labelSpan.addEventListener('click', (e) => {
                e.stopPropagation();
                this.copyToClipboard(label);
            });
        }
        
        header.appendChild(labelSpan);

        // Add type/value indicator
        if (!isExpandable) {
            const colon = document.createElement('span');
            colon.className = 'tree-colon';
            colon.textContent = ': ';
            header.appendChild(colon);

            const valueSpan = document.createElement('span');
            valueSpan.className = `tree-value tree-${type} tree-copyable`;
            valueSpan.textContent = this.formatValue(value);
            valueSpan.title = `Click to copy value`;
            valueSpan.style.cursor = 'pointer';
            
            valueSpan.addEventListener('click', (e) => {
                e.stopPropagation();
                this.copyToClipboard(value.type === 'string' ? value.value : value.raw);
            });
            
            header.appendChild(valueSpan);
        } else {
            const summary = document.createElement('span');
            summary.className = 'tree-summary';
            
            if (type === 'array') {
                summary.textContent = ` [${value.items.length} items]`;
            } else {
                const keys = value.members.length;
                summary.textContent = ` {${keys} properties}`;
            }
            header.appendChild(summary);
        }

        content.appendChild(header);
        node.appendChild(content);

        // Create expandable body if needed
        if (isExpandable) {
            const body = document.createElement('div');
            body.className = 'tree-body';

            if (type === 'array') {
                value.items.forEach((item, index) => {
                    body.appendChild(this.createNode(item, `[${index}]`));
                });
            } else {
                value.members.forEach((m) => {
                    body.appendChild(this.createNode(m.value, m.key));
                });
            }

            node.appendChild(body);
        }

        return node;
    }

    getType(node) {
        return node && node.type ? node.type : 'unknown';
    }

    formatValue(node) {
        if (node.type === 'string') {
            const s = node.value;
            return `"${s.substring(0, 100)}${s.length > 100 ? '...' : ''}"`;
        }
        // Numbers, booleans and null: the literal exactly as written.
        return node.raw;
    }

    copyToClipboard(text) {
        navigator.clipboard.writeText(text).then(() => {
            // Show copy confirmation
            this.showCopyMessage('✓ Copied: ' + (text.length > 30 ? text.substring(0, 30) + '...' : text));
        }).catch(err => {
            console.error('Failed to copy:', err);
        });
    }

    showCopyMessage(message) {
        // Create temporary message
        const msg = document.createElement('div');
        msg.className = 'tree-copy-message';
        msg.textContent = message;
        document.body.appendChild(msg);
        
        // Remove after 2 seconds
        setTimeout(() => {
            msg.remove();
        }, 2000);
    }

    clear() {
        if (this.container) {
            this.container.innerHTML = '<p class="tree-placeholder">Tree view will appear here...</p>';
        }
    }
}
