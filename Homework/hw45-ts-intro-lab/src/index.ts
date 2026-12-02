const title: string = "Harry Potter";
const author: string = "J.K. Rowling";
const isAvailable: boolean = false;

type Book = {
    title: string;
    author: string;
    isAvailable: boolean;
}

const book: Book = {
    title: "Game of Thrones",
    author: "George R. R. Martin",
    isAvailable: true
}

function getBookInfo(title: string, author: string): string {
    return `${title} - ${author}`;
}

const getAvailabilityMessage = (isAvailable: boolean): string => {
    return isAvailable ? "Книга доступна" : "Книга выдана";
}

console.log(getBookInfo(title, author));
console.log(getAvailabilityMessage(isAvailable));


function getTypeBookInfo(book: Book): string {
    return `${book.title} - ${book.author}`;
}

function getTypeAvailabilityMessage(book: Book): string {
    return book.isAvailable ? "Книга доступна" : "Книга выдана";
}

console.log(getTypeBookInfo(book));
console.log(getTypeAvailabilityMessage(book));