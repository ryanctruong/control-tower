import { useCallback, useEffect, useState, type ReactNode } from "react";

import { subscribeToOverview } from "../../../api/overview";
import { initialOverviewState } from "../../../data/overview";
import { OverviewContext } from "./overviewContext";

export const OverviewProvider = ({ children }: { children: ReactNode }) => {
    const [state, setState] = useState(initialOverviewState);
    const [attempt, setAttempt] = useState(0);
    const [interrupted, setInterrupted] = useState(false);

    useEffect(() => {
        return subscribeToOverview({
            onResult: (section, data) => setState(previous => ({
                data: { ...previous.data, ...data },
                sections: { ...previous.sections, [section]: "success" },
            })),
            onSectionError: section => setState(previous => ({
                ...previous, sections: { ...previous.sections, [section]: "error" },
            })),
            onComplete: () => { },
            onInterrupted: () => {
                setInterrupted(true);
                setState(previous => ({
                    ...previous, sections: Object.fromEntries(
                        Object.entries(previous.sections).map(([key, status]) => [key, status === "loading" ? "error" : status])
                    ) as typeof previous.sections
                }));
            },
        });
    }, [attempt]);

    const retry = useCallback(() => {
        setState(initialOverviewState());
        setInterrupted(false);
        setAttempt(value => value + 1);
    }, []);

    return (
        <OverviewContext.Provider value={{ state, interrupted, retry }}>
            {children}
        </OverviewContext.Provider>
    );
};

