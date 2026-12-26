"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import {
  ArrowLeft,
  ImagePlus,
  Loader2,
  Plus,
  UploadCloud,
  X,
} from "lucide-react";
import { toast } from "sonner";

import { authClient } from "@/lib/auth-client";

const API_BASE_URL =
  process.env.NODE_ENV === "production"
    ? "https://fixmate-api-f9a1.onrender.com"
    : "http://localhost:5000";

const categories = [
  "Smartphone",
  "Laptop & PC",
  "AC",
  "Refrigerator",
  "TV",
  "Washing Machine",
  "Electrical",
];

type ServiceForm = {
  title: string;
  category: string;
  description: string;
  basePrice: string;
  estimatedDuration: string;
  serviceMode: string;
  serviceArea: string;
};

type TechnicianUser = {
  id: string;
  name: string;
  email: string;
  role?: string;
};

type ApiResponse = {
  success: boolean;
  message?: string;
  data?: {
    url?: string;
  };
};

export default function AddServicePage() {
  const router = useRouter();

  const { data: session, isPending } = authClient.useSession();

  const technician = session?.user as TechnicianUser | undefined;

  const [form, setForm] = useState<ServiceForm>({
    title: "",
    category: "",
    description: "",
    basePrice: "",
    estimatedDuration: "",
    serviceMode: "",
    serviceArea: "",
  });

  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Handle form input changes
  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Handle image selection
  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size must be less than 5 MB.");
      e.target.value = "";
      return;
    }

    if (preview) {
      URL.revokeObjectURL(preview);
    }

    const imageUrl = URL.createObjectURL(file);

    setPreview(imageUrl);
    setImage(file);
  };

  // Remove selected image
  const handleRemoveImage = () => {
    if (preview) {
      URL.revokeObjectURL(preview);
    }

    setPreview("");
    setImage(null);
  };

  // Submit service
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!technician) {
      toast.error("Please sign in first.");
      router.push("/sign-in");
      return;
    }

    if (technician.role !== "technician") {
      toast.error("Only technicians can add services.");
      return;
    }

    if (!image) {
      toast.error("Please select a service image.");
      return;
    }

    if (!form.category || !form.serviceMode) {
      toast.error("Please select a category and service mode.");
      return;
    }

    if (
      !Number.isFinite(Number(form.basePrice)) ||
      Number(form.basePrice) <= 0
    ) {
      toast.error("Please enter a valid positive base price.");
      return;
    }

    if (form.description.trim().length < 20) {
      toast.error("Description must contain at least 20 characters.");
      return;
    }

    setIsSubmitting(true);

    try {
      // Step 1: Upload image to ImgBB
      const imageFormData = new FormData();
      imageFormData.append("image", image);

      const uploadResponse = await fetch(`${API_BASE_URL}/api/upload/image`, {
        method: "POST",
        credentials: "include",
        body: imageFormData,
      });

      const uploadResult: ApiResponse = await uploadResponse.json();

      if (
        !uploadResponse.ok ||
        !uploadResult.success ||
        !uploadResult.data?.url
      ) {
        throw new Error(uploadResult.message || "Image upload failed.");
      }

      const imageUrl = uploadResult.data.url;

      // Step 2: Create service
      const serviceResponse = await fetch(`${API_BASE_URL}/api/services`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: form.title.trim(),
          category: form.category,
          description: form.description.trim(),
          basePrice: Number(form.basePrice),
          estimatedDuration: form.estimatedDuration.trim(),
          serviceMode: form.serviceMode,
          serviceArea: form.serviceArea.trim(),
          image: imageUrl,
          technicianName: technician.name,
          technicianEmail: technician.email,
          approvalStatus: "pending",
          isAvailable: true,
        }),
      });

      const serviceResult: ApiResponse = await serviceResponse.json();

      if (!serviceResponse.ok || !serviceResult.success) {
        throw new Error(serviceResult.message || "Failed to create service.");
      }

      toast.success("Service submitted! Waiting for admin approval.");

      // Reset form
      setForm({
        title: "",
        category: "",
        description: "",
        basePrice: "",
        estimatedDuration: "",
        serviceMode: "",
        serviceArea: "",
      });

      if (preview) {
        URL.revokeObjectURL(preview);
      }

      setPreview("");
      setImage(null);
    } catch (error) {
      console.error("Add service error:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // Loading state
  if (isPending) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-[#36B8C5]" />
      </div>
    );
  }

  // Technician access check
  if (!technician || technician.role !== "technician") {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
        <h2 className="text-xl font-semibold text-[#172B3A] dark:text-white">
          Access Restricted
        </h2>

        <p className="text-sm text-gray-500 dark:text-gray-400">
          Only logged-in technicians can access this page.
        </p>

        <button
          type="button"
          onClick={() => router.push("/sign-in")}
          className="rounded-xl bg-[#36B8C5] px-5 py-3 font-semibold text-white"
        >
          Sign In
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6 pb-10">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <button
            type="button"
            onClick={() => router.push("/dashboard/technician")}
            className="mb-3 inline-flex items-center gap-2 text-sm text-gray-500 transition hover:text-[#36B8C5] dark:text-gray-400"
          >
            <ArrowLeft size={16} />
            Back to Dashboard
          </button>

          <h1 className="text-2xl font-bold text-[#172B3A] dark:text-white sm:text-3xl">
            Add New Service
          </h1>

          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Provide your repair service details for customers.
          </p>
        </div>

        <div className="flex w-fit items-center gap-2 rounded-full bg-[#36B8C5]/10 px-4 py-2 text-sm font-medium text-[#219AA6] dark:text-[#36B8C5]">
          <Plus size={16} />
          New Service
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Service Information */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-[#263D4C] dark:bg-[#172B3A] sm:p-8">
          <div className="mb-7">
            <h2 className="text-lg font-semibold text-[#172B3A] dark:text-white">
              Service Information
            </h2>

            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Enter the basic information about your repair service.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {/* Title */}
            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-200">
                Service Title *
              </label>

              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="e.g. iPhone Screen Replacement"
                required
                maxLength={100}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-[#36B8C5] focus:ring-2 focus:ring-[#36B8C5]/20 dark:border-[#354B5A] dark:bg-[#101C26] dark:text-white"
              />
            </div>

            {/* Category */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-200">
                Category *
              </label>

              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                required
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none focus:border-[#36B8C5] dark:border-[#354B5A] dark:bg-[#101C26] dark:text-white"
              >
                <option value="">Select Category</option>

                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            {/* Base Price */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-200">
                Base Price (USD) *
              </label>

              <input
                type="number"
                name="basePrice"
                value={form.basePrice}
                onChange={handleChange}
                placeholder="e.g. 50"
                min="0.01"
                step="0.01"
                required
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none focus:border-[#36B8C5] dark:border-[#354B5A] dark:bg-[#101C26] dark:text-white"
              />
            </div>

            {/* Estimated Duration */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-200">
                Estimated Duration *
              </label>

              <input
                name="estimatedDuration"
                value={form.estimatedDuration}
                onChange={handleChange}
                placeholder="e.g. 2-3 hours"
                required
                maxLength={50}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none focus:border-[#36B8C5] dark:border-[#354B5A] dark:bg-[#101C26] dark:text-white"
              />
            </div>

            {/* Service Mode */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-200">
                Service Mode *
              </label>

              <select
                name="serviceMode"
                value={form.serviceMode}
                onChange={handleChange}
                required
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none focus:border-[#36B8C5] dark:border-[#354B5A] dark:bg-[#101C26] dark:text-white"
              >
                <option value="">Select Service Mode</option>
                <option value="Home Visit">Home Visit</option>
                <option value="Shop Drop-off">Shop Drop-off</option>
              </select>
            </div>

            {/* Service Area */}
            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-200">
                Service Area *
              </label>

              <input
                name="serviceArea"
                value={form.serviceArea}
                onChange={handleChange}
                placeholder="e.g. Dhanmondi, Dhaka"
                required
                maxLength={100}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none focus:border-[#36B8C5] dark:border-[#354B5A] dark:bg-[#101C26] dark:text-white"
              />
            </div>

            {/* Description */}
            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-200">
                Service Description *
              </label>

              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Describe what this repair service includes..."
                required
                minLength={20}
                maxLength={2000}
                rows={5}
                className="w-full resize-y rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none focus:border-[#36B8C5] dark:border-[#354B5A] dark:bg-[#101C26] dark:text-white"
              />

              <p className="mt-1 text-right text-xs text-gray-400">
                {form.description.length}/2000
              </p>
            </div>
          </div>
        </div>

        {/* Image Upload */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-[#263D4C] dark:bg-[#172B3A] sm:p-8">
          <h2 className="text-lg font-semibold text-[#172B3A] dark:text-white">
            Service Image *
          </h2>

          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Upload a JPG, PNG or WebP image. Maximum size: 5 MB.
          </p>

          <label className="mt-5 flex min-h-52 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 text-center transition hover:border-[#36B8C5] dark:border-[#354B5A] dark:bg-[#101C26]">
            {preview ? (
              <div className="relative w-full p-3">
                <Image
                  src={preview}
                  alt="Service preview"
                  width={800}
                  height={500}
                  unoptimized
                  className="mx-auto max-h-64 max-w-full rounded-lg object-contain"
                />

                <span className="mt-3 block text-sm font-medium text-[#219AA6]">
                  Click to change image
                </span>
              </div>
            ) : (
              <div className="flex flex-col items-center px-5 py-10">
                <div className="mb-4 rounded-full bg-[#36B8C5]/10 p-4 text-[#36B8C5]">
                  <ImagePlus size={30} />
                </div>

                <span className="font-semibold text-[#172B3A] dark:text-white">
                  Click to upload an image
                </span>

                <span className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                  PNG, JPG or WebP (Maximum 5 MB)
                </span>

                <span className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#36B8C5] px-4 py-2 text-sm font-semibold text-white">
                  <UploadCloud size={16} />
                  Choose Image
                </span>
              </div>
            )}

            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />
          </label>

          {image && (
            <div className="mt-3 flex items-center justify-between gap-3 rounded-lg bg-gray-50 px-4 py-3 dark:bg-[#101C26]">
              <p className="truncate text-sm text-gray-600 dark:text-gray-300">
                {image.name}
              </p>

              <button
                type="button"
                onClick={handleRemoveImage}
                className="shrink-0 rounded-lg p-2 text-gray-500 transition hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-500/10"
                aria-label="Remove image"
              >
                <X size={18} />
              </button>
            </div>
          )}
        </div>

        {/* Technician Information */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-[#263D4C] dark:bg-[#172B3A] sm:p-8">
          <h2 className="text-lg font-semibold text-[#172B3A] dark:text-white">
            Technician Information
          </h2>

          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            These details are automatically taken from your account.
          </p>

          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-200">
                Technician Name
              </label>

              <input
                value={technician.name || ""}
                readOnly
                className="w-full cursor-not-allowed rounded-xl border border-gray-200 bg-gray-100 px-4 py-3 text-sm text-gray-600 dark:border-[#354B5A] dark:bg-[#101C26] dark:text-gray-400"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-200">
                Technician Email
              </label>

              <input
                value={technician.email || ""}
                readOnly
                className="w-full cursor-not-allowed rounded-xl border border-gray-200 bg-gray-100 px-4 py-3 text-sm text-gray-600 dark:border-[#354B5A] dark:bg-[#101C26] dark:text-gray-400"
              />
            </div>
          </div>
        </div>

        {/* Approval Notice */}
        <div className="rounded-xl border border-[#36B8C5]/30 bg-[#36B8C5]/10 p-4">
          <p className="text-sm leading-6 text-[#172B3A] dark:text-gray-200">
            <strong>Admin Approval Required:</strong> Your service will be
            submitted with Pending status. It will become visible to customers
            after an administrator approves it.
          </p>
        </div>

        {/* Submit Buttons */}
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={() => router.push("/dashboard/technician")}
            disabled={isSubmitting}
            className="rounded-xl border border-gray-200 px-6 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-100 disabled:opacity-50 dark:border-[#354B5A] dark:text-gray-300 dark:hover:bg-[#263D4C]"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#36B8C5] px-7 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#269EAA] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Submitting...
              </>
            ) : (
              <>
                <Plus size={18} />
                Submit Service
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
