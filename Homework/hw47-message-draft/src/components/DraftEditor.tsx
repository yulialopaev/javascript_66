import {type ChangeEvent, useState} from "react";

type DraftEditorProps = {
    text: string,
    onClear: () => void,
    onChange: (event: ChangeEvent<HTMLTextAreaElement>) => void,
}

function DraftEditor({text, onClear, onChange}: DraftEditorProps) {
    const [isPreview, setIsPreview] = useState(false);

    return (
        <>
            <textarea name="draftText"
                      id="draftText"
                      cols={30} rows={10}
                      value={text}
                      onChange={onChange}
            ></textarea>
            <button type='button' onClick={() => onClear()}>Clear Draft</button>
            <button type='button'
                    onClick={() => setIsPreview(!isPreview)}>
                {isPreview ? "Hide preview" : "Show preview"}
            </button>
            {isPreview && <p>{text}</p>}
        </>
    )
}

export default DraftEditor;