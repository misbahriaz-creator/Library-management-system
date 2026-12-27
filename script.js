
// ===============================
// SAMPLE DATA
// ===============================

let books = [
    {
        id: 1,
        name: "Clean Code",
        author: "Robert Martin",
        category: "Programming",
        available: true
    },
    {
        id: 2,
        name: "Database Systems",
        author: "Thomas Connolly",
        category: "Database",
        available: true
    },
    {
        id: 3,
        name: "JavaScript Guide",
        author: "Jon Duckett",
        category: "Web Development",
        available: false
    }
];

let members = [
    {
        id: 1,
        name: "Ali Khan",
        email: "ali@gmail.com",
        phone: "03001234567"
    },
    {
        id: 2,
        name: "Sara Ahmed",
        email: "sara@gmail.com",
        phone: "03111234567"
    }
];

let issues = [
    {
        id: 1,
        bookId: 3,
        memberId: 1,
        date: "2026-12-20",
        returned: false
    }
];

let categories = [
    "Programming",
    "Database",
    "Web Development",
    "Science"
];


// ===============================
// NAVBAR
// ===============================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function() {

    navLinks.classList.toggle("active");

    let icon = menuToggle.querySelector("i");

    if (navLinks.classList.contains("active")) {
        icon.classList.replace("fa-bars", "fa-xmark");
    } else {
        icon.classList.replace("fa-xmark", "fa-bars");
    }

});

document.querySelectorAll(".nav-links a").forEach(function(link) {

    link.addEventListener("click", function() {
        navLinks.classList.remove("active");

        let icon = menuToggle.querySelector("i");
        icon.classList.replace("fa-xmark", "fa-bars");
    });

});


// ===============================
// SCROLL ANIMATION
// ===============================

const revealElements = document.querySelectorAll(
    ".feature, .stat-card, .featured-card, .management-box, .transaction-card, .report-card > div"
);

revealElements.forEach(function(element) {
    element.classList.add("reveal");
});

const observer = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.12
});

revealElements.forEach(function(element) {
    observer.observe(element);
});


// ===============================
// BOOK MANAGEMENT
// ===============================

const bookForm = document.getElementById("bookForm");

function displayBooks(data = books) {

    let bookList = document.getElementById("bookList");

    bookList.innerHTML = "";

    data.forEach(function(book) {

        bookList.innerHTML += `
            <tr>
                <td>${book.id}</td>
                <td>${book.name}</td>
                <td>${book.author}</td>
                <td>${book.category}</td>

                <td>
                    <span class="status ${book.available ? "available" : "issued"}">
                        ${book.available ? "Available" : "Issued"}
                    </span>
                </td>

                <td>
                    <button class="edit-btn"
                        onclick="editBook(${book.id})">
                        <i class="fas fa-edit"></i>
                    </button>

                    <button class="delete-btn"
                        onclick="deleteBook(${book.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `;

    });

    updateDashboard();
    displayIssues();
}


// ADD OR UPDATE BOOK

bookForm.addEventListener("submit", function(e) {

    e.preventDefault();

    let id = document.getElementById("bookId").value;
    let name = document.getElementById("bookName").value.trim();
    let author = document.getElementById("author").value.trim();
    let category = document.getElementById("bookCategory").value.trim();

    if (!name || !author || !category) {
        alert("Please fill all fields");
        return;
    }

    if (id) {

        let book = books.find(function(b) {
            return b.id === Number(id);
        });

        if (book) {
            book.name = name;
            book.author = author;
            book.category = category;
        }

        alert("Book Updated Successfully!");

    } else {

        let newBook = {
            id: books.length
                ? Math.max(...books.map(b => b.id)) + 1
                : 1,
            name: name,
            author: author,
            category: category,
            available: true
        };

        books.push(newBook);

        alert("Book Added Successfully!");
    }

    bookForm.reset();
    document.getElementById("bookId").value = "";
    document.getElementById("bookFormTitle").innerText = "Add New Book";
    document.getElementById("cancelEdit").hidden = true;

    displayBooks();

});


// EDIT BOOK

function editBook(id) {

    let book = books.find(function(b) {
        return b.id === id;
    });

    if (!book) return;

    document.getElementById("bookId").value = book.id;
    document.getElementById("bookName").value = book.name;
    document.getElementById("author").value = book.author;
    document.getElementById("bookCategory").value = book.category;

    document.getElementById("bookFormTitle").innerText = "Update Book";
    document.getElementById("cancelEdit").hidden = false;

    document.getElementById("books").scrollIntoView({
        behavior: "smooth"
    });

}


// CANCEL BOOK EDIT

document.getElementById("cancelEdit").addEventListener("click", function() {

    bookForm.reset();

    document.getElementById("bookId").value = "";
    document.getElementById("bookFormTitle").innerText = "Add New Book";

    this.hidden = true;

});


// DELETE BOOK

function deleteBook(id) {

    let isIssued = issues.some(function(issue) {
        return issue.bookId === id && !issue.returned;
    });

    if (isIssued) {
        alert("You cannot delete a currently issued book!");
        return;
    }

    if (confirm("Are you sure you want to delete this book?")) {

        books = books.filter(function(book) {
            return book.id !== id;
        });

        displayBooks();
        alert("Book Deleted Successfully!");
    }

}


// SEARCH BOOK

document.getElementById("searchBook").addEventListener("input", function() {

    let search = this.value.toLowerCase();

    let result = books.filter(function(book) {

        return book.name.toLowerCase().includes(search) ||
               book.author.toLowerCase().includes(search) ||
               book.category.toLowerCase().includes(search);

    });

    displayBooks(result);

});


// ===============================
// MEMBER MANAGEMENT
// ===============================

const memberForm = document.getElementById("memberForm");

memberForm.addEventListener("submit", function(e) {

    e.preventDefault();

    let id = document.getElementById("memberId").value;
    let name = document.getElementById("memberName").value.trim();
    let email = document.getElementById("memberEmail").value.trim();
    let phone = document.getElementById("memberPhone").value.trim();

    if (id) {

        let member = members.find(m => m.id === Number(id));

        if (member) {
            member.name = name;
            member.email = email;
            member.phone = phone;
        }

        alert("Member Updated Successfully!");

    } else {

        let newMember = {
            id: members.length
                ? Math.max(...members.map(m => m.id)) + 1
                : 1,
            name: name,
            email: email,
            phone: phone
        };

        members.push(newMember);

        alert("Member Added Successfully!");

    }

    memberForm.reset();

    document.getElementById("memberId").value = "";
    document.getElementById("cancelMemberEdit").hidden = true;

    displayMembers();

});


// DISPLAY MEMBERS

function displayMembers() {

    let memberList = document.getElementById("memberList");

    memberList.innerHTML = "";

    members.forEach(function(member) {

        memberList.innerHTML += `
            <tr>
                <td>${member.id}</td>
                <td>${member.name}</td>
                <td>${member.email}</td>
                <td>${member.phone}</td>

                <td>
                    <button class="edit-btn"
                        onclick="editMember(${member.id})">
                        <i class="fas fa-edit"></i>
                    </button>

                    <button class="delete-btn"
                        onclick="deleteMember(${member.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `;

    });

    updateDashboard();

}


// EDIT MEMBER

function editMember(id) {

    let member = members.find(m => m.id === id);

    if (!member) return;

    document.getElementById("memberId").value = member.id;
    document.getElementById("memberName").value = member.name;
    document.getElementById("memberEmail").value = member.email;
    document.getElementById("memberPhone").value = member.phone;

    document.getElementById("cancelMemberEdit").hidden = false;

    document.getElementById("members").scrollIntoView({
        behavior: "smooth"
    });

}


// CANCEL MEMBER EDIT

document.getElementById("cancelMemberEdit").addEventListener("click", function() {

    memberForm.reset();

    document.getElementById("memberId").value = "";
    this.hidden = true;

});


// DELETE MEMBER

function deleteMember(id) {

    let hasActiveIssue = issues.some(function(issue) {
        return issue.memberId === id && !issue.returned;
    });

    if (hasActiveIssue) {
        alert("This member has an unreturned book!");
        return;
    }

    if (confirm("Delete this member?")) {

        members = members.filter(m => m.id !== id);

        displayMembers();

    }

}


// ===============================
// ISSUE BOOK
// ===============================

document.getElementById("issueForm").addEventListener("submit", function(e) {

    e.preventDefault();

    let bookId = Number(document.getElementById("issueBookId").value);
    let memberId = Number(document.getElementById("issueMemberId").value);
    let date = document.getElementById("issueDate").value;

    let book = books.find(b => b.id === bookId);
    let member = members.find(m => m.id === memberId);

    if (!book) {
        alert("Book ID not found!");
        return;
    }

    if (!member) {
        alert("Member ID not found!");
        return;
    }

    if (!book.available) {
        alert("This book is already issued!");
        return;
    }

    if (!date) {
        alert("Please select issue date!");
        return;
    }

    issues.push({
        id: issues.length
            ? Math.max(...issues.map(i => i.id)) + 1
            : 1,
        bookId: bookId,
        memberId: memberId,
        date: date,
        returned: false
    });

    book.available = false;

    this.reset();

    displayBooks();

    alert("Book Issued Successfully!");

});


// ===============================
// RETURN BOOK
// ===============================

document.getElementById("returnButton").addEventListener("click", function() {

    let issueId = Number(document.getElementById("returnIssueId").value);

    let issue = issues.find(i => i.id === issueId && !i.returned);

    if (!issue) {
        alert("Invalid Issue ID or book already returned!");
        return;
    }

    issue.returned = true;

    let book = books.find(b => b.id === issue.bookId);

    if (book) {
        book.available = true;
    }

    document.getElementById("returnIssueId").value = "";

    displayBooks();

    alert("Book Returned Successfully!");

});


// DISPLAY ISSUE HISTORY

function displayIssues() {

    let issueList = document.getElementById("issueList");

    issueList.innerHTML = "";

    issues.forEach(function(issue) {

        let book = books.find(b => b.id === issue.bookId);
        let member = members.find(m => m.id === issue.memberId);

        issueList.innerHTML += `
            <tr>
                <td>${issue.id}</td>
                <td>${book ? book.name : "Deleted book"}</td>
                <td>${member ? member.name : "Deleted member"}</td>
                <td>${issue.date}</td>

                <td>
                    <span class="status ${issue.returned ? "returned" : "issued"}">
                        ${issue.returned ? "Returned" : "Issued"}
                    </span>
                </td>
            </tr>
        `;

    });

}


// ===============================
// CATEGORY MANAGEMENT
// ===============================

document.getElementById("categoryForm").addEventListener("submit", function(e) {

    e.preventDefault();

    let name = document.getElementById("categoryName").value.trim();

    if (!name) return;

    let exists = categories.some(function(category) {
        return category.toLowerCase() === name.toLowerCase();
    });

    if (exists) {
        alert("Category already exists!");
        return;
    }

    categories.push(name);

    this.reset();

    displayCategories();

    alert("Category Added Successfully!");

});


// DISPLAY CATEGORIES

function displayCategories() {

    let categoryList = document.getElementById("categoryList");

    categoryList.innerHTML = "";

    categories.forEach(function(category, index) {

        categoryList.innerHTML += `
            <div class="category-item">

                <i class="fas fa-folder"></i>

                ${category}

                <button onclick="deleteCategory(${index})"
                    title="Delete category">

                    <i class="fas fa-trash"></i>

                </button>

            </div>
        `;

    });

}


// DELETE CATEGORY

function deleteCategory(index) {

    let name = categories[index];

    let used = books.some(function(book) {
        return book.category.toLowerCase() === name.toLowerCase();
    });

    if (used) {
        alert("This category is being used by a book!");
        return;
    }

    if (confirm("Delete this category?")) {

        categories.splice(index, 1);

        displayCategories();

    }

}


// ===============================
// DASHBOARD STATISTICS
// ===============================

function updateDashboard() {

    let total = books.length;

    let available = books.filter(b => b.available).length;

    let issued = books.filter(b => !b.available).length;

    let totalMembers = members.length;

    document.getElementById("totalBooks").innerText = total;
    document.getElementById("availableBooks").innerText = available;
    document.getElementById("issuedBooks").innerText = issued;
    document.getElementById("totalMembers").innerText = totalMembers;

    document.getElementById("reportTotal").innerText = total;
    document.getElementById("reportAvailable").innerText = available;
    document.getElementById("reportIssued").innerText = issued;

}


// ===============================
// INITIALIZE WEBSITE
// ===============================

displayBooks();
displayMembers();
displayCategories();
displayIssues();
updateDashboard();
