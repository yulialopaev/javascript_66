import {Link, useParams} from "react-router";
import {Device} from "../types/device";

interface DevicesDetailPageProps {
    devices: Device[]
}

function DevicesDetailPage({devices}: DevicesDetailPageProps) {
    // const params = useParams();
    // const id = params.id;
    const {id} = useParams();

    const device = devices.find(device => device.id === id);

    if (device === undefined) {
        return (
            <main className="page">
                <h1>Device not found</h1>
            </main>
        )
    }

    return (
        <main className="page">
            <Link className="link" to="/">Back to devices</Link>
            <h1>{device.name}</h1>
            <p>Platform: {device.platform}</p>
            <p>{device.isActive ? 'Active' : 'Inactive'}</p>
            <p>Devices received: {devices.length}</p>

        </main>
    )
}

export default DevicesDetailPage;