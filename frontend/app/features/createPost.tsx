import {
  InitialConfigType,
  LexicalComposer,
} from "@lexical/react/LexicalComposer";
import { RichTextPlugin } from "@lexical/react/LexicalRichTextPlugin";
import { ContentEditable } from "@lexical/react/LexicalContentEditable";
import { LexicalErrorBoundary } from "@lexical/react/LexicalErrorBoundary";
import { HistoryPlugin } from "@lexical/react/LexicalHistoryPlugin";
import { TabIndentationPlugin } from "@lexical/react/LexicalTabIndentationPlugin";
import { ClearEditorPlugin } from "@lexical/react/LexicalClearEditorPlugin";
import ToolbarPlugin from "../plugins/ToolBarPlugin";
import TreeViewPlugin from "../plugins/TreeViewPlugin";

function onError(error: Error): void {
  console.error(error);
}

const theme = {
  text: {
    bold: "glyf-editor-bold",
  },
};

export default function CreatePost(): JSX.Element {
  const initialConfig: InitialConfigType = {
    namespace: "createPost",
    theme,
    onError,
    nodes: [],
  };

  return (
    <div className="editor">
      <LexicalComposer initialConfig={initialConfig}>
        <ToolbarPlugin />
        <div className="editor-inner">
          <RichTextPlugin
            contentEditable={<ContentEditable className="editor-input" />}
            placeholder={
              <div className="editor__placeholder">Enter some text..</div>
            }
            ErrorBoundary={LexicalErrorBoundary}
          />
          <HistoryPlugin />
          <TabIndentationPlugin />
          <ClearEditorPlugin />
          <TreeViewPlugin />
        </div>
      </LexicalComposer>
    </div>
  );
}
