import Metrics from "./components/Metrics"
import Spending from "./components/Spending";
import TotalSpending from "./components/TotalSpending";
import Traffic from "./components/Traffic";
import Health from "./components/Health";
import Emails from "./components/Emails";

import { useOverview } from "./hooks/useOverview";

const Overview = () => {
    const { state, interrupted, retry } = useOverview();

    return (
        <div className="overview-dashboard w-full max-w-6xl flex flex-col gap-4">
            {(interrupted || Object.values(state.sections).includes("error")) && (
                <p role="status" className="text-sm text-stone-600">
                    {interrupted ? "Loading was interrupted. Retry, or reload the page to sign in again if your session expired." : "Some overview data could not be loaded."}
                    {" "}<button type="button" onClick={retry} className="underline">Retry</button>
                    {interrupted && <> · <button type="button" onClick={() => window.location.reload()} className="underline">Reload page</button></>}
                </p>
            )}
            <Metrics {...state} />
            <div className="overview-chart-row grid min-h-0 grid-cols-1 gap-4 md:grid-cols-[3fr_2fr]">
                <Spending {...state} />
                <Emails {...state} />

            </div>
            <div className="grid min-h-0 grid-cols-1 gap-4 md:grid-cols-3">
                <Health {...state} />
                <TotalSpending {...state} />
                <Traffic {...state} />

            </div>
        </div>
    )
}

export default Overview;
