document.addEventListener('DOMContentLoaded', () => {

    const titleElement = document.getElementById('main-title');
    const subtitleElement = document.getElementById('subtitle-text');
    const statusMessageElement = document.getElementById('status-message');
    const changeTextBtn = document.getElementById('change-text-btn');
    const statusBtn = document.getElementById('status-btn');
    
    const navLinks = [
        document.getElementById('nav-link-0'),
        document.getElementById('nav-link-1'),
        document.getElementById('nav-link-2')
    ];

    const navTitlesArray = [
        "Home Page",
        "Coding Demos",
        "Student Info",
        "Final Project",
        "Home Pg",
        "Code Demos",
        "Info",
        "First Project"
    ];

    const statusMessagesArray = [
        "Status: Ready to Code!",
        "Status: Animation Loop Started.",
        "Status: Arrays are fun!",
        "Status: Conditional logic applied."
    ];

    let currentMessageIndex = 0;

    // 🔹 NEW: tracks where we are in the nav array
    let navOffset = 0;

    changeTextBtn.addEventListener('click', updateNavText);
    statusBtn.addEventListener('click', checkStatus);

    // -----------------------------
    // CHANGE TEXT BUTTON (CYCLES)
    // -----------------------------
    function updateNavText() {
        for (let i = 0; i < navLinks.length; i++) {
            const index = (navOffset + i) % navTitlesArray.length;
            navLinks[i].textContent = navTitlesArray[index];
        }

        // Move forward by 3 items each click
        navOffset = (navOffset + navLinks.length) % navTitlesArray.length;

        subtitleElement.textContent = "Navigation links updated by JavaScript (cycling through array)!";
        subtitleElement.style.color = '#34D399';
    }

    // -----------------------------
    // STATUS BUTTON (ALREADY WORKED)
    // -----------------------------
    function checkStatus() {
        currentMessageIndex = (currentMessageIndex + 1) % statusMessagesArray.length;

        const currentMessage = statusMessagesArray[currentMessageIndex];
        statusMessageElement.textContent = currentMessage;

        if (currentMessageIndex === 0) {
            statusMessageElement.style.color = '#FFC107';
            statusMessageElement.style.textShadow = 'none';
        } else if (currentMessageIndex === 1) {
            statusMessageElement.style.color = '#818CF8';
            statusMessageElement.style.textShadow = '0 0 10px #818CF8';
        } else {
            statusMessageElement.style.color = '#F472B6';
            statusMessageElement.style.textShadow = 'none';
        }
    }
});
