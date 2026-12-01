class User {
    constructor(name,email,pass) {
        this.name = name;
        this.email = email;
        this.pass = pass;
    }
    get modifiedName() {
        return "User Name is - " + this.name;
    }

    set updatedName(val) {
        this.name = val.name;
        this.pass = val.pass;
    }
}

const user = new User("Rahul","rahul@gmail.com","pass123");
user.updatedName = {name : "new Rahul", pass : "newPass123"}
console.log(user);