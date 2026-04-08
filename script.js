// script.js - Interactive logic for the Kanban Board App
// This file handles adding cards, adding lists, and Drag and Drop functionality.

// Function to add a new card to a specific list
function addCard(containerId) {
    // Prompt the user for a card title (simple beginner-friendly approach)
    const cardTitle = prompt("Enter card title:"); // Asking for input
    
    // If the title is not empty and not null
    if (cardTitle && cardTitle.trim() !== "") {
        const container = document.getElementById(containerId); // Finding the list container
        
        const card = document.createElement("div"); // Creating a new div for the card
        card.className = "kanban-card"; // Assigning the CSS class for styling
        card.draggable = true; // Making it draggable via the HTML5 API
        card.id = "card-" + Date.now(); // Giving it a unique ID based on timestamp
        
        // Creating the colored label bar for the card
        const label = document.createElement("div"); 
        label.className = "card-label"; // Assigning label styling
        label.style.backgroundColor = getRandomColor(); // Assigning a random color
        
        // Creating the title text element
        const content = document.createElement("p");
        content.innerText = cardTitle; // Setting the title from user input
        
        // Assembling the card structure
        card.appendChild(label); // Adding label to card
        card.appendChild(content); // Adding text to card
        
        // Adding the new card to the list container
        container.appendChild(card); // Placing it in the list
        
        // Re-attaching drag event listeners to the new card
        attachDragListeners(card); // Ensuring it can be dragged immediately
    }
}

// Function to add a completely new list to the board
function addList() {
    const listTitle = prompt("Enter list title:"); // Getting user input for list name
    
    if (listTitle && listTitle.trim() !== "") {
        const boardCanvas = document.getElementById("boardCanvas"); // Board area
        const addListBtn = boardCanvas.querySelector(".add-list-btn"); // Finding the add list button
        
        const listId = "list-" + Date.now(); // Generating a unique ID for the new list
        const cardsId = "cards-" + Date.now(); // Generating a unique ID for the cards container
        
        const listDiv = document.createElement("div"); // Creating the outer list container
        listDiv.className = "kanban-list"; // Applying list styles
        listDiv.id = listId; // Assigning the unique ID
        
        // Setting the HTML structure for the new list using a template string
        listDiv.innerHTML = `
            <div class="list-header">
                <span>${listTitle}</span>
                <span style="font-size: 12px; color: var(--text-secondary);">...</span>
            </div>
            <div class="cards-container" id="${cardsId}"></div>
            <button class="add-card-btn" onclick="addCard('${cardsId}')">+ Add a card</button>
        `;
        
        // Inserting the new list before the "Add another list" button
        boardCanvas.insertBefore(listDiv, addListBtn); // Placement logic
        
        // Adding dragover event listener to the new cards container
        attachDropListeners(listDiv.querySelector(".cards-container")); // Enabling drop functionality
    }
}

// Utility function to get a random color for card labels
function getRandomColor() {
    const colors = ["#4bce97", "#f5cd47", "#f87462", "#0066cc", "#9f8fef", "#ff7452"]; // Palette
    return colors[Math.floor(Math.random() * colors.length)]; // Returning a random index
}

// --- Drag and Drop Logic ---

let draggedElement = null; // Variable to store the card currently being dragged

// Function to attach start and end drag listeners to a card
function attachDragListeners(card) {
    // When dragging starts
    card.addEventListener("dragstart", (e) => {
        draggedElement = card; // Store the card being dragged
        card.style.opacity = "0.4"; // Fade out the card for visual feedback
        e.dataTransfer.setData("text/plain", card.id); // Storing ID for transfer
    });

    // When dragging ends
    card.addEventListener("dragend", (e) => {
        card.style.opacity = "1"; // Reset opacity when let go
    });
}

// Function to attach dragover and drop listeners to a container
function attachDropListeners(container) {
    // When a dragged item is over the container
    container.addEventListener("dragover", (e) => {
        e.preventDefault(); // Necessary to allow a drop event to occur
        container.style.backgroundColor = "rgba(0, 102, 204, 0.05)"; // Highlight the hover area
    });

    // When leaving the container area
    container.addEventListener("dragleave", (e) => {
        container.style.backgroundColor = ""; // Remove the highlight
    });

    // When the item is actually dropped
    container.addEventListener("drop", (e) => {
        e.preventDefault(); // Prevent default browser behavior
        container.style.backgroundColor = ""; // Clear highlight
        if (draggedElement) { // If there is an element being tracked
            container.appendChild(draggedElement); // Move the element to the new container
        }
    });
}

// Initializing event listeners for existing elements on page load
document.addEventListener("DOMContentLoaded", () => {
    // Find all existing cards and attach drag listeners
    const initialCards = document.querySelectorAll(".kanban-card"); // Select all cards
    initialCards.forEach(card => attachDragListeners(card)); // Loop and attach

    // Find all existing card containers and attach drop listeners
    const initialContainers = document.querySelectorAll(".cards-container"); // Select all lists
    initialContainers.forEach(container => attachDropListeners(container)); // Loop and attach
});
