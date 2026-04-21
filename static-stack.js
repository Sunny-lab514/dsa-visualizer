let isFirstAction = true;
let MAX_SIZE = 0; // User se size lene ke liye 0 rakha hai
let stack = [];
let currentState = "ASK_SIZE";
const C_STACK_SOURCE = [
"#include <stdio.h>",
"#include <stdlib.h>",
"",
"#define MAX 100",
"",
"int stack[MAX];",
"int top = -1;",
"int MAX_SIZE = 0;",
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
"// isEmpty",
"int isEmpty() {",
"    return (top == -1);",
"}",
"",
"// isFull (JS logic based on MAX_SIZE)",
"int isFull() {",
"    return (top == MAX_SIZE - 1);",
"}",
"",
"// Push",
"void push(int value) {",
"    if (isFull()) {",
"        printf(\"Overflow! Stack is full (Max: %d)\\n\", MAX_SIZE);",
"        return;",
"    }",
"",
"    stack[++top] = value;",
"",
"    printf(\"Pushed %d onto stack\\n\", value);",
"}",
"",
"// Pop",
"void popElement() {",
"    if (isEmpty()) {",
"        printf(\"Underflow! Stack is empty.\\n\");",
"        return;",
"    }",
"",
"    int popped = stack[top--];",
"    printf(\"Popped element: %d\\n\", popped);",
"}",
"",
"// Peek",
"void peek() {",
"    if (isEmpty()) {",
"        printf(\"Stack is empty (No Top).\\n\");",
"        return;",
"    }",
"",
"    printf(\"Top element is: %d\\n\", stack[top]);",
"}",
"",
"// Display",
"void display() {",
"    if (isEmpty()) {",
"        printf(\"Stack is empty.\\n\");",
"        return;",
"    }",
"",
"    printf(\"Stack (T->B): \");",
"",
"    for (int i = top; i >= 0; i--) {",
"        printf(\"%d\", stack[i]);",
"        if (i != 0) printf(\" | \");",
"    }",
"    printf(\"\\n\");",
"}",
"",
"// isEmpty Check (menu output style)",
"void checkEmpty() {",
"    if (isEmpty())",
"        printf(\"Result: TRUE (Empty)\\n\");",
"    else",
"        printf(\"Result: FALSE (Not Empty)\\n\");",
"}",
"",
"// isFull Check",
"void checkFull() {",
"    if (isFull())",
"        printf(\"Result: TRUE (Full)\\n\");",
"    else",
"        printf(\"Result: FALSE (Not Full)\\n\");",
"}",
"",
"// Menu",
"void menu() {",
"    printf(\"---------------------------\\n\");",
"    printf(\"Ready for operations.\\n\");",
"    printf(\"1. Push\\n\");",
"    printf(\"2. Pop\\n\");",
"    printf(\"3. Peek\\n\");",
"    printf(\"4. Display\\n\");",
"    printf(\"5. isEmpty\\n\");",
"    printf(\"6. isFull\\n\");",
"    printf(\"7. Exit\\n\");",
"    printf(\"Enter Choice (1-7): \");",
"}",
"",
"// Main",
"int main() {",
"    int choice, value;",
"",
"    // STEP 1: ASK SIZE (JS exact)",
"    printf(\"Enter Size of Stack (e.g., 5): \");",
"    MAX_SIZE = safeInput();",
"",
"    if (MAX_SIZE <= 0 || MAX_SIZE > 100) {",
"        printf(\"Invalid Size! Enter size between 1 and 100\\n\");",
"        return 0;",
"    }",
"",
"    printf(\"Stack capacity set to %d (Max Limit: 100).\\n\", MAX_SIZE);",
"",
"    while (1) {",
"        menu();",
"        choice = safeInput();",
"",
"        switch (choice) {",
"",
"            case 1:",
"                if (isFull()) {",
"                    printf(\"Overflow! Stack is full (Max: %d)\\n\", MAX_SIZE);",
"                } else {",
"                    printf(\"Enter Value to Push:\\n\");",
"                    value = safeInput();",
"                    push(value);",
"                }",
"                break;",
"",
"            case 2:",
"                popElement();",
"                break;",
"",
"            case 3:",
"                peek();",
"                break;",
"",
"            case 4:",
"                display();",
"                break;",
"",
"            case 5:",
"                checkEmpty();",
"                break;",
"",
"            case 6:",
"                checkFull();",
"                break;",
"",
"            case 7:",
"                printf(\"Exiting program.\\n\");",
"                return 0;",
"",
"            default:",
"                printf(\"Invalid choice!\\n\");",
"        }",
"    }",
"",
"    return 0;",
"}"
];
const mainInput = document.getElementById('mainInput');
const terminal = document.getElementById('terminal');
const codeBody = document.getElementById('cCodeBody');
const promptLabel = document.getElementById('promptLabel');
const algoStatus = document.getElementById('algoStatus');
// Initial Setup
promptLabel.innerText = "Enter Size of Stack (e.g., 5):";
log("System Initialized. Please define stack capacity.");

// Load C Code
codeBody.innerHTML = "";
C_STACK_SOURCE.forEach((line, i) => {
    const div = document.createElement("div");
    div.id = `code-L${i}`;
    div.textContent = line;
    codeBody.appendChild(div);
});
const delay = (ms) => new Promise(res => setTimeout(res, ms));
async function highlightCode(text) {
    const lines = document.querySelectorAll('#cCodeBody div');
    const container = document.getElementById('cCodeBody');
    lines.forEach(l => l.classList.remove('line-highlight'));

    for (let line of lines) {
        if (line.textContent.includes(text)) {
            line.classList.add('line-highlight');
            const relTop = line.offsetTop - container.offsetTop;
            container.scrollTo({ top: relTop - 50, behavior: 'smooth' });
            break;
        }
    }
    await delay(600);
}
function log(text, color = "") {
    const d = document.createElement('div');
    d.className = `line ${color}`;
    d.innerHTML = `> ${text}`;
    terminal.appendChild(d);
    terminal.scrollTop = terminal.scrollHeight;
}
function updateStackUI() {
    const container = document.getElementById('stackContainer');
    container.innerHTML = "";
    
    stack.forEach((val, i) => {
        const div = document.createElement('div');
        div.className = 'stack-element';
        if (i === stack.length - 1) div.classList.add('top-node');
        div.innerHTML = `[${i}] : ${val}`;
        container.appendChild(div);
    });

    algoStatus.innerText = `TOP Pointer: ${stack.length - 1} | Capacity: ${MAX_SIZE}`;
}
async function processAction() {
    const val = mainInput.value.trim();
    if (val === "") return;
    mainInput.value = "";

    // STEP 1: (With 1-100 Validation)
    if (currentState === "ASK_SIZE") {
        const size = parseInt(val);
        
        if (isNaN(size) || size <= 0 || size > 100) {
            log("Invalid Size! Enter size between 1 and 100", "red");
            return;
        }
        
        MAX_SIZE = size;
        log(`Stack capacity set to ${MAX_SIZE} (Max Limit: 100).`, "green");
        
        // Panels 
        document.getElementById('leftPanel').classList.add('active');
        document.getElementById('rightPanel').classList.add('active');
        
        await delay(600);
        resetToMenu();
        return;
    }
    // STEP 2: Normal Stack Operations
    if (currentState === "MENU") {
        switch (val) {
            case "1": 
                await highlightCode("void push(int value)");
                if (stack.length >= MAX_SIZE) {
                    await highlightCode("if (isFull())");
                    log(`Overflow! Stack is full (Max: ${MAX_SIZE})`, "red");
                } else {
                    currentState = "PUSH_VAL";
                    promptLabel.innerText = "Enter Value to Push:";
                    log("Waiting for value...");
                }
                break;

            case "2": // Pop
                await highlightCode("void popElement()");
                if (stack.length === 0) {
                    await highlightCode("if (isEmpty())");
                    log("Underflow! Stack is empty.", "red");
                } else {
                    const popped = stack.pop();
                    await highlightCode("stack[top--]");
                    log(`Popped element: ${popped}`, "green");
                    updateStackUI();
                }
                break;

            case "3": // Peek
                await highlightCode("void peek()");
                if (stack.length === 0) {
                    log("Stack is empty (No Top).", "red");
                } else {
                    log(`Top element is: ${stack[stack.length - 1]}`, "green");
                }
                break;

            case "4": // Display
                await highlightCode("void display()");
                log(stack.length ? "Stack (T->B): " + [...stack].reverse().join(" | ") : "Stack is empty.");
                break;

            case "5": // isEmpty
                await highlightCode("void checkEmpty()");
                log(stack.length === 0 ? "Result: TRUE (Empty)" : "Result: FALSE (Not Empty)");
                break;

            case "6": // isFull
                await highlightCode("void checkFull()");
                log(stack.length >= MAX_SIZE ? "Result: TRUE (Full)" : "Result: FALSE (Not Full)");
                break;

            case "7": // Exit
                document.getElementById('exitScreen').classList.remove('hidden');
                break;

            default:
                log("Invalid choice!", "red");
        }
    } 
    else if (currentState === "PUSH_VAL") {
        await highlightCode("stack[++top] = value");
        stack.push(val);
        updateStackUI();
        log(`Pushed ${val} onto stack`, "green");
        resetToMenu();
    }
}
function resetToMenu() {
    currentState = "MENU";
    promptLabel.innerText = "Enter Choice (1-7):";
    log("---------------------------");
    log("Ready for operations.");
}
mainInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') processAction();
});
document.getElementById('sendBtn').onclick = processAction;
updateStackUI();