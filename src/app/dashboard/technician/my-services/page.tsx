"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Edit3,
  Loader2,
  Plus,
  RefreshCw,
  Search,
  Trash2,
  X,
  XCircle,
} from "lucide-react";
import { toast } from "sonner";

import { authClient } from "@/lib/auth-client";

const API_BASE_URL =
  process.env.NODE_ENV === "production" ? "" : "http://localhost:5000";

type Service = {
  _id: string;
  title: string;
  category: string;
  description: string;
  basePrice: number;
  estimatedDuration: string;
  serviceMode: string;
  serviceArea: string;
  image: string;
  approvalStatus: "pending" | "approved" | "rejected";
  isAvailable: boolean;
  createdAt?: string;
};

type ServiceForm = {
  title: string;
  category: string;
  description: string;
  basePrice: string;
  estimatedDuration: string;
  serviceMode: string;
  serviceArea: string;
};

const categories = [
  "Smartphone",
  "Laptop & PC",
  "AC",
  "Refrigerator",
  "TV",
  "Washing Machine",
  "Electrical",
];

const initialForm: ServiceForm = {
  title: "",
  category: "",
  description: "",
  basePrice: "",
  estimatedDuration: "",
  serviceMode: "",
  serviceArea: "",
};

function getStatusStyle(status: Service["approvalStatus"]) {
  switch (status) {
    case "approved":
      return {
        label: "Approved",
        className:
          "bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-400",
        icon: CheckCircle2,
      };

    case "rejected":
      return {
        label: "Rejected",
        className:
          "bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400",
        icon: XCircle,
      };

    default:
      return {
        label: "Pending",
        className:
          "bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400",
        icon: Clock,
      };
  }
}

export default function MyServicesPage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const technician = session?.user;

  // BetterAuth custom role field-এর TypeScript type
  // এখনো generate না থাকায় এখানে আলাদাভাবে type দেওয়া হয়েছে।
  const technicianRole = (
    technician as (typeof technician & { role?: string }) | undefined
  )?.role;

  const [services, setServices] = useState<Service[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const [editingService, setEditingService] = useState<Service | null>(null);
  const [editForm, setEditForm] = useState<ServiceForm>(initialForm);
  const [editImage, setEditImage] = useState<File | null>(null);
  const [editPreview, setEditPreview] = useState("");

  const [isSaving, setIsSaving] = useState(false);
  const [deletingService, setDeletingService] = useState<Service | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Fetch technician's own services
  const fetchServices = useCallback(async () => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/api/services/technician/my-services`,
        {
          method: "GET",
          credentials: "include",
          cache: "no-store",
        },
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to load services.");
      }

      setServices(Array.isArray(result.data) ? result.data : []);
    } catch (error) {
      console.error("Fetch services error:", error);

      toast.error(
        error instanceof Error ? error.message : "Unable to load services.",
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Authentication and initial data loading
  useEffect(() => {
    if (isPending) return;

    if (!technician) {
      router.replace("/sign-in");
      return;
    }

    if (technicianRole !== "technician") {
      router.replace("/");
      return;
    }

    const timeoutId = window.setTimeout(() => {
      void fetchServices();
    }, 0);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [isPending, technician, technicianRole, router, fetchServices]);
  // Search filter
  const filteredServices = services.filter((service) => {
    const search = searchTerm.toLowerCase();

    return (
      service.title?.toLowerCase().includes(search) ||
      service.category?.toLowerCase().includes(search)
    );
  });

  // Open edit modal
  const openEditModal = (service: Service) => {
    setEditingService(service);

    setEditForm({
      title: service.title || "",
      category: service.category || "",
      description: service.description || "",
      basePrice: String(service.basePrice ?? ""),
      estimatedDuration: service.estimatedDuration || "",
      serviceMode: service.serviceMode || "",
      serviceArea: service.serviceArea || "",
    });

    setEditImage(null);
    setEditPreview(service.image || "");
  };

  // Close edit modal
  const closeEditModal = () => {
    setEditingService(null);
    setEditForm(initialForm);
    setEditImage(null);
    setEditPreview("");
  };

  // Handle replacement image
  const handleEditImage = (file?: File) => {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image must be smaller than 5 MB.");
      return;
    }

    setEditImage(file);
    setEditPreview(URL.createObjectURL(file));
  };

  // Update service
  const handleUpdate = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!editingService) return;

    if (
      !Number.isFinite(Number(editForm.basePrice)) ||
      Number(editForm.basePrice) <= 0
    ) {
      toast.error("Please enter a valid positive price.");
      return;
    }

    if (editForm.description.trim().length < 20) {
      toast.error("Description must contain at least 20 characters.");
      return;
    }

    setIsSaving(true);

    try {
      let imageUrl = editingService.image;

      // Upload replacement image if selected
      if (editImage) {
        const imageData = new FormData();
        imageData.append("image", editImage);

        const uploadResponse = await fetch(`${API_BASE_URL}/api/upload/image`, {
          method: "POST",
          credentials: "include",
          body: imageData,
        });

        const uploadResult = await uploadResponse.json();

        if (!uploadResponse.ok || !uploadResult.success) {
          throw new Error(uploadResult.message || "Image upload failed.");
        }

        imageUrl = uploadResult.data.url;
      }

      const response = await fetch(
        `${API_BASE_URL}/api/services/${editingService._id}`,
        {
          method: "PATCH",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            title: editForm.title.trim(),
            category: editForm.category,
            description: editForm.description.trim(),
            basePrice: Number(editForm.basePrice),
            estimatedDuration: editForm.estimatedDuration.trim(),
            serviceMode: editForm.serviceMode,
            serviceArea: editForm.serviceArea.trim(),
            image: imageUrl,
          }),
        },
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to update service.");
      }

      toast.success("Service updated. Admin approval is required again.");

      closeEditModal();
      await fetchServices();
    } catch (error) {
      console.error("Update service error:", error);

      toast.error(
        error instanceof Error ? error.message : "Unable to update service.",
      );
    } finally {
      setIsSaving(false);
    }
  };

  // Delete service
  const handleDelete = async () => {
    if (!deletingService) return;

    setIsDeleting(true);

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/services/${deletingService._id}`,
        {
          method: "DELETE",
          credentials: "include",
        },
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to delete service.");
      }

      toast.success("Service deleted successfully.");

      setServices((previous) =>
        previous.filter((service) => service._id !== deletingService._id),
      );

      setDeletingService(null);
    } catch (error) {
      console.error("Delete service error:", error);

      toast.error(
        error instanceof Error ? error.message : "Unable to delete service.",
      );
    } finally {
      setIsDeleting(false);
    }
  };

  // Loading screen
  if (isPending || isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-9 w-9 animate-spin text-[#36B8C5]" />
      </div>
    );
  }

  if (!technician || technicianRole !== "technician") {
    return null;
  }

  return (
    <div className="mx-auto w-full max-w-6xl space-y-7 pb-10">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <button
            type="button"
            onClick={() => router.push("/dashboard/technician")}
            className="mb-3 text-sm text-gray-500 transition hover:text-[#36B8C5] dark:text-gray-400"
          >
            ← Back to Dashboard
          </button>

          <h1 className="text-2xl font-bold text-[#172B3A] dark:text-white sm:text-3xl">
            My Services
          </h1>

          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Manage the repair services you have submitted.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => void fetchServices()}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 dark:border-[#354B5A] dark:bg-[#172B3A] dark:text-gray-200 dark:hover:bg-[#263D4C]"
          >
            <RefreshCw size={16} />
            Refresh
          </button>

          <button
            type="button"
            onClick={() => router.push("/dashboard/technician/add-service")}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#36B8C5] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#269EAA]"
          >
            <Plus size={17} />
            Add New Service
          </button>
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-[#263D4C] dark:bg-[#172B3A]">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Total Services
          </p>

          <p className="mt-2 text-3xl font-bold text-[#172B3A] dark:text-white">
            {services.length}
          </p>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-[#263D4C] dark:bg-[#172B3A]">
          <p className="text-sm text-gray-500 dark:text-gray-400">Approved</p>

          <p className="mt-2 text-3xl font-bold text-green-600">
            {
              services.filter(
                (service) => service.approvalStatus === "approved",
              ).length
            }
          </p>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-[#263D4C] dark:bg-[#172B3A]">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Pending Approval
          </p>

          <p className="mt-2 text-3xl font-bold text-amber-500">
            {
              services.filter((service) => service.approvalStatus === "pending")
                .length
            }
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search by service title or category..."
          className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm text-gray-900 outline-none transition focus:border-[#36B8C5] dark:border-[#354B5A] dark:bg-[#172B3A] dark:text-white"
        />
      </div>

      {/* Service List */}
      {filteredServices.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-5 py-16 text-center dark:border-[#354B5A] dark:bg-[#172B3A]">
          <AlertCircle className="mx-auto h-10 w-10 text-gray-400" />

          <h2 className="mt-4 text-lg font-semibold text-[#172B3A] dark:text-white">
            {services.length === 0 ? "No Services Yet" : "No Matching Services"}
          </h2>

          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            {services.length === 0
              ? "You have not submitted any repair services yet."
              : "Try searching with another title or category."}
          </p>

          {services.length === 0 && (
            <button
              type="button"
              onClick={() => router.push("/dashboard/technician/add-service")}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#36B8C5] px-5 py-3 text-sm font-semibold text-white"
            >
              <Plus size={17} />
              Add Your First Service
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {filteredServices.map((service) => {
            const status = getStatusStyle(service.approvalStatus);
            const StatusIcon = status.icon;

            return (
              <article
                key={service._id}
                className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-[#263D4C] dark:bg-[#172B3A]"
              >
                <div className="flex flex-col sm:flex-row">
                  {/* Service Image */}
                  <div className="relative h-48 w-full shrink-0 bg-gray-100 sm:h-auto sm:w-44 dark:bg-[#101C26]">
                    {service.image ? (
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        unoptimized
                        sizes="(max-width: 640px) 100vw, 176px"
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-sm text-gray-400">
                        No Image
                      </div>
                    )}
                  </div>

                  {/* Service Details */}
                  <div className="min-w-0 flex-1 p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full bg-[#36B8C5]/10 px-3 py-1 text-xs font-semibold text-[#219AA6] dark:text-[#36B8C5]">
                        {service.category}
                      </span>

                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${status.className}`}
                      >
                        <StatusIcon size={13} />
                        {status.label}
                      </span>
                    </div>

                    <h2 className="mt-4 break-words text-lg font-bold text-[#172B3A] dark:text-white">
                      {service.title}
                    </h2>

                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-gray-500 dark:text-gray-400">
                      {service.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                      <span className="font-bold text-[#219AA6] dark:text-[#36B8C5]">
                        ${Number(service.basePrice).toFixed(2)}
                      </span>

                      <span className="text-gray-500 dark:text-gray-400">
                        {service.estimatedDuration}
                      </span>
                    </div>

                    <div className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                      {service.serviceMode} · {service.serviceArea}
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2 border-t border-gray-100 pt-4 dark:border-[#354B5A]">
                      <button
                        type="button"
                        onClick={() => openEditModal(service)}
                        className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 transition hover:border-[#36B8C5] hover:text-[#219AA6] dark:border-[#354B5A] dark:text-gray-200"
                      >
                        <Edit3 size={15} />
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => setDeletingService(service)}
                        className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50 dark:border-red-500/20 dark:hover:bg-red-500/10"
                      >
                        <Trash2 size={15} />
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Edit Modal */}
      {editingService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-4">
          <div className="my-auto w-full max-w-2xl rounded-2xl bg-white p-5 shadow-2xl dark:bg-[#172B3A] sm:p-7">
            <div className="mb-6 flex items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-[#172B3A] dark:text-white">
                  Edit Service
                </h2>

                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  Updating this service will require admin approval again.
                </p>
              </div>

              <button
                type="button"
                onClick={closeEditModal}
                disabled={isSaving}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-[#263D4C]"
                aria-label="Close edit modal"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleUpdate} className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-200">
                  Service Title
                </label>

                <input
                  required
                  value={editForm.title}
                  onChange={(e) =>
                    setEditForm({ ...editForm, title: e.target.value })
                  }
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none focus:border-[#36B8C5] dark:border-[#354B5A] dark:bg-[#101C26] dark:text-white"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-200">
                    Category
                  </label>

                  <select
                    required
                    value={editForm.category}
                    onChange={(e) =>
                      setEditForm({ ...editForm, category: e.target.value })
                    }
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm dark:border-[#354B5A] dark:bg-[#101C26] dark:text-white"
                  >
                    <option value="">Select Category</option>

                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-200">
                    Base Price (USD)
                  </label>

                  <input
                    type="number"
                    min="0.01"
                    step="0.01"
                    required
                    value={editForm.basePrice}
                    onChange={(e) =>
                      setEditForm({ ...editForm, basePrice: e.target.value })
                    }
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm dark:border-[#354B5A] dark:bg-[#101C26] dark:text-white"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-200">
                    Estimated Duration
                  </label>

                  <input
                    required
                    value={editForm.estimatedDuration}
                    onChange={(e) =>
                      setEditForm({
                        ...editForm,
                        estimatedDuration: e.target.value,
                      })
                    }
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm dark:border-[#354B5A] dark:bg-[#101C26] dark:text-white"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-200">
                    Service Mode
                  </label>

                  <select
                    required
                    value={editForm.serviceMode}
                    onChange={(e) =>
                      setEditForm({ ...editForm, serviceMode: e.target.value })
                    }
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm dark:border-[#354B5A] dark:bg-[#101C26] dark:text-white"
                  >
                    <option value="">Select Service Mode</option>
                    <option value="Home Visit">Home Visit</option>
                    <option value="Shop Drop-off">Shop Drop-off</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-200">
                  Service Area
                </label>

                <input
                  required
                  value={editForm.serviceArea}
                  onChange={(e) =>
                    setEditForm({ ...editForm, serviceArea: e.target.value })
                  }
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm dark:border-[#354B5A] dark:bg-[#101C26] dark:text-white"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-200">
                  Description
                </label>

                <textarea
                  required
                  minLength={20}
                  maxLength={2000}
                  rows={4}
                  value={editForm.description}
                  onChange={(e) =>
                    setEditForm({ ...editForm, description: e.target.value })
                  }
                  className="w-full resize-y rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm dark:border-[#354B5A] dark:bg-[#101C26] dark:text-white"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-200">
                  Service Image
                </label>

                {editPreview && (
                  <div className="relative mb-3 h-40 w-full overflow-hidden rounded-xl">
                    <Image
                      src={editPreview}
                      alt="Service preview"
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  </div>
                )}

                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleEditImage(e.target.files?.[0])}
                  className="w-full text-sm text-gray-600 file:mr-4 file:rounded-lg file:border-0 file:bg-[#36B8C5]/10 file:px-4 file:py-2 file:font-semibold file:text-[#219AA6] dark:text-gray-300"
                />

                <p className="mt-1 text-xs text-gray-400">
                  Optional. JPG, PNG or WebP, maximum 5 MB.
                </p>
              </div>

              <div className="flex flex-col-reverse gap-3 pt-3 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={closeEditModal}
                  disabled={isSaving}
                  className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 dark:border-[#354B5A] dark:text-gray-300"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isSaving}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#36B8C5] px-6 py-3 text-sm font-semibold text-white disabled:opacity-60"
                >
                  {isSaving ? (
                    <>
                      <Loader2 size={17} className="animate-spin" />
                      Saving...
                    </>
                  ) : (
                    "Save Changes"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      {deletingService && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl dark:bg-[#172B3A]">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600 dark:bg-red-500/10 dark:text-red-400">
              <Trash2 size={22} />
            </div>

            <h2 className="text-xl font-bold text-[#172B3A] dark:text-white">
              Delete Service?
            </h2>

            <p className="mt-3 text-sm leading-6 text-gray-500 dark:text-gray-400">
              Are you sure you want to delete{" "}
              <strong className="text-gray-700 dark:text-gray-200">
                {deletingService.title}
              </strong>
              ? This action cannot be undone.
            </p>

            <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                disabled={isDeleting}
                onClick={() => setDeletingService(null)}
                className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 dark:border-[#354B5A] dark:text-gray-300"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={isDeleting}
                onClick={() => void handleDelete()}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white disabled:opacity-60"
              >
                {isDeleting ? (
                  <>
                    <Loader2 size={17} className="animate-spin" />
                    Deleting...
                  </>
                ) : (
                  <>
                    <Trash2 size={16} />
                    Delete Service
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
