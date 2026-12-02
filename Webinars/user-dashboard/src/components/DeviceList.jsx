import DeviceCard from "./DeviceCard.jsx";
import {useState} from "react";
import CreateDevice from "./CreateDevice.jsx";

function DeviceList({initialDevices}) {
    const [devices, setDevices] = useState(initialDevices);
    const [deleteDeviceMessage, setDeleteDeviceMessage] = useState("");

    function editDevice(id) {
        return (
    <></>
        )
    }


    function deleteDevice(id) {
        const filteredDevices = devices.filter(device => device.id !== id);
        setDevices(filteredDevices);
        if (filteredDevices.length === 0) {
            setDeleteDeviceMessage("У вас пока нет добавленных устройств");
        }
    }

    return (
        <div className="dash-box">
            <h2>Мои устройства: {devices.length}</h2>

            <CreateDevice devices={devices} setDevices={setDevices}/>

            <div className={"device-list"}>
                {devices.map(device => (
                    <div className={"device-card"} key={device.id}>
                        <DeviceCard device={device}/>
                        <button className='edit-button' onClick={() => editDevice(device.id)}>Edit</button>
                        <button className="delete-button" onClick={() => deleteDevice(device.id)}>Delete</button>
                    </div>
                ))}
                <p>{deleteDeviceMessage}</p>
            </div>
        </div>
    )
}

export default DeviceList;