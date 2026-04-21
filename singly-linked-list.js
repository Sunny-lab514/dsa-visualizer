let isFirstAction = true;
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
"struct Node* head = NULL;",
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
"// Create Node",
"struct Node* createNode(int value) {",
"    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));",
"    if (!newNode) {",
"        printf(\"Memory allocation failed!\\n\");",
"        return NULL;",
"    }",
"    newNode->data = value;",
"    newNode->next = NULL;",
"    return newNode;",
"}",
"",
"// Display",
"void display() {",
"    if (head == NULL) {",
"        printf(\"List is empty\\n\");",
"        return;",
"    }",
"",
"    struct Node* temp = head;",
"    printf(\"List: \");",
"",
"    while (temp != NULL) {",
"        printf(\"%d -> \", temp->data);",
"        temp = temp->next;",
"    }",
"    printf(\"NULL\\n\");",
"}",
"",
"// Insert Beginning",
"void insertBeginning(int value) {",
"    struct Node* newNode = createNode(value);",
"    if (!newNode) return;",
"",
"    newNode->next = head;",
"    head = newNode;",
"",
"    printf(\"Inserted %d at beginning\\n\", value);",
"}",
"",
"// Insert End",
"void insertEnd(int value) {",
"    struct Node* newNode = createNode(value);",
"    if (!newNode) return;",
"",
"    if (head == NULL) {",
"        head = newNode;",
"        printf(\"Inserted %d at end\\n\", value);",
"        return;",
"    }",
"",
"    struct Node* temp = head;",
"    while (temp->next != NULL)",
"        temp = temp->next;",
"",
"    temp->next = newNode;",
"",
"    printf(\"Inserted %d at end\\n\", value);",
"}",
"",
"// Insert Middle",
"void insertMiddle(int pos, int value) {",
"    if (pos < 0) {",
"        printf(\"Invalid position!\\n\");",
"        return;",
"    }",
"",
"    if (pos == 0) {",
"        insertBeginning(value);",
"        return;",
"    }",
"",
"    struct Node* temp = head;",
"    for (int i = 0; i < pos - 1; i++) {",
"        if (temp == NULL) {",
"            printf(\"Invalid position!\\n\");",
"            return;",
"        }",
"        temp = temp->next;",
"    }",
"",
"    if (temp == NULL) {",
"        printf(\"Invalid position!\\n\");",
"        return;",
"    }",
"",
"    struct Node* newNode = createNode(value);",
"    if (!newNode) return;",
"",
"    newNode->next = temp->next;",
"    temp->next = newNode;",
"",
"    printf(\"Inserted %d at position %d\\n\", value, pos);",
"}",
"",
"// Delete Beginning",
"void deleteBeginning() {",
"    if (head == NULL) {",
"        printf(\"Underflow! List is empty.\\n\");",
"        return;",
"    }",
"",
"    struct Node* temp = head;",
"    head = head->next;",
"    free(temp);",
"",
"    printf(\"Deleted from beginning\\n\");",
"}",
"",
"// Delete End",
"void deleteEnd() {",
"    if (head == NULL) {",
"        printf(\"Underflow! List is empty.\\n\");",
"        return;",
"    }",
"",
"    if (head->next == NULL) {",
"        free(head);",
"        head = NULL;",
"        printf(\"Deleted from end\\n\");",
"        return;",
"    }",
"",
"    struct Node* temp = head;",
"    while (temp->next->next != NULL)",
"        temp = temp->next;",
"",
"    free(temp->next);",
"    temp->next = NULL;",
"",
"    printf(\"Deleted from end\\n\");",
"}",
"",
"// Delete Middle",
"void deleteMiddle(int pos) {",
"    if (head == NULL) {",
"        printf(\"Underflow! List is empty.\\n\");",
"        return;",
"    }",
"",
"    if (pos < 0) {",
"        printf(\"Invalid position!\\n\");",
"        return;",
"    }",
"",
"    if (pos == 0) {",
"        deleteBeginning();",
"        return;",
"    }",
"",
"    struct Node* temp = head;",
"    for (int i = 0; i < pos - 1; i++) {",
"        if (temp->next == NULL) {",
"            printf(\"Invalid position!\\n\");",
"            return;",
"        }",
"        temp = temp->next;",
"    }",
"",
"    if (temp->next == NULL) {",
"        printf(\"Invalid position!\\n\");",
"        return;",
"    }",
"",
"    struct Node* del = temp->next;",
"    temp->next = del->next;",
"    free(del);",
"",
"    printf(\"Deleted from position %d\\n\", pos);",
"}",
"",
"// Menu",
"void menu() {",
"    printf(\"---------------------------\\n\");",
"    printf(\"Menu Ready...\\n\");",
"    printf(\"1. Display\\n\");",
"    printf(\"2. Insert at Beginning\\n\");",
"    printf(\"3. Insert at Middle\\n\");",
"    printf(\"4. Insert at End\\n\");",
"    printf(\"5. Delete from Beginning\\n\");",
"    printf(\"6. Delete from Middle\\n\");",
"    printf(\"7. Delete from End\\n\");",
"    printf(\"8. Exit\\n\");",
"    printf(\"Enter Choice (1-8): \");",
"}",
"",
"// Main",
"int main() {",
"    int choice, value, pos;",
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
"                printf(\"Enter value:\\n\");",
"                value = safeInput();",
"                insertBeginning(value);",
"                break;",
"",
"            case 3:",
"                printf(\"Enter position:\\n\");",
"                pos = safeInput();",
"                printf(\"Enter value:\\n\");",
"                value = safeInput();",
"                insertMiddle(pos, value);",
"                break;",
"",
"            case 4:",
"                printf(\"Enter value:\\n\");",
"                value = safeInput();",
"                insertEnd(value);",
"                break;",
"",
"            case 5:",
"                deleteBeginning();",
"                break;",
"",
"            case 6:",
"                printf(\"Enter position:\\n\");",
"                pos = safeInput();",
"                deleteMiddle(pos);",
"                break;",
"",
"            case 7:",
"                deleteEnd();",
"                break;",
"",
"            case 8:",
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
let linkedList = [];
let currentState = "MENU";
let tempPos = null;

const mainInput = document.getElementById('mainInput');
const terminal = document.getElementById('terminal');
const codeBody = document.getElementById('cCodeBody');

// Load C Code
codeBody.innerHTML = "";
C_SOURCE.forEach((line, i) => {
    const div = document.createElement("div");
    div.id = `code-L${i}`;
    div.textContent = line;
    codeBody.appendChild(div);
});

const delay = (ms) => new Promise(res => setTimeout(res, ms));
async function highlightCode(text) {
    const lines = document.querySelectorAll('#cCodeBody div');
    const container = document.getElementById('cCodeBody'); // Container ka reference
    
    lines.forEach(l => l.classList.remove('line-highlight'));

    for (let line of lines) {
        if (line.textContent.includes(text)) {
            line.classList.add('line-highlight');
            
            // MANUAL SCROLL
            const containerRect = container.getBoundingClientRect();
            const lineRect = line.getBoundingClientRect();
            
            // Calculate position relative to container
            const relativeTop = lineRect.top - containerRect.top + container.scrollTop;
            const scrollTarget = relativeTop - (container.clientHeight / 2);

            container.scrollTo({
                top: scrollTarget,
                behavior: 'smooth'
            });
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

    // Smooth scroll to bottom
    terminal.scrollTo({
        top: terminal.scrollHeight,
        behavior: 'smooth'
    });
}
function updateCanvas() {
    const canvas = document.getElementById('canvas');
    canvas.innerHTML = "";

    if (linkedList.length === 0) {
        canvas.innerHTML = `<div class="node" style="border-style:dashed;">NULL</div>`;
        return;
    }

    linkedList.forEach((val, i) => {
        canvas.innerHTML += `
        <div class="node-container">
            <div class="node">${val}</div>
            <div class="arrow">→</div>
        </div>`;
    });

    canvas.innerHTML += `<div class="node" style="border-style:dashed;">NULL</div>`;
}
async function processAction() {
    const val = mainInput.value.trim();
    if (val === "") return;
    mainInput.value = "";

    const promptLabel = document.getElementById('promptLabel'); // Label reference

    // First interaction → panels open
    if (isFirstAction && val !== "") {
        document.getElementById('leftPanel').classList.add('active');
        document.getElementById('rightPanel').classList.add('active');
        isFirstAction = false;
        await delay(600);
    }

    if (currentState === "MENU") {
        switch (val) {
            case "1":
                await highlightCode("void display()");
                log(linkedList.length ? "List: " + linkedList.join(" -> ") + " -> NULL" : "List is empty", "green");
                break;

            case "2":
                await highlightCode("case 2:");
                currentState = "INSERT_BEGIN";
                promptLabel.innerText = "Enter Value to Insert:"; // Text Update
                log("Enter value:");
                break;

            case "3":
                currentState = "INSERT_MID_POS";
                promptLabel.innerText = "Enter Position (0-based index):"; // Text Update
                log("Enter position:");
                break;

            case "4":
                currentState = "INSERT_END";
                promptLabel.innerText = "Enter Value to Insert:"; // Text Update
                log("Enter value:");
                break;

            case "5":
                if (linkedList.length === 0) {
                    log("Underflow! List is empty.", "red");
                } else {
                    await highlightCode("void deleteBeginning()");
                    linkedList.shift();
                    log("Deleted from beginning", "green");
                    updateCanvas();
                }
                break;

            case "6":
                currentState = "DELETE_MID";
                promptLabel.innerText = "Enter Position to Delete:"; // Text Update
                log("Enter position:");
                break;

            case "7":
                if (linkedList.length === 0) {
                    log("Underflow! List is empty.", "red");
                } else {
                    await highlightCode("void deleteEnd()");
                    linkedList.pop();
                    log("Deleted from end", "green");
                    updateCanvas();
                }
                break;

            case "8":
                document.getElementById('exitScreen').classList.remove('hidden');
                break;

            default:
                log("Invalid choice!", "red");
        }
    } 

    // Handling follow-up inputs
    else if (currentState === "INSERT_BEGIN") {
        await highlightCode("newNode->next = head");
        linkedList.unshift(parseInt(val));
        updateCanvas();
        log(`Inserted ${val} at beginning`, "green");
        resetToMenu();
    }

    else if (currentState === "INSERT_END") {
        await highlightCode("temp->next = createNode");
        linkedList.push(parseInt(val));
        updateCanvas();
        log(`Inserted ${val} at end`, "green");
        resetToMenu();
    }

    else if (currentState === "INSERT_MID_POS") {
        tempPos = parseInt(val);
        promptLabel.innerText = "Enter Value to Insert:"; // Text Update for next step
        log("Enter value:");
        currentState = "INSERT_MID_VAL";
    }

    else if (currentState === "INSERT_MID_VAL") {
        if (tempPos >= 0 && tempPos <= linkedList.length) {
            await highlightCode("newNode->next = temp->next");
            linkedList.splice(tempPos, 0, parseInt(val));
            updateCanvas();
            log(`Inserted ${val} at position ${tempPos}`, "green");
        } else {
            await highlightCode("printf(\"Invalid position!\\n\");");
            log("Invalid position!", "red");
        }
        resetToMenu();
    }

    else if (currentState === "DELETE_MID") {
        let pos = parseInt(val);
        if (pos >= 0 && pos < linkedList.length) {
            await highlightCode("temp->next = del->next");
            linkedList.splice(pos, 1);
            updateCanvas();
            log(`Deleted from position ${pos}`, "green");
        } else {
            log("Invalid position!", "red");
        }
        resetToMenu();
    }
}

// Helper function to keep code clean
function resetToMenu() {
    currentState = "MENU";
    document.getElementById('promptLabel').innerText = "Enter Choice (1-8):";
}
mainInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') processAction();
});
document.getElementById('sendBtn').onclick = processAction;
updateCanvas();
// Isse input box par focus rahega par screen jump nahi karegi
mainInput.focus({ preventScroll: true });