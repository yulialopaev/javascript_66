import type {ActivityFilter} from "../types/device";

type ActionButtonsProps = {
    searchQuery: string,
    activityFilter: ActivityFilter,
    setSearchQuery: (query: string) => void,
    setActivityFilter: (filter: ActivityFilter) => void,
}

export default function ActionButtons({ searchQuery, setSearchQuery, activityFilter, setActivityFilter}: ActionButtonsProps) {
    return (
        <div className="actions">
            <button onClick={() => setActivityFilter("all")}
                    disabled={activityFilter === "all"}>
                All
            </button>
            <button onClick={() => setActivityFilter("active")}
                    disabled={activityFilter === "active"}>
                Active
            </button>
            <button onClick={() => setActivityFilter("inactive")}
                    disabled={activityFilter === "inactive"}>
                Inactive
            </button>
            <button className="danger"
                    onClick={() => {
                        setSearchQuery("")
                        setActivityFilter("all")
                    }}
                    disabled={searchQuery === "" && activityFilter === "all"}
            >
                Reset filters
            </button>
        </div>
    )
}