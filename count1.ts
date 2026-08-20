import { initialSubjects } from './src/data/initialData';
console.log("Khối 1 subjects:");
let total = 0;
initialSubjects.forEach(s => {
  if (s.defaultPeriodsByGrade[1]) {
    console.log(`${s.code}: ${s.defaultPeriodsByGrade[1]}`);
    total += s.defaultPeriodsByGrade[1];
  }
});
console.log(`Total: ${total}`);
