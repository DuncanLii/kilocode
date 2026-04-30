import * as vscode from "vscode"

export class HuimaCodeActionProvider implements vscode.CodeActionProvider {
  static readonly metadata: vscode.CodeActionProviderMetadata = {
    providedCodeActionKinds: [vscode.CodeActionKind.QuickFix, vscode.CodeActionKind.RefactorRewrite],
  }

  provideCodeActions(
    document: vscode.TextDocument,
    range: vscode.Range | vscode.Selection,
    context: vscode.CodeActionContext,
  ): vscode.CodeAction[] {
    if (range.isEmpty) return []

    const actions: vscode.CodeAction[] = []

    const add = new vscode.CodeAction("Add to Huima Code", vscode.CodeActionKind.RefactorRewrite)
    add.command = { command: "huima-code.new.addToContext", title: "Add to Huima Code" }
    actions.push(add)

    const hasDiagnostics = context.diagnostics.length > 0

    if (hasDiagnostics) {
      const fix = new vscode.CodeAction("Fix with Huima Code", vscode.CodeActionKind.QuickFix)
      fix.command = { command: "huima-code.new.fixCode", title: "Fix with Huima Code" }
      fix.isPreferred = true
      actions.push(fix)
    }

    if (!hasDiagnostics) {
      const explain = new vscode.CodeAction("Explain with Huima Code", vscode.CodeActionKind.RefactorRewrite)
      explain.command = { command: "huima-code.new.explainCode", title: "Explain with Huima Code" }
      actions.push(explain)

      const improve = new vscode.CodeAction("Improve with Huima Code", vscode.CodeActionKind.RefactorRewrite)
      improve.command = { command: "huima-code.new.improveCode", title: "Improve with Huima Code" }
      actions.push(improve)
    }

    return actions
  }
}
