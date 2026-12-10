import './App.css'
import {type ChangeEvent, useEffect, useState} from "react";
import DraftEditor from "./components/DraftEditor.tsx";
import {loadDraftText, saveDraftText} from "./utils/draftStorage.ts";

function App() {
    const [text, setText] = useState(loadDraftText);
    const characters = text.length

    useEffect(() => {
        saveDraftText(text)
    }, [text])

    function handleChange(event: ChangeEvent<HTMLTextAreaElement>) {
        setText(event.target.value);
    }

    function clearDraft() {
        setText('')
    }

    return (
        <>
            <h1>Message Draft</h1>
            <p>Character count: {characters}</p>
            <DraftEditor text={text} onClear={clearDraft} onChange={handleChange}/>
        </>
    )
}

export default App
