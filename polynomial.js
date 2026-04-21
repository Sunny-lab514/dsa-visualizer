let isFirstAction = true;
const C_SOURCE = [
"#include <stdio.h>",
"#include <stdlib.h>",
"",
"// Node structure",
"struct Node {",
"    int coeff;",
"    int exp;",
"    struct Node* next;",
"};",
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
"struct Node* createNode(int c, int e) {",
"    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));",
"    if (newNode == NULL) {",
"        printf(\"Memory allocation failed!\\n\");",
"        return NULL;",
"    }",
"    newNode->coeff = c;",
"    newNode->exp = e;",
"    newNode->next = NULL;",
"    return newNode;",
"}",
"",
"// Insert WITHOUT merging",
"struct Node* insertRaw(struct Node* head, int c, int e) {",
"    struct Node* newNode = createNode(c, e);",
"    if (newNode == NULL) return head;",
"",
"    if (head == NULL || head->exp < e) {",
"        newNode->next = head;",
"        return newNode;",
"    }",
"",
"    struct Node* temp = head;",
"",
"    while (temp->next != NULL && temp->next->exp >= e) {",
"        temp = temp->next;",
"    }",
"",
"    newNode->next = temp->next;",
"    temp->next = newNode;",
"",
"    return head;",
"}",
"",
"// Create Polynomial",
"struct Node* createPolynomial(int polyNum) {",
"    int n;",
"    printf(\"\\nInitializing Polynomial %d\\n\", polyNum);",
"    printf(\"Enter number of terms: \");",
"    n = safeInput();",
"",
"    if (n <= 0) {",
"        printf(\"Invalid number of terms!\\n\");",
"        return NULL;",
"    }",
"",
"    struct Node* head = NULL;",
"",
"    for (int i = 0; i < n; i++) {",
"        int c, e;",
"",
"        printf(\"\\nTerm %d:\\n\", i + 1);",
"",
"        printf(\"Enter coefficient: \");",
"        c = safeInput();",
"",
"        printf(\"Enter exponent: \");",
"        e = safeInput();",
"",
"        if (e < 0) {",
"            printf(\"Exponent must be non-negative!\\n\");",
"            i--;",
"            continue;",
"        }",
"",
"        head = insertRaw(head, c, e);",
"    }",
"",
"    printf(\"Polynomial %d created successfully.\\n\", polyNum);",
"    return head;",
"}",
"",
"// Display",
"void display(struct Node* head) {",
"    if (head == NULL) {",
"        printf(\"Polynomial is empty.\\n\");",
"        return;",
"    }",
"",
"    struct Node* temp = head;",
"",
"    while (temp != NULL) {",
"        printf(\"%dx^%d\", temp->coeff, temp->exp);",
"        if (temp->next != NULL)",
"            printf(\" + \");",
"        temp = temp->next;",
"    }",
"    printf(\"\\n\");",
"}",
"",
"// Addition using map",
"struct Node* addPolynomials(struct Node* p1, struct Node* p2) {",
"    int map[1000] = {0};",
"",
"    struct Node* temp;",
"",
"    temp = p1;",
"    while (temp != NULL) {",
"        map[temp->exp] += temp->coeff;",
"        temp = temp->next;",
"    }",
"",
"    temp = p2;",
"    while (temp != NULL) {",
"        map[temp->exp] += temp->coeff;",
"        temp = temp->next;",
"    }",
"",
"    struct Node* result = NULL;",
"",
"    for (int i = 999; i >= 0; i--) {",
"        if (map[i] != 0) {",
"            result = insertRaw(result, map[i], i);",
"        }",
"    }",
"",
"    return result;",
"}",
"",
"// Free memory",
"void freeList(struct Node* head) {",
"    struct Node* temp;",
"    while (head != NULL) {",
"        temp = head;",
"        head = head->next;",
"        free(temp);",
"    }",
"}",
"",
"// Main",
"int main() {",
"    struct Node *poly1 = NULL, *poly2 = NULL, *result = NULL;",
"    int choice;",
"",
"    while (1) {",
"        printf(\"\\n===== POLYNOMIAL MENU =====\\n\");",
"        printf(\"1. Create Polynomial 1\\n\");",
"        printf(\"2. Create Polynomial 2\\n\");",
"        printf(\"3. Display Polynomial 1\\n\");",
"        printf(\"4. Display Polynomial 2\\n\");",
"        printf(\"5. Add Polynomials\\n\");",
"        printf(\"6. Display Result\\n\");",
"        printf(\"7. Exit\\n\");",
"        printf(\"Enter choice: \");",
"",
"        choice = safeInput();",
"",
"        switch (choice) {",
"",
"            case 1:",
"                freeList(poly1);",
"                poly1 = createPolynomial(1);",
"                break;",
"",
"            case 2:",
"                freeList(poly2);",
"                poly2 = createPolynomial(2);",
"                break;",
"",
"            case 3:",
"                printf(\"Polynomial 1: \");",
"                display(poly1);",
"                break;",
"",
"            case 4:",
"                printf(\"Polynomial 2: \");",
"                display(poly2);",
"                break;",
"",
"            case 5:",
"                if (poly1 == NULL || poly2 == NULL) {",
"                    printf(\"Error: Create both polynomials first!\\n\");",
"                } else {",
"                    freeList(result);",
"                    result = addPolynomials(poly1, poly2);",
"                    printf(\"Polynomials added successfully.\\n\");",
"                }",
"                break;",
"",
"            case 6:",
"                printf(\"Result: \");",
"                display(result);",
"                break;",
"",
"            case 7:",
"                printf(\"Exiting program...\\n\");",
"                freeList(poly1);",
"                freeList(poly2);",
"                freeList(result);",
"                exit(0);",
"",
"            default:",
"                printf(\"Invalid choice!\\n\");",
"        }",
"    }",
"",
"    return 0;",
"}"
];

let poly1 = []; 
let poly2 = [];
let polyResult = [];
let currentState = "MENU";
let termsToInput = 0;
let activeTarget = null; // To track which poly is being filled
let tempCoeff = null;

const mainInput = document.getElementById('mainInput');
const terminal = document.getElementById('terminal');
const codeBody = document.getElementById('cCodeBody');

// Load C Code into Panel
codeBody.innerHTML = "";
C_SOURCE.forEach((line, i) => {
    const div = document.createElement("div");
    div.textContent = line;
    codeBody.appendChild(div);
});

const delay = (ms) => new Promise(res => setTimeout(res, ms));

async function highlightCode(textSnippet) {
    const lines = document.querySelectorAll('#cCodeBody div');
    lines.forEach(l => l.classList.remove('line-highlight'));
    for (let line of lines) {
        if (line.textContent.includes(textSnippet)) {
            line.classList.add('line-highlight');
            line.scrollIntoView({ behavior: 'smooth', block: 'center' });
            break;
        }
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

function updateCanvas() {
    const canvas = document.getElementById('canvas');
    canvas.innerHTML = "";

    const renderPoly = (list, label, colorVar) => {
        const row = document.createElement('div');
        row.className = "poly-row";
        row.innerHTML = `<div style="color:white; margin-right:10px; min-width:80px;">${label}:</div>`;
        
        if (!list || list.length === 0) {
            row.innerHTML += `<div class="node" style="border-style:dashed; opacity:0.5;">NULL</div>`;
        } else {
            list.forEach((term, i) => {
                row.innerHTML += `
                    <div class="node-container">
                        <div class="node" style="border-color: var(${colorVar})">
                            ${term.c}x<span class="exp">^${term.e}</span>
                        </div>
                        ${i < list.length - 1 ? '<div class="arrow">+</div>' : '<div class="arrow">→ NULL</div>'}
                    </div>`;
            });
        }
        canvas.appendChild(row);
    };

    renderPoly(poly1, "Poly 1", "--poly1-color");
    renderPoly(poly2, "Poly 2", "--poly2-color");
    renderPoly(polyResult, "Result", "--result-color");
}
// Function to format polynomial as a string (Like C display function)
function getPolyString(list) {
    if (!list || list.length === 0) return "Empty";
    return list.map(t => `${t.c}x^${t.e}`).join(" + ");
}

// Function to highlight the specific row in visualization
function highlightRow(rowId) {
    const rows = document.querySelectorAll('.poly-row');
    rows.forEach(r => r.style.boxShadow = "none"); // Reset others
    const target = rows[rowId];
    if (target) {
        target.style.transition = "all 0.5s";
        target.style.boxShadow = "0 0 15px #f0883e";
        setTimeout(() => target.style.boxShadow = "none", 2000);
    }
}
// --- Updated processAction for Robust Input Handling ---
async function processAction() {
    let val = mainInput.value.trim();
    if (val === "") return;
    mainInput.value = "";

    // Parse once to avoid multiple parseInt calls
    let numVal = parseInt(val);

    if (isFirstAction) {
        document.getElementById('leftPanel').classList.add('active');
        document.getElementById('rightPanel').classList.add('active');
        isFirstAction = false;
        await delay(600);
    }

    if (currentState === "MENU") {
        switch (val) {
            case "1":
            case "2":
                activeTarget = (val === "1") ? 1 : 2;
                // Reset target poly before starting fresh
                if(activeTarget === 1) poly1 = []; else poly2 = [];
                currentState = "GET_N";
                log(`Initializing Poly ${activeTarget}. Enter number of terms:`);
                document.getElementById('promptLabel').innerText = "Number of terms:";
                break;

            case "3":
                await highlightCode("void display");
                if(poly1.length > 0) {
                    log(`Poly 1: ${getPolyString(poly1)}`, "green");
                    highlightRow(0);
                } else { log("Polynomial 1 is empty.", "red"); }
                break;

            case "4":
                await highlightCode("void display");
                if(poly2.length > 0) {
                    log(`Poly 2: ${getPolyString(poly2)}`, "green");
                    highlightRow(1);
                } else { log("Polynomial 2 is empty.", "red"); }
                break;

            case "5":
                if (poly1.length === 0 || poly2.length === 0) {
                    log("Error: Create both Polynomial 1 & 2 first!", "red");
                } else {
                    await highlightCode("struct Node* addPolynomials");
                    performAddition();
                    log("Polynomials added successfully. Use choice 6 to see result.", "green");
                }
                break;

            case "6":
                await highlightCode("display(result, 0);");
                if(polyResult.length > 0) {
                    log(`Result: ${getPolyString(polyResult)}`, "green");
                    highlightRow(2);
                } else { log("No result available. Perform addition first.", "red"); }
                break;

            case "7":
                document.getElementById('exitScreen').classList.remove('hidden');
                break;

            default:
                log("Invalid choice!", "red");
        }
    } 
    else if (currentState === "GET_N") {
        if (isNaN(numVal) || numVal <= 0) {
            log("Invalid number! Enter a positive integer.", "red");
        } else {
            termsToInput = numVal;
            currentState = "GET_COEFF";
            await highlightCode("struct Node* createPolynomial(int polyNum)");
            log(`Term 1: Enter coefficient:`);
            document.getElementById('promptLabel').innerText = "Coefficient:";
        }
    }
    else if (currentState === "GET_COEFF") {
        if (isNaN(numVal)) {
            log("Invalid coefficient!", "red");
        } else {
            tempCoeff = numVal;
            currentState = "GET_EXP";
            log(`Term: Enter exponent:`);
            document.getElementById('promptLabel').innerText = "Exponent:";
        }
    }
    else if (currentState === "GET_EXP") {
        if (isNaN(numVal) || numVal < 0) {
            log("Exponent must be non-negative!", "red");
        } else {
            let exp = numVal;
            let targetList = (activeTarget === 1) ? poly1 : poly2;
            
            // --- FIXED LOGIC: NO MERGING ---

            targetList.push({c: tempCoeff, e: exp});
            
            targetList.sort((a, b) => b.e - a.e);
            
            updateCanvas();
            termsToInput--;

            if (termsToInput > 0) {
                currentState = "GET_COEFF";
                log(`Term ${ (targetList.length + 1) }: Enter coefficient:`);
                document.getElementById('promptLabel').innerText = "Coefficient:";
            } else {
                log(`Polynomial ${activeTarget} created with ${targetList.length} unique nodes.`, "green");
                resetToMenu();
            }
        }
    }
}
function performAddition() {
    let combined = {};
    // Merge Poly 1
    poly1.forEach(t => { combined[t.e] = (combined[t.e] || 0) + t.c; });
    // Merge Poly 2
    poly2.forEach(t => { combined[t.e] = (combined[t.e] || 0) + t.c; });

    // Convert back to sorted array and filter zero coefficients
    polyResult = Object.keys(combined)
        .map(e => ({ c: combined[e], e: parseInt(e) }))
        .filter(t => t.c !== 0)
        .sort((a, b) => b.e - a.e);
    
    updateCanvas();
}
function resetToMenu() {
    currentState = "MENU";
    document.getElementById('promptLabel').innerText = "Enter Choice (1-7):";
    updateCanvas();
}
mainInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') processAction(); });
document.getElementById('sendBtn').onclick = processAction;
updateCanvas();
mainInput.focus();