let arr = [];
let targetSize = 0;
let isFirstAction = true;
let currentState = "MENU";
let globalLocked = new Set();
const C_SOURCE = [
"#include <stdio.h>", "#include <stdlib.h>", "", "#define MAX 20", "", "int arr[MAX];", "int n = 0;", "", "// ---------------- MENU STATE----------------", "int STATE = 0;", "/*", "0 = MENU", "1 = GET_SIZE", "2 = GET_VALUES", "*/", "", "// ---------------- SAFE INPUT ----------------", "int safeInput() {", "    int x;", "    while (scanf(\"%d\", &x) != 1) {", "        printf(\"Invalid input! Enter number: \");", "        while (getchar() != '\\n');", "    }", "    return x;", "}", "", "// ---------------- DISPLAY ARRAY ----------------", "void displayArray() {", "    if (n == 0) {", "        printf(\"Array is empty\\n\");", "        return;", "    }", "", "    printf(\"Array: \");", "    for (int i = 0; i < n; i++) {", "        printf(\"%d \", arr[i]);", "    }", "    printf(\"\\n\");", "}", "", "// ---------------- BUBBLE SORT ----------------", "void bubbleSort() {", "    printf(\"Running Bubble Sort...\\n\");", "", "    for (int i = 0; i < n - 1; i++) {", "        for (int j = 0; j < n - i - 1; j++) {", "", "            printf(\"Comparing %d and %d\\n\", arr[j], arr[j + 1]);", "", "            if (arr[j] > arr[j + 1]) {", "                printf(\"Swapping %d and %d\\n\", arr[j], arr[j + 1]);", "", "                int temp = arr[j];", "                arr[j] = arr[j + 1];", "                arr[j + 1] = temp;", "            }", "        }", "    }", "", "    printf(\"Bubble Sort Complete\\n\");", "}", "", "// ---------------- SELECTION SORT ----------------", "void selectionSort() {", "    printf(\"Running Selection Sort...\\n\");", "", "    for (int i = 0; i < n - 1; i++) {", "        int min = i;", "", "        for (int j = i + 1; j < n; j++) {", "            printf(\"Comparing %d and %d\\n\", arr[min], arr[j]);", "", "            if (arr[j] < arr[min]) {", "                min = j;", "            }", "        }", "", "        if (min != i) {", "            printf(\"Swapping %d and %d\\n\", arr[i], arr[min]);", "", "            int temp = arr[i];", "            arr[i] = arr[min];", "            arr[min] = temp;", "        }", "    }", "", "    printf(\"Selection Sort Complete\\n\");", "}", "", "// ---------------- INSERTION SORT ----------------", "void insertionSort() {", "    printf(\"Running Insertion Sort...\\n\");", "", "    for (int i = 1; i < n; i++) {", "        int key = arr[i];", "        int j = i - 1;", "", "        printf(\"Key selected: %d\\n\", key);", "", "        while (j >= 0 && arr[j] > key) {", "            printf(\"Shifting %d\\n\", arr[j]);", "", "            arr[j + 1] = arr[j];", "            j--;", "        }", "", "        arr[j + 1] = key;", "    }", "", "    printf(\"Insertion Sort Complete\\n\");", "}", "", "// ---------------- QUICK SORT ----------------", "void quickSort(int low, int high) {", "    if (low < high) {", "", "        int pivot = arr[high];", "        int i = low - 1;", "", "        printf(\"Pivot selected: %d\\n\", pivot);", "", "        for (int j = low; j < high; j++) {", "            printf(\"Checking %d\\n\", arr[j]);", "", "            if (arr[j] < pivot) {", "                i++;", "", "                printf(\"Swapping %d and %d\\n\", arr[i], arr[j]);", "", "                int temp = arr[i];", "                arr[i] = arr[j];", "                arr[j] = temp;", "            }", "        }", "", "        int temp = arr[i + 1];", "        arr[i + 1] = arr[high];", "        arr[high] = temp;", "", "        int p = i + 1;", "", "        quickSort(low, p - 1);", "        quickSort(p + 1, high);", "    }", "}", "", "// ---------------- MAIN MENU ----------------", "int main() {", "", "    int choice;", "    int value;", "", "    printf(\"Sorting Environment Ready...\\n\");", "    printf(\"1. Create Array to begin.\\n\");", "", "    while (1) {", "", "        if (STATE == 0) {", "", "            printf(\"\\nSORTING MENU\\n\");", "            printf(\"1. Create Array\\n\");", "            printf(\"2. Display Array\\n\");", "            printf(\"3. Bubble Sort\\n\");", "            printf(\"4. Selection Sort\\n\");", "            printf(\"5. Insertion Sort\\n\");", "            printf(\"6. Quick Sort\\n\");", "            printf(\"7. Exit\\n\");", "            printf(\"Enter Choice (1-7): \");", "", "            choice = safeInput();", "", "            if ((choice >= 2 && choice <= 6) && n == 0) {", "                printf(\"Warning: Create Array first!\\n\");", "                continue;", "            }", "", "            switch (choice) {", "", "                case 1:", "                    printf(\"Enter Size (Max 20): \");", "                    STATE = 1;", "                    break;", "", "                case 2:", "                    displayArray();", "                    break;", "", "                case 3:", "                    bubbleSort();", "                    break;", "", "                case 4:", "                    selectionSort();", "                    break;", "", "                case 5:", "                    insertionSort();", "                    break;", "", "                case 6:", "                    printf(\"Running Quick Sort...\\n\");", "                    quickSort(0, n - 1);", "                    printf(\"Quick Sort Complete\\n\");", "                    break;", "", "                case 7:", "                    printf(\"Terminating...\\n\");", "                    printf(\"Clearing Memory...\\n\");", "                    exit(0);", "", "                default:", "                    printf(\"Invalid choice\\n\");", "            }", "        }", "", "        else if (STATE == 1) {", "            n = safeInput();", "", "            if (n > 0 && n <= 20) {", "                STATE = 2;", "                printf(\"Enter element 1:\\n\");", "            } else {", "                printf(\"Invalid size!\\n\");", "                STATE = 0;", "            }", "        }", "", "        else if (STATE == 2) {", "", "            value = safeInput();", "            static int index = 0;", "            arr[index++] = value;", "", "            printf(\"Added %d\\n\", value);", "", "            if (index < n) {", "                printf(\"Enter next element:\\n\");", "            } else {", "                printf(\"Array Created Successfully\\n\");", "                index = 0;", "                STATE = 0;", "            }", "        }", "    }", "", "    return 0;", "}"
];

const mainInput = document.getElementById('mainInput');
const terminal = document.getElementById('terminal');
const canvas = document.getElementById('canvas');
const promptLabel = document.getElementById('promptLabel');
const codeBody = document.getElementById('cCodeBody');

codeBody.innerHTML = "";
C_SOURCE.forEach((line, i) => {
    const div = document.createElement("div");
    div.id = `code-L${i}`;
    div.textContent = line;
    codeBody.appendChild(div);
});

function highlightCodeByText(textSnippet) {
    const allLines = codeBody.querySelectorAll('div');
    allLines.forEach(line => line.classList.remove('line-highlight'));
    for (let i = 0; i < C_SOURCE.length; i++) {
        if (C_SOURCE[i].includes(textSnippet)) {
            const targetLine = document.getElementById(`code-L${i}`);
            if (targetLine) {
                targetLine.classList.add('line-highlight');
                targetLine.scrollIntoView({ behavior: 'smooth', block: 'center' });
                break;
            }
        }
    }
}

function log(text, color = "") {
    const d = document.createElement('div');
    d.className = `line ${color}`;
    d.innerHTML = `> ${text}`;
    terminal.appendChild(d);
    terminal.scrollTop = terminal.scrollHeight;
}

const DELAY = 800; 

function renderCanvas({ comparing = [], swapping = [], locked = [], minIndex = -1, keyIndex = -1, pivotIndex = -1 }) {
    canvas.innerHTML = "";
    arr.forEach((val, i) => {
        const div = document.createElement('div');
        div.className = "node-wrapper";
        let stateClass = "node"; 
        if (i === pivotIndex) stateClass += " pivot-active";
        else if (i === keyIndex) stateClass += " key-active";
        else if (i === minIndex) stateClass += " min-active";
        else if (locked.includes(i)) stateClass += " locked";
        else if (swapping.includes(i)) stateClass += " swapping";
        else if (comparing.includes(i)) stateClass += " comparing";
        div.innerHTML = `<div class="${stateClass}" style="height:${val * 3}px;">${val}</div>${comparing.includes(i) ? '<div class="arrow">⬆</div>' : ''}`;
        canvas.appendChild(div);
    });
}

async function processAction() {
    const val = mainInput.value.trim();
    if (val === "") return;
    if (isFirstAction) {
        document.getElementById('leftPanel').classList.add('active');
        document.getElementById('rightPanel').classList.add('active');
        isFirstAction = false;
    }

    if (currentState === "MENU") {
        if (["2","3", "4", "5", "6"].includes(val) && arr.length === 0) {
            log("Warning: Create Array first!", "red");
            mainInput.value = "";
            return;
        }

        switch(val) {
            case "1": currentState = "GET_SIZE"; promptLabel.innerText = "Enter Size (Max 20):"; highlightCodeByText("case 1:"); break;
            case "2": if(arr.length === 0) log("Array is empty", "red"); else { renderCanvas({}); log("Current Array: " + arr.join(", "), "green"); highlightCodeByText("case 2:"); } break;
            case "3": log("Running Bubble Sort..."); highlightCodeByText("case 3:"); await bubbleSort(); break;
            case "4": log("Running Selection Sort..."); highlightCodeByText("case 4:"); await selectionSort(); break;
            case "5": log("Running Insertion Sort..."); highlightCodeByText("case 5:"); await insertionSort(); break;
            case "6": log("Running Quick Sort..."); highlightCodeByText("case 6:"); await quickSort(0, arr.length - 1); renderCanvas({ locked: [...Array(arr.length).keys()] }); log("Quick Sort Complete", "green"); break;
            case "7": document.getElementById('exitScreen').classList.remove('hidden'); highlightCodeByText("case 7:"); break;
            default: log("Invalid choice", "red");
        }
    } else if (currentState === "GET_SIZE") {
        targetSize = parseInt(val);
        if (targetSize > 0 && targetSize <= 20) {
            arr = []; currentState = "GET_VALS"; promptLabel.innerText = `Enter element 1 of ${targetSize}:`;
        } else { log("Invalid size! Enter 1-20.", "red"); }
    } else if (currentState === "GET_VALS") {
        let num = parseInt(val);
        if (isNaN(num)) { log("Enter valid number", "red"); return; }
        arr.push(num);
        renderCanvas({});
        if (arr.length < targetSize) promptLabel.innerText = `Enter element ${arr.length + 1} of ${targetSize}:`;
        else { log("Array Created successfully!", "green"); currentState = "MENU"; promptLabel.innerText = "Enter Choice (1-7):"; }
    }
    mainInput.value = ""; 
}

async function bubbleSort() { 
    highlightCodeByText("bubbleSort()");
    let n = arr.length;
    let lockedIndices = []; 
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            renderCanvas({ comparing: [j, j + 1], locked: lockedIndices });
            highlightCodeByText("Comparing");
            await new Promise(r => setTimeout(r, DELAY));
            if (arr[j] > arr[j + 1]) {
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
                renderCanvas({ swapping: [j, j + 1], locked: lockedIndices });
                highlightCodeByText("Swapping");
                await new Promise(r => setTimeout(r, DELAY));
            }
        }
        lockedIndices.push(n - 1 - i);
        renderCanvas({ locked: lockedIndices });
    }
    log("Bubble Sort Complete", "green");
}

async function selectionSort() { 
    highlightCodeByText("selectionSort()");
    let n = arr.length;
    let lockedIndices = []; 
    for (let i = 0; i < n; i++) {
        let min = i;
        for (let j = i + 1; j < n; j++) {
            renderCanvas({ comparing: [min, j], locked: lockedIndices, minIndex: min });
            highlightCodeByText("Comparing");
            await new Promise(r => setTimeout(r, DELAY));
            if (arr[j] < arr[min]) min = j;
        }
        if (min !== i) {
            [arr[i], arr[min]] = [arr[min], arr[i]];
            renderCanvas({ swapping: [i, min], locked: lockedIndices });
            highlightCodeByText("Swapping");
            await new Promise(r => setTimeout(r, DELAY));
        }
        lockedIndices.push(i);
        renderCanvas({ locked: lockedIndices });
    }
    log("Selection Sort Complete", "green");
}

async function insertionSort() {
    highlightCodeByText("insertionSort()");
    let n = arr.length;
    let lockedIndices = [0]; 
    for (let i = 1; i < n; i++) {
        let key = arr[i];
        let j = i - 1;
        highlightCodeByText("Key selected");
        renderCanvas({ keyIndex: i, locked: lockedIndices });
        await new Promise(r => setTimeout(r, DELAY));
        while (j >= 0 && arr[j] > key) {
            highlightCodeByText("Shifting");
            arr[j + 1] = arr[j]; 
            renderCanvas({ comparing: [j, j + 1], swapping: [j + 1], locked: lockedIndices, keyIndex: j + 1 });
            await new Promise(r => setTimeout(r, DELAY));
            j--;
        }
        arr[j + 1] = key;
        lockedIndices = Array.from({length: i + 1}, (_, k) => k);
        renderCanvas({ locked: lockedIndices });
    }
    log("Insertion Sort Complete", "green");
}

async function quickSort(low, high) { 
    highlightCodeByText("quickSort");
    if (low < high) {
        let pivot = arr[high];
        let i = low - 1;
        renderCanvas({ pivotIndex: high, locked: [] }); 
        highlightCodeByText("Pivot selected");
        await new Promise(r => setTimeout(r, DELAY));
        for (let j = low; j < high; j++) {
            renderCanvas({ comparing: [j, high], pivotIndex: high, locked: [] });
            highlightCodeByText("Checking");
            await new Promise(r => setTimeout(r, DELAY));
            if (arr[j] < pivot) {
                i++;
                [arr[i], arr[j]] = [arr[j], arr[i]];
                renderCanvas({ swapping: [i, j], pivotIndex: high });
                highlightCodeByText("Swapping");
                await new Promise(r => setTimeout(r, 600));
            }
        }
        [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
        let pivotIndex = i + 1;
        renderCanvas({ swapping: [pivotIndex, high], locked: [pivotIndex] });
        await new Promise(r => setTimeout(r, DELAY));
        await quickSort(low, pivotIndex - 1);
        await quickSort(pivotIndex + 1, high);
    } else if (low === high) {
        renderCanvas({ locked: [low] });
    }
}

document.getElementById('sendBtn').addEventListener('click', processAction);
mainInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') processAction(); });