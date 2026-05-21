class Person {
    constructor(surname, name, age) {
        this.surname = surname;
        this.name = name;
        this.age = age;
    }

  
    changeName(newName) {
        this.name = newName;
    }
}

class Admin extends Person {
    constructor(surname, name, age, role, salary) {
        super(surname, name, age);
        this.role = role;
        this.salary = salary;
    }
}

class Player extends Person {
    constructor(surname, name, age, id) {
        super(surname, name, age);
        this.id = id;
    }
}
