import { initialTeachers } from './src/data/initialData';
initialTeachers.forEach(t => {
  if (t.role !== 'homeroom') {
    console.log(`${t.name} (${t.subjectIds.join(',')}) -> ${t.assignedClassIds?.length || 'POOL'}`);
  }
});
