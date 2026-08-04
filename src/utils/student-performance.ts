export interface StudentPerformanceSummary {
  averagePercentage: number;
  averageGrade: 'A' | 'B' | 'C' | 'D' | 'F';
  completedAssessments: number;
}

export function summarizeStudentPerformance(results: Array<{ marks: number; totalMarks: number }>): StudentPerformanceSummary {
  if (results.length === 0) {
    return {
      averagePercentage: 0,
      averageGrade: 'F',
      completedAssessments: 0,
    };
  }

  const averagePercentage = results.reduce((sum, item) => sum + (item.marks / item.totalMarks) * 100, 0) / results.length;
  const roundedPercentage = Number(averagePercentage.toFixed(1));

  let averageGrade: StudentPerformanceSummary['averageGrade'] = 'F';
  if (roundedPercentage >= 90) averageGrade = 'A';
  else if (roundedPercentage >= 80) averageGrade = 'B';
  else if (roundedPercentage >= 70) averageGrade = 'C';
  else if (roundedPercentage >= 60) averageGrade = 'D';

  return {
    averagePercentage: roundedPercentage,
    averageGrade,
    completedAssessments: results.length,
  };
}
