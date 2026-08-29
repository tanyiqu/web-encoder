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

document.getElementById('encode').addEventListener('click', () => execute('encode'));
decodeButton.addEventListener('click', () => execute('decode'));
document.getElementById('copy').addEventListener('click', copyResult);
algorithmElement.addEventListener('change', updateAlgorithmState);
updateAlgorithmState();
