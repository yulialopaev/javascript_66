import {useId} from "react";

const ITEMS = ["One", "Two", "Three"]

export default function ItemList() {

    return (
        <article>
            {ITEMS.map(item => {
                return <p key={useId()}>{item}</p>
            })}
        </article>
    )
}