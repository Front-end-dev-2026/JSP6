let running = true;
const books = [];

function addBook() {
    const title = prompt("Enter the title of the book here:");
    const author = prompt("Enter the authors name:");

    const book = {
        title: title,
        author: author

    }

    books.push(book);
    console.log("Book added");

}

function listBooks() {
    console.log(books);
}

function markAsRead() {
    const book = books.find(book => book.title === title);
    if (book) {
        book.isread = true;
    }
}

while(running) {
    const choice = prompt (`
        Book Tracker
        1. Add Book
        2. List Books
        3. Mark Book as Read
        4. Exit
        Enter your choice:`);

    switch (choice) {
        case "1":
            addBook();
            break;

        case "2":
            listBooks();
            break;

        case "3":
            const title = prompt("Enter the title of the book to mark as read");
            markAsRead(title);
            break;

        case "4":
            running = false;
            alert("Goodbye!");
            break;
            
        default: 
            alert("invalid choice");
    }
}