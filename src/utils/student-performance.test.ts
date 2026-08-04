import { describe, expect, it } from 'vitest';
import { summarizeStudentPerformance } from './student-performance';

describe('summarizeStudentPerformance', () => {
  it('computes the average percentage and grade from multiple results', () => {
    const summary = summarizeStudentPerformance([
      { marks: 85, totalMarks: 100 },
      { marks: 60, totalMarks: 100 },
    ]);

    expect(summary.averagePercentage).toBe(72.5);
    expect(summary.averageGrade).toBe('C');
    expect(summary.completedAssessments).toBe(2);
  });

  it('returns zeroed values for no results', () => {
    const summary = summarizeStudentPerformance([]);

    expect(summary.averagePercentage).toBe(0);
    expect(summary.averageGrade).toBe('F');
    expect(summary.completedAssessments).toBe(0);
  });
});
