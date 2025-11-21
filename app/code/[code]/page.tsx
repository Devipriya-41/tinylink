// app/code/[code]/page.tsx
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import {
  BarChart3,
  Calendar,
  MousePointer,
  Link2,
  ExternalLink,
  Link,
} from "lucide-react";
import { formatDate } from "@/lib/utils";

interface Link {
  id: string;
  code: string;
  originalUrl: string;
  clicks: number;
  lastClicked: string | null;
  createdAt: string;
}

export default function StatsPage() {
  const params = useParams();
  const code = params.code as string;

  const [link, setLink] = useState<Link | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchLinkStats = async () => {
      try {
        setLoading(true);
        const response = await fetch(`/api/links/${code}`);

        if (!response.ok) {
          setError(true);
          return;
        }

        const data = await response.json();

        if (data.success) {
          setLink(data.data);
        } else {
          setError(true);
        }
      } catch (err) {
        console.error("Error fetching link stats:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    if (code) {
      fetchLinkStats();
    }
  }, [code]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="text-center space-y-2">
          <div className="h-9 bg-gray-200 rounded-lg w-96 mx-auto animate-pulse"></div>
          <div className="h-6 bg-gray-100 rounded-lg w-64 mx-auto animate-pulse"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-xl shadow-lg border border-gray-100"
            >
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gray-200 rounded-lg animate-pulse"></div>
                <div className="flex-1">
                  <div className="h-4 bg-gray-200 rounded w-20 mb-2 animate-pulse"></div>
                  <div className="h-8 bg-gray-100 rounded w-16 animate-pulse"></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <div className="h-7 bg-gray-200 rounded w-32 animate-pulse"></div>
          </div>
          <div className="p-6 space-y-6">
            <div>
              <div className="h-5 bg-gray-200 rounded w-24 mb-2 animate-pulse"></div>
              <div className="h-12 bg-gray-100 rounded animate-pulse"></div>
            </div>
            <div>
              <div className="h-5 bg-gray-200 rounded w-24 mb-2 animate-pulse"></div>
              <div className="h-12 bg-gray-100 rounded animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !link) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-12 text-center">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <BarChart3 className="w-10 h-10 text-red-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Link Not Found
          </h2>
          <p className="text-gray-600 mb-6">
            The link you&apos;re looking for doesn&apos;t exist or has been
            deleted.
          </p>
          <Link
            href="/"
            className="inline-flex items-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            <span>Go to Dashboard</span>
          </Link>
        </div>
      </div>
    );
  }

  const appUrl =
    typeof window !== "undefined"
      ? window.location.origin
      : process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  const shortUrl = `${appUrl}/${code}`;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-gray-900">
          Analytics for <span className="text-blue-600 capitalize">{code}</span>
        </h1>
        <p className="text-gray-600">Track your short link performance</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Total Clicks Card */}
        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-blue-100 rounded-lg">
              <MousePointer className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h3 className="text-sm font-medium text-gray-500">
                Total Clicks
              </h3>
              <p className="text-3xl font-bold text-gray-900">{link.clicks}</p>
            </div>
          </div>
        </div>

        {/* Created Card */}
        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-green-100 rounded-lg">
              <Calendar className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <h3 className="text-sm font-medium text-gray-500">Created</h3>
              <p className="text-sm font-medium text-gray-900">
                {formatDate(link.createdAt)}
              </p>
            </div>
          </div>
        </div>

        {/* Last Clicked Card */}
        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-purple-100 rounded-lg">
              <BarChart3 className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <h3 className="text-sm font-medium text-gray-500">
                Last Clicked
              </h3>
              <p className="text-sm font-medium text-gray-900">
                {link.lastClicked ? formatDate(link.lastClicked) : "Never"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Link Details Section */}
      <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 flex items-center space-x-2">
            <Link2 className="w-5 h-5" />
            <span>Link Details</span>
          </h2>
        </div>

        <div className="p-6 space-y-6">
          {/* Short URL */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Short URL
            </label>
            <div className="flex items-center space-x-3">
              <code className="flex-1 bg-gray-50 px-4 py-3 rounded-lg text-gray-800 font-mono text-sm border">
                {shortUrl}
              </code>
              <a
                href={shortUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                title="Open short link"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Original URL */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Original URL
            </label>
            <a
              href={link.originalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-gray-50 px-4 py-3 rounded-lg text-blue-600 hover:text-blue-700 transition-colors border break-all"
            >
              {link.originalUrl}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
