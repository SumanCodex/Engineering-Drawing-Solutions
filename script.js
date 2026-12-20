const totalQuestions = 10;

// Generate navigation cards on index.html
const grid = document.getElementById("questionGrid");

if (grid) {
    for (let i = 1; i <= totalQuestions; i++) {

        const card = document.createElement("div");

        card.className = "card";

        card.innerHTML = `
            <img
                src="images/${i}.png"
                alt="Question ${i} Preview"
                onerror="this.style.display='none'"
            >

            <div class="card-content">
                <h3>Question ${i}</h3>
                <p>Engineering Drawing Solution</p>
                <span class="open-text">View Solution →</span>
            </div>
        `;

        card.addEventListener("click", () => {
            window.location.href = `QNA/${i}.html`;
        });

        grid.appendChild(card);
    }
}


// Generic function to return to index.html
function goHome() {
    window.location.href = "../index.html";
}
