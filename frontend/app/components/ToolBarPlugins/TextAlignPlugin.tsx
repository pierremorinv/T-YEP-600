import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import {
  $getSelection,
  $isRangeSelection,
  TextNode,
  LexicalNode,
} from "lexical";

const TextAlignPlugin = () => {
  const [editor] = useLexicalComposerContext();

  const applyAlignment = (alignment: string) => {
    editor.update(() => {
      const selection = $getSelection();
      if ($isRangeSelection(selection)) {
        console.log("Selection:", selection);

        selection.getNodes().forEach((node: LexicalNode) => {
          console.log("Node:", node);

          if (node instanceof TextNode) {
            console.log("TextNode:", node);

            node.setStyle(`text-align: ${alignment};`);
          }
        });
      } else {
        console.log("Selection is not a range selection");
      }
    });
  };

  return (
    <div className="toolbar-section">
      <button
        className="toolbar__plugin"
        onClick={() => applyAlignment("left")}
      >
        Left Align
      </button>
      <button
        className="toolbar__plugin"
        onClick={() => applyAlignment("center")}
      >
        Center Align
      </button>
      <button
        onClick={() => applyAlignment("right")}
        className="toolbar-item spaced"
        aria-label="Right Align"
      >
        <i className="format right-align" />
      </button>
    </div>
  );
};

export default TextAlignPlugin;
