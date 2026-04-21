let isFirstAction = true;
let linkedList = [];
let currentState = "MENU";
let tempPos = null;

const C_SOURCE = [
"#include <stdio.h>",
"#include <stdlib.h>",
"",
"// Node structure",
"struct Node {",
"    int data;",
"    struct Node* prev;",
"    struct Node* next;",
"};",
"",
"struct Node* head = NULL;",
"",
"// Safe input",
"int safeInput() {",
"    int x;",
"    while (scanf(\"%d\", &x) != 1) {",
"        printf(\"Invalid input! Enter a number: \");",
"        while (getchar() != '\\n');",
"    }",
"    return x;",
"}",
"",
"// Create node",
"struct Node* createNode(int value) {",
"    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));",
"    if (newNode == NULL) {",
"        printf(\"Memory allocation failed!\\n\");",
"        return NULL;",
"    }",
"    newNode->data = value;",
"    newNode->prev = NULL;",
"    newNode->next = NULL;",
"    return newNode;",
"}",
"",
"// ================= DISPLAY =================",
"void display() {",
"    if (head == NULL) {",
"        printf(\"List is empty.\\n\");",
"        return;",
"    }",
"",
"    struct Node* temp = head;",
"    printf(\"List: \");",
"",
"    while (temp != NULL) {",
"        printf(\"%d <-> \", temp->data);",
"        temp = temp->next;",
"    }",
"    printf(\"NULL\\n\");",
"}",
"",
"// ================= INSERT BEGIN =================",
"void insertBeginning(int value) {",
"    struct Node* newNode = createNode(value);",
"    if (newNode == NULL) return;",
"",
"    if (head != NULL) {",
"        head->prev = newNode;",
"        newNode->next = head;",
"    }",
"",
"    head = newNode;",
"    printf(\"Inserted %d at start\\n\", value);",
"}",
"",
"// ================= INSERT END =================",
"void insertEnd(int value) {",
"    struct Node* newNode = createNode(value);",
"    if (newNode == NULL) return;",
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
"    newNode->prev = temp;",
"",
"    printf(\"Inserted %d at end\\n\", value);",
"}",
"",
"// ================= INSERT MIDDLE =================",
"void insertMiddle(int pos, int value) {",
"",
"    if (pos < 0) {",
"        printf(\"Invalid Position\\n\");",
"        return;",
"    }",
"",
"    if (pos == 0) {",
"        insertBeginning(value);",
"        return;",
"    }",
"",
"    struct Node* temp = head;",
"",
"    for (int i = 0; i < pos - 1; i++) {",
"        if (temp == NULL) {",
"            printf(\"Invalid Position\\n\");",
"            return;",
"        }",
"        temp = temp->next;",
"    }",
"",
"    if (temp == NULL) {",
"        printf(\"Invalid Position\\n\");",
"        return;",
"    }",
"",
"    struct Node* newNode = createNode(value);",
"    if (newNode == NULL) return;",
"",
"    newNode->next = temp->next;",
"    newNode->prev = temp;",
"",
"    if (temp->next != NULL)",
"        temp->next->prev = newNode;",
"",
"    temp->next = newNode;",
"",
"    printf(\"Inserted %d at position %d\\n\", value, pos);",
"}",
"",
"// ================= DELETE BEGIN =================",
"void deleteBeginning() {",
"    if (head == NULL) {",
"        printf(\"Underflow!\\n\");",
"        return;",
"    }",
"",
"    struct Node* temp = head;",
"    head = head->next;",
"",
"    if (head != NULL)",
"        head->prev = NULL;",
"",
"    free(temp);",
"    printf(\"Deleted from beginning\\n\");",
"}",
"",
"// ================= DELETE END =================",
"void deleteEnd() {",
"    if (head == NULL) {",
"        printf(\"Underflow!\\n\");",
"        return;",
"    }",
"",
"    struct Node* temp = head;",
"",
"    if (temp->next == NULL) {",
"        free(temp);",
"        head = NULL;",
"        printf(\"Deleted from end\\n\");",
"        return;",
"    }",
"",
"    while (temp->next != NULL)",
"        temp = temp->next;",
"",
"    temp->prev->next = NULL;",
"    free(temp);",
"",
"    printf(\"Deleted from end\\n\");",
"}",
"",
"// ================= DELETE MIDDLE =================",
"void deleteMiddle(int pos) {",
"",
"    if (head == NULL) {",
"        printf(\"Underflow!\\n\");",
"        return;",
"    }",
"",
"    if (pos < 0) {",
"        printf(\"Invalid Position\\n\");",
"        return;",
"    }",
"",
"    if (pos == 0) {",
"        deleteBeginning();",
"        return;",
"    }",
"",
"    struct Node* temp = head;",
"",
"    for (int i = 0; i < pos; i++) {",
"        if (temp == NULL) {",
"            printf(\"Invalid Position\\n\");",
"            return;",
"        }",
"        temp = temp->next;",
"    }",
"",
"    if (temp == NULL) {",
"        printf(\"Invalid Position\\n\");",
"        return;",
"    }",
"",
"    if (temp->next != NULL)",
"        temp->next->prev = temp->prev;",
"",
"    if (temp->prev != NULL)",
"        temp->prev->next = temp->next;",
"",
"    free(temp);",
"",
"    printf(\"Deleted index %d\\n\", pos);",
"}",
"",
"// ================= MAIN =================",
"int main() {",
"    int choice, value, pos;",
"",
"    while (1) {",
"        printf(\"\\n---------------------------\\n\");",
"        printf(\"Enter Choice (1-8):\\n\");",
"        printf(\"1. Display\\n\");",
"        printf(\"2. Insert at Beginning\\n\");",
"        printf(\"3. Insert at Middle\\n\");",
"        printf(\"4. Insert at End\\n\");",
"        printf(\"5. Delete from Beginning\\n\");",
"        printf(\"6. Delete from Middle\\n\");",
"        printf(\"7. Delete from End\\n\");",
"        printf(\"8. Exit\\n\");",
"",
"        choice = safeInput();",
"",
"        switch (choice) {",
"",
"            case 1:",
"                display();",
"                break;",
"",
"            case 2:",
"                printf(\"Enter Value for Beginning:\\n\");",
"                value = safeInput();",
"                insertBeginning(value);",
"                break;",
"",
"            case 3:",
"                printf(\"Enter Position:\\n\");",
"                pos = safeInput();",
"                printf(\"Enter Value:\\n\");",
"                value = safeInput();",
"                insertMiddle(pos, value);",
"                break;",
"",
"            case 4:",
"                printf(\"Enter Value for End:\\n\");",
"                value = safeInput();",
"                insertEnd(value);",
"                break;",
"",
"            case 5:",
"                deleteBeginning();",
"                break;",
"",
"            case 6:",
"                printf(\"Enter Position:\\n\");",
"                pos = safeInput();",
"                deleteMiddle(pos);",
"                break;",
"",
"            case 7:",
"                deleteEnd();",
"                break;",
"",
"            case 8:",
"                printf(\"Exiting...\\n\");",
"                exit(0);",
"",
"            default:",
"                printf(\"Invalid Choice\\n\");",
"        }",
"    }",
"}"
];
const mainInput = document.getElementById('mainInput');
const terminal = document.getElementById('terminal');
const codeBody = document.getElementById('cCodeBody');
const canvas = document.getElementById('canvas');
const promptLabel = document.getElementById('promptLabel');

// Initialize C Code Editor
function loadCode() {
    codeBody.innerHTML = "";
    C_SOURCE.forEach((line, i) => {
        const div = document.createElement("div");
        div.textContent = line;
        codeBody.appendChild(div);
    });
}

const delay = (ms) => new Promise(res => setTimeout(res, ms));

async function highlightCode(text) {
    const lines = document.querySelectorAll('#cCodeBody div');
    lines.forEach(l => l.classList.remove('line-highlight'));
    for (let line of lines) {
        if (line.textContent.includes(text)) {
            line.classList.add('line-highlight');
            line.scrollIntoView({ behavior: 'smooth', block: 'center' });
            break;
        }
    }
    await delay(700);
}

function log(text, color = "") {
    const d = document.createElement('div');
    d.className = `line ${color}`;
    d.innerHTML = `> ${text}`;
    terminal.appendChild(d);
    terminal.scrollTop = terminal.scrollHeight;
}
function updateCanvas() {
    canvas.innerHTML = "";

    if (linkedList.length === 0) {
        canvas.innerHTML = `<div class="node" style="border-style:dashed; opacity:0.5;">NULL</div>`;
        return;
    }

    // LEFT NULL
    canvas.innerHTML += `<div class="node" style="border-style:dashed; width:50px;">NULL</div>`;

    linkedList.forEach((val, i) => {

        // Node
        canvas.innerHTML += `
            <div class="node-container">
                <div class="node">${val}</div>
            </div>
        `;

        // Arrow ONLY between nodes
        if (i < linkedList.length - 1) {
            canvas.innerHTML += `
                <div style="display:flex; flex-direction:column; align-items:center;">
                    <div class="arrow">→</div>
                    <div class="arrow" style="transform: rotate(180deg);">→</div>
                </div>
            `;
        }
    });

    // RIGHT NULL
    canvas.innerHTML += `<div class="node" style="border-style:dashed; width:50px;">NULL</div>`;
}
async function processAction() {
    const val = mainInput.value.trim();
    if (val === "") return;
    mainInput.value = "";

    if (isFirstAction) {
        document.getElementById('leftPanel').classList.add('active');
        document.getElementById('rightPanel').classList.add('active');
        isFirstAction = false;
        await delay(800);
    }

    if (currentState === "MENU") {
        switch (val) {
            case "1":
               if (linkedList.length === 0) {
                   await highlightCode("printf(\"List is empty.\\n\");");
                   log("List is empty.");
               } else {
                   await highlightCode("printf(\"List: \");");
                   log("List: " + linkedList.join(" ⇄ "));
               }
               updateCanvas();
                break;
            case "2":
                currentState = "INSERT_BEGIN";
                promptLabel.innerText = "Enter Value for Beginning:";
                log("Enter value to insert at start:");
                break;
            case "3":
                await highlightCode("void insertMiddle(int pos, int value)");
                currentState = "INSERT_MID_POS";
                promptLabel.innerText = `Enter Position (0 to ${linkedList.length}):`;
                log(`Valid positions: 0 to ${linkedList.length}`);
                break;
            case "4":
                currentState = "INSERT_END";
                promptLabel.innerText = "Enter Value for End:";
                log("Enter value to insert at end:");
                break;
            case "5":
                if (linkedList.length === 0) { log("Underflow!", "red"); }
                else {
                    await highlightCode("void deleteBeginning");
                    linkedList.shift();
                    log("Deleted from beginning", "green");
                    updateCanvas();
                }
                break;
            case "6":
    currentState = "DELETE_MID";
    await highlightCode("void deleteMiddle");
    promptLabel.innerText = `Enter Position (0 to ${linkedList.length - 1}):`;
    log(`Valid positions: 0 to ${linkedList.length - 1}`);
    break;
            case "7":
                if (linkedList.length === 0) { log("Underflow!", "red"); }
                else {
                    await highlightCode("void deleteEnd");
                    linkedList.pop();
                    log("Deleted from end", "green");
                    updateCanvas();
                }
                break;
            case "8":
                document.getElementById('exitScreen').classList.remove('hidden');
                break;
            default:
                log("Invalid Choice", "red");
        }
    } 
    else if (currentState === "INSERT_BEGIN") {
        await highlightCode("void insertBeginning");
        linkedList.unshift(parseInt(val));
        log(`Inserted ${val} at start`, "green");
        resetToMenu();
    }
    else if (currentState === "INSERT_END") {
        await highlightCode("void insertEnd");
        linkedList.push(parseInt(val));
        log(`Inserted ${val} at end`, "green");
        resetToMenu();
    }
    else if (currentState === "INSERT_MID_POS") {
        tempPos = parseInt(val);
        currentState = "INSERT_MID_VAL";
        promptLabel.innerText = "Enter Value:";
    }
    else if (currentState === "INSERT_MID_VAL") {
        if (tempPos < 0 || tempPos > linkedList.length) {
   log("Invalid Position", "red");
} else {
   linkedList.splice(tempPos, 0, parseInt(val));
   log(`Inserted ${val} at position ${tempPos}`, "green");
}
resetToMenu();
    }
    else if (currentState === "DELETE_MID") {
        let pos = parseInt(val);
        if (pos >= 0 && pos < linkedList.length) {
            linkedList.splice(pos, 1);
            log(`Deleted index ${pos}`, "green");
            updateCanvas();
        } else { log("Invalid Position", "red"); }
        resetToMenu();
    }
}

function resetToMenu() {
    currentState = "MENU";
    promptLabel.innerText = "Enter Choice (1-8):";
    updateCanvas();
}

mainInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') processAction(); });
document.getElementById('sendBtn').onclick = processAction;

window.onload = () => {
    loadCode();
    updateCanvas();
    mainInput.focus();
};