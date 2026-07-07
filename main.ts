interface Person {
  name: string;
  age: number;
  email?: string;
}

let person: Person = {
  name: "Cal",
  age: 38
};

let newPerson: Person = {
    name: "Bob",
    age: 24,
    email: "abc@test.com"
};

function greetPerson(person: Person): string{
    return `Hello, ${person.name}! You are ${person.age}.`;
    }
