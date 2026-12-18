import {STORAGE_KEY} from "../constants/storage.ts";

const storageKey = STORAGE_KEY;

export function loadDraft(): string {
    try {
        return localStorage.getItem(storageKey) ?? ''; // если null или undefined - то будет ''
    } catch (error) {
        console.warn('Could not load the draft from localStorage.', error);
        return '';
    }
}

export function saveDraft(text: string): boolean {
    try {
        localStorage.setItem(storageKey, text);
        return true;
    } catch (error) {
        console.warn('Could not save the draft to localStorage.', error);
        return false;
    }

}