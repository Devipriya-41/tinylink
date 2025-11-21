export const FormSkeleton = () => {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 lg:p-8">
      {/* Header Skeleton */}
      <div className="text-center mb-6 lg:mb-8">
        <div className="w-12 h-12 bg-gray-200 rounded-2xl mx-auto mb-4 animate-pulse"></div>
        <div className="h-8 bg-gray-200 rounded-lg w-48 mx-auto mb-2 animate-pulse"></div>
        <div className="h-6 bg-gray-100 rounded-lg w-64 mx-auto animate-pulse"></div>
      </div>

      <div className="space-y-6">
        {/* URL Input Skeleton */}
        <div className="space-y-2">
          <div className="h-5 bg-gray-200 rounded w-32 mb-2 animate-pulse"></div>
          <div className="h-14 bg-gray-100 rounded-xl animate-pulse"></div>
        </div>

        {/* Custom Code Input Skeleton */}
        <div className="space-y-2">
          <div className="h-5 bg-gray-200 rounded w-40 mb-2 animate-pulse"></div>
          <div className="h-14 bg-gray-100 rounded-xl animate-pulse"></div>
          <div className="h-20 bg-gray-50 rounded-lg border animate-pulse mt-3"></div>
        </div>

        {/* Submit Button Skeleton */}
        <div className="h-14 bg-gray-200 rounded-xl animate-pulse mt-2"></div>
      </div>
    </div>
  );
};
