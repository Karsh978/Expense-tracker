const textInput = document.getElementById('text');
    const numberInput = document.getElementById('number');
    const addBtn = document.getElementById('btn1');
    const clearBtn = document.getElementById('btn2');
    const tasklist = document.getElementById('tasklist');
    const form = document.querySelector('form');
    const totalCount = document.getElementById('count');

    let totalExpense = 0;
    let expenses = [];

    // Load data from LocalStorage when the page loads
    document.addEventListener('DOMContentLoaded', () => {
        loadExpenses();
    });

    // Function to save expenses to LocalStorage
    const saveExpenses = () => {
        localStorage.setItem('expenses', JSON.stringify(expenses));
    };

    // Function to load expenses from LocalStorage
    const loadExpenses = () => {
        const storedExpenses = localStorage.getItem('expenses');
        if (storedExpenses) {
            expenses = JSON.parse(storedExpenses);
            totalExpense = 0;
            tasklist.innerHTML = `<h3 id="my">My Budget List</h3>`;
            expenses.forEach(item => {
                renderExpense(item.description, item.amount);
            });
            updateTotal();
        }
    };

    // Function to render a single expense item
    const renderExpense = (description, amount) => {
        const li = document.createElement("li");
        li.className = "expense-item";
        li.innerHTML = `<strong>${description}</strong>  ₹${amount}`;

        const removeBtn = document.createElement("button");
        removeBtn.textContent = "Remove";
        removeBtn.className = "remove";

        li.appendChild(removeBtn);
        tasklist.appendChild(li);

        removeBtn.addEventListener("click", () => {
            removeExpense(li, description, amount);
        });
    };

    // Function to update the total expense display
    const updateTotal = () => {
        totalExpense = expenses.reduce((sum, item) => sum + item.amount, 0);
        totalCount.textContent = `Total Expense: ₹${totalExpense}`;
    };

    // Function to add a new expense
    const addExpense = (description, amount) => {
        const expenseItem = { description, amount };
        expenses.push(expenseItem);
        saveExpenses();
        renderExpense(description, amount);
        updateTotal();
    };

    // Function to remove an expense
    const removeExpense = (li, description, amount) => {
        li.remove();
        expenses = expenses.filter(item => !(item.description === description && item.amount === amount));
        saveExpenses();
        updateTotal();
    };

    // Prevent default form submission and handle add button click
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const description = textInput.value.trim();
        let amount = numberInput.value.trim();

        if (description === "" || amount === "") {
            alert("Please enter both description and amount.");
            return;
        }

        amount = Number(amount);

        addExpense(description, amount);

        textInput.value = "";
        numberInput.value = "";
    });

    // Handle clear button click
    clearBtn.addEventListener("click", () => {
        expenses = [];
        saveExpenses();
        tasklist.innerHTML = `<h3 id="my">My Budget List</h3>`;
        updateTotal();
    });