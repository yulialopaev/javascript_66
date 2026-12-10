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
        <main className="app">
            <section className="draft-card">
                <header className="draft-header">
                    <h1 className="draft-title">Message Draft</h1>
                    <p className="character-count">Character count: {characters}</p>
                </header>
                <DraftEditor text={text} onClear={clearDraft} onChange={handleChange}/>
            </section>
        </main>
    )
}

export default App
