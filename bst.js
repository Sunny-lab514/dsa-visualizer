let isFirstAction = true;
let root = null;
let currentState = "MENU";

const C_SOURCE = [
"#include <stdio.h>",
"#include <stdlib.h>",
"",
"// Node structure",
"struct Node {",
"    int data;",
"    struct Node *left, *right;",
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
"struct Node* createNode(int value) {",
"    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));",
"    if (newNode == NULL) {",
"        printf(\"Memory allocation failed!\\n\");",
"        return NULL;",
"    }",
"    newNode->data = value;",
"    newNode->left = newNode->right = NULL;",
"    return newNode;",
"}",
"",
"// Insert",
"struct Node* insert(struct Node* root, int value) {",
"    if (root == NULL) {",
"        return createNode(value);",
"    }",
"",
"    if (value < root->data) {",
"        root->left = insert(root->left, value);",
"    }",
"    else if (value > root->data) {",
"        root->right = insert(root->right, value);",
"    }",
"    else {",
"        printf(\"Duplicate value not allowed!\\n\");",
"    }",
"",
"    return root;",
"}",
"",
"// Preorder",
"void preorder(struct Node* root) {",
"    if (root == NULL) return;",
"    printf(\"%d \", root->data);",
"    preorder(root->left);",
"    preorder(root->right);",
"}",
"",
"// Inorder",
"void inorder(struct Node* root) {",
"    if (root == NULL) return;",
"    inorder(root->left);",
"    printf(\"%d \", root->data);",
"    inorder(root->right);",
"}",
"",
"// Postorder",
"void postorder(struct Node* root) {",
"    if (root == NULL) return;",
"    postorder(root->left);",
"    postorder(root->right);",
"    printf(\"%d \", root->data);",
"}",
"",
"// Free memory",
"void freeTree(struct Node* root) {",
"    if (root == NULL) return;",
"    freeTree(root->left);",
"    freeTree(root->right);",
"    free(root);",
"}",
"",
"// Main",
"int main() {",
"    struct Node* root = NULL;",
"    int choice, value;",
"",
"    while (1) {",
"        printf(\"\\n===== BST MENU =====\\n\");",
"        printf(\"1. Insert Node\\n\");",
"        printf(\"2. Preorder Traversal\\n\");",
"        printf(\"3. Inorder Traversal\\n\");",
"        printf(\"4. Postorder Traversal\\n\");",
"        printf(\"5. Exit\\n\");",
"        printf(\"Enter choice: \");",
"",
"        choice = safeInput();",
"",
"        switch (choice) {",
"",
"            case 1:",
"                printf(\"Enter value: \");",
"                value = safeInput();",
"                root = insert(root, value);",
"                printf(\"Node %d inserted successfully.\\n\", value);",
"                break;",
"",
"            case 2:",
"                if (root == NULL) {",
"                    printf(\"No nodes are existing, enter nodes first!\\n\");",
"                } else {",
"                    printf(\"Preorder: \");",
"                    preorder(root);",
"                    printf(\"\\n\");",
"                }",
"                break;",
"",
"            case 3:",
"                if (root == NULL) {",
"                    printf(\"No nodes are existing, enter nodes first!\\n\");",
"                } else {",
"                    printf(\"Inorder: \");",
"                    inorder(root);",
"                    printf(\"\\n\");",
"                }",
"                break;",
"",
"            case 4:",
"                if (root == NULL) {",
"                    printf(\"No nodes are existing, enter nodes first!\\n\");",
"                } else {",
"                    printf(\"Postorder: \");",
"                    postorder(root);",
"                    printf(\"\\n\");",
"                }",
"                break;",
"",
"            case 5:",
"                printf(\"Exiting program...\\n\");",
"                freeTree(root);",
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

class BSTNode {
    constructor(val) {
        this.val = val;
        this.left = null;
        this.right = null;
        this.x = 0;
        this.y = 0;
    }
}

const mainInput = document.getElementById('mainInput');
const terminal = document.getElementById('terminal');
const codeBody = document.getElementById('cCodeBody');
const canvas = document.getElementById('canvas');
const promptLabel = document.getElementById('promptLabel');

const delay = (ms) => new Promise(res => setTimeout(res, ms));

// Highlight C Code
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
    await delay(600);
}

function log(text, color = "") {
    const d = document.createElement('div');
    d.className = `line ${color}`;
    d.innerHTML = `> ${text}`;
    terminal.appendChild(d);
    terminal.scrollTop = terminal.scrollHeight;
}

// Tree logic
function insertNode(node, val) {
    if (!node) return new BSTNode(val);
    if (val < node.val) node.left = insertNode(node.left, val);
    else if (val > node.val) node.right = insertNode(node.right, val);
    return node;
}
function getDepth(node) {
    if (!node) return 0;
    return 1 + Math.max(getDepth(node.left), getDepth(node.right));
}
// Visual Rendering Logic
function updateCanvas() {
    canvas.innerHTML = "";
    if (!root) return;
    
    const canvasWidth = canvas.offsetWidth;
    const treeDepth = getDepth(root);
    const initialOffset = Math.pow(2, treeDepth) * 20;
    renderNodeRecursive(root, canvasWidth / 2, 50, initialOffset);
}

function renderNodeRecursive(node, x, y, xOffset) {
    if (!node) return;

    node.x = x;
    node.y = y;

    // Draw lines to children
    if (node.left) {
        drawConnector(x, y, x - xOffset, y + 80);
        renderNodeRecursive(node.left, x - xOffset, y + 80, xOffset / 2);
    }
    if (node.right) {
        drawConnector(x, y, x + xOffset, y + 80);
        renderNodeRecursive(node.right, x + xOffset, y + 80, xOffset / 2);
    }

    // Draw Node Circle
    const div = document.createElement('div');
    div.className = 'bst-node';
    div.id = `node-${node.val}`;
    div.style.left = `${x - 22}px`;
    div.style.top = `${y}px`;
    div.innerText = node.val;
    canvas.appendChild(div);
}

function drawConnector(x1, y1, x2, y2) {
    const angle = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
    const dist = Math.sqrt((x1 - x2) ** 2 + (y1 - y2) ** 2);
    const line = document.createElement('div');
    line.className = 'connector';
    line.style.width = `${dist}px`;
    line.style.left = `${x1}px`;
    line.style.top = `${y1 + 22}px`;
    line.style.transform = `rotate(${angle}deg)`;
    canvas.appendChild(line);
}

// Traversal Animation
async function animateTraversal(type) {
    const sequence = [];
    const traverse = (n) => {
        if (!n) return;
        if (type === 'PRE') sequence.push(n.val);
        traverse(n.left);
        if (type === 'IN') sequence.push(n.val);
        traverse(n.right);
        if (type === 'POST') sequence.push(n.val);
    };
    traverse(root);

    log(`${type}order Sequence: ${sequence.join(' → ')}`, "green");
    
    for (let val of sequence) {
        const el = document.getElementById(`node-${val}`);
        el.classList.add('node-highlight');
        await delay(800);
        el.classList.remove('node-highlight');
    }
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
        updateCanvas();
    }
    if (currentState === "MENU") {
        switch (val) {
            case "1":
                currentState = "INSERT_VAL";
                promptLabel.innerText = "Enter value to insert:";
                log("Waiting for node value...");
                break;

            case "2":
            case "3":
            case "4":
                
                if (!root) {
                    log("No nodes are existing, enter nodes first!", "red");
                    document.getElementById('algoStatus').innerText = "Warning: Tree is empty!";
                } else {
                    if (val === "2") {
                        await highlightCode("void preorder");
                        await animateTraversal('PRE');
                    } else if (val === "3") {
                        await highlightCode("void inorder");
                        await animateTraversal('IN');
                    } else {
                        await highlightCode("void postorder");
                        await animateTraversal('POST');
                    }
                }
                break;

            case "5":
                document.getElementById('exitScreen').classList.remove('hidden');
                break;

            default:
                log("Invalid choice!", "red");
        }
    }
    else if (currentState === "INSERT_VAL") {
        const num = parseInt(val);
        if (isNaN(num)) {
            log("Invalid Number!", "red");
        } else {
            await highlightCode("struct Node* insert(struct Node* root, int value)");
            root = insertNode(root, num);
            log(`Value ${num} inserted into BST.`, "green");
            document.getElementById('algoStatus').innerText = `Node ${num} added successfully.`;
            updateCanvas();
        }
        currentState = "MENU";
        promptLabel.innerText = "Enter Choice (1-5):";
    }
}

// Initialize Source Code Panel
C_SOURCE.forEach(line => {
    const div = document.createElement("div");
    div.textContent = line;
    codeBody.appendChild(div);
});

mainInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') processAction(); });
document.getElementById('sendBtn').onclick = processAction;
window.addEventListener('resize', updateCanvas);