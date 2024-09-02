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
      const content = JSON.stringify(root.exportJSON());
      onSend(content);
    });
  };

  return (
    <button onClick={getContent} className="btn">
      Envoyer
    </button>
  );
}

export default function CreatePost(): JSX.Element {
  const [inputValue, setInputValue] = useState("");
  const [isValid, setIsValid] = useState(false);
  const [isPoolEnabled, setIsPoolEnabled] = useState(false);
  const [option1, setOption1] = useState("");
  const [option2, setOption2] = useState("");
  const [, setEditorContent] = useState("");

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

  const handleSend = (content: string) => {
    setEditorContent(content);

    if (!isValid) {
      alert("Veuillez entrer un titre valide.");
      return;
    }

    if (!content.trim()) {
      alert("Veuillez entrer un contenu valide.");
      return;
    }

    if (isPoolEnabled && (!option1.trim() || !option2.trim())) {
      alert("Veuillez entrer des options de sondage valides.");
      return;
    }

    const postData: Post = {
      title: inputValue,
      content: content,
    };

    if (isPoolEnabled) {
      postData.pollOptions = [option1, option2];
    }

    console.log("Données du post :", postData);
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
    onError,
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
            <div className="editor__btn">
              <LogContentPlugin onSend={handleSend} />{" "}
            </div>
          </div>
        </LexicalComposer>
      </div>
    </div>
  );
}
