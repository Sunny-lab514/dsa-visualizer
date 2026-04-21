const C_SOURCE = [
"#include <stdio.h>",
"#include <stdlib.h>",
"#include <string.h>",
"",
"#define MAX 20",
"",
"int graph[MAX][MAX];",
"int n = 0;",
"",
"// ---------- SAFE INPUT ----------",
"int safeInput() {",
"    int x;",
"    while (scanf(\"%d\", &x) != 1) {",
"        printf(\"Invalid input! Enter number: \");",
"        while (getchar() != '\\n');",
"    }",
"    return x;",
"}",
"",
"// ---------- DISPLAY MATRIX ----------",
"void display() {",
"    if (n == 0) {",
"        printf(\"Graph empty!\\n\");",
"        return;",
"    }",
"",
"    printf(\"Matrix:\\n\");",
"    for (int i = 0; i < n; i++) {",
"        for (int j = 0; j < n; j++) {",
"            printf(\"%d \", graph[i][j]);",
"        }",
"        printf(\"\\n\");",
"    }",
"}",
"",
"// ---------- Traversal ----------",
"// ---------- BFS ----------",
"void bfs(int start) {",
"    int visited[MAX] = {0};",
"    int queue[MAX];",
"    int front = 0, rear = 0;",
"",
"    int order[MAX], k = 0;",
"",
"    queue[rear++] = start;",
"    visited[start] = 1;",
"",
"    while (front < rear) {",
"        int u = queue[front++];",
"        order[k++] = u;",
"",
"        for (int v = 0; v < n; v++) {",
"            if (graph[u][v] == 1 && !visited[v]) {",
"                visited[v] = 1;",
"                queue[rear++] = v;",
"            }",
"        }",
"    }",
"",
"    printf(\"Order: \");",
"    for (int i = 0; i < k; i++) {",
"        printf(\"%d\", order[i]);",
"        if (i != k - 1) printf(\" -> \");",
"    }",
"    printf(\"\\n\");",
"}",
"",
"// ---------- DFS ----------",
"void dfsUtil(int u, int visited[], int order[], int *k) {",
"    visited[u] = 1;",
"    order[(*k)++] = u;",
"",
"    for (int v = 0; v < n; v++) {",
"        if (graph[u][v] == 1 && !visited[v]) {",
"            dfsUtil(v, visited, order, k);",
"        }",
"    }",
"}",
"",
"void dfs(int start) {",
"    int visited[MAX] = {0};",
"    int order[MAX], k = 0;",
"",
"    dfsUtil(start, visited, order, &k);",
"",
"    printf(\"Order: \");",
"    for (int i = 0; i < k; i++) {",
"        printf(\"%d\", order[i]);",
"        if (i != k - 1) printf(\" -> \");",
"    }",
"    printf(\"\\n\");",
"}",
"",
"// ---------- CREATE GRAPH ----------",
"void createGraph() {",
"    printf(\"Enter vertices count: \");",
"    n = safeInput();",
"",
"    if (n <= 0 || n > MAX) {",
"        printf(\"Invalid size!\\n\");",
"        n = 0;",
"        return;",
"    }",
"",
"    printf(\"Enter adjacency matrix (0/1 only):\\n\");",
"",
"    for (int i = 0; i < n; i++) {",
"        printf(\"Enter row %d: \", i);",
"",
"        for (int j = 0; j < n; j++) {",
"            int val = safeInput();",
"",
"            if (val != 0 && val != 1) {",
"                printf(\"Error: Only 0 and 1 allowed!\\n\");",
"                j--;",
"                continue;",
"            }",
"",
"            graph[i][j] = val;",
"        }",
"    }",
"",
"    printf(\"Graph Created!\\n\");",
"}",
"",
"// ---------- MAIN ----------",
"int main() {",
"    int choice, start;",
"",
"    while (1) {",
"        printf(\"\\n----MENU----\\n\");",
"        printf(\"1. Create Graph\\n\");",
"        printf(\"2. Display\\n\");",
"        printf(\"3. BFS\\n\");",
"        printf(\"4. DFS\\n\");",
"        printf(\"5. Exit\\n\");",
"",
"        printf(\"Enter Choice (1-5): \");",
"        choice = safeInput();",
"",
"        switch (choice) {",
"",
"            case 1:",
"                createGraph();",
"                break;",
"",
"            case 2:",
"                display();",
"                break;",
"",
"            case 3:",
"                if (n == 0) {",
"                    printf(\"Create graph first!\\n\");",
"                } else {",
"                    printf(\"Enter start node (0-%d): \", n - 1);",
"                    start = safeInput();",
"",
"                    if (start >= 0 && start < n)",
"                        bfs(start);",
"                    else",
"                        printf(\"Invalid node!\\n\");",
"                }",
"                break;",
"",
"            case 4:",
"                if (n == 0) {",
"                    printf(\"Create graph first!\\n\");",
"                } else {",
"                    printf(\"Enter start node (0-%d): \", n - 1);",
"                    start = safeInput();",
"",
"                    if (start >= 0 && start < n)",
"                        dfs(start);",
"                    else",
"                        printf(\"Invalid node!\\n\");",
"                }",
"                break;",
"",
"            case 5:",
"                printf(\"Exiting...\\n\");",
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
// Initialize C Code Editor
function loadCode() {
    const codeBody = document.getElementById('cCodeBody');
    if (!codeBody) return;
    codeBody.innerHTML = "";
    C_SOURCE.forEach((line) => {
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
document.addEventListener("DOMContentLoaded", function () {
    loadCode();
    let graph = [], n = 0, isFirstAction = true, currentState = "MENU";
function log(text, color = "") {
        const terminal = document.getElementById('terminal');
        const d = document.createElement('div');
        d.className = `line ${color}`;
        d.innerHTML = `> ${text}`;
        terminal.appendChild(d);
        terminal.scrollTop = terminal.scrollHeight;
    }
    function resetNodes() {
        document.querySelectorAll('.node').forEach(node => node.classList.remove('active'));
    }
function updateCanvas() {
        const canvas = document.getElementById('canvas');
        canvas.innerHTML = "";
        for (let i = 0; i < n; i++) {
            const div = document.createElement('div');
            div.className = `node`;
            div.id = `node-${i}`;
            div.style.position = 'absolute';
            const angle = (i / n) * 2 * Math.PI;
            div.style.left = `${150 + 100 * Math.cos(angle)}px`;
            div.style.top = `${150 + 100 * Math.sin(angle)}px`;
            div.textContent = i;
            canvas.appendChild(div);
        }
        drawEdges();
    }
function drawEdges() {
        const svg = document.getElementById('edgeCanvas');
        if(!svg) return;
        svg.innerHTML = "";
        for (let i = 0; i < n; i++) {
            for (let j = i + 1; j < n; j++) {
                if (graph[i][j] === 1) {
                    const n1 = document.getElementById(`node-${i}`);
                    const n2 = document.getElementById(`node-${j}`);
                    const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
                    line.setAttribute("x1", parseInt(n1.style.left) + 30);
                    line.setAttribute("y1", parseInt(n1.style.top) + 20);
                    line.setAttribute("x2", parseInt(n2.style.left) + 30);
                    line.setAttribute("y2", parseInt(n2.style.top) + 20);
                    line.setAttribute("stroke", "#58a6ff");
                    line.setAttribute("stroke-width", "2");
                    svg.appendChild(line);
                }
            }
        }
    }
async function handleAction() {
        const inputField = document.getElementById('mainInput');
        const val = inputField.value.trim();
        if (val === "") return;

        // Panel Activation
        if (isFirstAction) {
            document.getElementById('leftPanel').classList.add('active');
            document.getElementById('rightPanel').classList.add('active');
            isFirstAction = false;
        }

        if (currentState === "MENU") {
            if (val === "1") { currentState = "CREATE_N"; document.getElementById('promptLabel').innerText = "Enter vertices count:"; await highlightCode("void createGraph"); }
            else if (val === "2") { 
                if(n === 0) log("Graph empty!", "red");
                else { log("Matrix:"); graph.forEach(row => log(row.join(" "))); await highlightCode("void display"); }
            }
            else if (val === "3" || val === "4") {
                if (n === 0) log("Create graph first!", "red");
                else { currentState = (val === "3" ? "BFS_START" : "DFS_START"); document.getElementById('promptLabel').innerText = "Enter start node (0-" + (n-1) + "):"; await highlightCode("// ---------- Traversal ----------"); }
            }
            else if (val== "5")
            {
                document.getElementById('exitScreen').classList.remove('hidden');
            }
            else log("Invalid choice!", "red");
        }
        else if (currentState === "CREATE_N") {
            n = parseInt(val);
            graph = Array.from({length: n}, () => Array(n).fill(0));
            currentState = "CREATE_ROW_0";
            document.getElementById('promptLabel').innerText = "Enter row 0 (e.g. 0 1 0 1 1 ):";
        }
        else if (currentState.startsWith("CREATE_ROW")) {
            let r = parseInt(currentState.split("_")[2]);
            let rowData = val.trim().split(/\s+/).map(Number);
    
            // VALIDATION: Sirf 0 ya 1 allowed hain
            let isValid = rowData.every(val => val === 0 || val === 1);
    
            if(rowData.length !== n) { 
            log("Error: Need exactly " + n + " values!", "red"); 
            return; 
            }
            if(!isValid) {
            log("Error: Only 0 and 1 allowed in Adjacency Matrix!", "red");
            return;
            }
            graph[r] = rowData;
            if (r < n - 1) { 
                currentState = `CREATE_ROW_${r + 1}`; 
                document.getElementById('promptLabel').innerText = `Enter row ${r + 1}:`; 
            } else { 
                updateCanvas(); log("Graph Created!", "green"); currentState = "MENU"; document.getElementById('promptLabel').innerText = "Enter Choice (1-5):"; 
            }
        }
        else if (currentState === "BFS_START" || currentState === "DFS_START") {
            let start = parseInt(val);
            if (start >= 0 && start < n) {
                // Traversal Logic Integrated Here
                let visited = new Array(n).fill(false);
                let order = [];
                if (currentState === "BFS_START") {
                    let q = [start]; visited[start] = true;
                    while(q.length > 0){
                        let u = q.shift(); order.push(u);
                        document.getElementById(`node-${u}`).classList.add('active');
                        await new Promise(r => setTimeout(r, 600));
                        for(let v=0; v<n; v++) if(graph[u][v] === 1 && !visited[v]) { visited[v]=true; q.push(v); }
                    }
                } else {
                    async function dfs(u) {
                        visited[u] = true; order.push(u);
                        document.getElementById(`node-${u}`).classList.add('active');
                        await new Promise(r => setTimeout(r, 600));
                        for(let v=0; v<n; v++) if(graph[u][v] === 1 && !visited[v]) await dfs(v);
                    }
                    await dfs(start);
                }
                log("Order: " + order.join(" -> "), "green");
            } else log("Invalid node!", "red");
            currentState = "MENU"; document.getElementById('promptLabel').innerText = "Enter Choice (1-5):";
        }
        inputField.value = "";
    }
    async function performTraversal(start, type) {
        let visited = new Array(n).fill(false);
        let order = [];
        if (type === "BFS_START") {
            let q = [start]; visited[start] = true;
            while (q.length) {
                let u = q.shift();
                order.push(u);
                document.getElementById(`node-${u}`).classList.add('active');
                await new Promise(r => setTimeout(r, 600));
                for (let v = 0; v < n; v++) if (graph[u][v] === 1 && !visited[v]) { visited[v] = true; q.push(v); }
            }
        } else {
            async function dfs(u) {
                visited[u] = true; order.push(u);
                document.getElementById(`node-${u}`).classList.add('active');
                await new Promise(r => setTimeout(r, 600));
                for (let v = 0; v < n; v++) if (graph[u][v] === 1 && !visited[v]) await dfs(v);
            }
            await dfs(start);
        }
        log("Traversal: " + order.join(" -> "), "green");
    }

    document.getElementById('sendBtn').onclick = handleAction;
    document.getElementById('mainInput').addEventListener('keypress', (e) => { if (e.key === 'Enter') handleAction(); });
});