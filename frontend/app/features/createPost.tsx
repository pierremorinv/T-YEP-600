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
import ThemePlugin from "../plugins/ThemePlugin";
import { $getRoot } from "lexical";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";

function onError(error: Error): void {
  console.error(error);
}

function LogContentPlugin({ onSend }: { onSend: (content: string) => void }) {
  const [editor] = useLexicalComposerContext();

  const getContent = () => {
    editor.update(() => {
      const root = $getRoot();
      const content = root.getTextContent();
      onSend(content); // Invoke the callback to send content
    });
  };

  return (
    <button onClick={getContent} className="send-button">
      Envoyer
    </button>
  );
}

export default function CreatePost(): JSX.Element {
  const handleSend = (content: string) => {
    console.log("Content to send:", content);

    fetch("/api/sendContent", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ content }),
    });
  };

  const initialConfig: InitialConfigType = {
    namespace: "createPost",
    onError,
    nodes: [],
    theme: ThemePlugin,
  };

  return (
    <div className="editor">
      <LexicalComposer initialConfig={initialConfig}>
        <ToolbarPlugin />
        <div className="editor__inner">
          <RichTextPlugin
            contentEditable={<ContentEditable className="editor__input" />}
            placeholder={
              <div className="editor__placeholder">Enter some text..</div>
            }
            ErrorBoundary={LexicalErrorBoundary}
          />
          <HistoryPlugin />
          <TabIndentationPlugin />
          <ClearEditorPlugin />
          <TreeViewPlugin />
          <LogContentPlugin onSend={handleSend} /> {/* Pass the handler */}
        </div>
      </LexicalComposer>
    </div>
  );
}
