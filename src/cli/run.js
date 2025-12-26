import { runAssessment } from '../services/assessmentService.js';
import { fetchAllPatients } from '../services/patientService.js';
import { submitAssessment } from '../services/submitService.js';

const shouldSubmit = process.argv.includes('--submit');
const results = await runAssessment(fetchAllPatients);

console.log(
  JSON.stringify(
    {
      results,
      counts: {
        high_risk: results.high_risk_patients.length,
        fever: results.fever_patients.length,
        data_quality: results.data_quality_issues.length
      }
    },
    null,
    2
  )
);

if (shouldSubmit) {
  const response = await submitAssessment(results);
  console.log(JSON.stringify({ response }, null, 2));
}
