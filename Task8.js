// 1. DOM Selection
let input = document.querySelector("input");
let button = document.querySelector("button");
let ol = document.querySelector("ol");

// 2. Event Handling
button.addEventListener("click", function () {

    if (input.value === "") {
        alert("Please enter a task");
        return;
    }

    // 3. Dynamic Element Creation
    let li = document.createElement("li");

    li.innerText = input.value;

    li.style.padding = "8px";
    li.style.cursor = "pointer";
    li.style.backgroundColor = "#90EE90";
    li.style.marginBottom = "5px";

    li.setAttribute("class", "task-item");

    // 4. Append & Remove
    li.addEventListener("click", function () {
        li.remove();
    });

    ol.append(li);
    
    // 5. Input Handling
    input.value = "";
});
