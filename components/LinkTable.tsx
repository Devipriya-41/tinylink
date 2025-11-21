"use client";

import { useState, useEffect } from "react";
import {
  Copy,
  Trash2,
  ExternalLink,
  BarChart3,
  Calendar,
  MousePointer,
} from "lucide-react";
import { formatDate } from "@/lib/utils";
import { toast } from "react-toastify";
import { Pagination } from "./Pagination";
import { TableSkeleton } from "./Loader/TableSkeleton";
import { DeleteConfirmationModal } from "./DeleteModel";

interface Link {
  id: string;
  code: string;
  originalUrl: string;
  clicks: number;
  lastClicked: string | null;
  createdAt: string;
}

interface LinkTableProps {
  refresh: number;
}

export const LinkTable = ({ refresh }: LinkTableProps) => {
  const [links, setLinks] = useState<Link[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(5);
  const [linkToDelete, setLinkToDelete] = useState<Link | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  useEffect(() => {
    fetchLinks();
  }, [refresh]);

  const fetchLinks = async () => {
    try {
      setLoading(true);
      const response = await fetch("/api/links");
      const data = await response.json();
      if (data.success) {
        setLinks(data.data);
      }
    } catch (error) {
      console.error("Error fetching links:", error);
      toast.error("Failed to load links");
    } finally {
      setLoading(false);
    }
  };

  const openDeleteModal = (link: Link) => {
    setLinkToDelete(link);
    setIsDeleteModalOpen(true);
  };

  const closeDeleteModal = () => {
    setLinkToDelete(null);
    setIsDeleteModalOpen(false);
  };

  const deleteLink = async () => {
    if (!linkToDelete) return;

    try {
      const response = await fetch(`/api/links/${linkToDelete.code}`, {
        method: "DELETE",
      });

      if (response.ok) {
        setLinks(links.filter((link) => link.code !== linkToDelete.code));
        toast.success("Link deleted successfully");
        const totalPages = Math.ceil((links.length - 1) / itemsPerPage);
        if (currentPage > totalPages && totalPages > 0) {
          setCurrentPage(totalPages);
        }
      } else {
        toast.error("Failed to delete link");
      }
    } catch (error) {
      console.error("Error deleting link:", error);
      toast.error("Failed to delete link");
    } finally {
      closeDeleteModal();
    }
  };

  const copyToClipboard = async (code: string) => {
    const shortUrl = `${window.location.origin}/${code}`;
    try {
      await navigator.clipboard.writeText(shortUrl);
      toast.success("Copied to Clipboard!");
    } catch (err) {
      console.error("Failed to copy:", err);
      toast.error("Failed to copy to clipboard");
    }
  };

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentLinks = links.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(links.length / itemsPerPage);

  if (loading) {
    return <TableSkeleton />;
  }

  return (
    <>
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        {/* Header */}
        <div className="px-6 py-5 border-b border-gray-200 bg-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-50 rounded-lg">
                <BarChart3 className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-900">
                  Your Links
                </h2>
                <p className="text-gray-500 text-sm">
                  Manage and track your shortened URLs
                </p>
              </div>
            </div>
            <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
              {links.length} total
            </span>
          </div>
        </div>

        {links.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <BarChart3 className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No links created yet
            </h3>
            <p className="text-gray-500 max-w-sm mx-auto mb-6">
              Start by creating your first short link to get started with URL
              shortening and analytics.
            </p>
          </div>
        ) : (
          <>
            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider w-16">
                      S.No.
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                      Short Link
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                      Destination
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider w-24">
                      Clicks
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider w-32">
                      Created
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider w-28">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {currentLinks.map((link, index) => (
                    <tr
                      key={link.id}
                      className="hover:bg-gray-50 transition-colors duration-150"
                    >
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {indexOfFirstItem + index + 1}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center space-x-3">
                          <div className="w-2 h-2 bg-green-400 rounded-full flex-shrink-0"></div>
                          <div className="min-w-0">
                            <div className="flex items-center space-x-2">
                              <code className="text-sm font-mono text-blue-600 bg-blue-50 px-2 py-1.5 rounded-lg border border-blue-100">
                                {link.code}
                              </code>
                              <button
                                onClick={() => copyToClipboard(link.code)}
                                className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                title="Copy short URL"
                              >
                                <Copy className="w-4 h-4" />
                              </button>
                            </div>
                            <p className="text-xs text-gray-500 mt-1.5 truncate">
                              {window.location.host}/{link.code}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <a
                          href={link.originalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-gray-600 hover:text-blue-600 transition-colors truncate max-w-xs block font-medium"
                          title={link.originalUrl}
                        >
                          {link.originalUrl}
                        </a>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center space-x-2">
                          <MousePointer className="w-4 h-4 text-gray-400" />
                          <span className="text-sm font-semibold text-gray-900">
                            {link.clicks}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center space-x-2">
                          <Calendar className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-600">
                            {formatDate(link.createdAt)}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center space-x-1">
                          <a
                            href={`/${link.code}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="Test link"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>
                          <a
                            href={`/code/${link.code}`}
                            className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                            title="View stats"
                          >
                            <BarChart3 className="w-4 h-4" />
                          </a>
                          <button
                            onClick={() => openDeleteModal(link)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Delete link"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              totalItems={links.length}
              itemsPerPage={itemsPerPage}
              onPageChange={setCurrentPage}
            />
          </>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      <DeleteConfirmationModal
        isOpen={isDeleteModalOpen}
        link={linkToDelete}
        onClose={closeDeleteModal}
        onConfirm={deleteLink}
      />
    </>
  );
};
