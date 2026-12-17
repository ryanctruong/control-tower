import { useContext } from "react";

import { OverviewContext } from "../context/overviewContext";

export const useOverview = () => {
    const context = useContext(OverviewContext);
    if (!context) {
        throw new Error("useOverview must be used within an OverviewProvider");
    }
    return context;
};

