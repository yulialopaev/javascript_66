import {useEffect} from "react";

type Props = {
    pageNumber: number;
}

export function PageTitle({pageNumber}: Props) {

    console.log('PageTitle render')

    useEffect(() => {
        console.log("Effect is run!");
    }, [pageNumber]);

    console.log("PageTitle after effect")


    // const {cameraStream, cameraStatus} = useCamera(FRONTAL)

    // useEffect(function) -> срабатывает при каждом рендере
    // function execution -> return -> useEffect

    // useEffect(function, []) ->

    // useEffect(function, [условие]) -> загрузится при первом рендере и далее при изменении условия

    return <h1>Hello {pageNumber}</h1>;
}
