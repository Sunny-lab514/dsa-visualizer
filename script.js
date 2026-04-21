document.addEventListener("DOMContentLoaded", function() {
    
    // --- 1. ARRAY BOXES ---
    let arrayContainer = document.querySelector(".array");
    if(arrayContainer) {
        for(let i=0; i<8; i++){
            let box = document.createElement("div");
            arrayContainer.appendChild(box);
        }
    }
    // --- 2. OUTSIDE CLICK LOGIC ---
    document.addEventListener("click", function(e) {
        const menu = document.getElementById("dropdownMenu");
        const toggleBtn = document.querySelector(".secondary");

        if (menu && menu.classList.contains("show-menu")) {
            
            if (!toggleBtn.contains(e.target) && !menu.contains(e.target)) {
                menu.classList.remove("show-menu");
            }
        }
    });
});
// --- 3. TOGGLE FUNCTION  ---
function toggleDropdown(e) {
    e.stopPropagation(); 
    const menu = document.getElementById("dropdownMenu");
    if(menu) {
        menu.classList.toggle("show-menu");
    }
}
function startLearning() {
    window.location.href = "learning.html";
}
function ctaAction() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    const startBtn = document.getElementById("startBtn");
    const exploreBtn = document.getElementById("exploreBtn");
    const heading = document.getElementById("topicsHeading");
    setTimeout(() => {

        // 1. Start Learning glow
        startBtn.classList.add("glow");

        setTimeout(() => {
            startBtn.classList.remove("glow");

            // 2. Explore Topics glow
            exploreBtn.classList.add("glow");

            setTimeout(() => {
                exploreBtn.classList.remove("glow");

                // 3. Scroll to topics
                document.querySelector(".topics").scrollIntoView({
                    behavior: "smooth"
                });

                // 4. Heading glow
            setTimeout(() => {
                heading.classList.add("text-glow");

                setTimeout(() => {
                    heading.classList.remove("text-glow");
                    }, 2000);   

                }, 1000);   
            }, 600);

        }, 600);

    }, 600); 
}
function openCategory(type) {
    window.location.href = type + "-category.html";
}
function openSynopsis() {
    window.location.href = "synopsis.html";
}