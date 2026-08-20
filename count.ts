import { initialSubjects } from './src/data/initialData';

console.log("Khối 3 subjects:");
initialSubjects.forEach(s => {
  if (s.defaultPeriodsByGrade[3]) console.log(`${s.code}: ${s.defaultPeriodsByGrade[3]}`);
});
console.log("Khối 4 subjects:");
initialSubjects.forEach(s => {
  if (s.defaultPeriodsByGrade[4]) console.log(`${s.code}: ${s.defaultPeriodsByGrade[4]}`);
});
