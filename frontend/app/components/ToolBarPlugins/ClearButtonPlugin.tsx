import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { CLEAR_EDITOR_COMMAND } from "lexical";
import RestartAlt from "@material-symbols/svg-400/outlined/restart_alt.svg?react";

const ClearButton = () => {
  const [editor] = useLexicalComposerContext();

  const handleClear = () => {
    editor.dispatchCommand(CLEAR_EDITOR_COMMAND, undefined);
  };

  return (
    <button className="toolbar__plugin" onClick={handleClear}>
      <RestartAlt />
    </button>
  );
};

export default ClearButton;
