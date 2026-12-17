import { createContext } from "react";

import type { OverviewState } from "../../../data/overview";

export type OverviewContextValue = {
    state: OverviewState;
    interrupted: boolean;
    retry: () => void;
};

export const OverviewContext = createContext<OverviewContextValue | null>(null);
