import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { CLEAR_EDITOR_COMMAND } from "lexical";

const ClearButton = () => {
  const [editor] = useLexicalComposerContext();

  const handleClear = () => {
    editor.dispatchCommand(CLEAR_EDITOR_COMMAND, undefined);
  };

  return (
    <button className="toolbar__plugin" onClick={handleClear}>
      Clear Content
    </button>
  );
};

export default ClearButton;
