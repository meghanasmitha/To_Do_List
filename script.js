$(document).ready(function () {

    // Function to add task
    function addTask() {
        let taskText = $("#taskInput").val().trim();

        // Input validation
        if (taskText === "") {
            alert("Please enter a task!");
            return;
        }

        // Create list item
        let li = $("<li></li>").text(taskText);

        // Delete button
        let deleteBtn = $("<button>Delete</button>");
        deleteBtn.addClass("deleteBtn");

        // Append delete button to li
        li.append(deleteBtn);

        // Add to list
        $("#taskList").append(li);

        // Clear input
        $("#taskInput").val("");
    }

    // Add task on button click
    $("#addBtn").click(function () {
        addTask();
    });

    // Add task on Enter key
    $("#taskInput").keypress(function (e) {
        if (e.which === 13) {
            addTask();
        }
    });

    // Mark task as completed (strike-through)
    $("#taskList").on("click", "li", function () {
        $(this).toggleClass("completed");
    });

    // Delete task
    $("#taskList").on("click", ".deleteBtn", function (e) {
        e.stopPropagation(); // Prevent li click
        $(this).parent().remove();
    });

});