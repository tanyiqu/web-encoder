/** Popup interaction layer. Kept dependency-free for Chrome and Firefox. */
const algorithms = {
    '1': { instance: Base64A, canDecode: true }, '2': { instance: URLA, canDecode: true },
    '3': { instance: MD5, canDecode: false }, '4': { instance: Unicode, canDecode: true },
    '5': { instance: HTML, canDecode: true }, '6': { instance: URLALLA, canDecode: true },
    '7': { instance: Base32A, canDecode: true }
};
const contentElement = document.getElementById('content');
const resultElement = document.getElementById('result');
const algorithmElement = document.getElementById('algorithm');
const decodeButton = document.getElementById('decode');
const statusElement = document.getElementById('status');
const algorithmTrigger = document.getElementById('algorithm-trigger');
const algorithmSelected = document.getElementById('algorithm-selected');
const algorithmOptions = document.getElementById('algorithm-options');
const algorithmOptionButtons = Array.from(algorithmOptions.querySelectorAll('[role="option"]'));

function showStatus(message, isError) {
    statusElement.textContent = message;
    statusElement.className = isError ? 'status status-error' : 'status';
}

/** Executes an algorithm and reports invalid input instead of breaking the popup. */
function execute(method) {
    const algorithm = algorithms[algorithmElement.value];
    if (!algorithm || (method === 'decode' && !algorithm.canDecode)) {
        showStatus('当前算法不支持解码。', true);
        return;
    }
    try {
        resultElement.value = algorithm.instance[method](contentElement.value);
        showStatus('转换完成。', false);
    } catch (error) {
        resultElement.value = '';
        showStatus(`转换失败：${error.message || '输入格式无效。'}`, true);
    }
}

async function copyResult() {
    if (!resultElement.value) return showStatus('没有可复制的结果。', true);
    try {
        if (navigator.clipboard && navigator.clipboard.writeText) await navigator.clipboard.writeText(resultElement.value);
        else {
            resultElement.select();
            if (!document.execCommand('copy')) throw new Error('浏览器未授予剪贴板权限');
            resultElement.setSelectionRange(0, 0);
        }
        showStatus('已复制到剪贴板。', false);
    } catch (error) { showStatus('复制失败，请手动复制结果。', true); }
}

function updateAlgorithmState() {
    const algorithm = algorithms[algorithmElement.value];
    decodeButton.disabled = !algorithm || !algorithm.canDecode;
    decodeButton.title = decodeButton.disabled ? 'MD5 为不可逆摘要，不能解码' : '';
}

/** Keeps the local dropdown presentation in sync with the existing select value. */
function syncAlgorithmDropdown() {
    const selectedOption = algorithmElement.options[algorithmElement.selectedIndex];
    algorithmSelected.textContent = selectedOption.textContent;
    algorithmOptionButtons.forEach((option) => {
        option.setAttribute('aria-selected', String(option.dataset.value === algorithmElement.value));
    });
}

function closeAlgorithmDropdown() {
    algorithmOptions.hidden = true;
    algorithmTrigger.setAttribute('aria-expanded', 'false');
}

function openAlgorithmDropdown() {
    algorithmOptions.hidden = false;
    algorithmTrigger.setAttribute('aria-expanded', 'true');
}

function selectAlgorithm(value) {
    algorithmElement.value = value;
    algorithmElement.dispatchEvent(new Event('change'));
    closeAlgorithmDropdown();
    algorithmTrigger.focus();
}

algorithmTrigger.addEventListener('click', () => {
    if (algorithmOptions.hidden) openAlgorithmDropdown();
    else closeAlgorithmDropdown();
});

algorithmOptionButtons.forEach((option) => {
    option.addEventListener('click', () => selectAlgorithm(option.dataset.value));
});

algorithmTrigger.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') return closeAlgorithmDropdown();
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        openAlgorithmDropdown();
        const selectedIndex = algorithmOptionButtons.findIndex((option) => option.dataset.value === algorithmElement.value);
        const offset = event.key === 'ArrowDown' ? 1 : -1;
        algorithmOptionButtons[(selectedIndex + offset + algorithmOptionButtons.length) % algorithmOptionButtons.length].focus();
    }
});

algorithmOptions.addEventListener('keydown', (event) => {
    const currentIndex = algorithmOptionButtons.indexOf(document.activeElement);
    if (event.key === 'Escape') {
        closeAlgorithmDropdown();
        algorithmTrigger.focus();
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        const offset = event.key === 'ArrowDown' ? 1 : -1;
        algorithmOptionButtons[(currentIndex + offset + algorithmOptionButtons.length) % algorithmOptionButtons.length].focus();
    }
});

document.addEventListener('click', (event) => {
    if (!event.target.closest('.algorithm-select')) closeAlgorithmDropdown();
});

document.getElementById('encode').addEventListener('click', () => execute('encode'));
decodeButton.addEventListener('click', () => execute('decode'));
document.getElementById('copy').addEventListener('click', copyResult);
algorithmElement.addEventListener('change', () => {
    updateAlgorithmState();
    syncAlgorithmDropdown();
});
updateAlgorithmState();
syncAlgorithmDropdown();
