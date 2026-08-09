import { History, Trash2, X } from 'lucide-react';
import { AnalysisResult } from '../types/analysis';

interface HistoryModalProps {
  isOpen: boolean;
  history: AnalysisResult[];
  onClose: () => void;
  onDelete: (id: string) => void;
  onClearAll: () => void;
}

export default function HistoryModal({
  isOpen,
  history,
  onClose,
  onDelete,
  onClearAll
}: HistoryModalProps) {

  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">

      <div
        className="bg-white rounded-2xl p-6 max-w-3xl w-full shadow-xl relative max-h-[80vh] flex flex-col"
      >

        {/* CLOSE BUTTON */}

        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-neutral-400 hover:text-neutral-600 hover:bg-neutral-100 rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>


        {/* HEADER */}

        <div className="flex items-center justify-between mb-6 pr-8">

          <h3 className="text-xl font-bold text-neutral-900 flex items-center gap-2">
            <History className="w-5 h-5" />
            Scan History
          </h3>

          {history.length > 0 && (
            <button
              onClick={onClearAll}
              className="text-sm text-red-600 hover:text-red-700 font-medium flex items-center gap-1"
            >
              <Trash2 className="w-4 h-4" />
              Clear All
            </button>
          )}

        </div>


        {/* HISTORY CONTENT */}

        <div className="overflow-y-auto flex-1 pr-2 space-y-4">

          {history.length === 0 ? (

            /* EMPTY STATE */

            <div className="text-center py-12 text-neutral-500">

              <History className="w-12 h-12 mx-auto text-neutral-300 mb-3" />

              <p>
                No scan history found.
              </p>

              <p className="text-sm mt-1">
                Scanned logos will appear here.
              </p>

            </div>

          ) : (

            /* HISTORY LIST */

            history.map((item) => (

              <div
                key={item.id}
                className="bg-neutral-50 border border-neutral-200 rounded-xl p-4 flex gap-4 items-start relative group"
              >

                {/* LOGO IMAGE */}

                {item.imageUrl && (
                  <img
                    src={item.imageUrl}
                    alt={item.brandName}
                    className="w-20 h-20 object-contain bg-white rounded-lg border border-neutral-200 shrink-0"
                  />
                )}


                {/* HISTORY INFORMATION */}

                <div className="flex-1 min-w-0">

                  <div className="flex items-start justify-between gap-2">

                    <h4 className="font-bold text-neutral-900 truncate">
                      {item.brandName}
                    </h4>

                    <span
                      className={`text-xs font-bold px-2 py-1 rounded-full shrink-0 ${
                        item.similarityPercentage >= 90
                          ? 'bg-emerald-100 text-emerald-700'
                          : item.similarityPercentage >= 70
                            ? 'bg-amber-100 text-amber-700'
                            : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {item.similarityPercentage}% Match
                    </span>

                  </div>


                  <p className="text-sm text-neutral-600 mt-1 line-clamp-2">
                    {item.companyInfo}
                  </p>


                  <p className="text-xs text-neutral-400 mt-2">
                    {item.scannedAt?.toDate
                      ? item.scannedAt.toDate().toLocaleDateString()
                      : 'Just now'}
                  </p>

                </div>


                {/* DELETE BUTTON */}

                <button
                  onClick={() => {
                    if (item.id) {
                      onDelete(item.id);
                    }
                  }}
                  className="opacity-0 group-hover:opacity-100 absolute bottom-4 right-4 p-2 text-neutral-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                  title="Delete item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>

              </div>

            ))

          )}

        </div>

      </div>

    </div>
  );
}