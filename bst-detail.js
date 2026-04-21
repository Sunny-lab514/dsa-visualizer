let root = null;
let isFirstAction = true;
let currentState = "MENU";

const C_SOURCE = [
"#include <stdio.h>",
"#include <stdlib.h>",
"",
"// ===== Node Structure =====",
"struct Node {",
"    int data;",
"    struct Node *left, *right;",
"};",
"",
"struct Node* root = NULL;",
"",
"// ===== Safe Input =====",
"int safeInput() {",
"    int x;",
"    while (scanf(\"%d\", &x) != 1) {",
"        printf(\"Please enter a valid number: \");",
"        while (getchar() != '\\n');",
"    }",
"    return x;",
"}",
"",
"// ===== Insert =====",
"struct Node* insert(struct Node* node, int val) {",
"    if (!node) {",
"        struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));",
"        newNode->data = val;",
"        newNode->left = newNode->right = NULL;",
"        return newNode;",
"    }",
"",
"    if (val < node->data)",
"        node->left = insert(node->left, val);",
"    else if (val > node->data)",
"        node->right = insert(node->right, val);",
"    else",
"        printf(\"Duplicate value ignored!\\n\");",
"",
"    return node;",
"}",
"",
"// ===== Search (Path Print) =====",
"int search(struct Node* node, int key) {",
"",
"    if (!node) return 0;",
"",
"    printf(\"%d \", node->data);",
"",
"    if (node->data == key) return 1;",
"",
"    if (key < node->data)",
"        return search(node->left, key);",
"    else",
"        return search(node->right, key);",
"}",
"",
"// ===== Delete =====",
"struct Node* deleteNode(struct Node* node, int key) {",
"",
"    if (!node) return NULL;",
"",
"    if (key < node->data)",
"        node->left = deleteNode(node->left, key);",
"",
"    else if (key > node->data)",
"        node->right = deleteNode(node->right, key);",
"",
"    else {",
"        if (!node->left) return node->right;",
"        if (!node->right) return node->left;",
"",
"        struct Node* temp = node->right;",
"        while (temp->left) temp = temp->left;",
"",
"        node->data = temp->data;",
"        node->right = deleteNode(node->right, temp->data);",
"    }",
"",
"    return node;",
"}",
"",
"// ===== Inorder =====",
"void inorder(struct Node* node) {",
"    if (!node) return;",
"    inorder(node->left);",
"    printf(\"%d \", node->data);",
"    inorder(node->right);",
"}",
"",
"// ===== MAIN =====",
"int main() {",
"",
"    int choice, value;",
"",
"    printf(\"Binary Search Tree Environment Initialized...\\n\");",
"    printf(\"Ready for Tree operations.\\n\");",
"",
"    while (1) {",
"",
"        printf(\"\\nBST MENU\\n\");",
"        printf(\"1. Insert\\n\");",
"        printf(\"2. Search\\n\");",
"        printf(\"3. Delete\\n\");",
"        printf(\"4. Inorder Display\\n\");",
"        printf(\"5. Exit\\n\");",
"",
"        printf(\"Enter Choice (1-5): \");",
"        choice = safeInput();",
"",
"        if (choice == 1) {",
"",
"            printf(\"Enter value to Insert: \");",
"            value = safeInput();",
"",
"            root = insert(root, value);",
"",
"            printf(\"Inserted: %d\\n\", value);",
"        }",
"",
"        else if (choice == 2) {",
"",
"            if (!root) {",
"                printf(\"Tree is empty now!\\n\");",
"            } else {",
"                printf(\"Enter value to Search: \");",
"                value = safeInput();",
"",
"                printf(\"Path: \");",
"                int found = search(root, value);",
"",
"                if (found)",
"                    printf(\"\\nElement Found: %d\\n\", value);",
"                else",
"                    printf(\"\\nElement Not Exist in Tree: %d\\n\", value);",
"            }",
"        }",
"",
"        else if (choice == 3) {",
"",
"            if (!root) {",
"                printf(\"Tree is empty now!\\n\");",
"            } else {",
"                printf(\"Enter value to Delete: \");",
"                value = safeInput();",
"",
"                int found = search(root, value);",
"",
"                if (found) {",
"                    root = deleteNode(root, value);",
"                    printf(\"\\nDeleted element: %d\\n\", value);",
"                } else {",
"                    printf(\"\\nError: Element not exists in tree!\\n\");",
"                }",
"            }",
"        }",
"",
"        else if (choice == 4) {",
"",
"            if (!root) {",
"                printf(\"Tree is empty now!\\n\");",
"            } else {",
"                printf(\"Inorder: \");",
"                inorder(root);",
"                printf(\"\\n\");",
"            }",
"        }",
"",
"        else if (choice == 5) {",
"            printf(\"Execution Terminated\\n\");",
"            printf(\"Freeing tree nodes and cleaning memory...\\n\");",
"            exit(0);",
"        }",
"",
"        else {",
"            printf(\"Invalid choice!\\n\");",
"        }",
"    }",
"",
"    return 0;",
"}"
];

const mainInput = document.getElementById('mainInput');
const terminal = document.getElementById('terminal');
const codeBody = document.getElementById('cCodeBody');
const canvas = document.getElementById('canvas');
const promptLabel = document.getElementById('promptLabel');

// --- Helper Functions ---
function log(text, color = "") {
    const d = document.createElement('div');
    d.className = `line ${color}`;
    d.innerHTML = `> ${text}`;
    terminal.appendChild(d);
    terminal.scrollTop = terminal.scrollHeight;
}
async function highlightCode(text) {
    const lines = document.querySelectorAll('#cCodeBody div');

    // remove old highlight
    lines.forEach(l => l.classList.remove('line-highlight'));

    for (let line of lines) {
        if (line.textContent.includes(text)) {
            line.classList.add('line-highlight');

            //  auto scroll to center
            line.scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            });

            break;
        }
    }

    await delay(600);
}
function delay(ms) {
    return new Promise(res => setTimeout(res, ms));
}
async function animatePath(path, highlightColor = "#f0883e") {
    for (let val of path) {
        const nodes = document.querySelectorAll(".node");

        nodes.forEach(n => {
            if (parseInt(n.innerText) === val) {
                n.style.background = highlightColor;
            }
        });

        await delay(700);

        nodes.forEach(n => {
            if (parseInt(n.innerText) === val) {
                n.style.background = "#161b22";
            }
        });
    }
}
function getTraversal(node, type, arr = []) {
    if (!node) return arr;

    if (type === "PRE") arr.push(node.data);

    getTraversal(node.left, type, arr);

    if (type === "IN") arr.push(node.data);

    getTraversal(node.right, type, arr);

    if (type === "POST") arr.push(node.data);

    return arr;
}

async function animateTraversal(type) {
    const sequence = getTraversal(root, type);

    log(`${type}order: ${sequence.join(" → ")}`, "green");

    for (let val of sequence) {
        const nodes = document.querySelectorAll(".node");

        nodes.forEach(n => {
            if (parseInt(n.innerText) === val) {
                n.style.background = "#f0883e";
                n.style.transform = "scale(1.2)";
            }
        });

        await delay(700);

        nodes.forEach(n => {
            if (parseInt(n.innerText) === val) {
                n.style.background = "#161b22";
                n.style.transform = "scale(1)";
            }
        });
    }
}
// --- Tree Logic ---
function insert(node, val) {
    if (!node) return { data: val, left: null, right: null };
    if (val < node.data) node.left = insert(node.left, val);
    else if (val > node.data) node.right = insert(node.right, val);
    else log("Duplicate value ignored!", "red");
    return node;
}
function search(node, key, path = []) {
    if (!node) return { found: false, path };

    path.push(node.data);

    if (node.data === key) return { found: true, path };

    if (key < node.data)
        return search(node.left, key, path);
    else
        return search(node.right, key, path);
}
function highlightNode(val) {
    const nodes = document.querySelectorAll(".node");
    nodes.forEach(n => {
        if (parseInt(n.innerText) === val) {
            n.style.background = "#f0883e";
            setTimeout(() => n.style.background = "#161b22", 1000);
        }
    });
}
function deleteNode(node, key) {
    if (!node) return null;
    if (key < node.data) node.left = deleteNode(node.left, key);
    else if (key > node.data) node.right = deleteNode(node.right, key);
    else {
        if (!node.left) return node.right;
        if (!node.right) return node.left;
        let temp = node.right;
        while(temp.left) temp = temp.left;
        node.data = temp.data;
        node.right = deleteNode(node.right, temp.data);
    }
    return node;
}

// FIXED: Added inorder traversal logic
function inorder(node, arr = []) {
    if (!node) return arr;
    inorder(node.left, arr);
    arr.push(node.data);
    inorder(node.right, arr);
    return arr;
}

// --- Visualization ---
function renderTree(root) {
    canvas.innerHTML = "";
    if (!root) { canvas.innerHTML = `<div style="color:white; padding:20px;">Tree is Empty (NULL)</div>`; return; }
    drawNode(root, canvas.offsetWidth / 2, 20, canvas.offsetWidth / 4);
}

function drawNode(node, x, y, gap) {
    if (!node) return;

    if (gap < 30) gap = 30;   //  minimum spacing

    if (node.left) drawLine(x, y, x - gap, y + 70);
    if (node.right) drawLine(x, y, x + gap, y + 70);

    drawNode(node.left, x - gap, y + 70, gap / 1.7);
    drawNode(node.right, x + gap, y + 70, gap / 1.7);

    const div = document.createElement("div");
    div.className = "node";
    div.style.left = `${x - 22}px`;
    div.style.top = `${y}px`;
    div.innerText = node.data;

    canvas.appendChild(div);
}

function drawLine(x1, y1, x2, y2) {
    const line = document.createElement("div");
    line.className = "connector";

    const length = Math.sqrt((x2 - x1)**2 + (y2 - y1)**2);
    const angle = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;

    line.style.width = `${length}px`;
    line.style.left = `${x1 + 22}px`;   // node center X
    line.style.top = `${y1 + 22}px`;    // node center Y
    line.style.transform = `rotate(${angle}deg)`;
    line.style.transformOrigin = "left center";   //  IMPORTANT

    canvas.appendChild(line);
}

// --- Main Action Handler ---
async function processAction() {
    const val = mainInput.value.trim();
    if (val === "" && currentState === "MENU") return;

    if (isFirstAction) {
        document.getElementById('leftPanel').classList.add('active');
        document.getElementById('rightPanel').classList.add('active');
        isFirstAction = false;
        renderTree(root);
    }

    if (currentState === "MENU") {
        if (val === "1") { 
    currentState = "INSERT"; 
    promptLabel.innerText = "Enter value to Insert:"; 
    log("Enter value to insert:");
}
else if (val === "2") { 
    currentState = "SEARCH"; 
    promptLabel.innerText = "Enter value to Search:"; 
    log("Enter value to search:");
}
else if (val === "3") { 
    currentState = "DELETE"; 
    promptLabel.innerText = "Enter value to Delete:"; 
    log("Enter value to delete:");
}
    else if (val === "4") {
    if (!root) {
        log("Tree is empty now!", "red");
    } else {
        await highlightCode("void inorder(struct Node* node");
        await animateTraversal("IN");   //  animation
    }
}
        else if (val === "5") { document.getElementById('exitScreen').classList.remove('hidden'); }
        else { log("Invalid choice!", "red"); }
        mainInput.value = "";
    } else {
        const num = parseInt(val);
        if (isNaN(num)) { log("Please enter a valid number", "red"); }
        else {
            if (currentState === "INSERT") {
                await highlightCode("insert(struct Node* node"); 
    const result = search(root, num);   // path find for animation
    await animatePath(result.path);     //  path animation

    root = insert(root, num);
    renderTree(root);

    log(`Inserted: ${num}`, "green");
}
            else if (currentState === "SEARCH") {
    await highlightCode("int search(struct Node* node"); 
    const result = search(root, num);

    await animatePath(result.path);   //  animation

    if (result.found) {
        log(`Element Found: ${num}`, "green");
    } else {
        log(`Element Not Exist in Tree: ${num}`, "red");
    }
}
            else if (currentState === "DELETE") {
    await highlightCode("deleteNode(struct Node* node");
    const result = search(root, num);

    await animatePath(result.path, "#ff7b72");   //  red path

    if (result.found) {
        root = deleteNode(root, num);
        renderTree(root);
        log(`Deleted element: ${num}`, "green");
    } else {
        log("Error: Element not exists in tree!", "red");
    }
}
            renderTree(root);
        }
        currentState = "MENU";
        promptLabel.innerText = "Enter Choice (1-5):";
        mainInput.value = "";
    }
}

// Initialization
document.getElementById('sendBtn').onclick = processAction;
mainInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') processAction(); });
C_SOURCE.forEach(l => { let d = document.createElement("div"); d.textContent = l; codeBody.appendChild(d); });
window.addEventListener('resize', () => {
    renderTree(root);
});