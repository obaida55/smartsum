export interface Translations {
  app: {
    name: string;
    tagline: string;
    version: string;
  };
  nav: {
    newSummary: string;
    history: string;
    settings: string;
    openMenu: string;
    closeMenu: string;
  };
  header: {
    workspaceTitle: string;
    historyTitle: string;
    settingsTitle: string;
    languageLabel: string;
  };
  workspace: {
    heading: string;
    description: string;
    inputModeText: string;
    inputModeFile: string;
    textLabel: string;
    textPlaceholder: string;
    characters: string;
    words: string;
    clear: string;
    loadSample: string;
    uploadTitle: string;
    uploadSubtitle: string;
    uploadFormats: string;
    processingFile: string;
    browseFiles: string;
    removeFile: string;
    selectedFile: string;
    optionsHeading: string;
    lengthLabel: string;
    lengthShort: string;
    lengthMedium: string;
    lengthDetailed: string;
    outputLanguageLabel: string;
    langEnglish: string;
    langArabic: string;
    includeKeyPoints: string;
    includeKeyPointsHint: string;
    summarizeAction: string;
    summarizingAction: string;
    updateSummaryAction: string;
    summarizeAgain: string;
    resetWorkspace: string;
    sourceSectionTitle: string;
    validation: {
      emptyText: string;
      textTooLong: string;
      noFileSelected: string;
      invalidFileType: string;
      fileTooLarge: string;
    };
    errors: {
      title: string;
      aiNotConfigured: string;
      aiRateLimited: string;
      aiAuthError: string;
      aiInvalidResponse: string;
      aiProviderError: string;
      networkError: string;
      validationError: string;
      emptyDocumentText: string;
      pdfExtractionFailed: string;
      unknownError: string;
    };
  };
  results: {
    heading: string;
    keyPointsHeading: string;
    copy: string;
    copied: string;
    downloadTxt: string;
    summarizeAgain: string;
    loadingTitle: string;
    loadingDescription: string;
    emptyTitle: string;
    emptyDescription: string;
    sourcePrefix: string;
    downloadFilename: string;
  };
  history: {
    heading: string;
    description: string;
    emptyTitle: string;
    emptyDescription: string;
    emptyNote: string;
    startSummarizing: string;
    clearAll: string;
    deleteItem: string;
    savedCount: string;
  };
  settings: {
    heading: string;
    description: string;
    interfaceSection: string;
    interfaceLanguage: string;
    interfaceLanguageHint: string;
    defaultsSection: string;
    defaultLength: string;
    defaultLengthHint: string;
    defaultOutputLanguage: string;
    defaultOutputLanguageHint: string;
    defaultKeyPoints: string;
    defaultKeyPointsHint: string;
    savedNotice: string;
    resetDefaults: string;
  };
}
