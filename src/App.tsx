import React, { useState } from 'react';

// Hooks
import { useAuth } from './hooks/useAuth';
import { useCamera } from './hooks/useCamera';
import { useHistory } from './hooks/useHistory';

// Services
import { analyzeLogoWithGemini } from './services/geminiService';
import { saveAnalysisToHistory } from './services/historyService';
import { reportSuspiciousLogo } from './services/reportService';

// Components
import Header from './components/Header';
import Footer from './components/Footer';
import LogoUploader from './components/LogoUploader';
import AnalysisResult from './components/AnalysisResult';
import HowItWorksModal from './components/HowItWorksModal';
import AboutModal from './components/AboutModal';
import HistoryModal from './components/HistoryModal';

// Types
import {
  AnalysisResult as AnalysisResultType
} from './types/analysis';


export default function App() {

  // --------------------------------------------------
  // AUTHENTICATION
  // --------------------------------------------------

  const { user } = useAuth();


  // --------------------------------------------------
  // HISTORY
  // --------------------------------------------------

  const {
    history,
    deleteHistoryItem,
    clearAllHistory
  } = useHistory(user);


  // --------------------------------------------------
  // CAMERA
  // --------------------------------------------------

  const {
    videoRef,
    canvasRef,
    isCameraActive,
    startCamera,
    stopCamera,
    capturePhoto
  } = useCamera();


  // --------------------------------------------------
  // LOGO / ANALYSIS STATE
  // --------------------------------------------------

  const [selectedFile, setSelectedFile] =
    useState<File | null>(null);

  const [previewUrl, setPreviewUrl] =
    useState<string | null>(null);

  const [isAnalyzing, setIsAnalyzing] =
    useState(false);

  const [analysis, setAnalysis] =
    useState<AnalysisResultType | null>(null);

  const [error, setError] =
    useState<string | null>(null);


  // --------------------------------------------------
  // REPORT STATE
  // --------------------------------------------------

  const [isReporting, setIsReporting] =
    useState(false);

  const [reportSuccess, setReportSuccess] =
    useState(false);


  // --------------------------------------------------
  // MODAL STATE
  // --------------------------------------------------

  const [showHowItWorks, setShowHowItWorks] =
    useState(false);

  const [showAbout, setShowAbout] =
    useState(false);

  const [showHistory, setShowHistory] =
    useState(false);


  // --------------------------------------------------
  // FILE SELECT
  // --------------------------------------------------

  const handleFileSelect = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {

    const file = e.target.files?.[0];

    if (!file) {
      return;
    }


    setSelectedFile(file);

    const url = URL.createObjectURL(file);

    setPreviewUrl(url);

    setAnalysis(null);

    setError(null);

    setReportSuccess(false);

  };


  // --------------------------------------------------
  // DRAG AND DROP
  // --------------------------------------------------

  const handleDrop = (
    e: React.DragEvent<HTMLDivElement>
  ) => {

    e.preventDefault();

    const file = e.dataTransfer.files?.[0];

    if (
      !file ||
      !file.type.startsWith('image/')
    ) {
      return;
    }


    setSelectedFile(file);

    const url = URL.createObjectURL(file);

    setPreviewUrl(url);

    setAnalysis(null);

    setError(null);

    setReportSuccess(false);

  };


  // --------------------------------------------------
  // START CAMERA
  // --------------------------------------------------

  const handleStartCamera = async () => {

    try {

      await startCamera();

      setSelectedFile(null);

      setPreviewUrl(null);

      setAnalysis(null);

      setError(null);

      setReportSuccess(false);

    } catch (err: any) {

      console.error(
        'Camera error:',
        err
      );

      setError(
        err.message ||
        'Failed to access camera'
      );

    }

  };


  // --------------------------------------------------
  // CAPTURE PHOTO
  // --------------------------------------------------

  const handleCapturePhoto = async () => {

    try {

      const file = await capturePhoto();

      if (!file) {
        return;
      }


      setSelectedFile(file);

      const url = URL.createObjectURL(file);

      setPreviewUrl(url);

      setAnalysis(null);

      setError(null);

      setReportSuccess(false);

    } catch (err: any) {

      console.error(
        'Capture error:',
        err
      );

      setError(
        err.message ||
        'Failed to capture photo'
      );

    }

  };


  // --------------------------------------------------
  // ANALYZE LOGO
  // --------------------------------------------------

  const analyzeLogo = async () => {

    if (!selectedFile) {
      return;
    }


    setIsAnalyzing(true);

    setError(null);


    try {

      const {
        result,
        base64Data
      } = await analyzeLogoWithGemini(
        selectedFile
      );


      // Show result on screen
      setAnalysis(result);


      // Save result to history if user is logged in
      if (user) {

        try {

          await saveAnalysisToHistory(
            user.uid,
            result,
            selectedFile,
            base64Data
          );

        } catch (historyError) {

          console.error(
            'Failed to save history:',
            historyError
          );

        }

      }

    } catch (err: any) {

      console.error(
        'Error analyzing logo:',
        err
      );

      setError(
        err.message ||
        'Failed to analyze logo'
      );

    } finally {

      setIsAnalyzing(false);

    }

  };


  // --------------------------------------------------
  // REPORT LOGO
  // --------------------------------------------------

  const reportLogo = async () => {

    if (!analysis) {
      return;
    }


    setIsReporting(true);

    setError(null);


    try {

      await reportSuspiciousLogo(
        analysis
      );


      setReportSuccess(true);

    } catch (err: any) {

      console.error(
        'EmailJS Error:',
        err
      );

      setError(
        'Failed to send report. Please try again.'
      );

    } finally {

      setIsReporting(false);

    }

  };


  // --------------------------------------------------
  // UI
  // --------------------------------------------------

  return (

    <div className="min-h-screen flex flex-col bg-neutral-50 text-neutral-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">


      {/* ==================================================
          HEADER
          ================================================== */}

      <Header

        user={user}

        onHowItWorks={() =>
          setShowHowItWorks(true)
        }

        onAbout={() =>
          setShowAbout(true)
        }

        onHistory={() =>
          setShowHistory(true)
        }

      />


      {/* ==================================================
          MAIN
          ================================================== */}

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">


        {/* PAGE INTRO */}

        <div className="text-center max-w-2xl mx-auto mb-12">

          <h2 className="text-4xl font-bold tracking-tight text-neutral-900 mb-4">

            Identify and verify any brand logo

          </h2>


          <p className="text-lg text-neutral-600">

            Upload a logo to instantly discover its brand identity, history, and check for potential modifications or inauthenticity.

          </p>

        </div>


        {/* ==================================================
            CONTENT GRID
            ================================================== */}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">


          {/* LOGO UPLOADER */}

          <LogoUploader

            selectedFile={selectedFile}

            previewUrl={previewUrl}

            isAnalyzing={isAnalyzing}

            error={error}

            isCameraActive={isCameraActive}


            videoRef={videoRef}

            canvasRef={canvasRef}


            startCamera={
              handleStartCamera
            }

            stopCamera={
              stopCamera
            }

            capturePhoto={
              handleCapturePhoto
            }


            handleFileSelect={
              handleFileSelect
            }

            handleDrop={
              handleDrop
            }


            analyzeLogo={
              analyzeLogo
            }

          />


          {/* ANALYSIS RESULT */}

          <AnalysisResult

            analysis={analysis}

            isReporting={isReporting}

            reportSuccess={reportSuccess}

            reportLogo={reportLogo}

          />

        </div>

      </main>


      {/* ==================================================
          FOOTER
          ================================================== */}

      <Footer />


      {/* ==================================================
          HOW IT WORKS MODAL
          ================================================== */}

      <HowItWorksModal

        isOpen={
          showHowItWorks
        }

        onClose={() =>
          setShowHowItWorks(false)
        }

      />


      {/* ==================================================
          ABOUT MODAL
          ================================================== */}

      <AboutModal

        isOpen={
          showAbout
        }

        onClose={() =>
          setShowAbout(false)
        }

      />


      {/* ==================================================
          HISTORY MODAL
          ================================================== */}

      <HistoryModal

        isOpen={
          showHistory
        }

        history={
          history
        }

        onClose={() =>
          setShowHistory(false)
        }

        onDelete={
          deleteHistoryItem
        }

        onClearAll={
          clearAllHistory
        }

      />

    </div>

  );
}