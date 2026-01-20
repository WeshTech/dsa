const students = ["Jordan", "Alex", "Taylor", "Morgan", "Casey"];

const findStudent = (students: string[], name: string): string => {
  for (let student of students) {
    if (student === name) {
      return `Student ${name} has been found`;
    }
  }
  return "Student was not found";
};

console.log(findStudent(students, "Taylor"));
