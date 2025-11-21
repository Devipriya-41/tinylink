// components/AddLinkForm.tsx
"use client";

import { useState } from "react";
import { Link2, Sparkles } from "lucide-react";
import { toast } from "react-toastify";
import { FormSkeleton } from "./Loader/FormSkeleton";

interface AddLinkFormProps {
  onLinkAdded: () => void;
  isLoading?: boolean;
}

export const AddLinkForm = ({ onLinkAdded, isLoading }: AddLinkFormProps) => {
  const [url, setUrl] = useState("");
  const [customCode, setCustomCode] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("/api/links", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          url: url.trim(),
          customCode: customCode.trim() || undefined,
        }),
      });

      const data = await response.json();

      if (data.success) {
        const shortUrl = `${window.location.origin}/${data.data.code}`;
        await navigator.clipboard.writeText(shortUrl);
        toast.success("Short URL created and copied to clipboard!");
        setUrl("");
        setCustomCode("");
        onLinkAdded();
      } else {
        if (data.existingLink) {
          toast.info("This URL has already been shortened");
        } else {
          toast.error(data.error || "Failed to create link");
        }
      }
    } catch (err) {
      toast.error("Please check your connection and try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (isLoading) {
    return <FormSkeleton />;
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 lg:p-8">
      {/* Header */}
      <div className="text-center mb-6 lg:mb-8">
        <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl mb-4">
          <Link2 className="w-6 h-6 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Create Short Link
        </h2>
        <p className="text-gray-500 text-lg">
          Shorten your URLs instantly and share them easily
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* URL Input */}
        <div className="space-y-2">
          <label
            htmlFor="url"
            className="block text-sm font-semibold text-gray-700"
          >
            Destination URL <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <input
              type="url"
              id="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com/very-long-url-path"
              className="w-full px-4 py-4 border border-gray-300 rounded-xl focus:ring-3 focus:ring-blue-100 focus:border-blue-500 transition-all duration-200 placeholder-gray-400 text-lg"
              required
              disabled={loading}
            />
            <Sparkles className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          </div>
        </div>

        {/* Custom Code Input */}
        <div className="space-y-2">
          <label
            htmlFor="customCode"
            className="block text-sm font-semibold text-gray-700"
          >
            Custom Alias (Optional)
          </label>
          <input
            type="text"
            id="customCode"
            value={customCode}
            onChange={(e) => setCustomCode(e.target.value)}
            placeholder="my-custom-link"
            pattern="[A-Za-z0-9]{0,8}"
            title="1-8 alphanumeric characters"
            className="w-full px-4 py-4 border border-gray-300 rounded-xl focus:ring-3 focus:ring-blue-100 focus:border-blue-500 transition-all duration-200 placeholder-gray-400 text-lg"
            disabled={loading}
          />
          <p className="text-sm text-gray-500 mt-3 bg-gray-50 px-3 py-5 rounded-lg border">
            💡 <span className="font-medium">Pro Tip:</span> Use 1-8 letters or
            numbers for your custom alias. Leave blank for an auto-generated
            code.
          </p>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading || !url}
          className="w-full bg-gradient-to-r my-2 from-blue-600 to-blue-700 text-white py-4 px-6 rounded-xl font-bold text-lg hover:from-blue-700 hover:to-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.99] shadow-lg shadow-blue-500/25"
        >
          {loading ? (
            <div className="flex items-center justify-center space-x-3">
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Creating Your Short Link...</span>
            </div>
          ) : (
            <div className="flex items-center justify-center space-x-2">
              <Link2 className="w-5 h-5" />
              <span>Create Short Link</span>
            </div>
          )}
        </button>
      </form>
    </div>
  );
};
