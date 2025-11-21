import { X, Trash2, Loader2 } from "lucide-react";
import { formatDate } from "@/lib/utils";
import { useState } from "react";

interface Link {
  id: string;
  code: string;
  originalUrl: string;
  clicks: number;
  lastClicked: string | null;
  createdAt: string;
}

interface DeleteConfirmationModalProps {
  isOpen: boolean;
  link: Link | null;
  onClose: () => void;
  onConfirm: () => Promise<void> | void;
}

export const DeleteConfirmationModal = ({
  isOpen,
  link,
  onClose,
  onConfirm,
}: DeleteConfirmationModalProps) => {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleConfirm = async () => {
    if (isDeleting) return;

    setIsDeleting(true);
    try {
      await onConfirm();
    } catch (error) {
      console.error("Error deleting link:", error);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleClose = () => {
    if (!isDeleting) {
      onClose();
    }
  };

  if (!isOpen || !link) return null;

  return (
    <div className="fixed inset-0 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-lg max-w-md w-full border border-gray-200">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-red-50 rounded-lg">
              <Trash2 className="w-5 h-5 text-red-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Delete Link</h3>
          </div>
          <button
            onClick={handleClose}
            disabled={isDeleting}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6">
          <p className="text-gray-600 mb-4">
            Are you sure you want to delete this short link? This action cannot
            be undone.
          </p>

          <div className="bg-gray-50 rounded-lg p-4 mb-4">
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-2 h-2 bg-green-400 rounded-full flex-shrink-0"></div>
              <code className="text-sm font-mono text-blue-600 bg-blue-50 px-2 py-1 rounded border border-blue-100">
                {link.code}
              </code>
            </div>
            <p className="text-xs text-gray-500 truncate">
              {typeof window !== "undefined" &&
                `${window.location.host}/${link.code}`}
            </p>
            <p className="text-sm text-gray-600 mt-2 truncate">
              → {link.originalUrl}
            </p>
          </div>

          <div className="flex items-center justify-between text-sm text-gray-500">
            <span>
              Clicks: <strong>{link.clicks}</strong>
            </span>
            <span>
              Created: <strong>{formatDate(link.createdAt)}</strong>
            </span>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end space-x-3 p-6 border-t border-gray-200 bg-gray-50 rounded-b-xl">
          <button
            onClick={handleClose}
            disabled={isDeleting}
            className="px-4 py-2 text-gray-600 hover:text-gray-800 font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            disabled={isDeleting}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
          >
            {isDeleting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Deleting...</span>
              </>
            ) : (
              <>
                <Trash2 className="w-4 h-4" />
                <span>Delete Link</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
