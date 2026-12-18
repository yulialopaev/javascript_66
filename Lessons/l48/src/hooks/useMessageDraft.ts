import {STORAGE_KEY} from "../constants/storage";
import {useEffect, useState} from "react";

type DraftState = {
    text: string,
    storageError: 'read' | 'write' | null,
    pendingSave: boolean,
}

function loadDraft(): DraftState {
    try {
        return {
            text: localStorage.getItem(STORAGE_KEY) ?? '',
            storageError: null,
            pendingSave: false, // ожидает ли текущая версия текста попытки сохранения. false - запись не ожидается
        }
    } catch (error) {
        console.warn('Could not read draft from local storage', error)
        return {text: '', storageError: 'read', pendingSave: false}
    }
}

function saveDraft(text: string): 'write' | null {
    try {
        localStorage.setItem(STORAGE_KEY, text)
        return null // нет ошибки
    } catch (error) {
        console.warn('Could not save the draft to localStorage.', error);
        return 'write';
    }
}


// Кастомный хук для обработки данных
// это обработка какой-то логики
export function useMessageDraft() {
    const [draft, setDraft] = useState(loadDraft);

    useEffect(() => {
        if(!draft.pendingSave) return;

        const storageError = saveDraft(draft.text);
        setDraft((currentDraft) => {
            if (currentDraft !== draft) return currentDraft;

            return {...draft, storageError, pendingSave: false}
        })
    }, [draft]);

    function updateText(text:string) {
        setDraft((currentDraft) => ({...currentDraft, text, pendingSave: true}))
    }

    function clear() {
        setDraft((currentDraft) => ({...currentDraft, text: '', pendingSave: true}))
    }
}