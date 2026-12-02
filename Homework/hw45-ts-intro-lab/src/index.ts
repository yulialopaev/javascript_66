const title: string = "Harry Potter";
const author: string = "J.K. Rowling";
const isAvailable: boolean = false;

function getBookInfo(title: string, author: string): string {
    return `${title} - ${author}`;
}

const getAvailabilityMessage = (isAvailable: boolean): string => {
    return isAvailable ? "Книга доступна" : "Книга выдана";
}

console.log(getBookInfo(title, author));
console.log(getAvailabilityMessage(isAvailable));