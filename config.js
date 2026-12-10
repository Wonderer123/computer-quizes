/* Quiz settings.
   sheetUrl: paste your Google Apps Script "Web app" URL here to save every attempt to a Google Sheet
   (see README.md → "Results in Google Sheet"). Leave it empty and results are kept only on the quiz-taker's device. */
window.QUIZ_CONFIG = {
  sheetUrl: "",
  examMinutes: 15,     // RRB Mains Computer section: 15 minutes
  marksPerQ: 0.5,      // 40 questions = 20 marks
  negPerQ: 0.125       // 1/4 of 0.5
};
