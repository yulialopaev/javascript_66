import DeviceForm from "../components/DeviceForm";
import DeviceList from "../components/DeviceList";
import Header from "../components/Header";
import ActionButtons from "../components/ActionButtons";
import type {ActivityFilter, Device, DeviceErrors, DeviceFormData} from "../types/device";
import SearchDevice from "../components/SearchDevice";

type DevicePageProps= {
    canPersist: boolean
    enableSaving: () => void
    isFormOpen: boolean
    setIsFormOpen: (isOpen: boolean) => void
    addDevice: (device: DeviceFormData) => DeviceErrors
    searchQuery: string
    setSearchQuery: (query: string) => void
    devices: Device[]
    visibleDevices: Device[]
    activityFilter: ActivityFilter
    setActivityFilter: (filter: ActivityFilter) => void
    emptyMessage: string
    deleteDevice: (id: string) => void
    editDevice: (id: string, newName: string) => string
    toggleDeviceStatus: (id: string) => void
}

export default function DevicePage({canPersist, enableSaving,
                                       isFormOpen, setIsFormOpen, addDevice,
                                       searchQuery, setSearchQuery,
                                   devices, visibleDevices,
                                   activityFilter, setActivityFilter, emptyMessage,
                                   deleteDevice, editDevice, toggleDeviceStatus}: DevicePageProps) {
    return (
        <main className="page">
            <Header />

            {
                !canPersist && (
                    <div className="warning">
                        <p> Saved devices could not be loaded. Your changes are not being saved right now.</p>
                        <button onClick={enableSaving}>Continue saving</button>
                    </div>
                )
            }

            {
                !isFormOpen && (
                    <div className="actions">
                        <button
                            onClick={() => setIsFormOpen(true)}>
                            Add Device
                        </button>
                    </div>
                )
            }

            {
                isFormOpen && (
                    <DeviceForm
                        onAdd={addDevice}
                        onCancel={() => setIsFormOpen(false)}
                    />
                )
            }

<SearchDevice searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

            <span className="summary">
                Showing {visibleDevices.length} of {devices.length} devices
            </span>

            <ActionButtons
                searchQuery={searchQuery}
                activityFilter={activityFilter}
                setSearchQuery={setSearchQuery}
                setActivityFilter={setActivityFilter}
            />


            <DeviceList
                devices={visibleDevices}
                emptyMessage={emptyMessage}
                deleteDevice={deleteDevice}
                editDevice={editDevice}
                toggleDeviceStatus={toggleDeviceStatus}
            />
        </main>
    )
}