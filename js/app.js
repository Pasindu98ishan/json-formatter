// Main Application File
let treeViewer; // Global tree viewer instance

function trackEvent(action, params = {}) {
    if (typeof gtag === 'function') gtag('event', action, params);
}

document.addEventListener('DOMContentLoaded', function() {
    // Initialize tree viewer
    treeViewer = new JSONTreeViewer('treeViewerContainer');

    // Initialize event listeners
    initializeEventListeners();
    initializeTheme();
    initializeAds();
    loadSharedJSON();
    restoreFormatterInput();

    // Drag-and-drop JSON file onto input
    initDragDrop('inputJSON', function(content) {
        document.getElementById('inputJSON').value = content;
        try {
            const formatted = formatJSON(content);
            setOutput(formatted);
            treeViewer.render(formatted);
            clearError();
        } catch (e) {
            showError('Dropped file contains invalid JSON: ' + e.message);
        }
    }, ['.json', '.txt']);
});

function initializeEventListeners() {
    const formatBtn = document.getElementById('formatBtn');
    const minifyBtn = document.getElementById('minifyBtn');
    const validateBtn = document.getElementById('validateBtn');
    const copyBtn = document.getElementById('copyBtn');
    const downloadBtn = document.getElementById('downloadBtn');
    const clearBtn = document.getElementById('clearBtn');
    const themeToggle = document.getElementById('theme-toggle');
    const inputJSON = document.getElementById('inputJSON');

    const fetchBtn = document.getElementById('fetchBtn');
    const sampleBtn = document.getElementById('sampleBtn');
    const shareBtn = document.getElementById('shareBtn');
    const repairBtn = document.getElementById('repairBtn');
    const undoBtn = document.getElementById('undoBtn');
    const redoBtn = document.getElementById('redoBtn');

    if (formatBtn) formatBtn.addEventListener('click', handleFormat);
    if (minifyBtn) minifyBtn.addEventListener('click', handleMinify);
    if (validateBtn) validateBtn.addEventListener('click', handleValidate);
    if (copyBtn) copyBtn.addEventListener('click', handleCopy);
    if (downloadBtn) downloadBtn.addEventListener('click', handleDownload);
    if (clearBtn) clearBtn.addEventListener('click', handleClear);
    if (themeToggle) themeToggle.addEventListener('click', toggleTheme);
    if (inputJSON) inputJSON.addEventListener('paste', handlePaste);
    if (fetchBtn) fetchBtn.addEventListener('click', handleFetch);
    if (sampleBtn) sampleBtn.addEventListener('click', handleSample);
    if (shareBtn) shareBtn.addEventListener('click', handleShare);
    if (repairBtn) repairBtn.addEventListener('click', handleRepair);
    if (undoBtn) undoBtn.addEventListener('click', () => window.cmUndo?.());
    if (redoBtn) redoBtn.addEventListener('click', () => window.cmRedo?.());

    const jsonFileInput = document.getElementById('jsonFileInput');
    const uploadBtn = document.getElementById('uploadBtn');
    if (uploadBtn && jsonFileInput) {
        uploadBtn.addEventListener('click', () => jsonFileInput.click());
    }
    if (jsonFileInput) {
        jsonFileInput.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = function(evt) {
                const content = evt.target.result;
                inputJSON.value = content;
                try {
                    const formatted = formatJSON(content);
                    setOutput(formatted);
                    if (treeViewer) treeViewer.render(formatted);
                    clearError();
                } catch (err) {
                    showError('File contains invalid JSON: ' + err.message);
                }
                trackEvent('upload_json', { tool: 'formatter' });
            };
            reader.onerror = function() { showError('Error reading file.'); };
            reader.readAsText(file);
            e.target.value = '';
        });
    }

    // Ctrl/Cmd+Enter → Format
    if (inputJSON) {
        inputJSON.addEventListener('keydown', function(e) {
            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                e.preventDefault();
                handleFormat();
            }
        });
    }

    // Persist input on every change (debounced)
    if (inputJSON) {
        const saveInput = debounce(function() {
            localStorage.setItem('formatterInput', inputJSON.value);
        }, 500);
        inputJSON.addEventListener('input', saveInput);

        // Auto-format after the user stops typing (~700ms idle), gated by the toggle.
        const debouncedAutoFormat = debounce(autoFormat, 700);
        inputJSON.addEventListener('input', debouncedAutoFormat);
    }

    // Auto-format toggle (default on; persisted)
    const autoFormatToggle = document.getElementById('autoFormatToggle');
    if (autoFormatToggle) {
        autoFormatToggle.checked = isAutoFormatOn();
        autoFormatToggle.addEventListener('change', function() {
            localStorage.setItem('formatter_auto_format', autoFormatToggle.checked ? 'true' : 'false');
            if (autoFormatToggle.checked) autoFormat();
        });
    }

    // Re-format immediately when indentation or sort-keys options change.
    const indentSelect = document.getElementById('indentSelect');
    const sortKeysToggle = document.getElementById('sortKeysToggle');
    function reformatOnOptionChange() {
        const input = document.getElementById('inputJSON');
        if (input && input.value.trim()) handleFormat();
    }
    if (indentSelect) indentSelect.addEventListener('change', reformatOnOptionChange);
    if (sortKeysToggle) sortKeysToggle.addEventListener('change', reformatOnOptionChange);
}

function setOutput(text) {
    const raw = document.getElementById('outputJSONRaw');
    if (raw) raw.value = text;
    if (window.cmSetOutput) { window.cmSetOutput(text); return; }
    // fallback when CM6 module hasn't loaded yet
    const pre = document.getElementById('outputJSON');
    if (pre) { pre.style.display = ''; pre.innerHTML = addSyntaxHighlight(text); }
}

function getOutput() {
    const raw = document.getElementById('outputJSONRaw');
    return raw ? raw.value : '';
}

function clearOutput() {
    const raw = document.getElementById('outputJSONRaw');
    if (raw) raw.value = '';
    if (window.cmClearOutput) { window.cmClearOutput(); return; }
    // fallback
    const pre = document.getElementById('outputJSON');
    if (pre) { pre.style.display = ''; pre.innerHTML = '<span class="output-placeholder">Formatted JSON will appear here...</span>'; }
}

function handleFormat() {
    const input = document.getElementById('inputJSON').value.trim();

    try {
        clearError();
        if (!input) {
            showError('Please enter JSON data to format');
            treeViewer.clear();
            return;
        }

        const indent = parseInt(document.getElementById('indentSelect')?.value || '2');
        const sortKeys = document.getElementById('sortKeysToggle')?.checked;
        let formatted = beautifyJSON(input, indent);
        if (sortKeys) formatted = sortJSONKeys(formatted, indent);
        setOutput(formatted);
        trackEvent('format_json', { indent, sort_keys: sortKeys });
        treeViewer.render(formatted);
    } catch (error) {
        const norm = normalizeJSONError(input, error.message);
        showError(norm.title, norm.hint, norm.rawMessage);
        treeViewer.clear();
    }
}

function handleMinify() {
    const input = document.getElementById('inputJSON').value.trim();

    try {
        clearError();
        if (!input) {
            showError('Please enter JSON data to minify');
            treeViewer.clear();
            return;
        }

        const minified = minifyJSON(input);
        setOutput(minified);
        trackEvent('minify_json');
        treeViewer.render(minified);
    } catch (error) {
        const norm = normalizeJSONError(input, error.message);
        showError(norm.title, norm.hint, norm.rawMessage);
        treeViewer.clear();
    }
}

function handleValidate() {
    const input = document.getElementById('inputJSON').value.trim();

    try {
        clearError();
        if (!input) {
            showError('Please enter JSON data to validate');
            treeViewer.clear();
            return;
        }

        const isValid = validateJSON(input);
        if (isValid) {
            showSuccess('✓ Valid JSON! No errors found.');
            trackEvent('validate_json', { result: 'valid' });
            // Update tree viewer with valid JSON
            treeViewer.render(input);
        }
    } catch (error) {
        const norm = normalizeJSONError(input, error.message);
        showError(norm.title, norm.hint, norm.rawMessage);
        treeViewer.clear();
    }
}

let _jsonrepair = null;
async function handleRepair() {
    const repairBtn = document.getElementById('repairBtn');
    try {
        clearError();
        const input = document.getElementById('inputJSON').value.trim();
        if (!input) { showError('Please enter JSON to repair'); return; }

        if (!_jsonrepair) {
            if (repairBtn) { repairBtn.textContent = 'Loading…'; repairBtn.disabled = true; }
            const mod = await import('https://esm.sh/jsonrepair@3');
            _jsonrepair = mod.jsonrepair;
            if (repairBtn) { repairBtn.textContent = 'Repair'; repairBtn.disabled = false; }
        }

        const repaired = _jsonrepair(input);
        document.getElementById('inputJSON').value = repaired;

        // On formatter page: format and show output
        if (typeof beautifyJSON === 'function') {
            const indent = parseInt(document.getElementById('indentSelect')?.value || '2');
            const formatted = beautifyJSON(repaired, indent);
            setOutput(formatted);
            if (treeViewer) treeViewer.render(formatted);
        }
        // On validator page: re-validate automatically
        if (typeof handleValidate === 'function' && !document.getElementById('outputJSON')) {
            handleValidate();
        }

        showSuccess('✓ JSON repaired successfully.');
        trackEvent('repair_json');
    } catch (e) {
        if (repairBtn) { repairBtn.textContent = 'Repair'; repairBtn.disabled = false; }
        showError('Could not repair JSON', e.message);
    }
}

function handleCopy() {
    const text = getOutput();
    if (!text) {
        showError('Nothing to copy. Please format JSON first.');
        return;
    }

    navigator.clipboard.writeText(text).then(() => {
        showToast('Copied!');
        trackEvent('copy_output', { tool: 'formatter' });
    }).catch(err => {
        showError('Failed to copy: ' + err.message);
    });
}

function handleDownload() {
    const text = getOutput();
    if (!text) {
        showError('Nothing to download. Please format JSON first.');
        return;
    }

    const blob = new Blob([text], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'formatted.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    trackEvent('download_output', { tool: 'formatter' });
    showSuccess('✓ File downloaded!');
}

function handleClear() {
    document.getElementById('inputJSON').value = '';
    localStorage.removeItem('formatterInput');
    clearOutput();
    clearError();
    treeViewer.clear();
}

// Shared JSON travels in the URL fragment (#j=...). A fragment is never sent to a
// server and analytics.js never reports it, so a pasted payload stays in the
// browser. Legacy ?j= links (query string) are still read, then stripped.
function getSharedPayload() {
    if (location.hash.indexOf('#j=') === 0) return location.hash.slice(3);
    return new URLSearchParams(location.search).get('j');
}

function restoreFormatterInput() {
    if (getSharedPayload()) return;
    const saved = localStorage.getItem('formatterInput');
    if (saved) document.getElementById('inputJSON').value = saved;
}

const SAMPLE_JSON = JSON.stringify({
    "user": {
        "id": 1,
        "name": "Jane Smith",
        "email": "jane@example.com",
        "roles": ["admin", "editor"],
        "address": { "city": "New York", "country": "US" }
    },
    "createdAt": "2026-01-15T10:30:00Z",
    "active": true
}, null, 2);

function handleSample() {
    document.getElementById('inputJSON').value = SAMPLE_JSON;
    const indent = parseInt(document.getElementById('indentSelect')?.value || '2');
    const formatted = beautifyJSON(SAMPLE_JSON, indent);
    setOutput(formatted);
    treeViewer.render(formatted);
    clearError();
    trackEvent('load_sample_json');
}

async function handleFetch() {
    const url = document.getElementById('fetchUrl').value.trim();
    if (!url) { showError('Enter a URL to fetch.'); return; }

    try {
        clearError();
        showSuccess('Fetching...');
        const res = await fetch(url);
        if (!res.ok) throw new Error(`HTTP ${res.status} ${res.statusText}`);
        const text = await res.text();
        document.getElementById('inputJSON').value = text;
        const indent = parseInt(document.getElementById('indentSelect')?.value || '2');
        const formatted = beautifyJSON(text, indent);
        setOutput(formatted);
        treeViewer.render(formatted);
        clearError();
        trackEvent('fetch_url_json');
    } catch (e) {
        showError('Fetch failed: ' + e.message + '. Note: the API must allow browser requests (CORS).');
    }
}

function handleShare() {
    const text = getOutput();
    if (!text) { showError('Format JSON first to create a share link.'); return; }

    if (typeof LZString === 'undefined') {
        showError('Share library not loaded. Please refresh and try again.');
        return;
    }

    const compressed = LZString.compressToEncodedURIComponent(text);
    const url = location.origin + location.pathname + '#j=' + compressed;
    const shareUrlInput = document.getElementById('shareUrl');
    const shareContainer = document.getElementById('shareContainer');
    shareUrlInput.value = url;
    shareContainer.style.display = 'block';
    navigator.clipboard.writeText(url).then(() => showSuccess('Share link copied to clipboard!'));
    trackEvent('share_json');
}

function loadSharedJSON() {
    const compressed = getSharedPayload();
    if (!compressed) return;
    // Legacy link: drop the payload from the address bar (history, bookmarks, referrers).
    if (new URLSearchParams(location.search).has('j')) {
        const rest = new URLSearchParams(location.search);
        rest.delete('j');
        const qs = rest.toString();
        history.replaceState(null, '', location.pathname + (qs ? '?' + qs : '') + location.hash);
    }
    try {
        if (typeof LZString === 'undefined') return;
        const json = LZString.decompressFromEncodedURIComponent(compressed);
        if (!json) return;
        const indent = parseInt(document.getElementById('indentSelect')?.value || '2');
        document.getElementById('inputJSON').value = json;
        const formatted = beautifyJSON(json, indent);
        setOutput(formatted);
        treeViewer.render(formatted);
    } catch (e) { /* malformed share link — silent fail */ }
}

// ── Auto-format ──────────────────────────────────────────────────────────────
// Default ON; persisted. Missing key counts as on.
function isAutoFormatOn() {
    return localStorage.getItem('formatter_auto_format') !== 'false';
}

// Silently format the current input into the output pane + tree. Invalid JSON is
// ignored (no error shown) so it never spams while the user is mid-edit — the
// explicit Format button still surfaces errors via handleFormat().
function autoFormat() {
    if (!isAutoFormatOn()) return;
    const input = document.getElementById('inputJSON').value.trim();
    if (!input) return;
    try {
        const indent = parseInt(document.getElementById('indentSelect')?.value || '2');
        const sortKeys = document.getElementById('sortKeysToggle')?.checked;
        let formatted = beautifyJSON(input, indent);
        if (sortKeys) formatted = sortJSONKeys(formatted, indent);
        setOutput(formatted);
        if (treeViewer) treeViewer.render(formatted);
        clearError();
    } catch (error) {
        /* mid-edit / invalid — keep last good output, no error spam */
    }
}

function handlePaste(e) {
    trackEvent('tool_start', { tool: 'json_formatter' });
    // Paste formats immediately (the input value settles a tick after the event).
    setTimeout(autoFormat, 10);
}

function setThemeToggleState(btn, isDarkMode) {
    btn.textContent = isDarkMode ? '☀️ Light' : '🌙 Dark';
    btn.setAttribute('aria-label', isDarkMode ? 'Switch to light mode' : 'Switch to dark mode');
}

function toggleTheme() {
    const body = document.body;
    const themeToggle = document.getElementById('theme-toggle');

    body.classList.toggle('dark-mode');

    const isDarkMode = body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDarkMode);
    setThemeToggleState(themeToggle, isDarkMode);
}

function initializeTheme() {
    const darkMode = localStorage.getItem('darkMode') === 'true';
    const themeToggle = document.getElementById('theme-toggle');

    if (darkMode) {
        document.body.classList.add('dark-mode');
    }
    if (themeToggle) setThemeToggleState(themeToggle, darkMode);
}

function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
}

function showError(message, hint, raw) {
    const errorContainer = document.getElementById('errorContainer');
    if (!errorContainer) return;
    let html = '⚠️ ' + escapeHtml(message);
    if (hint) {
        html += `<div style="margin-top:6px;font-size:0.9em;opacity:0.9;font-weight:400;">${escapeHtml(hint)}</div>`;
    }
    if (raw && raw !== message) {
        html += `<details style="margin-top:6px;font-size:0.8em;opacity:0.7;"><summary style="cursor:pointer;">Technical details</summary><code style="display:block;margin-top:4px;font-family:monospace;">${escapeHtml(raw)}</code></details>`;
    }
    errorContainer.innerHTML = html;
    errorContainer.style.display = 'block';
}

function showSuccess(message) {
    const errorContainer = document.getElementById('errorContainer');
    if (errorContainer) {
        errorContainer.innerHTML = message;
        errorContainer.style.display = 'block';
        errorContainer.style.backgroundColor = '#d4edda';
        errorContainer.style.color = '#155724';
        errorContainer.style.borderColor = '#c3e6cb';
        
        setTimeout(() => {
            clearError();
        }, 3000);
    }
}

function clearError() {
    const errorContainer = document.getElementById('errorContainer');
    if (errorContainer) {
        errorContainer.style.display = 'none';
        errorContainer.style.backgroundColor = '#f8d7da';
        errorContainer.style.color = '#721c24';
        errorContainer.style.borderColor = '#f5c6cb';
    }
}

// ============================================
// AD MANAGEMENT FUNCTIONS
// Conditional AdSense ad display based on ad load status
// ============================================

function initializeAds() {
    // Check if AdSense is loaded
    if (typeof window.adsbygoogle !== 'undefined') {
        // Initialize ads with load checking
        initializeAdSlots();
        
        // Set up ad load monitoring
        monitorAdLoad();
    } else {
        // AdSense not loaded (ad blocker or network issue)
        console.log('AdSense not available');
        hideAllAds();
    }
}

function initializeAdSlots() {
    try {
        // Push ads to AdSense
        const ads = document.querySelectorAll('.adsbygoogle');
        ads.forEach(ad => {
            if (!ad.hasAttribute('data-adsbygoogle-status')) {
                (window.adsbygoogle = window.adsbygoogle || []).push({});
            }
        });
    } catch (error) {
        console.log('Ad initialization error:', error);
        hideAllAds();
    }
}

function monitorAdLoad() {
    // Use MutationObserver to detect when ads are loaded
    const adContainers = document.querySelectorAll('.ad-space');
    
    adContainers.forEach(container => {
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.type === 'attributes' && 
                    mutation.attributeName === 'data-ad-status') {
                    
                    const adStatus = container.querySelector('ins').getAttribute('data-ad-status');
                    
                    if (adStatus === 'filled') {
                        showAd(container.id);
                    } else if (adStatus === 'unfilled') {
                        hideAd(container.id);
                    }
                }
            });
        });
        
        const insElement = container.querySelector('ins');
        if (insElement) {
            observer.observe(insElement, {
                attributes: true,
                attributeFilter: ['data-ad-status']
            });
        }
    });
    
    // Fallback: Check ad status after timeout
    setTimeout(() => {
        checkAdFallback();
    }, 3000);
}

function checkAdFallback() {
    const adContainers = document.querySelectorAll('.ad-space');
    
    adContainers.forEach(container => {
        const insElement = container.querySelector('ins');
        
        if (insElement) {
            const adStatus = insElement.getAttribute('data-ad-status');
            
            if (adStatus === 'filled') {
                showAd(container.id);
            } else {
                // Check if ad has content (fallback for older AdSense versions)
                const hasContent = insElement.innerHTML.trim() !== '' || 
                                 insElement.querySelector('iframe') !== null;
                
                if (hasContent) {
                    showAd(container.id);
                } else {
                    hideAd(container.id);
                }
            }
        }
    });
}

function showAd(adId) {
    const adElement = document.getElementById(adId);
    if (adElement) {
        adElement.style.display = 'block';
        console.log(`Ad ${adId} displayed successfully`);
    }
}

function hideAd(adId) {
    const adElement = document.getElementById(adId);
    if (adElement) {
        adElement.style.display = 'none';
        console.log(`Ad ${adId} hidden (no ad available)`);
    }
}

function hideAllAds() {
    const adContainers = document.querySelectorAll('.ad-space');
    adContainers.forEach(container => {
        container.style.display = 'none';
    });
    console.log('All ads hidden');
}
