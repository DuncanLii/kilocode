// English runtime translations for autocomplete (huimacode:autocomplete.* namespace)
// Source: src/i18n/locales/en/huimacode.json → "autocomplete" section

export const dict = {
  "huimacode:autocomplete.statusBar.enabled": "$(huima-logo) Autocomplete",
  "huimacode:autocomplete.statusBar.snoozed": "snoozed",
  "huimacode:autocomplete.statusBar.warning": "$(warning) Autocomplete",
  "huimacode:autocomplete.statusBar.tooltip.basic": "Huima Code Autocomplete",
  "huimacode:autocomplete.statusBar.tooltip.disabled": "Huima Code Autocomplete (disabled)",
  "huimacode:autocomplete.statusBar.tooltip.noUsableProvider":
    "**No autocomplete model configured**\n\nTo enable autocomplete, add a profile with one of these supported providers: {{providers}}.\n\n[Open Settings]({{command}})",
  "huimacode:autocomplete.statusBar.tooltip.sessionTotal": "Session total cost:",
  "huimacode:autocomplete.statusBar.tooltip.provider": "Provider:",
  "huimacode:autocomplete.statusBar.tooltip.model": "Model:",
  "huimacode:autocomplete.statusBar.tooltip.profile": "Profile: ",
  "huimacode:autocomplete.statusBar.tooltip.defaultProfile": "Default",
  "huimacode:autocomplete.statusBar.tooltip.completionSummary":
    "Performed {{count}} completions between {{startTime}} and {{endTime}}, for a total cost of {{cost}}.",
  "huimacode:autocomplete.statusBar.tooltip.providerInfo": "Autocompletions provided by {{model}} via {{provider}}.",
  "huimacode:autocomplete.statusBar.cost.zero": "$0.00",
  "huimacode:autocomplete.statusBar.cost.lessThanCent": "<$0.01",
  "huimacode:autocomplete.toggleMessage": "Huima Code Autocomplete {{status}}",
  "huimacode:autocomplete.progress.title": "Huima Code",
  "huimacode:autocomplete.progress.analyzing": "Analyzing your code...",
  "huimacode:autocomplete.progress.generating": "Generating suggested edits...",
  "huimacode:autocomplete.progress.processing": "Processing suggested edits...",
  "huimacode:autocomplete.progress.showing": "Displaying suggested edits...",
  "huimacode:autocomplete.input.title": "Huima Code: Quick Task",
  "huimacode:autocomplete.input.placeholder": "e.g., 'refactor this function to be more efficient'",
  "huimacode:autocomplete.commands.generateSuggestions": "Huima Code: Generate Suggested Edits",
  "huimacode:autocomplete.commands.displaySuggestions": "Display Suggested Edits",
  "huimacode:autocomplete.commands.cancelSuggestions": "Cancel Suggested Edits",
  "huimacode:autocomplete.commands.applyCurrentSuggestion": "Apply Current Suggested Edit",
  "huimacode:autocomplete.commands.applyAllSuggestions": "Apply All Suggested Edits",
  "huimacode:autocomplete.commands.category": "Huima Code",
  "huimacode:autocomplete.codeAction.title": "Huima Code: Suggested Edits",
  "huimacode:autocomplete.chatParticipant.fullName": "Huima Code Agent",
  "huimacode:autocomplete.chatParticipant.name": "Agent",
  "huimacode:autocomplete.chatParticipant.description": "I can help you with quick tasks and suggested edits.",
  "huimacode:autocomplete.incompatibilityExtensionPopup.message":
    "The Huima Code Autocomplete is being blocked by a conflict with GitHub Copilot. To fix this, you must disable Copilot's inline suggestions.",
  "huimacode:autocomplete.incompatibilityExtensionPopup.disableCopilot": "Disable Copilot",
  "huimacode:autocomplete.incompatibilityExtensionPopup.disableInlineAssist": "Disable Autocomplete",
  "huimacode:autocomplete.creditsExhausted.message":
    "Huima Code Autocomplete has been paused because your account has no remaining credits. Add credits to resume autocomplete.",
  "huimacode:autocomplete.creditsExhausted.addCredits": "Add Credits",
  "huimacode:autocomplete.authError.message":
    "Huima Code Autocomplete has been paused due to an authentication error. Please sign in again.",
}
