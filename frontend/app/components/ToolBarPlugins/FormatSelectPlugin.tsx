import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import {
  $getSelection,
  $isRangeSelection,
  ElementNode,
  $createParagraphNode,
} from "lexical";
import {
  INSERT_UNORDERED_LIST_COMMAND,
  INSERT_ORDERED_LIST_COMMAND,
  INSERT_CHECK_LIST_COMMAND,
} from "@lexical/list";
import { $createHeadingNode } from "@lexical/rich-text";

const FormatSelectPlugin = () => {
  const [editor] = useLexicalComposerContext();

  const applyFormat = (format: string) => {
    editor.update(() => {
      const selection = $getSelection();
      if ($isRangeSelection(selection)) {
        const nodes = selection.getNodes();
        if (nodes.length === 0) return; // No nodes selected

        nodes.forEach((node) => {
          if (node instanceof ElementNode) {
            switch (format) {
              case "normal":
                if (node.getType() === "heading" || node.getType() === "list") {
                  const paragraphNode = $createParagraphNode();
                  node
                    .getChildren()
                    .forEach((child) => paragraphNode.append(child));

                  const parent = node.getParent();
                  if (parent) {
                    parent.insertBefore(paragraphNode);
                    node.remove();
                  }
                }
                break;
              case "h1":
              case "h2":
              case "h3":
                if (node.getType() === "paragraph") {
                  const headingNode = $createHeadingNode(format);
                  node
                    .getChildren()
                    .forEach((child) => headingNode.append(child));

                  const parent = node.getParent();
                  if (parent) {
                    parent.insertBefore(headingNode);
                    node.remove();
                  }
                }
                break;
              case "bullet":
                editor.dispatchCommand(
                  INSERT_UNORDERED_LIST_COMMAND,
                  undefined
                );
                break;
              case "number":
                editor.dispatchCommand(INSERT_ORDERED_LIST_COMMAND, undefined);
                break;
              case "check":
                editor.dispatchCommand(INSERT_CHECK_LIST_COMMAND, undefined);
                break;
              default:
                break;
            }
          }
        });
      }
    });
  };

  return (
    <div className="toolbar__plugin">
      <select
        onChange={(e) => applyFormat(e.target.value)}
        defaultValue="normal"
      >
        <option value="normal">Normal</option>
        <option value="h1">Heading 1</option>
        <option value="h2">Heading 2</option>
        <option value="h3">Heading 3</option>
        <option value="bullet">Bullet List</option>
        <option value="number">Numbered List</option>
        <option value="check">Check List</option>
      </select>
    </div>
  );
};

export default FormatSelectPlugin;
