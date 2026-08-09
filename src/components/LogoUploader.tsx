import {
  Upload,
  Search,
  Loader2,
  Camera,
  X,
  AlertTriangle
} from 'lucide-react';

interface LogoUploaderProps {
  selectedFile: File | null;
  previewUrl: string | null;
  isAnalyzing: boolean;
  error: string | null;
  isCameraActive: boolean;

  videoRef: React.RefObject<HTMLVideoElement>;
  canvasRef: React.RefObject<HTMLCanvasElement>;

  startCamera: () => void;
  stopCamera: () => void;
  capturePhoto: () => void;

  handleFileSelect: (
    e: React.ChangeEvent<HTMLInputElement>
  ) => void;

  handleDrop: (
    e: React.DragEvent<HTMLDivElement>
  ) => void;

  analyzeLogo: () => void;
}

export default function LogoUploader({
  selectedFile,
  previewUrl,
  isAnalyzing,
  error,
  isCameraActive,

  videoRef,
  canvasRef,

  startCamera,
  stopCamera,
  capturePhoto,

  handleFileSelect,
  handleDrop,

  analyzeLogo
}: LogoUploaderProps) {

  return (
    <div className="lg:col-span-5 space-y-6">

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-200">

        <h3 className="text-lg font-medium text-neutral-900 mb-4">
          Upload Logo
        </h3>

        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
          className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-colors ${
            previewUrl
              ? 'border-indigo-200 bg-indigo-50/50'
              : 'border-neutral-300 hover:border-neutral-400 bg-neutral-50'
          }`}
        >

          {/* CAMERA ACTIVE */}
          {isCameraActive ? (

            <div className="space-y-4">

              <div className="relative rounded-lg overflow-hidden bg-black aspect-video flex items-center justify-center">

                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  className="w-full h-full object-cover"
                />

                <canvas
                  ref={canvasRef}
                  className="hidden"
                />

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    stopCamera();
                  }}
                  className="absolute top-2 right-2 p-2 bg-black/50 hover:bg-black/70 text-white rounded-full transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  capturePhoto();
                }}
                className="w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
              >
                <Camera className="w-5 h-5" />
                Take Photo
              </button>

            </div>

          ) : previewUrl ? (

            /* IMAGE PREVIEW */
            <div className="space-y-4">

              <img
                src={previewUrl}
                alt="Logo preview"
                className="max-h-48 mx-auto object-contain rounded-lg"
              />

              <div className="flex gap-2 justify-center">

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    startCamera();
                  }}
                  className="px-4 py-2 bg-white border border-neutral-300 text-neutral-700 hover:bg-neutral-50 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
                >
                  <Camera className="w-4 h-4" />
                  Retake
                </button>

                <button
                  onClick={(e) => {
                    e.stopPropagation();

                    const input = document.createElement('input');

                    input.type = 'file';
                    input.accept = 'image/*';

                    input.onchange = (e: any) => {
                      handleFileSelect(e);
                    };

                    input.click();
                  }}
                  className="px-4 py-2 bg-white border border-neutral-300 text-neutral-700 hover:bg-neutral-50 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
                >
                  <Upload className="w-4 h-4" />
                  Upload New
                </button>

              </div>

            </div>

          ) : (

            /* EMPTY STATE */
            <div className="space-y-6">

              <div className="mx-auto w-16 h-16 bg-white rounded-full shadow-sm border border-neutral-200 flex items-center justify-center">
                <Camera className="w-8 h-8 text-neutral-400" />
              </div>

              <div>
                <p className="text-base font-medium text-neutral-900">
                  Scan a logo
                </p>

                <p className="text-sm text-neutral-500 mt-1">
                  Take a photo or upload an image
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 justify-center">

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    startCamera();
                  }}
                  className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
                >
                  <Camera className="w-5 h-5" />
                  Open Camera
                </button>

                <button
                  onClick={(e) => {
                    e.stopPropagation();

                    const input = document.createElement('input');

                    input.type = 'file';
                    input.accept = 'image/*';

                    input.onchange = (e: any) => {
                      handleFileSelect(e);
                    };

                    input.click();
                  }}
                  className="px-6 py-2.5 bg-white border border-neutral-300 text-neutral-700 hover:bg-neutral-50 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
                >
                  <Upload className="w-5 h-5" />
                  Upload Image
                </button>

              </div>

            </div>

          )}

        </div>

        {/* ANALYZE BUTTON */}

        <button
          onClick={analyzeLogo}
          disabled={!selectedFile || isAnalyzing}
          className={`w-full mt-6 py-3 px-4 rounded-xl font-medium flex items-center justify-center gap-2 transition-all ${
            !selectedFile || isAnalyzing
              ? 'bg-neutral-100 text-neutral-400 cursor-not-allowed'
              : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm hover:shadow'
          }`}
        >

          {isAnalyzing ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Analyzing Logo...
            </>
          ) : (
            <>
              <Search className="w-5 h-5" />
              Analyze Logo
            </>
          )}

        </button>

        {/* ERROR */}

        {error && (
          <div className="mt-4 p-4 bg-red-50 text-red-700 rounded-xl text-sm flex items-start gap-3 border border-red-100">

            <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />

            <p>{error}</p>

          </div>
        )}

      </div>

    </div>
  );
}