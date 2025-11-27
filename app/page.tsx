"use client"

import { useCreateBlockNote } from "@blocknote/react";
import { BlockNoteView } from "@blocknote/mantine";
import "@blocknote/mantine/style.css";
import "@blocknote/core/fonts/inter.css";
import { useState } from "react";

export default function MyEditor() {
  const editor = useCreateBlockNote();
  const [text, setText] = useState("")


  console.log(text)
  
  return <BlockNoteView 
      onChange={async () => {
        const content = await editor.blocksToMarkdownLossy(editor.document);
        setText(content);
      }}
      editor={editor} 
    />;
}