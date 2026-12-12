const vscode = require("vscode");

function activate(context) {
  const disposable = vscode.commands.registerCommand(
    "copyFileLine.copy",
    async () => {
      const editor = vscode.window.activeTextEditor;

      if (!editor) {
        return;
      }

      const file = vscode.workspace.asRelativePath(
        editor.document.uri,
        false
      );

      const selection = editor.selection;

      const startLine = selection.start.line + 1;
      let endLine = selection.end.line + 1;

      // If selection ends at column 0 on the next line,
      // that line isn't really part of the selection.
      if (!selection.isEmpty && selection.end.character === 0) {
        endLine--;
      }

      const location =
        startLine === endLine
          ? `${file}:${startLine}`
          : `${file}:${startLine}-${endLine}`;

      await vscode.env.clipboard.writeText("`" + location + "`");
    }
  );

  context.subscriptions.push(disposable);
}

function deactivate() {}

module.exports = {
  activate,
  deactivate
};