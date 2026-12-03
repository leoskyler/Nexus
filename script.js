
// ==========================================
// LEOSKYLER NEXUS - INTERACTIVE JAVASCRIPT
// ==========================================

// --- IDEA BOARD GENERATION ---
const sphere = document.getElementById("sphere");
const ideaText = document.getElementById("ideaText");

const projectIdeas = [
    "Build a personal AI assistant that organizes tasks and answers questions.",
    "Design a secure developer portfolio with an interactive terminal.",
    "Create a responsive task manager with offline support.",
    "Build a dashboard that monitors the availability of your web projects.",
    "Develop a micro-learning app for daily programming and cybersecurity concepts.",
    "Create a weather dashboard with location-based forecasts.",
    "Build a digital library for organizing books and learning resources.",
    "Develop a code snippet manager with search and copy functionality.",
    "Create a personal finance tracker with interactive charts.",
    "Build a real-time collaborative notes application."
];

let lastIdeaIndex = -1;

if (sphere && ideaText) {
    sphere.addEventListener("click", () => {
        let randomIndex;

        do {
            randomIndex = Math.floor(Math.random() * projectIdeas.length);
        } while (
            projectIdeas.length > 1 &&
            randomIndex === lastIdeaIndex
        );

        lastIdeaIndex = randomIndex;
        ideaText.textContent = projectIdeas[randomIndex];

        // Small visual pop without replacing the CSS animation
        sphere.style.scale = "0.9";

        setTimeout(() => {
            sphere.style.scale = "";
        }, 150);
    });
}


// --- WORKSPACE TAB SWITCHING ---
function switchTab(tabName) {
    const terminalTab = document.getElementById("terminalTab");
    const editorTab = document.getElementById("editorTab");
    const tabButtons = document.querySelectorAll(".tab-btn");

    if (!terminalTab || !editorTab) return;

    if (tabName === "terminal") {
        terminalTab.classList.remove("hidden");
        editorTab.classList.add("hidden");
    } else if (tabName === "editor") {
        terminalTab.classList.add("hidden");
        editorTab.classList.remove("hidden");
    } else {
        return;
    }

    tabButtons.forEach((button, index) => {
        const isActive =
            (tabName === "terminal" && index === 0) ||
            (tabName === "editor" && index === 1);

        button.classList.toggle("active", isActive);
        button.setAttribute("aria-selected", String(isActive));
    });
}

// Keep compatibility with the onclick attributes in index.html
window.switchTab = switchTab;


// --- TERMINAL SIMULATOR ---
const terminalInput = document.getElementById("terminalInput");
const terminalOutput = document.getElementById("terminalOutput");

function createTerminalRow(className = "") {
    const row = document.createElement("div");

    if (className) {
        row.className = className;
    }

    return row;
}

function addTerminalResponse(message, color = "var(--text-muted)") {
    const responseRow = createTerminalRow();

    responseRow.textContent = message;
    responseRow.style.color = color;
    responseRow.style.whiteSpace = "pre-line";

    const inputRow = terminalOutput.querySelector(".terminal-row");

    if (inputRow) {
        terminalOutput.insertBefore(responseRow, inputRow);
    } else {
        terminalOutput.appendChild(responseRow);
    }

    terminalOutput.scrollTop = terminalOutput.scrollHeight;
}

function processTerminalCommand(rawCommand) {
    const command = rawCommand.trim().toLowerCase();

    if (!command) return;

    // Show the command safely as text
    const userRow = createTerminalRow();
    const prompt = document.createElement("span");
    const commandText = document.createElement("span");

    prompt.className = "prompt-symbol";
    prompt.textContent = "nexus$";

    commandText.textContent = " " + rawCommand.trim();

    userRow.append(prompt, commandText);

    const inputRow = terminalOutput.querySelector(".terminal-row");

    if (inputRow) {
        terminalOutput.insertBefore(userRow, inputRow);
    } else {
        terminalOutput.appendChild(userRow);
    }

    // Process commands
    switch (command) {
        case "help":
            addTerminalResponse(
                "Available commands:\n" +
                "help     - Show available commands\n" +
                "clear    - Clear the terminal\n" +
                "about    - Learn about Leoskyler\n" +
                "skills   - View development skills\n" +
                "projects - View the project collection\n" +
                "date     - Show the current date"
            );
            break;

        case "clear":
            // Keep the input row and remove previous terminal history
            Array.from(terminalOutput.children).forEach(child => {
                if (!child.classList.contains("terminal-row")) {
                    child.remove();
                }
            });
            break;

        case "about":
            addTerminalResponse(
                "I'm Leoskyler, an independent developer interested in " +
                "building creative digital experiences, software, and web applications."
            );
            break;

        case "skills":
            addTerminalResponse(
                "Development interests:\n" +
                "JavaScript\n" +
                "Python\n" +
                "HTML & CSS\n" +
                "Web Development\n" +
                "Artificial Intelligence\n" +
                "Cybersecurity Fundamentals\n" +
                "Networking"
            );
            break;

        case "projects":
            addTerminalResponse(
                "Explore the Leoskyler project collection:\n" +
                "SAGE AI | Neon Blaster | Synth Grid Sounds\n" +
                "Cyber Zen | Scripture Flow | LS Movies\n" +
                "Helix | Virex\n" +
                "Open the navigation menu to launch a project."
            );
            break;

        case "date":
            addTerminalResponse(new Date().toLocaleDateString());
            break;

        default:
            addTerminalResponse(
                `Command not found: "${rawCommand.trim()}". Type "help" for options.`,
                "#ef4444"
            );
    }

    terminalOutput.scrollTop = terminalOutput.scrollHeight;
}

// Event delegation means the listener continues working after "clear"
if (terminalOutput) {
    terminalOutput.addEventListener("keydown", (event) => {
        if (
            event.key === "Enter" &&
            event.target.classList.contains("terminal-input")
        ) {
            event.preventDefault();

            const input = event.target;
            const command = input.value;

            input.value = "";
            processTerminalCommand(command);

            const currentInput = terminalOutput.querySelector(".terminal-input");

            if (currentInput) {
                currentInput.focus();
            }
        }
    });
}


// --- CODE EDITOR LINE NUMBERS ---
const codeEditor = document.getElementById("codeEditor");
const lineNums = document.getElementById("lineNums");

function updateLineNumbers() {
    if (!codeEditor || !lineNums) return;

    const lineCount = Math.max(
        9,
        codeEditor.value.split("\n").length
    );

    lineNums.textContent = Array.from(
        { length: lineCount },
        (_, index) => index + 1
    ).join("\n");
}

if (codeEditor && lineNums) {
    lineNums.style.whiteSpace = "pre";

    codeEditor.addEventListener("input", updateLineNumbers);

    codeEditor.addEventListener("scroll", () => {
        lineNums.scrollTop = codeEditor.scrollTop;
    });

    updateLineNumbers();
}


// --- SLIDING SIDEBAR NAVIGATION ---
const menuBtn = document.getElementById("menuBtn");
const closeBtn = document.getElementById("closeBtn");
const sidebar = document.getElementById("sidebar");
const sidebarOverlay = document.getElementById("sidebarOverlay");

function openSidebar() {
    if (!sidebar || !sidebarOverlay) return;

    sidebar.classList.add("open");
    sidebarOverlay.classList.add("visible");

    if (menuBtn) {
        menuBtn.setAttribute("aria-expanded", "true");
    }

    if (closeBtn) {
        closeBtn.focus();
    }
}

function closeSidebar() {
    if (!sidebar || !sidebarOverlay) return;

    sidebar.classList.remove("open");
    sidebarOverlay.classList.remove("visible");

    if (menuBtn) {
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.focus();
    }
}

if (menuBtn) {
    menuBtn.addEventListener("click", openSidebar);
}

if (closeBtn) {
    closeBtn.addEventListener("click", closeSidebar);
}

if (sidebarOverlay) {
    sidebarOverlay.addEventListener("click", closeSidebar);
}

// Allow Escape key to close the navigation
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && sidebar?.classList.contains("open")) {
        closeSidebar();
    }
});


// --- ACCORDION NAVIGATION ---
const accordionHeaders = document.querySelectorAll(".accordion-header");

accordionHeaders.forEach(header => {
    header.setAttribute("aria-expanded", "false");

    header.addEventListener("click", () => {
        const item = header.closest(".accordion-item");
        const content = item?.querySelector(".accordion-content");

        if (!item || !content) return;

        const isActive = item.classList.contains("active");

        // Close all other accordion sections
        document.querySelectorAll(".accordion-item").forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.classList.remove("active");

                const otherContent = otherItem.querySelector(".accordion-content");
                const otherHeader = otherItem.querySelector(".accordion-header");

                if (otherContent) {
                    otherContent.style.maxHeight = null;
                }

                if (otherHeader) {
                    otherHeader.setAttribute("aria-expanded", "false");
                }
            }
        });

        // Toggle the selected section
        if (isActive) {
            item.classList.remove("active");
            content.style.maxHeight = null;
            header.setAttribute("aria-expanded", "false");
        } else {
            item.classList.add("active");
            content.style.maxHeight = content.scrollHeight + "px";
            header.setAttribute("aria-expanded", "true");
        }
    });
});

// Recalculate open accordion height when the screen changes size
window.addEventListener("resize", () => {
    document.querySelectorAll(".accordion-item.active").forEach(item => {
        const content = item.querySelector(".accordion-content");

        if (content) {
            content.style.maxHeight = content.scrollHeight + "px";
        }
    });
});
