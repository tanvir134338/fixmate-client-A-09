"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  CalendarDays,
  CheckCircle2,
  Clock,
  Loader2,
  MapPin,
  Phone,
  RefreshCw,
  Search,
  UserRound,
  X,
  XCircle,
  Wrench,
} from "lucide-react";
import { toast } from "sonner";

import { authClient } from "@/lib/auth-client";

const API_BASE_URL =
  process.env.NODE_ENV === "production" ? "" : "http://localhost:5000";

type Booking = {
  _id: string;
  serviceTitle: string;
  serviceCategory: string;
  serviceImage?: string;
  customerName: string;
  customerEmail: string;
  phone: string;
  address: string;
  preferredDate: string;
  problemDescription: string;
  status:
    | "requested"
    | "accepted"
    | "rejected"
    | "in-progress"
    | "completed"
    | "cancelled";
  paymentStatus: "unpaid" | "paid";
  finalAmount: number;
  createdAt?: string;
};

function getStatusStyle(status: Booking["status"]) {
  switch (status) {
    case "accepted":
      return {
        label: "Accepted",
        className:
          "bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400",
        icon: CheckCircle2,
      };

    case "rejected":
      return {
        label: "Rejected",
        className:
          "bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400",
        icon: XCircle,
      };

    case "in-progress":
      return {
        label: "In Progress",
        className:
          "bg-purple-100 text-purple-700 dark:bg-purple-500/10 dark:text-purple-400",
        icon: Wrench,
      };

    case "completed":
      return {
        label: "Completed",
        className:
          "bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-400",
        icon: CheckCircle2,
      };

    case "cancelled":
      return {
        label: "Cancelled",
        className:
          "bg-gray-100 text-gray-600 dark:bg-gray-500/10 dark:text-gray-400",
        icon: XCircle,
      };

    default:
      return {
        label: "Requested",
        className:
          "bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400",
        icon: Clock,
      };
  }
}

export default function TechnicianRequestsPage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const technician = session?.user;

  const technicianRole = (
    technician as (typeof technician & { role?: string }) | undefined
  )?.role;

  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const [processingId, setProcessingId] = useState<string | null>(null);
  const [completingBooking, setCompletingBooking] = useState<Booking | null>(
    null,
  );
  const [finalAmount, setFinalAmount] = useState("");
  const [isCompleting, setIsCompleting] = useState(false);

  // Fetch technician bookings
  const fetchBookings = useCallback(async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/bookings/technician`, {
        method: "GET",
        credentials: "include",
        cache: "no-store",
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to load booking requests.");
      }

      setBookings(Array.isArray(result.data) ? result.data : []);
    } catch (error) {
      console.error("Fetch technician bookings error:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Unable to load booking requests.",
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Authentication and initial loading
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
      void fetchBookings();
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [isPending, technician, technicianRole, router, fetchBookings]);

  // Update booking status
  const updateStatus = async (
    booking: Booking,
    status: "accepted" | "rejected" | "in-progress",
  ) => {
    setProcessingId(booking._id);

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/bookings/${booking._id}/status`,
        {
          method: "PATCH",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ status }),
        },
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to update booking.");
      }

      toast.success(
        status === "accepted"
          ? "Booking request accepted."
          : status === "rejected"
            ? "Booking request rejected."
            : "Service started successfully.",
      );

      await fetchBookings();
    } catch (error) {
      console.error("Update booking error:", error);

      toast.error(
        error instanceof Error ? error.message : "Unable to update booking.",
      );
    } finally {
      setProcessingId(null);
    }
  };

  // Complete booking with final amount
  const handleCompleteBooking = async () => {
    if (!completingBooking) return;

    const amount = Number(finalAmount);

    if (!Number.isFinite(amount) || amount <= 0) {
      toast.error("Final amount must be greater than zero.");
      return;
    }

    setIsCompleting(true);

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/bookings/${completingBooking._id}/status`,
        {
          method: "PATCH",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            status: "completed",
            finalAmount: amount,
          }),
        },
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to complete service.");
      }

      toast.success("Service marked as completed.");

      setCompletingBooking(null);
      setFinalAmount("");

      await fetchBookings();
    } catch (error) {
      console.error("Complete booking error:", error);

      toast.error(
        error instanceof Error ? error.message : "Unable to complete service.",
      );
    } finally {
      setIsCompleting(false);
    }
  };

  const filteredBookings = bookings.filter((booking) => {
    const search = searchTerm.toLowerCase();

    return (
      booking.serviceTitle?.toLowerCase().includes(search) ||
      booking.customerName?.toLowerCase().includes(search) ||
      booking.customerEmail?.toLowerCase().includes(search) ||
      booking.status?.toLowerCase().includes(search)
    );
  });

  const requestedCount = bookings.filter(
    (booking) => booking.status === "requested",
  ).length;

  const activeCount = bookings.filter(
    (booking) =>
      booking.status === "accepted" || booking.status === "in-progress",
  ).length;

  const completedCount = bookings.filter(
    (booking) => booking.status === "completed",
  ).length;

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
      {/* Header */}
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
            Booking Requests
          </h1>

          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Manage customer bookings and service requests.
          </p>
        </div>

        <button
          type="button"
          onClick={() => void fetchBookings()}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 dark:border-[#354B5A] dark:bg-[#172B3A] dark:text-gray-200"
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-[#263D4C] dark:bg-[#172B3A]">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            New Requests
          </p>
          <p className="mt-2 text-3xl font-bold text-amber-500">
            {requestedCount}
          </p>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-[#263D4C] dark:bg-[#172B3A]">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Active Services
          </p>
          <p className="mt-2 text-3xl font-bold text-blue-600">{activeCount}</p>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-[#263D4C] dark:bg-[#172B3A]">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Completed Services
          </p>
          <p className="mt-2 text-3xl font-bold text-green-600">
            {completedCount}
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
          placeholder="Search by service, customer or status..."
          className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm text-gray-900 outline-none transition focus:border-[#36B8C5] dark:border-[#354B5A] dark:bg-[#172B3A] dark:text-white"
        />
      </div>

      {/* Booking List */}
      {filteredBookings.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-5 py-16 text-center dark:border-[#354B5A] dark:bg-[#172B3A]">
          <AlertCircle className="mx-auto h-10 w-10 text-gray-400" />

          <h2 className="mt-4 text-lg font-semibold text-[#172B3A] dark:text-white">
            {bookings.length === 0
              ? "No Booking Requests Yet"
              : "No Matching Bookings"}
          </h2>

          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            {bookings.length === 0
              ? "Customer booking requests will appear here."
              : "Try another search term."}
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {filteredBookings.map((booking) => {
            const status = getStatusStyle(booking.status);
            const StatusIcon = status.icon;
            const isProcessing = processingId === booking._id;

            return (
              <article
                key={booking._id}
                className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-[#263D4C] dark:bg-[#172B3A]"
              >
                <div className="p-5 sm:p-6">
                  {/* Booking Header */}
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-[#36B8C5]/10 px-3 py-1 text-xs font-semibold text-[#219AA6] dark:text-[#36B8C5]">
                          {booking.serviceCategory}
                        </span>

                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${status.className}`}
                        >
                          <StatusIcon size={13} />
                          {status.label}
                        </span>
                      </div>

                      <h2 className="mt-3 text-lg font-bold text-[#172B3A] dark:text-white">
                        {booking.serviceTitle}
                      </h2>
                    </div>

                    <p className="text-xs text-gray-400">
                      Booking ID: {booking._id.slice(-8).toUpperCase()}
                    </p>
                  </div>

                  {/* Customer and Booking Details */}
                  <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
                    <div className="rounded-xl bg-gray-50 p-4 dark:bg-[#101C26]">
                      <h3 className="mb-3 text-sm font-semibold text-[#172B3A] dark:text-white">
                        Customer Information
                      </h3>

                      <div className="space-y-3 text-sm">
                        <p className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                          <UserRound
                            size={16}
                            className="shrink-0 text-[#36B8C5]"
                          />
                          {booking.customerName}
                        </p>

                        <p className="break-all text-gray-600 dark:text-gray-300">
                          {booking.customerEmail}
                        </p>

                        <p className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                          <Phone
                            size={16}
                            className="shrink-0 text-[#36B8C5]"
                          />
                          {booking.phone}
                        </p>
                      </div>
                    </div>

                    <div className="rounded-xl bg-gray-50 p-4 dark:bg-[#101C26]">
                      <h3 className="mb-3 text-sm font-semibold text-[#172B3A] dark:text-white">
                        Appointment Details
                      </h3>

                      <div className="space-y-3 text-sm">
                        <p className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                          <CalendarDays
                            size={16}
                            className="shrink-0 text-[#36B8C5]"
                          />
                          {new Date(booking.preferredDate).toLocaleString()}
                        </p>

                        <p className="flex items-start gap-2 text-gray-600 dark:text-gray-300">
                          <MapPin
                            size={16}
                            className="mt-0.5 shrink-0 text-[#36B8C5]"
                          />
                          {booking.address}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Problem Description */}
                  <div className="mt-5">
                    <h3 className="mb-2 text-sm font-semibold text-[#172B3A] dark:text-white">
                      Customer&apos;s Problem
                    </h3>

                    <p className="rounded-xl bg-gray-50 p-4 text-sm leading-6 text-gray-600 dark:bg-[#101C26] dark:text-gray-300">
                      {booking.problemDescription}
                    </p>
                  </div>

                  {/* Payment Information */}
                  {booking.status === "completed" && (
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-green-50 p-4 dark:bg-green-500/10">
                      <span className="text-sm font-medium text-green-700 dark:text-green-400">
                        Final Amount
                      </span>

                      <span className="text-lg font-bold text-green-700 dark:text-green-400">
                        ${Number(booking.finalAmount).toFixed(2)}
                      </span>
                    </div>
                  )}

                  {/* Actions */}
                  {booking.status === "requested" && (
                    <div className="mt-5 flex flex-col gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end dark:border-[#354B5A]">
                      <button
                        type="button"
                        disabled={isProcessing}
                        onClick={() => void updateStatus(booking, "rejected")}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 px-5 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-50 dark:border-red-500/20 dark:hover:bg-red-500/10"
                      >
                        <XCircle size={17} />
                        Reject
                      </button>

                      <button
                        type="button"
                        disabled={isProcessing}
                        onClick={() => void updateStatus(booking, "accepted")}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#36B8C5] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#269EAA] disabled:opacity-50"
                      >
                        {isProcessing ? (
                          <Loader2 size={17} className="animate-spin" />
                        ) : (
                          <CheckCircle2 size={17} />
                        )}
                        Accept Request
                      </button>
                    </div>
                  )}

                  {booking.status === "accepted" && (
                    <div className="mt-5 flex justify-end border-t border-gray-100 pt-5 dark:border-[#354B5A]">
                      <button
                        type="button"
                        disabled={isProcessing}
                        onClick={() =>
                          void updateStatus(booking, "in-progress")
                        }
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#36B8C5] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#269EAA] disabled:opacity-50"
                      >
                        {isProcessing ? (
                          <Loader2 size={17} className="animate-spin" />
                        ) : (
                          <Wrench size={17} />
                        )}
                        Start Service
                      </button>
                    </div>
                  )}

                  {booking.status === "in-progress" && (
                    <div className="mt-5 flex justify-end border-t border-gray-100 pt-5 dark:border-[#354B5A]">
                      <button
                        type="button"
                        onClick={() => {
                          setCompletingBooking(booking);
                          setFinalAmount(
                            booking.finalAmount > 0
                              ? String(booking.finalAmount)
                              : "",
                          );
                        }}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-700"
                      >
                        <CheckCircle2 size={17} />
                        Complete Service
                      </button>
                    </div>
                  )}

                  {booking.status === "completed" && (
                    <div className="mt-5 flex items-center gap-2 border-t border-gray-100 pt-5 text-sm font-medium text-green-600 dark:border-[#354B5A] dark:text-green-400">
                      <CheckCircle2 size={17} />
                      Service completed
                      {booking.paymentStatus === "paid"
                        ? " · Payment received"
                        : " · Awaiting customer payment"}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Complete Service Modal */}
      {completingBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl dark:bg-[#172B3A]">
            <div className="mb-4 flex items-center justify-between gap-3">
              <h2 className="text-xl font-bold text-[#172B3A] dark:text-white">
                Complete Service
              </h2>

              <button
                type="button"
                onClick={() => {
                  if (isCompleting) return;
                  setCompletingBooking(null);
                  setFinalAmount("");
                }}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-[#263D4C]"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>

            <p className="mb-5 text-sm text-gray-500 dark:text-gray-400">
              Enter the final amount for{" "}
              <strong className="text-[#172B3A] dark:text-white">
                {completingBooking.serviceTitle}
              </strong>
              .
            </p>

            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-200">
              Final Amount (USD)
            </label>

            <input
              type="number"
              min="0.01"
              step="0.01"
              value={finalAmount}
              onChange={(e) => setFinalAmount(e.target.value)}
              placeholder="e.g. 75"
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none focus:border-[#36B8C5] dark:border-[#354B5A] dark:bg-[#101C26] dark:text-white"
            />

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                disabled={isCompleting}
                onClick={() => {
                  setCompletingBooking(null);
                  setFinalAmount("");
                }}
                className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 dark:border-[#354B5A] dark:text-gray-300"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={isCompleting}
                onClick={() => void handleCompleteBooking()}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-700 disabled:opacity-50"
              >
                {isCompleting ? (
                  <>
                    <Loader2 size={17} className="animate-spin" />
                    Completing...
                  </>
                ) : (
                  <>
                    <CheckCircle2 size={17} />
                    Confirm Completion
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
