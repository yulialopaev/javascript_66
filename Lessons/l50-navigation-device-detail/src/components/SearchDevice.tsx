type SearchDeviceProps = {
    searchQuery: string;
    setSearchQuery: (query: string) => void;
}

export default function SearchDevice({searchQuery, setSearchQuery}: SearchDeviceProps) {
    return (
        <label>
            Search by name{" "}
            <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.currentTarget.value)}
            />
        </label>
    )
}