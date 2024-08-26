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
import { Input } from "../components/Input";
import { useState } from "react";
import axios from "axios";
import Post from "../interfaces/post";

function onError(error: Error): void {
  console.error(error);
}

function LogContentPlugin({ onSend }: { onSend: (content: string) => void }) {
  const [editor] = useLexicalComposerContext();

  const getContent = () => {
    editor.update(() => {
      const root = $getRoot();
      const content = root.getTextContent();
      onSend(content);
    });
  };

  return (
    <button onClick={getContent} className="send-button">
      Envoyer
    </button>
  );
}

export default function CreatePost(): JSX.Element {
  const [inputValue, setInputValue] = useState("");
  const [isValid, setIsValid] = useState(false);
  const [, setEditorContent] = useState("");

  const handleValidationChange = (isValid: boolean) => {
    setIsValid(isValid);
  };

  const handleInputChange = (value: string) => {
    setInputValue(value);
  };

  const handleSend = (content: string) => {
    setEditorContent(content);

    if (!isValid) {
      alert("Please enter a valid title.");
      return;
    }

    const postData: Partial<Post> = {
      title: inputValue,
      content: content,
      studentOffice: 1,
    };

    console.log("Post data:", postData);
    axios
      .post("http://localhost:3000/posts", postData)
      .then((response) => {
        console.log("Post created successfully:", response.data);
      })
      .catch((error) => {
        console.error("Error creating post:", error);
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
      <Input
        mode="text"
        label="Post Title"
        placeholder="Enter the title of your post"
        onValidationChange={handleValidationChange}
        onInputChange={handleInputChange}
        value={inputValue}
      />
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
    </div>
  );
}
