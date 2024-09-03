import { $generateHtmlFromNodes } from "@lexical/html";
import { EditorState, LexicalEditor } from "lexical";

export function convertEditorStateToHtml(
  editorState: EditorState,
  editor: LexicalEditor
): string {
  let htmlString = "";
  editor.update(() => {
    const root = editor.getRootElement();
    if (root) {
      htmlString = $generateHtmlFromNodes(editor, null);
    }
  });
  return htmlString;
}
