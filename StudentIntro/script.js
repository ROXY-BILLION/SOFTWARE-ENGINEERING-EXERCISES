const student = {
    name: "Alex",
    course: "Software Engineering",
    introduce: function () {
        console.log(`My name is ${this.name}`)
    }
}
student.introduce()