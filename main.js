function studentData() {

    let names = [];
    let rolls = [];
    let classes = [];

    for (let i = 0; i < 3; i++) {

        
        names[i] = prompt("Enter student name " + (i + 1));

        rolls[i] = Math.floor(Math.random() * 100) + 1;

       
        classes[i] = Math.floor(Math.random() * 10) + 1;
    }

    document.write("<h3>Student Record</h3>");

    for (let i = 0; i < names.length; i++) {
        document.write(
            "Name: " + names[i] + "<br>" +
            "Roll No: " + rolls[i] + "<br>" +
            "Class: " + classes[i] + "<br><br>"
        );
    }
}

studentData();