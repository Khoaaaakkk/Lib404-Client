"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import http from "@/src/lib/api/axios";
import Countdown from "@/src/app/components/Countdown";
import Notification from "@/src/app/components/Notification";
import Loading from "@/src/app/components/Loading";
import path from "@/src/app/utils/path";

const TABLES_URL = path.api.tables;

type formDataType = {
  username: string;
  reservedTime: number;
};

type TableType = {
  id?: string;
  type?: string;
  availability?: boolean;
  expiresAt?: Date;
};

export default function TableRegistration() {
  const router = useRouter();
  const params = useParams();
  const tableId = params.id?.slice(1); // Assuming the route is /tables/[id]

  const [table, setTable] = useState<TableType>({});
  const [isOccupied, setIsOccupied] = useState(false);
  const [prefix, setPrefix] = useState("S");
  const [formData, setFormData] = useState<formDataType>({
    username: "",
    reservedTime: 30,
  });
  const [notification, setNotification] = useState({
    message: "",
    type: "" as "success" | "error" | "",
    isVisible: false,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isPageLoading, setIsPageLoading] = useState(true);

  // 2. On mount, try to get the username/MSSV from localStorage
  const getTableStatus = async () => {
    try {
      // console.log("table checking");
      // console.log(`${TABLES_URL}/${tableId}`); // Remove 'T' prefix

      await http({
        url: `${TABLES_URL}/${tableId}`,
        method: "get",
      }).then((response) => {
        // console.log(response.data);
        setTable(response.data);
        setIsOccupied(!response.data.availability);
        setPrefix(response.data.type == "single" ? "S" : "G");
      });
    } catch (error) {
      console.error("Error checking table status:", error);
    } finally {
      setIsPageLoading(false);
    }
  };
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setNotification({ message: "", type: "", isVisible: false });

    // Basic validation if (admin => no need to enter anything)
    if (
      !sessionStorage.getItem("accessToken") &&
      (!formData.username || !tableId)
    ) {
      setNotification({
        message: "Please enter your Student ID.",
        type: "error",
        isVisible: true,
      });
      setIsLoading(false);
      return;
    }
    // Clear info
    setFormData((prev) => ({ ...prev, username: "" }));

    try {
      // console.log("Submitting form data:", formData);
      if (isOccupied) {
        // CANCELATION logic
        await http({
          url: `${TABLES_URL}/${tableId}/clear`,
          method: "put",
          data: {
            username: formData.username,
          },
        })
          .then((res) => {
            getTableStatus();
            setNotification({
              message: `Successfully canceled Table ${prefix}${tableId}!`,
              type: "success",
              isVisible: true,
            });
          })
          .catch((error) => {
            // console.error("Cancelation API Error:", error.status);
            const status = error.status;
            let errMsg = "";
            switch (status) {
              case 402:
                errMsg = "Vui lòng điền MSSV.";
                break;
              case 403:
                errMsg = "MSSV sai. Vui lòng thử lại.";
                break;
              default:
                errMsg = "An unexpected error occurred. Please try again.";
                break;
            }
            setNotification({
              message: errMsg,
              type: "error",
              isVisible: true,
            });
          });
      } else {
        // Reservation logic
        await http({
          url: `${TABLES_URL}/${tableId}`,
          method: "put",
          data: {
            reservedTime: formData.reservedTime,
            username: formData.username,
          },
        })
          .then((res) => {
            console.log("successfully reserved");
            setTable(res.data);
            const availability = res.data.availability;
            setIsOccupied(!availability);
            setNotification({
              message: `Successfully registered Table ${prefix}${tableId}!`,
              type: "success",
              isVisible: true,
            });
          })
          .catch((error) => {
            const status = error.status;
            let errMsg = "";
            switch (status) {
              case 400:
                errMsg = "Vui lòng điền MSSV";
                break;
              case 401:
                errMsg =
                  "Vui lòng nhập thời gian đặt hợp lệ (tối thiểu 30 phút).";
                break;
              case 404:
                errMsg = "Bàn không tồn tại. Vui lòng trở về trang chủ.";
                break;
              case 409:
                errMsg = "Bàn hiện đã được sử dụng.";
              default:
                errMsg = "An unexpected error occurred. Please try again.";
                break;
            }
            setNotification({
              message: errMsg,
              type: "error",
              isVisible: true,
            });
          });
      }
    } catch (error) {
      setNotification({
        message:
          error instanceof Error
            ? error.message
            : "An unexpected error occurred.",
        type: "error",
        isVisible: true,
      });
    } finally {
      await getTableStatus();
      setIsLoading(false);
    }
  };

  const onExpired = async () => {
    await getTableStatus().then(() => {
      setNotification({
        message: `Your reservation for Table ${prefix}${tableId} has expired.`,
        type: "error",
        isVisible: true,
      }); // If already not occupied, do nothing
      setTimeout(() => {
        setIsOccupied(false);
      }, 2000);
    });
  };

  useEffect(() => {
    getTableStatus();
  }, [isOccupied, tableId, prefix]);

  // Auto-hide message after 10 seconds
  useEffect(() => {
    if (notification.isVisible) {
      const timer = setTimeout(() => {
        setNotification((prev) => ({ ...prev, isVisible: false }));
      }, 10000); // Hide after 10 seconds
      return () => clearTimeout(timer);
    }
  }, [notification.isVisible]);

  return (
    <>
      <Notification
        message={notification.message}
        type={notification.type}
        isVisible={notification.isVisible}
      />

      <div className="flex min-h-screen items-center justify-center font-sans bg-gray-100 p-4">
        {isPageLoading ? (
          <div className="w-full max-w-md bg-white rounded-xl shadow-xl p-8 border border-gray-100">
            <Loading
              size="lg"
              text="Loading table information..."
              variant="spinner"
            />
          </div>
        ) : (
          <div className="w-full max-w-md bg-white rounded-xl shadow-xl p-8 border border-gray-100">
            <h1 className="text-2xl font-bold text-center text-gray-800 mb-2">
              {isOccupied ? "Table Cancelation" : "Table Reservation"}
            </h1>
            <p className="text-center text-gray-500 mb-8 text-sm">
              Verify your details to reserve Table:{" "}
              <span className="font-semibold text-gray-700">
                {prefix}
                {tableId}
              </span>
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Input 1: Table ID (Read-only) */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Table ID
                </label>
                <input
                  type="text"
                  name="tableId"
                  value={`${prefix}${tableId}`}
                  readOnly
                  className="block w-full rounded-lg border border-gray-300 bg-gray-100 px-4 py-2 text-gray-500 cursor-not-allowed font-mono focus:outline-none"
                />
                <p className="text-xs text-gray-400 mt-1">
                  * This reservation is for the Table ID shown above.
                </p>
              </div>
              {isLoading ? (
                <Loading size="md" text="Processing..." variant="dots" />
              ) : (
                <>
                  {isOccupied ? (
                    <Countdown
                      targetDate={new Date(table.expiresAt!)}
                      title="Current session ends in"
                      onComplete={onExpired}
                      showDays={true}
                    />
                  ) : (
                    <div>
                      <label
                        htmlFor="reservedTime"
                        className="block text-sm font-medium text-gray-700 mb-1"
                      >
                        Time to reserve (in minutes)
                      </label>
                      <input
                        id="reservedTime"
                        type="number"
                        name="reservedTime"
                        value={formData.reservedTime}
                        onChange={handleChange}
                        placeholder="Min 30 minutes"
                        className="block w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out outline-none"
                      />
                    </div>
                  )}

                  {/* Input 2: MSSV (Editable, pre-filled) */}
                  <div>
                    <label
                      htmlFor="username"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Student ID (MSSV)
                    </label>
                    <input
                      id="username"
                      type="text"
                      name="username"
                      value={formData.username}
                      onChange={handleChange}
                      placeholder="Enter your Student ID"
                      className="block w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out outline-none"
                    />
                  </div>
                </>
              )}

              {/* Buttons */}
              {/* Submit button */}
              <div className="flex flex-col gap-3 mt-8">
                <button
                  type="submit"
                  disabled={isLoading}
                  className={`w-full py-2.5 rounded-lg font-semibold text-white shadow-md transition duration-200 ease-in-out
                ${
                  isLoading
                    ? `bg-${isOccupied ? "red" : "blue"}-400 cursor-wait`
                    : `bg-${isOccupied ? "red" : "blue"}-600 hover:bg-${
                        isOccupied ? "red" : "blue"
                      }-700`
                }`}
                >
                  {isLoading
                    ? "Processing..."
                    : isOccupied
                    ? "Confirm Cancelation"
                    : "Confirm Reservation"}
                </button>

                {/* back to home button */}
                <button
                  type="button"
                  onClick={() => router.push("/")}
                  className="w-full py-2.5 rounded-lg font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-800 transition duration-150 ease-in-out"
                >
                  Back to home
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </>
  );
}
