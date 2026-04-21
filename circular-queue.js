let isFirstAction = true;
const MAX = 5;
let queue = Array(MAX).fill(null);
let front = -1, rear = -1;
let currentState = "MENU";

const C_SOURCE = [
"#include <stdio.h>",
"#include <stdlib.h>",
"",
"#define MAX 5",
"",
"int queue[MAX];",
"int front = -1, rear = -1;",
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
"    return (front == -1);",
"}",
"",
"// isFull",
"int isFull() {",
"    return ((rear + 1) % MAX == front);",
"}",
"",
"// Enqueue",
"void enqueue(int value) {",
"    if (isFull()) {",
"        printf(\"Overflow! Queue is full.\\n\");",
"        return;",
"    }",
"",
"    if (front == -1) {",
"        front = rear = 0;",
"    } else {",
"        rear = (rear + 1) % MAX;",
"    }",
"",
"    queue[rear] = value;",
"",
"    printf(\"Success: Enqueued %d at index %d\\n\", value, rear);",
"}",
"",
"// Dequeue",
"void dequeue() {",
"    if (isEmpty()) {",
"        printf(\"Underflow! Queue is empty.\\n\");",
"        return;",
"    }",
"",
"    printf(\"Dequeued element: %d\\n\", queue[front]);",
"",
"    if (front == rear) {",
"        front = rear = -1;",
"    } else {",
"        front = (front + 1) % MAX;",
"    }",
"}",
"",
"// Display",
"void display() {",
"    if (isEmpty()) {",
"        printf(\"Queue is empty.\\n\");",
"        return;",
"    }",
"",
"    printf(\"Queue elements: \");",
"",
"    int i = front;",
"    while (1) {",
"        printf(\"%d\", queue[i]);",
"        if (i == rear) break;",
"        printf(\" \");",
"        i = (i + 1) % MAX;",
"    }",
"    printf(\"\\n\");",
"}",
"",
"// Check Empty",
"void checkEmpty() {",
"    if (isEmpty())",
"        printf(\"Result: Queue is EMPTY\\n\");",
"    else",
"        printf(\"Result: Queue is NOT EMPTY\\n\");",
"}",
"",
"// Check Full",
"void checkFull() {",
"    if (isFull())",
"        printf(\"Result: Queue is FULL\\n\");",
"    else",
"        printf(\"Result: Queue is NOT FULL\\n\");",
"}",
"",
"// Initialize",
"void initialize() {",
"    front = rear = -1;",
"    printf(\"Queue re-initialized.\\n\");",
"}",
"",
"// Menu",
"void menu() {",
"    printf(\"---------------------------\\n\");",
"    printf(\"Ready for next operation.\\n\");",
"    printf(\"1. Enqueue\\n\");",
"    printf(\"2. Dequeue\\n\");",
"    printf(\"3. Display\\n\");",
"    printf(\"4. isEmpty\\n\");",
"    printf(\"5. isFull\\n\");",
"    printf(\"6. Initialize Queue\\n\");",
"    printf(\"7. Exit\\n\");",
"    printf(\"Enter Choice (1-7): \");",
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
"                if (isFull()) {",
"                    printf(\"Overflow! Queue is full.\\n\");",
"                } else {",
"                    printf(\"Enter Value to Enqueue:\\n\");",
"                    value = safeInput();",
"                    enqueue(value);",
"                }",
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
"                printf(\"Invalid Choice! Please enter 1-7.\\n\");",
"        }",
"    }",
"",
"    return 0;",
"}"
];

const mainInput = document.getElementById('mainInput');
const terminal = document.getElementById('terminal');
const codeBody = document.getElementById('cCodeBody');
const ring = document.getElementById('queueRing');
const promptLabel = document.getElementById('promptLabel');

// Initialize C Code Panel
C_SOURCE.forEach((line, i) => {
    const div = document.createElement("div");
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
    ring.innerHTML = "";
    const radius = 120;
    
    for (let i = 0; i < MAX; i++) {
        const angle = (i * (360 / MAX)) * (Math.PI / 180);
        const x = 150 + radius * Math.cos(angle);
        const y = 150 + radius * Math.sin(angle);

        const slot = document.createElement('div');
        slot.className = 'queue-slot';
        if (queue[i] !== null) slot.classList.add('active');
        if (i === front) slot.classList.add('front-mark');
        if (i === rear) slot.classList.add('rear-mark');
        
        slot.style.left = `${x}px`;
        slot.style.top = `${y}px`;
        slot.innerHTML = `
            ${queue[i] === null ? i : queue[i]}
            ${i === front ? '<span class="pointer-label" style="color:#238636">Front</span>' : ''}
            ${i === rear ? '<span class="pointer-label" style="color:#f0883e; top:45px">Rear</span>' : ''}
        `;
        ring.appendChild(slot);
    }
    document.getElementById('algoStatus').innerText = `Front: ${front} | Rear: ${rear} | (Max: ${MAX})`;
}

function resetToMenu() {
    currentState = "MENU";
    promptLabel.innerText = "Enter Choice (1-7):";
    log("---------------------------");
    log("Ready for next operation.");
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
            case "1": // Enqueue
                if ((rear + 1) % MAX === front) {
                    await highlightCode("if (isFull())");
                    log("Overflow! Queue is full.", "red");
                } else {
                    currentState = "WAIT_ENQUEUE";
                    promptLabel.innerText = "Enter Value to Enqueue:";
                    log("Waiting for input value...");
                }
                break;
            case "2": // Dequeue
                await highlightCode("void dequeue()");
                if (front === -1) {
                    log("Underflow! Queue is empty.", "red");
                } else {
                    log(`Dequeued element: ${queue[front]}`, "green");
                    queue[front] = null;
                    if (front === rear) front = rear = -1;
                    else front = (front + 1) % MAX;
                    updateUI();
                }
                break;
            case "3": // Display
                await highlightCode("void display()");
                if (front === -1) log("Queue is empty.");
                else {
                    let res = [], i = front;
                    while(true) {
                        res.push(queue[i]);
                        if(i === rear) break;
                        i = (i + 1) % MAX;
                    }
                    log("Queue elements: " + res.join(" "));
                }
                break;
            case "4": // isEmpty
                await highlightCode("void checkEmpty()");
                log(front === -1 ? "Result: Queue is EMPTY" : "Result: Queue is NOT EMPTY");
                break;
            case "5": // isFull
                await highlightCode("void checkFull()");
                log((rear + 1) % MAX === front ? "Result: Queue is FULL" : "Result: Queue is NOT FULL");
                break;
            case "6": // Initialize
                await highlightCode("int queue[MAX];");
                front = rear = -1;
                queue.fill(null);
                updateUI();
                log("Queue re-initialized.", "green");
                break;
            case "7":
                document.getElementById('exitScreen').classList.remove('hidden');
                break;
            default:
                log("Invalid Choice! Please enter 1-7.", "red");
        }
    } else if (currentState === "WAIT_ENQUEUE") {

    // Step 1: Check first insertion
    if (front === -1) {
        await highlightCode("if (front == -1) {");
        await highlightCode("front = rear = 0;");
        front = rear = 0;
    } else {
        // Step 2: Circular increment
        await highlightCode("rear = (rear + 1) % MAX;");
        rear = (rear + 1) % MAX;
    }

    // Step 3: Assign value
    await highlightCode("queue[rear] = value;");
    queue[rear] = parseInt(val);

    updateUI();

    log(`Success: Enqueued ${val} at index ${rear}`, "green");

    resetToMenu();
}
}

mainInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') processAction(); });
document.getElementById('sendBtn').onclick = processAction;
updateUI();
const slots = document.querySelectorAll('.queue-slot');
if (slots[rear]) {
    slots[rear].style.boxShadow = "0 0 15px #58a6ff";
    setTimeout(() => slots[rear].style.boxShadow = "", 500);
}