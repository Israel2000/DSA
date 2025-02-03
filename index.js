const student = ["john", "doe", "eric", "jane"];

const findStudent = (allStudents, studentName) => {
    for (let i = 0; i < allStudents.length; i++) {
        if (allStudents[i] === studentName) {
            console.log(`found ${studentName} at index ${i}`);
        }
    }
}

findStudent(student, "eric");