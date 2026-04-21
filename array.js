const C_ARRAY_SOURCE = [
"#include <stdio.h>",
"#include <stdlib.h>",
"",
"#define MAX 100",
"",
"int arr[MAX];",
"int n = 0;",
"int maxLimit;",
"",
"// Display Function",
"void display() {",
"    if (n == 0) {",
"        printf(\"Array is empty.\\n\");",
"        return;",
"    }",
"",
"    printf(\"Array Elements: \");",
"    for (int i = 0; i < n; i++) {",
"        printf(\"%d\", arr[i]);",
"        if (i != n - 1) printf(\", \");",
"    }",
"    printf(\"\\n\");",
"}",
"",
"// Insert Function",
"void insert(int pos, int value) {",
"    printf(\"Calling insert()\\n\");",
"",
"    if (n >= maxLimit) {",
"        printf(\"Overflow! Array Full.\\n\");",
"        return;",
"    }",
"",
"    if (pos < 0 || pos > n) {",
"        printf(\"Invalid Position!\\n\");",
"        return;",
"    }",
"",
"    for (int i = n; i > pos; i--) {",
"        arr[i] = arr[i - 1];",
"    }",
"",
"    arr[pos] = value;",
"    n++;",
"",
"    printf(\"Inserted %d at index %d\\n\", value, pos);",
"",
"    printf(\"Current Array: \");",
"    display();",
"}",
"",
"// Delete Function",
"void deleteElement(int pos) {",
"    printf(\"Calling delete()\\n\");",
"",
"    if (n == 0) {",
"        printf(\"Underflow!\\n\");",
"        return;",
"    }",
"",
"    if (pos < 0 || pos >= n) {",
"        printf(\"Invalid Position!\\n\");",
"        return;",
"    }",
"",
"    for (int i = pos; i < n - 1; i++) {",
"        arr[i] = arr[i + 1];",
"    }",
"",
"    n--;",
"",
"    printf(\"Deleted element at index %d\\n\", pos);",
"",
"    printf(\"Updated Array: \");",
"    display();",
"}",
"",
"// Linear Search",
"void linearSearch(int key) {",
"    if (n == 0) {",
"        printf(\"Array is empty.\\n\");",
"        return;",
"    }",
"",
"    for (int i = 0; i < n; i++) {",
"        if (arr[i] == key) {",
"            printf(\"Element found at index %d\\n\", i);",
"            return;",
"        } else {",
"            printf(\"Not Exist in Array!\\n\");",
"        }",
"    }",
"}",
"",
"// Bubble Sort",
"void bubbleSort() {",
"    if (n < 2) {",
"        printf(\"Nothing to sort.\\n\");",
"        return;",
"    }",
"",
"    printf(\"Running Bubble Sort Algorithm...\\n\");",
"",
"    for (int i = 0; i < n; i++) {",
"        for (int j = 0; j < n - i - 1; j++) {",
"            if (arr[j] > arr[j + 1]) {",
"                int temp = arr[j];",
"                arr[j] = arr[j + 1];",
"                arr[j + 1] = temp;",
"            }",
"        }",
"    }",
"",
"    printf(\"Array sorted successfully.\\n\");",
"}",
"",
"// Safe Input",
"int safeInput() {",
"    int x;",
"    while (scanf(\"%d\", &x) != 1) {",
"        printf(\"Invalid input! Enter a number: \");",
"        while (getchar() != '\\n');",
"    }",
"    return x;",
"}",
"",
"// Menu",
"void menu() {",
"    printf(\"---------------------------\\n\");",
"    printf(\"Menu Ready...\\n\");",
"    printf(\"1. Display Array\\n\");",
"    printf(\"2. Insert Element\\n\");",
"    printf(\"3. Delete Element\\n\");",
"    printf(\"4. Linear Search\\n\");",
"    printf(\"5. Bubble Sort\\n\");",
"    printf(\"6. Exit\\n\");",
"    printf(\"Enter Your Choice (1-6): \");",
"}",
"",
"// Main",
"int main() {",
"    int choice, pos, value, key;",
"",
"    printf(\"Enter Size of Array to Initialize: \");",
"    maxLimit = safeInput();",
"",
"    if (maxLimit <= 0 || maxLimit > 100) {",
"        printf(\"Invalid Size! Enter size between 1 and 100\\n\");",
"        return 0;",
"    }",
"",
"    printf(\"Memory allocated for %d elements (Max Capacity: 100).\\n\", maxLimit);",
"",
"    while (1) {",
"        menu();",
"        choice = safeInput();",
"",
"        switch (choice) {",
"",
"            case 1:",
"                display();",
"                break;",
"",
"            case 2:",
"                printf(\"Enter Position (0 to %d): \", n);",
"                pos = safeInput();",
"",
"                printf(\"Position %d selected.\\n\", pos);",
"",
"                printf(\"Enter Value to Insert: \");",
"                value = safeInput();",
"",
"                insert(pos, value);",
"                break;",
"",
"            case 3:",
"                printf(\"Enter Index to Delete (0 to %d): \", n - 1);",
"                pos = safeInput();",
"",
"                deleteElement(pos);",
"                break;",
"",
"            case 4:",
"                printf(\"Enter element to search: \");",
"                key = safeInput();",
"",
"                linearSearch(key);",
"                break;",
"",
"            case 5:",
"                bubbleSort();",
"                break;",
"",
"            case 6:",
"                printf(\"Exiting program.\\n\");",
"                return 0;",
"",
"            default:",
"                printf(\"Invalid choice, try again.\\n\");",
"        }",
"    }",
"",
"    return 0;",
"}"
];
let arrayData = [];
let maxLimit = 0;
let currentState = "ASK_SIZE";
let tempPos = -1;
const mainInput = document.getElementById('mainInput');
const terminal = document.getElementById('terminal');
const promptLabel = document.getElementById('promptLabel');
const codeBody = document.getElementById('cCodeBody');
// Load Code 
codeBody.innerHTML = "";
C_ARRAY_SOURCE.forEach((line, i) => { 
    const div = document.createElement("div");
    div.id = `code-L${i}`;
    div.textContent = line;
    codeBody.appendChild(div);
});
function log(text, color = "") {
    const d = document.createElement('div');
    d.className = `line ${color}`;
    d.innerHTML = `> ${text}`;
    terminal.appendChild(d);
    terminal.scrollTop = terminal.scrollHeight;
}
function focusCodeByText(text) {
    const lines = document.querySelectorAll('#cCodeBody div');

    lines.forEach(l => l.classList.remove('line-highlight'));

    for (let line of lines) {
        if (line.textContent.includes(text)) {
            line.classList.add('line-highlight');
            line.scrollIntoView({ behavior: 'smooth', block: 'center' });
            break;
        }
    }
}
function updateRAM() {
    const canvas = document.getElementById('canvas');
    canvas.innerHTML = '';
    arrayData.forEach((val, i) => {
        canvas.innerHTML += `<div class="cell" id="cell-${i}">
        <span class="cell-idx">${i}</span>${val}</div>`;
    });
}
async function runSteps(steps) {
    for (let s of steps) {

        if (s.code) focusCodeByText(s.code);
        if (s.action) s.action();
        if (s.log) log(s.log);

        await new Promise(r => setTimeout(r, 600));
    }
}
async function processAction() {
    const val = mainInput.value.trim();
    
    if (val === "" && currentState === "ASK_SIZE") return;

    mainInput.value = ""; 
    if (currentState === "ASK_SIZE") {
    maxLimit = parseInt(val);
    
    if (isNaN(maxLimit) || maxLimit <= 0 || maxLimit > 100) {
        log("Invalid Size! Enter size between 1 and 100", "red");
        return;
    }

    document.getElementById('leftPanel').classList.remove('hidden');
    document.getElementById('rightPanel').classList.remove('hidden');
    
    log(`Memory allocated for ${maxLimit} elements (Max Capacity: 100).`, "green");
    toMenu(); 
}
    else if (currentState === "MENU") {
        handleMenu(val);
    }
    else if (currentState === "INSERT_POS") {
        tempPos = parseInt(val);

        if (tempPos >= 0 && tempPos <= arrayData.length) {
            promptLabel.innerText = "Enter Value to Insert:";
            currentState = "INSERT_VAL";
            log(`Position ${tempPos} selected.`);
        } else log("Invalid Position!", "red");
    }

    else if (currentState === "INSERT_VAL") {

        let num = parseInt(val);
        let steps = [];

        steps.push({ code: "void insert", log: "Calling insert()" });

        for (let i = arrayData.length; i > tempPos; i--) {
            let index = i;

            steps.push({
                code: "for (int i = n; i > pos; i--)",
                action: () => {
                    arrayData[index] = arrayData[index - 1];
                    updateRAM();
                }
            });
        }

        steps.push({
            code: "arr[pos] = value;",
            action: () => {
                arrayData[tempPos] = num;
                updateRAM();
            },
            log: `Inserted ${num} at index ${tempPos}`
        });

        await runSteps(steps);

        log("Current Array: " + arrayData.join(", "));
        toMenu();
    }

    else if (currentState === "DELETE_POS") {

        let p = parseInt(val);
        if (p < 0 || p >= arrayData.length) {
            log("Invalid Position!", "red");
            return;
        }

        let steps = [];
        steps.push({ code: "void delete", log: "Calling delete()" });

        for (let i = p; i < arrayData.length - 1; i++) {
            let index = i;

            steps.push({
                code: "for (int i = pos; i < n - 1; i++)",
                action: () => {
                    arrayData[index] = arrayData[index + 1];
                    updateRAM();
                }
            });
        }

        steps.push({
            code: "n--;",
            action: () => {
                arrayData.pop();
                updateRAM();
            },
            log: `Deleted element at index ${p}`
        });

        await runSteps(steps);

        log("Updated Array: " + arrayData.join(", "));
        toMenu();
    }

    else if (currentState === "SEARCH") {

        let key = parseInt(val);

        if (arrayData.length === 0) {
            log("Array is empty.", "red");
            toMenu();
            return;
        }

        let steps = [];

        for (let i = 0; i < arrayData.length; i++) {
            let index = i;

            steps.push({
                code: "for (int i = 0; i < n; i++)",
                action: () => {
                    const cell = document.getElementById(`cell-${index}`);
                    if (cell) cell.classList.add('active');
                }
            });

            if (arrayData[i] === key) {
                steps.push({
                    code: "if (arr[i] == key)",
                    log: `Element found at index ${i}`
                });
                break;
            }
            else log("Not Exist in Array!", "red");
        } 

        await runSteps(steps);
        toMenu();
    }
}    
function handleMenu(c) {
    switch(c) {
        case "1": 
            focusCodeByText("void display");
            log(arrayData.length === 0 ? "Array is empty." : "Array Elements: " + arrayData.join(", "));
            updateRAM();
            break;
        case "2":
            focusCodeByText("void insert");
            if(arrayData.length >= maxLimit) { log("Overflow! Array Full.", "red"); return; }
            promptLabel.innerText = `Enter Position (0 to ${arrayData.length}):`;
            currentState = "INSERT_POS";
            break;
        case "3":
            focusCodeByText("void delete");
            if(arrayData.length === 0) { log("Underflow!", "red"); return; }
            promptLabel.innerText = `Enter Index to Delete (0 to ${arrayData.length-1}):`;
            currentState = "DELETE_POS";
            break;
        case "4":
            focusCodeByText("void linearSearch");
            promptLabel.innerText = "Enter element to search:";
            currentState = "SEARCH";
            break;
        case "5":
            focusCodeByText("void bubbleSort");
            startBubbleSort();
            break;
        case "6":
            document.getElementById('exitScreen').classList.remove('hidden');
            break;
        default: log("Invalid choice, try again.", "red");
    }
}

async function startBubbleSort() {
    if(arrayData.length < 2) { log("Nothing to sort."); return; }
    log("Running Bubble Sort Algorithm...");
    focusCodeByText("void bubbleSort");
    for(let i=0; i < arrayData.length; i++) {
        for(let j=0; j < arrayData.length - i - 1; j++) {
            focusCodeByText("for (int j = 0; j < n - i - 1; j++)");
            const c1 = document.getElementById(`cell-${j}`);
            const c2 = document.getElementById(`cell-${j+1}`);
            c1.classList.add('active'); c2.classList.add('active');
            
            await new Promise(r => setTimeout(r, 800));
            
            if(arrayData[j] > arrayData[j+1]) {
                focusCodeByText("arr[j] = arr[j + 1]");
                [arrayData[j], arrayData[j+1]] = [arrayData[j+1], arrayData[j]];
                updateRAM();
            }
            document.getElementById(`cell-${j}`).classList.remove('active');
            document.getElementById(`cell-${j+1}`).classList.remove('active');
        }
    }
    log("Array sorted successfully.", "green");
    toMenu();
}

function toMenu() {
    currentState = "MENU";
    promptLabel.innerText = "Enter Your Choice (1-6):";

    log("---------------------------");
    log("Menu Ready...");
}

mainInput.addEventListener('keypress', (e) => { if(e.key === 'Enter') processAction(); });
document.getElementById('sendBtn').onclick = processAction;
function goBack() {
    window.history.back();
}
