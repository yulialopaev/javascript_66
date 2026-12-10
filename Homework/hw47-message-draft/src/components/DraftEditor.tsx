import {type ChangeEvent, useState} from "react";

type DraftEditorProps = {
    text: string,
    onClear: () => void,
    onChange: (event: ChangeEvent<HTMLTextAreaElement>) => void,
}

function DraftEditor({text, onClear, onChange}: DraftEditorProps) {
    const [isPreview, setIsPreview] = useState(false);

    return (
        <div className="draft-editor">
            <textarea className="draft-textarea"
                      name="draftText"
                      id="draftText"
                      cols={30} rows={10}
                      value={text}
                      onChange={onChange}
                      placeholder="Write your message..."
            ></textarea>
            <div className="draft-actions">
                <button className="btn btn-secondary" type='button' onClick={() => onClear()}>Clear Draft</button>
                <button className="btn btn-primary"
                        type='button'
                        onClick={() => setIsPreview(!isPreview)}>
                    {isPreview ? "Hide preview" : "Show preview"}
                </button>
            </div>
            {isPreview && <p className="draft-preview">{text}</p>}
        </div>
    )
}

export default DraftEditor;