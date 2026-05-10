document.addEventListener('DOMContentLoaded', function() {
    // Function to display a birthday message
    function displayBirthdayMessage() {
        const messageElement = document.getElementById('birthday-message');
        messageElement.innerText = "Happy Birthday, Mumina! 🎉";
    }

    // Function to add event listeners to buttons
    function setupEventListeners() {
        const button = document.getElementById('celebrate-button');
        if (button) {
            button.addEventListener('click', function() {
                alert("Let's celebrate Mumina's special day!");
            });
        }
    }

    // Initialize the webpage
    function init() {
        displayBirthdayMessage();
        setupEventListeners();
    }

    init();
});