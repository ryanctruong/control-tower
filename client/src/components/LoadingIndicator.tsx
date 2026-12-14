import { LoaderCircle } from "lucide-react";

const LoadingIndicator = () => (
    <div role="status" className="flex min-h-24 flex-1 items-center justify-center py-3">
        <LoaderCircle
            className="h-5 w-5 animate-spin text-forest-green motion-reduce:animate-none"
            aria-hidden="true"
        />
        <span className="sr-only">Loading...</span>
    </div>
);

export default LoadingIndicator;
