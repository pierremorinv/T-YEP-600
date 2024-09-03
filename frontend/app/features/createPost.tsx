import { useState } from "react";
import axios from "axios";
import {
  InitialConfigType,
  LexicalComposer,
} from "@lexical/react/LexicalComposer";
import { ContentEditable } from "@lexical/react/LexicalContentEditable";
import { RichTextPlugin } from "@lexical/react/LexicalRichTextPlugin";
import { HistoryPlugin } from "@lexical/react/LexicalHistoryPlugin";
import { TabIndentationPlugin } from "@lexical/react/LexicalTabIndentationPlugin";
import { ClearEditorPlugin } from "@lexical/react/LexicalClearEditorPlugin";
import Post from "../interfaces/post";
import ThemePlugin from "../plugins/ThemePlugin";
import { Input } from "../components/Input";
import ToolbarPlugin from "../plugins/ToolBarPlugin";
import MyOnChangePlugin from "../plugins/MyOnChangePlugin";
import TreeViewPlugin from "../plugins/TreeViewPlugin";
import { LexicalErrorBoundary } from "@lexical/react/LexicalErrorBoundary";
import { $getRoot } from "lexical";

export default function CreatePost(): JSX.Element {
  const [inputValue, setInputValue] = useState("");
  const [isValid, setIsValid] = useState(false);
  const [isPoolEnabled, setIsPoolEnabled] = useState(false);
  const [option1, setOption1] = useState("");
  const [option2, setOption2] = useState("");
  const [editorContent, setEditorContent] = useState("");

  const handleValidationChange = (isValid: boolean) => {
    setIsValid(isValid);
  };

  const handleInputChange = (value: string) => {
    setInputValue(value);
  };

  const handleOption1Change = (value: string) => {
    setOption1(value);
  };

  const handleOption2Change = (value: string) => {
    setOption2(value);
  };

  const handleSend = () => {
    console.log("Editor Content on Send:", editorContent); // Log the editor content on send

    if (!isValid) {
      alert("Veuillez entrer un titre valide.");
      return;
    }

    if (!editorContent.trim()) {
      alert("Veuillez entrer un contenu valide.");
      return;
    }

    if (isPoolEnabled && (!option1.trim() || !option2.trim())) {
      alert("Veuillez entrer des options de sondage valides.");
      return;
    }

    const postData: Post = {
      title: inputValue,
      content: editorContent, // Send the raw string content
    };

    if (isPoolEnabled) {
      postData.pollOptions = [option1, option2];
    }

    console.log("Données du post avant envoi :", postData); // Log the post data before sending

    axios
      .post("http://localhost:3000/posts", postData, {
        headers: { "Content-Type": "application/json" },
      })
      .then((response) => {
        console.log("Post créé avec succès :", response.data);
      })
      .catch((error) => {
        console.error("Erreur lors de la création du post :", error);
        if (axios.isAxiosError(error)) {
          if (error.response?.status === 422) {
            alert(
              "Erreur de validation. Veuillez vérifier les données envoyées."
            );
          } else {
            alert("Une erreur inattendue s'est produite. Veuillez réessayer.");
          }
        } else {
          alert("Une erreur inattendue s'est produite. Veuillez réessayer.");
        }
      });
  };

  const initialConfig: InitialConfigType = {
    namespace: "createPost",
    onError: (error: Error) => {
      console.error("Lexical Editor Error:", error);
    },
    nodes: [],
    theme: ThemePlugin,
  };

  return (
    <div className="editor">
      <Input
        mode="text"
        label="Titre du post"
        placeholder="Entrez le titre de votre post"
        onValidationChange={handleValidationChange}
        onInputChange={handleInputChange}
        value={inputValue}
      />

      <div className="pool">
        <div className="pool__title">
          <h3>
            Do you want to create a poll ?{" "}
            <input
              type="checkbox"
              checked={isPoolEnabled}
              onChange={() => setIsPoolEnabled(!isPoolEnabled)}
            />
          </h3>
        </div>
        {isPoolEnabled && (
          <div className="pool__content">
            <Input
              mode="text"
              label="Option 1"
              placeholder="Entrez le titre de l'option 1"
              onValidationChange={handleValidationChange}
              onInputChange={handleOption1Change}
              value={option1}
            />
            <Input
              mode="text"
              label="Option 2"
              placeholder="Entrez le titre de l'option 2"
              onValidationChange={handleValidationChange}
              onInputChange={handleOption2Change}
              value={option2}
            />
          </div>
        )}
      </div>
      <div className="editor">
        <LexicalComposer initialConfig={initialConfig}>
          <ToolbarPlugin />
          <div className="editor__inner">
            <RichTextPlugin
              contentEditable={<ContentEditable className="editor__input" />}
              placeholder={
                <div className="editor__placeholder">Entrez du texte..</div>
              }
              ErrorBoundary={LexicalErrorBoundary}
            />
            <HistoryPlugin />
            <TabIndentationPlugin />
            <ClearEditorPlugin />
            <TreeViewPlugin />
            <MyOnChangePlugin
              onChange={(editorState) => {
                editorState.read(() => {
                  const textContent = $getRoot().getTextContent();
                  console.log("Text Content:", textContent); // Log the text content
                  setEditorContent(textContent);
                });
              }}
            />
            <div className="editor__btn">
              <button onClick={handleSend} className="btn">
                Send
              </button>
            </div>
          </div>
        </LexicalComposer>
      </div>
    </div>
  );
}
