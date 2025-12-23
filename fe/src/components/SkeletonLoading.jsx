    function SkeletonLoading() {
    return (
        <div className="border border-gray-200 p-5 rounded-xs max-w-md mx-auto flex flex-col gap-3 animate-pulse">
        <div className="h-6 bg-gray-300 rounded w-1/3 mb-2"></div>

        <div className="flex gap-2 items-center">
            <div className="h-4 bg-gray-300 rounded w-16"></div>
            <div className="h-4 bg-gray-200 rounded w-24"></div>
        </div>
        <div className="flex gap-2 items-center">
            <div className="h-4 bg-gray-300 rounded w-20"></div>
            <div className="h-4 bg-gray-200 rounded w-40"></div>
        </div>
        <div className="flex gap-2 items-center">
            <div className="h-4 bg-gray-300 rounded w-16"></div>
            <div className="h-4 bg-gray-200 rounded w-32"></div>
        </div>
        <div className="flex gap-2 items-center">
            <div className="h-4 bg-gray-300 rounded w-16"></div>
            <div className="h-4 bg-gray-200 rounded w-28"></div>
        </div>
        <div className="flex gap-2 items-center">
            <div className="h-4 bg-gray-300 rounded w-16"></div>
            <div className="h-4 bg-gray-200 rounded w-20"></div>
        </div>
        </div>
    );
    }

    export default SkeletonLoading;
