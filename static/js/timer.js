// タイマーの基本機能（カウントダウン、スタート／ストップ／リセット、モード切替）

// タイマー設定（分）
const MODES = {
    pomodoro: 25,
    shortBreak: 5,
    longBreak: 15
};

let currentMode = 'pomodoro';
let timer = null;
let remainingSeconds = MODES[currentMode] * 60;
let isRunning = false;

// DOM取得
const minutesEl = document.getElementById('timer-minutes');
const secondsEl = document.getElementById('timer-seconds');
const modeButtons = document.querySelectorAll('.mode-buttons button');
const [startBtn, stopBtn, resetBtn] = document.querySelectorAll('.control-buttons button');

// 時間表示を更新
function updateDisplay() {
    const min = String(Math.floor(remainingSeconds / 60)).padStart(2, '0');
    const sec = String(remainingSeconds % 60).padStart(2, '0');
    minutesEl.textContent = min;
    secondsEl.textContent = sec;
}

// タイマー開始
function startTimer() {
    if (isRunning) return;
    isRunning = true;
    timer = setInterval(() => {
        if (remainingSeconds > 0) {
            remainingSeconds--;
            updateDisplay();
        } else {
            stopTimer();
            // 通知はphase3で実装
        }
    }, 1000);
}

// タイマー停止
function stopTimer() {
    isRunning = false;
    if (timer) clearInterval(timer);
    timer = null;
}

// タイマーリセット
function resetTimer() {
    stopTimer();
    remainingSeconds = MODES[currentMode] * 60;
    updateDisplay();
}

// モード切替
function switchMode(mode) {
    currentMode = mode;
    resetTimer();
    // ボタンのactive状態を更新
    modeButtons.forEach(btn => {
        btn.classList.toggle('active', btn.textContent.includes(modeLabel(mode)));
    });
}

// モード名ラベル
function modeLabel(mode) {
    switch (mode) {
        case 'pomodoro': return 'ポモドーロ';
        case 'shortBreak': return '短い休憩';
        case 'longBreak': return '長い休憩';
        default: return '';
    }
}

// イベントリスナー
startBtn.addEventListener('click', startTimer);
stopBtn.addEventListener('click', stopTimer);
resetBtn.addEventListener('click', resetTimer);

modeButtons[0].addEventListener('click', () => switchMode('pomodoro'));
modeButtons[1].addEventListener('click', () => switchMode('shortBreak'));
modeButtons[2].addEventListener('click', () => switchMode('longBreak'));

// 初期表示
updateDisplay();
switchMode('pomodoro');