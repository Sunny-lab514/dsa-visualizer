const C_SOURCE = [
"#include <stdio.h>",
"#include <stdlib.h>",
"",
"#define MAX 100",
"",
"int arr[MAX];",
"int n = 0;",
"",
"// State machine",
"int currentState = 0;",
"/*",
"0 = MENU",
"1 = GET_SIZE",
"2 = COLLECT_ELEMENTS",
"3 = LINEAR_SEARCH",
"4 = BINARY_SEARCH",
"*/",
"",
"int targetSize = 0;",
"int currentCount = 0;",
"",
"// Safe input (JS validation jaisa)",
"int safeInput() {",
"    int x;",
"    while (scanf(\"%d\", &x) != 1) {",
"        printf(\"Please enter a valid number\\n\");",
"        while (getchar() != '\\n');",
"    }",
"    return x;",
"}",
"",
"// Check sorted",
"int isSorted() {",
"    for (int i = 0; i < n - 1; i++) {",
"        if (arr[i] > arr[i+1]) return 0;",
"    }",
"    return 1;",
"}",
"",
"// Display array",
"void displayArray() {",
"    if (n == 0) {",
"        printf(\"Array is empty! Create it first.\\n\");",
"        return;",
"    }",
"",
"    printf(\"Array: [\");",
"    for (int i = 0; i < n; i++) {",
"        printf(\"%d\", arr[i]);",
"        if (i != n - 1) printf(\", \");",
"    }",
"    printf(\"]\\n\");",
"}",
"",
"// Linear Search (JS animation logic → step print)",
"void runLinearSearch(int key) {",
"    printf(\"Running Linear Search...\\n\");",
"",
"    for (int i = 0; i < n; i++) {",
"        printf(\"Checking index %d...\\n\", i);",
"",
"        if (arr[i] == key) {",
"            printf(\"Element %d found at index %d\\n\", key, i);",
"            return;",
"        }",
"    }",
"",
"    printf(\"Element %d not found.\\n\", key);",
"}",
"",
"// Binary Search (JS pointer logic → L M H print)",
"void runBinarySearch(int key) {",
"    int low = 0, high = n - 1;",
"",
"    printf(\"Running Binary Search...\\n\");",
"",
"    while (low <= high) {",
"        int mid = (low + high) / 2;",
"",
"        printf(\"L=%d, M=%d, H=%d\\n\", low, mid, high);",
"",
"        if (arr[mid] == key) {",
"            printf(\"Element %d found at index %d\\n\", key, mid);",
"            return;",
"        }",
"        else if (arr[mid] < key) {",
"            low = mid + 1;",
"        }",
"        else {",
"            high = mid - 1;",
"        }",
"    }",
"",
"    printf(\"Element %d not found.\\n\", key);",
"}",
"",
"// MAIN",
"int main() {",
"",
"    int choice, value;",
"",
"    printf(\"Searching Environment Initialized...\\n\");",
"    printf(\"Ready for Linear & Binary Search operations.\\n\");",
"",
"    while (1) {",
"",
"        // -------- MENU STATE --------",
"        if (currentState == 0) {",
"            printf(\"\\nSEARCH MENU\\n\");",
"            printf(\"1. Create Array (Input elements)\\n\");",
"            printf(\"2. Display Array\\n\");",
"            printf(\"3. Linear Search\\n\");",
"            printf(\"4. Binary Search (Requires Sorted Array)\\n\");",
"            printf(\"5. Exit\\n\");",
"            printf(\"Enter Choice (1-5): \");",
"",
"            choice = safeInput();",
"",
"            switch (choice) {",
"",
"                case 1:",
"                    printf(\"Enter number of elements (n):\\n\");",
"                    currentState = 1; // GET_SIZE",
"                    break;",
"",
"                case 2:",
"                    displayArray();",
"                    break;",
"",
"                case 3:",
"                case 4:",
"                    if (n == 0) {",
"                        printf(\"No nodes are existing, enter nodes first!\\n\");",
"                    }",
"                    else if (choice == 4 && !isSorted()) {",
"                        printf(\"Array must be sorted for Binary Search!\\n\");",
"                    }",
"                    else {",
"                        printf(\"Enter element to search:\\n\");",
"                        currentState = (choice == 3) ? 3 : 4;",
"                    }",
"                    break;",
"",
"                case 5:",
"                    printf(\"Execution Terminated\\n\");",
"                    printf(\"Array cleared from memory. Session ended.\\n\");",
"                    exit(0);",
"",
"                default:",
"                    printf(\"Invalid choice!\\n\");",
"            }",
"        }",
"",
"        // -------- GET SIZE --------",
"        else if (currentState == 1) {",
"",
"            targetSize = safeInput();",
"",
"            if (targetSize > 0) {",
"                n = 0;",
"                currentCount = 0;",
"",
"                printf(\"Creating array of size %d...\\n\", targetSize);",
"                printf(\"Enter Element 1:\\n\");",
"",
"                currentState = 2; // COLLECT_ELEMENTS",
"            } else {",
"                printf(\"Invalid size!\\n\");",
"                currentState = 0;",
"            }",
"        }",
"",
"        // -------- COLLECT ELEMENTS --------",
"        else if (currentState == 2) {",
"",
"            value = safeInput();",
"",
"            arr[currentCount] = value;",
"            currentCount++;",
"            n++;",
"",
"            printf(\"Added %d at index %d\\n\", value, currentCount - 1);",
"",
"            if (currentCount < targetSize) {",
"                printf(\"Enter Element %d:\\n\", currentCount + 1);",
"            } else {",
"                printf(\"Array fully created with %d elements.\\n\", targetSize);",
"                currentState = 0;",
"            }",
"        }",
"",
"        // -------- LINEAR SEARCH --------",
"        else if (currentState == 3) {",
"",
"            value = safeInput();",
"            runLinearSearch(value);",
"",
"            currentState = 0;",
"        }",
"",
"        // -------- BINARY SEARCH --------",
"        else if (currentState == 4) {",
"",
"            value = safeInput();",
"            runBinarySearch(value);",
"",
"            currentState = 0;",
"        }",
"    }",
"",
"    return 0;",
"}"
];

let arrayData = [];
let currentState = "MENU";
let isFirstAction = true;
let targetSize = 0; 
let currentCount = 0; 

const mainInput = document.getElementById('mainInput');
const terminal = document.getElementById('terminal');
const codeBody = document.getElementById('cCodeBody');
const promptLabel = document.getElementById('promptLabel');

// Initialize C Code View
codeBody.innerHTML = "";
C_SOURCE.forEach((line) => {
    const div = document.createElement("div");
    div.textContent = line;
    codeBody.appendChild(div);
});

const delay = (ms) => new Promise(res => setTimeout(res, ms));
async function highlightCode(keyword) {
    const lines = document.querySelectorAll('#cCodeBody div');
    lines.forEach(l => l.classList.remove('line-highlight'));

    let found = false;

    for (let line of lines) {
        if (line.textContent.toLowerCase().includes(keyword.toLowerCase())) {
            line.classList.add('line-highlight');
            line.scrollIntoView({ behavior: 'smooth', block: 'center' });
            found = true;
            break;
        }
    }

    if (!found) {
        console.warn("Highlight not found for:", keyword);
    }

    await delay(500);
}
function log(text, color = "") {
    const d = document.createElement('div');
    d.className = `line ${color}`;
    d.innerHTML = `> ${text}`;
    terminal.appendChild(d);
    terminal.scrollTop = terminal.scrollHeight;
}

function updateCanvas(highlights = {}) {
    const canvas = document.getElementById('canvas');
    canvas.innerHTML = "";
    arrayData.forEach((val, i) => {
        let extraClass = (highlights.checking === i) ? "checking" : "";
        if (highlights.found === i) extraClass = "found";
        let pointers = "";
        if (highlights.low === i) pointers += `<span class="pointer-label low">L</span>`;
        if (highlights.mid === i) pointers += `<span class="pointer-label mid">M</span>`;
        if (highlights.high === i) pointers += `<span class="pointer-label high">H</span>`;

        canvas.innerHTML += `
            <div class="array-slot">
                <div class="box ${extraClass}">${val}</div>
                <div class="idx-label">${i}</div>
                <div class="pointers-area">${pointers}</div>
            </div>`;
    });
}
async function processAction() {
    const val = mainInput.value.trim();
    if (val === "") return;
    mainInput.value = "";

    if (isFirstAction) {
        document.getElementById('leftPanel').classList.add('active');
        document.getElementById('rightPanel').classList.add('active');
        isFirstAction = false;
        await delay(600);
    }

    // --- STATE MACHINE ---
    if (currentState === "MENU") {
        switch (val) {
            case "1":
                await highlightCode("currentState == 1");
                log("Enter number of elements (n):");
                promptLabel.innerText = "Enter no. of elements:";
                currentState = "GET_SIZE";
                break;
            case "2":
                if (arrayData.length === 0) {
                    log("Array is empty! Create it first.", "red");
                } else {
                    log("Array: [" + arrayData.join(", ") + "]", "green");
                    updateCanvas();
                }
                break;
            case "3":
            case "4":
                if (arrayData.length === 0) {
                    log("No nodes are existing, enter nodes first!", "red");
                } else if (val === "4" && !isSorted()) {
                    log("Array must be sorted for Binary Search!", "red");
                } else {
                    log(`Enter element to search:`);
                    promptLabel.innerText = "Enter Search Key:";
                    currentState = (val === "3") ? "LINEAR_SEARCH" : "BINARY_SEARCH";
                }
                break;
            case "5":
                document.getElementById('exitScreen').classList.remove('hidden');
                break;
            default:
                log("Invalid choice!", "red");
        }
    } 
    
    // Step 1: Get n
    else if (currentState === "GET_SIZE") {
        targetSize = parseInt(val);
        if (targetSize > 0) {
            arrayData = []; // Reset array
            currentCount = 0;
            log(`Creating array of size ${targetSize}...`);
            promptLabel.innerText = `Enter Element 1:`;
            currentState = "COLLECT_ELEMENTS";
        } else {
            log("Invalid size!", "red");
            resetToMenu();
        }
    }

    // Step 2: Loop for each element
    else if (currentState === "COLLECT_ELEMENTS") {
        arrayData.push(parseInt(val));
        currentCount++;
        updateCanvas();
        
        if (currentCount < targetSize) {
            promptLabel.innerText = `Enter Element ${currentCount + 1}:`;
            log(`Added ${val} at index ${currentCount-1}`);
        } else {
            log(`Array fully created with ${targetSize} elements.`, "green");
            resetToMenu();
        }
    }

    else if (currentState === "LINEAR_SEARCH") {
        await runLinearSearch(parseInt(val));
        resetToMenu();
    }
    else if (currentState === "BINARY_SEARCH") {
        await runBinarySearch(parseInt(val));
        resetToMenu();
    }
}

function isSorted() {
    for (let i = 0; i < arrayData.length - 1; i++) {
        if (arrayData[i] > arrayData[i+1]) return false;
    }
    return true;
}

async function runLinearSearch(key) {
    await highlightCode("runLinearSearch");
    let found = false;
    for (let i = 0; i < arrayData.length; i++) {
        updateCanvas({ checking: i });
        document.getElementById('algoStatus').innerText = `Checking index ${i}...`;
        if (arrayData[i] === key) {
            updateCanvas({ found: i });
            log(`Element ${key} found at index ${i}`, "green");
            found = true;
            break;
        }
        await delay(600);
    }
    if (!found) log(`Element ${key} not found.`, "red");
}

async function runBinarySearch(key) {
    await highlightCode("runBinarySearch");
    let low = 0, high = arrayData.length - 1;
    let found = false;
    while (low <= high) {
        let mid = Math.floor((low + high) / 2);
        updateCanvas({ low, mid, high, checking: mid });
        document.getElementById('algoStatus').innerText = `Binary Search: L=${low}, M=${mid}, H=${high}`;
        await delay(800);
        
        if (arrayData[mid] === key) {
            updateCanvas({ found: mid });
            log(`Element ${key} found at index ${mid}`, "green");
            found = true;
            break;
        } else if (arrayData[mid] < key) {
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }
    if (!found) log(`Element ${key} not found.`, "red");
}

function resetToMenu() {
    currentState = "MENU";
    promptLabel.innerText = "Enter Choice (1-5):";
}

mainInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') processAction(); });
document.getElementById('sendBtn').onclick = processAction;