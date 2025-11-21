// app/page.tsx
"use client";
import { useState, useEffect } from "react";
import { AddLinkForm } from "@/components/AddLinkForm";
import { LinkTable } from "@/components/LinkTable";
import { StatsCard } from "@/components/StatsCard";
import { Link2, MousePointer, BarChart3, Zap } from "lucide-react";

interface Link {
  id: string;
  code: string;
  originalUrl: string;
  clicks: number;
  lastClicked: string | null;
  createdAt: string;
}

const Dashboard = () => {
  const [refresh, setRefresh] = useState(0);
  const [stats, setStats] = useState({
    totalLinks: 0,
    totalClicks: 0,
    activeNow: 0,
  });
  const [loading, setLoading] = useState(true);

  // Fetch links and stats data
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch("/api/links");
        const data = await response.json();

        if (data.success) {
          const linksData = data.data || [];

          // Calculate stats from links data
          const totalClicks = linksData.reduce(
            (sum: number, link: Link) => sum + link.clicks,
            0
          );
          const totalLinks = linksData.length;
          const activeNow = linksData.filter((link: Link) => {
            if (!link.lastClicked) return false;
            const lastClick = new Date(link.lastClicked);
            const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);
            return lastClick > fiveMinutesAgo;
          }).length;

          setStats({
            totalLinks,
            totalClicks,
            activeNow,
          });
        } else {
          setStats({
            totalLinks: 0,
            totalClicks: 0,
            activeNow: 0,
          });
        }
      } catch (error) {
        console.error("Error fetching data:", error);
        setStats({
          totalLinks: 0,
          totalClicks: 0,
          activeNow: 0,
        });
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [refresh]);

  const handleLinkAdded = () => {
    setRefresh((prev) => prev + 1);
  };

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-medium mb-4">
          <Zap className="w-4 h-4" />
          <span>URL Shortener</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
          Shorten Your Links with
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            {" "}
            TinyLink
          </span>
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Create short, memorable URLs and track their performance with
          beautiful analytics.
        </p>
      </div>

      {/* Stats Overview */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="bg-white border border-gray-200 rounded-xl p-6 animate-pulse"
            >
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-10 h-10 bg-gray-200 rounded-lg"></div>
                <div className="h-4 bg-gray-200 rounded w-24"></div>
              </div>
              <div className="h-10 bg-gray-100 rounded w-20 mb-2"></div>
              <div className="h-4 bg-gray-100 rounded w-32"></div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatsCard
            title="Total Links"
            value={stats.totalLinks}
            description="Short URLs created"
            icon={<Link2 className="w-5 h-5" />}
            color="blue"
          />
          <StatsCard
            title="Total Clicks"
            value={stats.totalClicks}
            description="All-time clicks"
            icon={<MousePointer className="w-5 h-5" />}
            color="green"
          />
          <StatsCard
            title="Active Now"
            value={stats.activeNow}
            description="Recent activity (5min)"
            icon={<BarChart3 className="w-5 h-5" />}
            color="purple"
          />
        </div>
      )}

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <AddLinkForm onLinkAdded={handleLinkAdded} isLoading={loading} />
        </div>
        <div className="lg:col-span-2">
          <LinkTable refresh={refresh} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
