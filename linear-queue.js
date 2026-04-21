let isFirstAction = true;
let queue = []; // Internal array to simulate Linked List
let currentState = "MENU";

const C_SOURCE = [
"#include <stdio.h>",
"#include <stdlib.h>",
"",
"// Node structure",
"struct Node {",
"    int data;",
"    struct Node* next;",
"};",
"",
"struct Node *front = NULL, *rear = NULL;",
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
"    return (front == NULL);",
"}",
"",
"// Enqueue",
"void enqueue(int value) {",
"    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));",
"",
"    if (newNode == NULL) {",
"        printf(\"Overflow! Memory not available.\\n\");",
"        return;",
"    }",
"",
"    newNode->data = value;",
"    newNode->next = NULL;",
"",
"    if (front == NULL) {",
"        front = rear = newNode;",
"    } else {",
"        rear->next = newNode;",
"        rear = newNode;",
"    }",
"",
"    printf(\"Success: Enqueued %d\\n\", value);",
"}",
"",
"// Dequeue",
"void dequeue() {",
"    if (isEmpty()) {",
"        printf(\"Underflow! Queue is empty.\\n\");",
"        return;",
"    }",
"",
"    struct Node* temp = front;",
"    int val = temp->data;",
"",
"    front = front->next;",
"    if (front == NULL)",
"        rear = NULL;",
"",
"    free(temp);",
"",
"    printf(\"Dequeued: %d\\n\", val);",
"}",
"",
"// Display",
"void display() {",
"    if (isEmpty()) {",
"        printf(\"Queue is empty.\\n\");",
"        return;",
"    }",
"",
"    struct Node* temp = front;",
"",
"    printf(\"Queue: \");",
"    while (temp != NULL) {",
"        printf(\"%d\", temp->data);",
"        if (temp->next != NULL) printf(\" -> \");",
"        temp = temp->next;",
"    }",
"    printf(\" -> NULL\\n\");",
"}",
"",
"// isEmpty check (menu style)",
"void checkEmpty() {",
"    if (isEmpty())",
"        printf(\"Result: Queue is EMPTY\\n\");",
"    else",
"        printf(\"Result: Queue is NOT EMPTY\\n\");",
"}",
"",
"// isFull (dynamic)",
"void checkFull() {",
"    printf(\"Result: Queue is NOT FULL (Memory available)\\n\");",
"}",
"",
"// Initialize",
"void initialize() {",
"    front = rear = NULL;",
"    printf(\"Queue Initialized.\\n\");",
"}",
"",
"// Menu",
"void menu() {",
"    printf(\"---------------------------\\n\");",
"    printf(\"Enter Choice (1-7):\\n\");",
"    printf(\"1. Enqueue\\n\");",
"    printf(\"2. Dequeue\\n\");",
"    printf(\"3. Display\\n\");",
"    printf(\"4. isEmpty\\n\");",
"    printf(\"5. isFull\\n\");",
"    printf(\"6. Initialize Queue\\n\");",
"    printf(\"7. Exit\\n\");",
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
"                printf(\"Action: Enqueue - Provide a value.\\n\");",
"                printf(\"Enter Value to Enqueue:\\n\");",
"                value = safeInput();",
"                enqueue(value);",
"                break;",
"",
"            case 2:",
"                dequeue();",
"                break;",
"",
"            case 3:",
"                display();",
"                break;",
"",
"            case 4:",
"                checkEmpty();",
"                break;",
"",
"            case 5:",
"                checkFull();",
"                break;",
"",
"            case 6:",
"                initialize();",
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
const canvas = document.getElementById('canvas');

// Load C Code
C_SOURCE.forEach((line, i) => {
    const div = document.createElement("div");
    div.textContent = line;
    codeBody.appendChild(div);
});

const delay = (ms) => new Promise(res => setTimeout(res, ms));

async function highlightCode(text) {
    const lines = document.querySelectorAll('#cCodeBody div');
    lines.forEach(l => l.classList.remove('line-highlight'));
    for (let line of lines) {
        if (line.textContent.includes(text)) {
            line.classList.add('line-highlight');
            document.getElementById('cCodeBody').scrollTo({
                top: line.offsetTop - 100,
                behavior: 'smooth'
            });
            break;
        }
    }
    await delay(700);
}

function log(msg, color = "") {
    const d = document.createElement('div');
    d.className = `line ${color}`;
    d.innerHTML = `> ${msg}`;
    terminal.appendChild(d);
    terminal.scrollTop = terminal.scrollHeight;
}

function updateUI() {
    canvas.innerHTML = "";
    if (queue.length === 0) {
        canvas.innerHTML = '<div class="null-node">Queue is Empty (Front & Rear -> NULL)</div>';
        document.getElementById('algoStatus').innerText = "Front: NULL | Rear: NULL";
        return;
    }

    queue.forEach((val, i) => {
        const nodeBox = document.createElement('div');
        nodeBox.className = 'node-box';
        
        const isFront = (i === 0);
        const isRear = (i === queue.length - 1);

        nodeBox.innerHTML = `
    <div class="node" id="node-${i}">
        ${isFront ? '<span class="pointer-label f-label">Front</span>' : ''}
        ${val}
        ${isRear ? '<span class="pointer-label r-label">Rear</span>' : ''}
    </div>
    ${i !== queue.length - 1 ? '<div class="link-arrow"></div>' : ''}
`;
        canvas.appendChild(nodeBox);
    });
    
    canvas.innerHTML += '<div class="null-node">NULL</div>';
    document.getElementById('algoStatus').innerText = `Front: ${queue[0]} | Rear: ${queue[queue.length-1]}`;
}

async function processAction() {
    const val = mainInput.value.trim();
    if (val === "" && currentState === "MENU") return;
    mainInput.value = "";

    if (isFirstAction) {
    document.getElementById('leftPanel').classList.add('active');
    document.getElementById('rightPanel').classList.add('active');
    isFirstAction = false;
    await delay(800); 
}

    if (currentState === "MENU") {
        switch (val) {
            case "1": // Enqueue
                currentState = "WAIT_ENQUEUE";
                promptLabel.innerText = "Enter Value to Enqueue:";
                log("Action: Enqueue - Provide a value.");
                break;

            case "2": // Dequeue
                await highlightCode("void dequeue()");
                if (queue.length === 0) {
                    log("Underflow! Queue is empty.", "red");
                } else {
                    const firstNode = document.querySelector('.node-box');
                    firstNode.classList.add('dequeue-anim');
                    await delay(400);
                    const popped = queue.shift();
                    log(`Dequeued: ${popped}`, "green");
                    updateUI();
                }
                break;

            case "3": // Display
                await highlightCode("void display()");
                if (queue.length === 0) log("Queue is empty.");
                else log("Queue: " + queue.join(" -> ") + " -> NULL");
                break;

            case "4": // isEmpty
                await highlightCode("return (front == NULL)");
                log(queue.length === 0 ? "Result: Queue is EMPTY" : "Result: Queue is NOT EMPTY");
                break;

            case "5": // isFull
                await highlightCode("void checkFull()");
                log("Result: Queue is NOT FULL (Memory available)");
                break;

            case "6": // Initialize
                await highlightCode("front = rear = NULL");
                queue = [];
                updateUI();
                log("Queue Initialized.", "green");
                break;

            case "7": // Exit
                document.getElementById('exitScreen').classList.remove('hidden');
                break;

            default:
                log("Invalid choice!", "red");
        }
    } else if (currentState === "WAIT_ENQUEUE") {
        const num = parseInt(val);
        if (isNaN(num)) {
            log("Invalid input. Enter a number.", "red");
        } else {
            await highlightCode("struct Node* newNode");
            queue.push(num);
            updateUI();
            log(`Success: Enqueued ${num}`, "green");
        }
        resetToMenu();
    }
}

function resetToMenu() {
    currentState = "MENU";
    promptLabel.innerText = "Enter Choice (1-7):";
}

mainInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') processAction(); });
document.getElementById('sendBtn').onclick = processAction;
updateUI();