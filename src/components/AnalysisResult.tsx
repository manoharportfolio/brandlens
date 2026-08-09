import { motion } from 'motion/react';
import {
  ShieldAlert,
  CheckCircle,
  AlertTriangle,
  Loader2
} from 'lucide-react';

import { AnalysisResult as AnalysisResultType } from '../types/analysis';

interface AnalysisResultProps {
  analysis: AnalysisResultType | null;
  isReporting: boolean;
  reportSuccess: boolean;
  reportLogo: () => void;
}

export default function AnalysisResult({
  analysis,
  isReporting,
  reportSuccess,
  reportLogo
}: AnalysisResultProps) {

  return (
    <div className="lg:col-span-7">

      {analysis ? (

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-sm border border-neutral-200 overflow-hidden"
        >

          {/* HEADER */}

          <div className="p-6 sm:p-8 border-b border-neutral-100">

            <div className="flex items-start justify-between gap-4">

              <div>

                <h2 className="text-3xl font-bold tracking-tight text-neutral-900">
                  {analysis.brandName}
                </h2>

                <p className="text-neutral-500 mt-1 text-lg">
                  Brand Analysis Report
                </p>

              </div>

              {/* SIMILARITY SCORE */}

              <div className="text-right">

                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-100 text-sm font-medium text-neutral-700 mb-2">
                  Similarity Score
                </div>

                <div className="flex items-baseline justify-end gap-1">

                  <span
                    className={`text-3xl font-bold tracking-tight ${
                      analysis.similarityPercentage >= 90
                        ? 'text-emerald-600'
                        : analysis.similarityPercentage >= 70
                          ? 'text-amber-600'
                          : 'text-red-600'
                    }`}
                  >
                    {analysis.similarityPercentage}%
                  </span>

                </div>

              </div>

            </div>

          </div>

          {/* ANALYSIS DETAILS */}

          <div className="p-6 sm:p-8 space-y-8">

            {/* COMPANY INFORMATION */}

            <section>

              <h3 className="text-sm font-semibold text-neutral-900 uppercase tracking-wider mb-3">
                Company Information
              </h3>

              <p className="text-neutral-700 leading-relaxed">
                {analysis.companyInfo}
              </p>

            </section>

            {/* FOUNDING BACKGROUND */}

            <section>

              <h3 className="text-sm font-semibold text-neutral-900 uppercase tracking-wider mb-3">
                Founding Background
              </h3>

              <p className="text-neutral-700 leading-relaxed">
                {analysis.foundingBackground}
              </p>

            </section>

            {/* SYMBOLIC MEANING */}

            <section>

              <h3 className="text-sm font-semibold text-neutral-900 uppercase tracking-wider mb-3">
                Symbolic Meaning
              </h3>

              <p className="text-neutral-700 leading-relaxed">
                {analysis.symbolicMeaning}
              </p>

            </section>

            {/* AUTHENTICITY ASSESSMENT */}

            <div
              className={`p-5 rounded-xl border ${
                analysis.similarityPercentage >= 90
                  ? 'bg-emerald-50 border-emerald-100'
                  : analysis.similarityPercentage >= 70
                    ? 'bg-amber-50 border-amber-100'
                    : 'bg-red-50 border-red-100'
              }`}
            >

              <div className="flex items-start gap-3">

                {/* ICON */}

                {analysis.similarityPercentage >= 90 ? (

                  <CheckCircle className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />

                ) : analysis.similarityPercentage >= 70 ? (

                  <AlertTriangle className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />

                ) : (

                  <ShieldAlert className="w-6 h-6 text-red-600 shrink-0 mt-0.5" />

                )}

                {/* TEXT */}

                <div>

                  <h4
                    className={`font-medium ${
                      analysis.similarityPercentage >= 90
                        ? 'text-emerald-900'
                        : analysis.similarityPercentage >= 70
                          ? 'text-amber-900'
                          : 'text-red-900'
                    }`}
                  >
                    Authenticity Assessment
                  </h4>

                  <p
                    className={`mt-1 text-sm ${
                      analysis.similarityPercentage >= 90
                        ? 'text-emerald-700'
                        : analysis.similarityPercentage >= 70
                          ? 'text-amber-700'
                          : 'text-red-700'
                    }`}
                  >
                    {analysis.originalityInterpretation}
                  </p>

                </div>

              </div>

            </div>

          </div>

          {/* REPORT SECTION */}

          <div className="p-6 sm:p-8 bg-neutral-50 border-t border-neutral-100">

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">

              <p className="text-sm text-neutral-500">
                Does this logo look suspicious or misleading?
              </p>

              <button
                onClick={reportLogo}
                disabled={isReporting || reportSuccess}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
                  reportSuccess
                    ? 'bg-emerald-100 text-emerald-700 cursor-default'
                    : 'bg-white border border-neutral-300 text-neutral-700 hover:bg-neutral-50 hover:text-neutral-900 shadow-sm'
                }`}
              >

                {reportSuccess ? (

                  <>
                    <CheckCircle className="w-4 h-4" />
                    Report Submitted
                  </>

                ) : isReporting ? (

                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Submitting...
                  </>

                ) : (

                  <>
                    <ShieldAlert className="w-4 h-4" />
                    Report Suspicious Logo
                  </>

                )}

              </button>

            </div>

          </div>

        </motion.div>

      ) : (

        /* NO ANALYSIS STATE */

        <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-center p-8 border-2 border-dashed border-neutral-200 rounded-2xl bg-neutral-50/50">

          <div className="w-16 h-16 bg-white rounded-full shadow-sm border border-neutral-100 flex items-center justify-center mb-4">

            <SearchIcon />

          </div>

          <h3 className="text-lg font-medium text-neutral-900 mb-2">
            No Analysis Yet
          </h3>

          <p className="text-neutral-500 max-w-sm">
            Upload a logo image and click "Analyze Logo" to see the brand details, history, and authenticity assessment here.
          </p>

        </div>

      )}

    </div>
  );
}


/* Small icon component for the empty state */

function SearchIcon() {
  return (
    <svg
      className="w-8 h-8 text-neutral-300"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <circle
        cx="11"
        cy="11"
        r="8"
        strokeWidth="2"
      />

      <path
        d="m21 21-4.3-4.3"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}