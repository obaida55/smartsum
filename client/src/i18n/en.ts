import type { Translations } from './types';

export const en: Translations = {
  app: {
    name: 'SmartSum',
    tagline: 'Editorial Summary Workspace',
    version: 'v1.0.0',
  },
  nav: {
    newSummary: 'New Summary',
    history: 'History',
    settings: 'Settings',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
  },
  header: {
    workspaceTitle: 'New Summary',
    historyTitle: 'History',
    settingsTitle: 'Settings',
    languageLabel: 'Interface language',
  },
  workspace: {
    heading: 'Summarize text or documents',
    description:
      'Paste an article, lecture notes, or report to generate a concise, structured summary in Arabic or English.',
    inputModeText: 'Paste Text',
    inputModeFile: 'Upload File',
    textLabel: 'Source text',
    textPlaceholder:
      'Paste your article, report, meeting notes, or study material here...',
    characters: 'characters',
    words: 'words',
    clear: 'Clear',
    loadSample: 'Insert sample text',
    uploadTitle: 'Drop a PDF or TXT document here',
    uploadSubtitle: 'or browse from your computer',
    uploadFormats: 'Supported formats: PDF, TXT · Maximum size: 10 MB',
    processingFile: 'Extracting text and summarizing document...',
    browseFiles: 'Browse files',
    removeFile: 'Remove file',
    selectedFile: 'Selected document',
    optionsHeading: 'Summary options',
    lengthLabel: 'Length',
    lengthShort: 'Short',
    lengthMedium: 'Medium',
    lengthDetailed: 'Detailed',
    outputLanguageLabel: 'Output language',
    langEnglish: 'English',
    langArabic: 'Arabic',
    includeKeyPoints: 'Include key points',
    includeKeyPointsHint: 'Extract main takeaways as a structured list',
    summarizeAction: 'Summarize',
    summarizingAction: 'Summarizing...',
    updateSummaryAction: 'Update Summary',
    summarizeAgain: 'Summarize Again',
    resetWorkspace: 'Reset',
    sourceSectionTitle: 'Source',
    validation: {
      emptyText: 'Enter or paste text before generating a summary.',
      textTooLong:
        'Input exceeds the 50,000-character limit. Shorten the text and try again.',
      noFileSelected: 'Select a PDF or TXT file before generating a summary.',
      invalidFileType: 'Unsupported file format. Please upload a PDF or TXT file.',
      fileTooLarge: 'File exceeds the 10 MB limit. Please choose a smaller document.',
    },
    errors: {
      title: 'Unable to summarize',
      aiNotConfigured:
        'Gemini API key is not configured on the server. Add GEMINI_API_KEY to server/.env and restart the backend.',
      aiRateLimited:
        'Too many requests or API quota reached. Please wait a moment and try again.',
      aiAuthError:
        'Server AI credentials could not be verified. Check GEMINI_API_KEY in server/.env.',
      aiInvalidResponse:
        'The AI service returned an incomplete or malformed response. Please try summarizing again.',
      aiProviderError:
        'The AI service encountered an error while processing your request. Please try again shortly.',
      networkError:
        'Could not connect to the backend server. Ensure the server is running and try again.',
      validationError:
        'Please check your input text and summary options, then try again.',
      emptyDocumentText:
        'No readable text could be extracted from this file. Scanned image-only PDFs or blank files cannot be summarized.',
      pdfExtractionFailed:
        'Could not read this PDF file. Please verify the file is not corrupted or password-protected.',
      unknownError:
        'An unexpected error occurred while generating the summary. Please try again.',
    },
  },
  results: {
    heading: 'Summary',
    keyPointsHeading: 'Key Points',
    copy: 'Copy',
    copied: 'Copied',
    downloadTxt: 'Download TXT',
    summarizeAgain: 'Summarize Again',
    loadingTitle: 'Generating summary',
    loadingDescription: 'Structuring the main ideas and key takeaways...',
    emptyTitle: 'Your summary will appear here',
    emptyDescription:
      'Add text, choose your preferences, and select Summarize.',
    sourcePrefix: 'Source',
    downloadFilename: 'smartsum-summary.txt',
  },
  history: {
    heading: 'Saved Summaries',
    description:
      'Summaries generated in this browser are automatically saved locally for quick review, copying, or export.',
    emptyTitle: 'No saved summaries yet',
    emptyDescription:
      'Every summary you generate will be saved here automatically so you can revisit, copy, or download it anytime.',
    emptyNote:
      'History is stored locally in your browser and never uploaded to an external database.',
    startSummarizing: 'Start a New Summary',
    clearAll: 'Clear all',
    deleteItem: 'Delete summary',
    savedCount: 'saved',
  },
  settings: {
    heading: 'Workspace Preferences',
    description:
      'Configure your default interface language and summarization preferences. Changes are saved in your browser.',
    interfaceSection: 'Interface',
    interfaceLanguage: 'Interface language',
    interfaceLanguageHint:
      'Updates menus, labels, and reading direction (LTR / RTL). Independent from summary output language.',
    defaultsSection: 'Summarization Defaults',
    defaultLength: 'Default summary length',
    defaultLengthHint: 'Pre-selected level of detail when starting a new summary.',
    defaultOutputLanguage: 'Default output language',
    defaultOutputLanguageHint:
      'Pre-selected language for generated summaries, independent of the interface language.',
    defaultKeyPoints: 'Include key points by default',
    defaultKeyPointsHint:
      'Automatically enable structured bullet takeaways for new summaries.',
    savedNotice: 'Preferences saved',
    resetDefaults: 'Reset to defaults',
  },
};
