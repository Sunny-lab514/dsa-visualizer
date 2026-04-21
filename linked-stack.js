let isFirstAction = true;
let stack = []; // Array used to simulate the linked list behavior
let currentState = "MENU";

const C_CODE = [
"#include <stdio.h>",
"#include <stdlib.h>",
"",
"// Node structure",
"struct Node {",
"    int data;",
"    struct Node* next;",
"};",
"",
"struct Node* top = NULL;",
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
"    return (top == NULL);",
"}",
"",
"// Push",
"void push(int value) {",
"    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));",
"    if (newNode == NULL) {",
"        printf(\"Overflow! Memory not available.\\n\");",
"        return;",
"    }",
"",
"    newNode->data = value;",
"    newNode->next = top;",
"    top = newNode;",
"",
"    printf(\"Pushed %d onto stack.\\n\", value);",
"}",
"",
"// Pop",
"void popElement() {",
"    if (isEmpty()) {",
"        printf(\"Underflow! Stack is empty.\\n\");",
"        return;",
"    }",
"",
"    struct Node* temp = top;",
"    int popped = temp->data;",
"    top = top->next;",
"    free(temp);",
"",
"    printf(\"Popped element: %d\\n\", popped);",
"}",
"",
"// Peek",
"void peek() {",
"    if (isEmpty()) {",
"        printf(\"Stack is empty.\\n\");",
"        return;",
"    }",
"",
"    printf(\"Top element: %d\\n\", top->data);",
"}",
"",
"// Display",
"void display() {",
"    if (isEmpty()) {",
"        printf(\"Stack is empty.\\n\");",
"        return;",
"    }",
"",
"    struct Node* temp = top;",
"    printf(\"Stack (Top to Bottom): \");",
"",
"    while (temp != NULL) {",
"        printf(\"%d\", temp->data);",
"        if (temp->next != NULL) printf(\" -> \");",
"        temp = temp->next;",
"    }",
"    printf(\"\\n\");",
"}",
"",
"// Initialize",
"void initialize() {",
"    top = NULL;",
"    printf(\"Stack re-initialized to NULL.\\n\");",
"}",
"",
"// isEmpty check (menu style)",
"void checkEmpty() {",
"    if (isEmpty())",
"        printf(\"Result: Stack is EMPTY\\n\");",
"    else",
"        printf(\"Result: Stack is NOT EMPTY\\n\");",
"}",
"",
"// isFull (JS me always available)",
"void checkFull() {",
"    printf(\"Result: Stack is NOT FULL (Dynamic memory available)\\n\");",
"}",
"",
"// Menu",
"void menu() {",
"    printf(\"---------------------------\\n\");",
"    printf(\"Enter Choice (1-8):\\n\");",
"    printf(\"1. Push\\n\");",
"    printf(\"2. Pop\\n\");",
"    printf(\"3. Peek\\n\");",
"    printf(\"4. Display\\n\");",
"    printf(\"5. isEmpty\\n\");",
"    printf(\"6. isFull\\n\");",
"    printf(\"7. Initialize Stack\\n\");",
"    printf(\"8. Exit\\n\");",
"}",
"",
"// Main",
"int main() {",
"    int choice, value;",
"",
"    while (1) {",
"        menu();",
"        choice = safeInput();",
"",
"        switch (choice) {",
"",
"            case 1:",
"                printf(\"Enter value to push onto stack:\\n\");",
"                value = safeInput();",
"                push(value);",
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
"                initialize();",
"                break;",
"",
"            case 8:",
"                printf(\"Exiting program.\\n\");",
"                return 0;",
"",
"            default:",
"                printf(\"Invalid Choice!\\n\");",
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

// Initialize C Code Panel
C_CODE.forEach((line, i) => {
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
            container.scrollTo({ top: line.offsetTop - 100, behavior: 'smooth' });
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

function updateUI() {
    const canvas = document.getElementById('canvas');
    const algoStatus = document.getElementById('algoStatus');
    canvas.innerHTML = "";

    if (stack.length === 0) {
        canvas.innerHTML = `<div class="node" style="border-style:dashed; color:#8b949e;">NULL</div>`;
        algoStatus.innerText = "TOP -> NULL";
        return;
    }

    // Stack is LIFO: Last element in array is the 'TOP'
    const reversedStack = [...stack].reverse();
    
    reversedStack.forEach((val, i) => {
        const isTop = (i === 0);
        canvas.innerHTML += `
            <div class="node-container">
                <div class="node ${isTop ? 'top-node' : ''}">${val}</div>
                <div class="arrow-down">↓</div>
            </div>`;
    });

    canvas.innerHTML += `<div class="node" style="border-style:dashed; color:#8b949e;">NULL</div>`;
    algoStatus.innerText = `TOP Pointer: ${stack[stack.length - 1]}`;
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

    if (currentState === "MENU") {
        switch (val) {
            case "1": // Push
                currentState = "WAIT_PUSH";
                await highlightCode("newNode->data = value");
                promptLabel.innerText = "Enter Value to Push:";
                log("Enter value to push onto stack:");
                break;

            case "2": // Pop
    await highlightCode("void popElement()");
    
    if (stack.length === 0) {
        log("Underflow! Stack is empty.", "red");
    } else {
        const canvas = document.getElementById('canvas');
        const topNode = canvas.querySelector('.node-container');

        if (topNode) {
            topNode.classList.add("pop-anim");

            setTimeout(() => {
                const popped = stack.pop();
                updateUI();
                log(`Popped element: ${popped}`, "green");
            }, 300);
        }
    }
    break;

            case "3": // Peek
                await highlightCode("void peek()");
                if (stack.length === 0) {
                    log("Stack is empty.", "red");
                } else {
                    log(`Top element: ${stack[stack.length-1]}`, "green");
                }
                break;

            case "4": // Display
                await highlightCode("void display()");
                if (stack.length === 0) {
                    log("Stack is empty.");
                } else {
                    log("Stack (Top to Bottom): " + [...stack].reverse().join(" -> "));
                }
                break;

            case "5": // isEmpty
                await highlightCode("void checkEmpty()");
                log(stack.length === 0 ? "Result: Stack is EMPTY" : "Result: Stack is NOT EMPTY");
                break;

            case "6": // isFull
                await highlightCode("void checkFull()");
                log("Result: Stack is NOT FULL (until heap memory is exhausted)");
                break;

            case "7": // Initialize
                await highlightCode("struct Node* top = NULL");
                stack = [];
                updateUI();
                log("Stack re-initialized to NULL.", "green");
                break;

            case "8": // Exit
                document.getElementById('exitScreen').classList.remove('hidden');
                break;

            default:
                log("Invalid Choice!", "red");
                await highlightCode("void menu()");
        }
    } 
    else if (currentState === "WAIT_PUSH") {
        stack.push(parseInt(val));
        await highlightCode("top = newNode");
        updateUI();
        setTimeout(() => {
    const firstNode = document.querySelector('.node');
    if (firstNode) {
        firstNode.style.boxShadow = "0 0 20px #58a6ff";
        setTimeout(() => firstNode.style.boxShadow = "", 500);
    }
}, 100);
        log(`Pushed ${val} onto stack.`, "green");
        resetToMenu();
    }
}
function resetToMenu() {
    currentState = "MENU";
    promptLabel.innerText = "Enter Choice (1-8):";
}
mainInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') processAction(); });
document.getElementById('sendBtn').onclick = processAction;
updateUI();