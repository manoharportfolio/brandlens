import emailjs from '@emailjs/browser';

import {
  AnalysisResult as AnalysisResultType
} from '../types/analysis';


export async function reportSuspiciousLogo(
  analysis: AnalysisResultType
): Promise<void> {

  const templateParams = {

    brand_name:
      analysis.brandName,

    similarity_percentage:
      analysis.similarityPercentage,

    company_info:
      analysis.companyInfo,

    symbolic_meaning:
      analysis.symbolicMeaning,

    originality_interpretation:
      analysis.originalityInterpretation,

    message:
      `Suspicious Logo Report:
Brand: ${analysis.brandName}
Similarity: ${analysis.similarityPercentage}%
Interpretation: ${analysis.originalityInterpretation}
Company Info: ${analysis.companyInfo}`

  };


  await emailjs.send(

    'service_z1dg0hz',

    'template_5mryj7e',

    templateParams,

    '9eTKwirHBfUAS1VMX'

  );

}