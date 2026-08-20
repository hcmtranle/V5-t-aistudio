import { initialClasses, initialSubjects, initialTeachers } from './src/data/initialData';

const gradeQuotas = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
for (const subj of initialSubjects) {
  for (let g = 1; g <= 5; g++) {
    if (subj.defaultPeriodsByGrade[g]) {
      gradeQuotas[g] += subj.defaultPeriodsByGrade[g];
    }
  }
}
console.log(gradeQuotas);
