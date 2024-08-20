// HistoryButtonsPlugin.tsx
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { UNDO_COMMAND, REDO_COMMAND } from "lexical";

const HistoryButtonsPlugin = () => {
  const [editor] = useLexicalComposerContext();

  return (
    <div className="toolbar__plugin">
      <button onClick={() => editor.dispatchCommand(UNDO_COMMAND, undefined)}>
        Undo
      </button>
      <button onClick={() => editor.dispatchCommand(REDO_COMMAND, undefined)}>
        Redo
      </button>
    </div>
  );
};

export default HistoryButtonsPlugin;
