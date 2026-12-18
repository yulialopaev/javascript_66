import './App.css'
import {PageTitle} from "./components/PageTitle.tsx";
import {useState} from "react";
import ItemList from "./components/ItemList.tsx";

function App() {
    const [pageNumber, setPageNumber] = useState(0);
    const [randomNumber, setRandomNumber] = useState(0);

    function handleUpdatePageTitle() {
        setPageNumber(pageNumber + 1);
    }

    function handleGenerateRandom() {
        setRandomNumber(Math.floor(Math.random() * 1000));
    }

    console.log("My name - ", localStorage.getItem("myName")); // Bill
    localStorage.setItem("myName", "John");
    console.log("My name - ", localStorage.getItem("myName"));// John
    localStorage.clear();
    // localStorage.removeItem("myName");

    sessionStorage.setItem("myName", localStorage.getItem("myName"))


    return (
        <>
            <PageTitle pageNumber={pageNumber}/>
            <h2>Number - {randomNumber}</h2>

            <button onClick={handleUpdatePageTitle}>Update Page Title</button>
            <button onClick={handleGenerateRandom}>Generate Random Number</button>

            <ItemList/>
        </>
    )
}

export default App
