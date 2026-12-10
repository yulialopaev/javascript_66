import {STORAGE_KEY} from "../constants/storage.ts";

const storageKey = STORAGE_KEY;

export function loadDraftText(): string {
    try {
        const draftText = window.localStorage.getItem(storageKey);
        if (draftText === null) {
            return '';
        }

        return draftText;

    } catch (error) {
        console.warn('Could not load text from storage key. Saving is disabled ', error);
        return '';
    }
}

export function saveDraftText(text: string): boolean {
    try {
        window.localStorage.setItem(storageKey, text);
        return true;
    } catch (error) {
        console.warn('Could not save text', error);
        return false;
    }

}