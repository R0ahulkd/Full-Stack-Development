class User {
    constructor(name,email,pass) {
        this.name = name;
        this.email = email;
        this.pass = pass;
    }
    get modifiedName() { // Getter
        return user.name[0].toUpperCase() + user.name.slice(1);
    }

    set updatedName(name) { // Setter (Only take one variable at a time)
        this.name = name;
    }
}

const user = new User("Rahul","rahul@gmail.com","pass123");
console.log(user.modifiedName);
user.updatedName = "Rahul Chauhan";
console.log(user);