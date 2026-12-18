type TicketCategory = "standard" | "student" | "vip";

type Ticket = {
    category: TicketCategory;
    price: number;
    isPaid: boolean;
}



const ticket: Ticket = {
    category: "standard",
    price: -1200,
    isPaid: false,
}

console.log("Program executed");
console.log(ticket);



