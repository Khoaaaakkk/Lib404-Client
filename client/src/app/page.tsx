"use client";

import http from "../lib/api/axios";
import { useEffect, useState } from "react";
import { Card } from "./components/Card";
import { StickyCard } from "./components/StickyCard";
import Notification from "./components/Notification";
import { SkeletonLoading } from "./components/Loading";
import path from "./utils/path";

const LOCKERS_URL = path.api.lockers;
const TABLES_URL = path.api.tables;
const ROOM_URL = path.api.rooms;

type TableSchema = {
  tableId: number;
  roomId: number;
  type: "single"; // "single" or "group"
  availability: boolean;
  username: string; // username of the person who booked it / MSSV
};
type RoomSchema = {
  roomId: number;
  type: "standard"; // "standard", "silent", etc.
};
type LockerSchema = {
  lockerId: number;
  availability: boolean;
  username: string; // username of the person who booked it / MSSV
};

const lockerGroups = [
  { title: "Locker 1 - 40", start: 0, end: 40 },
  { title: "Locker 41 - 80", start: 40, end: 80 },
  { title: "Locker 81 - 120", start: 80, end: 120 },
  { title: "Locker 121 - 136", start: 120, end: 136 },
];
const featuresGroup = [{ type: "Lockers" }, { type: "Tables" }];

// get academic year from student id
const currentYear = new Date().getFullYear(); // 25
const academicYear = (year: number) => {
  return currentYear - year - 2004; // khoa 2352xxxx -> K18
};

const legendInfo = [
  { color: "green", meaning: "Available" },
  { color: "red", meaning: "Occupied (Lockers)" },
  {
    color: "blue",
    meaning: `Freshmen (Year 1) (K${academicYear(1)})`,
  },
  {
    color: "orange",
    meaning: `Sophomores (Year 2) (K${academicYear(2)})`,
  },
  {
    color: "red",
    meaning: `Juniors (Year 3) (K${academicYear(3)})`,
  },
  {
    color: "purple",
    meaning: `Seniors (Year 4+) (K${academicYear(4)}) / Others`,
  },
];

const NoteElement = () => (
  <p className="mt-4 text-xs text-gray-500">
    <span className="text-green-600 font-semibold">Green: Available</span> |{" "}
    <span className="text-red-600 font-semibold">Red: Occupied</span>
  </p>
);

// Mobile Legend Component (collapsible with animation)
const MobileLegend = ({
  legendInfo,
  featuresGroup,
  lockerCount,
  tableCount,
  lockerAvailableCount,
  tableAvailableCount,
  getColorByAvailabilities,
  refreshTime,
  currentTime,
  refreshing,
  fetchPageData,
}: {
  legendInfo: { color: string; meaning: string }[];
  featuresGroup: { type: string }[];
  lockerCount: number;
  tableCount: number;
  lockerAvailableCount: number;
  tableAvailableCount: number;
  getColorByAvailabilities: (total: number, available: number) => string;
  refreshTime: number;
  currentTime: number;
  refreshing: boolean;
  fetchPageData: () => void;
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="lg:hidden mb-6">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full flex items-center justify-between p-4 bg-blue-50 border border-blue-200 text-blue-800 font-semibold transition-all duration-300 ${
          isOpen ? "rounded-t-lg border-b-0" : "rounded-lg"
        }`}
      >
        <span className="flex items-center gap-2">
          <svg
            className={`w-5 h-5 transition-transform duration-300 ${
              isOpen ? "rotate-12" : ""
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          Quick Info & Legend
        </span>
        <svg
          className={`w-5 h-5 transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {/* Animated content container */}
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="p-4 bg-white rounded-b-lg border border-t-0 border-gray-200 shadow-md space-y-4">
          {/* Statistics */}
          <div className="grid grid-cols-2 gap-4">
            {featuresGroup.map((feature, index) => (
              <div
                key={feature.type}
                className={`p-3 bg-gray-50 rounded-lg transform transition-all duration-300 ${
                  isOpen
                    ? "translate-y-0 opacity-100"
                    : "translate-y-4 opacity-0"
                }`}
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                <h4 className="font-semibold text-gray-800 text-sm mb-1">
                  {feature.type}
                </h4>
                <div className="text-xs space-y-1">
                  <div className="flex justify-between">
                    <span>Total:</span>
                    <span className="font-semibold">
                      {feature.type === "Lockers" ? lockerCount : tableCount}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Available:</span>
                    <span
                      className={`font-semibold ${getColorByAvailabilities(
                        feature.type === "Lockers" ? lockerCount : tableCount,
                        feature.type === "Lockers"
                          ? lockerAvailableCount
                          : tableAvailableCount
                      )}`}
                    >
                      {feature.type === "Lockers"
                        ? lockerAvailableCount
                        : tableAvailableCount}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Legend */}
          <div
            className={`p-3 bg-gray-50 rounded-lg transform transition-all duration-300 ${
              isOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            }`}
            style={{ transitionDelay: "100ms" }}
          >
            <h4 className="font-semibold text-gray-800 text-sm mb-2">
              Status Legend
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {legendInfo.map((legend, index) => (
                <div
                  key={legend.meaning}
                  className={`flex items-center gap-2 transition-all duration-200 ${
                    isOpen
                      ? "translate-x-0 opacity-100"
                      : "-translate-x-2 opacity-0"
                  }`}
                  style={{ transitionDelay: `${150 + index * 30}ms` }}
                >
                  <span
                    className={`w-3 h-3 bg-${legend.color}-100 border border-${legend.color}-300 rounded`}
                  ></span>
                  <span className="truncate">{legend.meaning}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Refresh */}
          <div
            className={`p-3 bg-blue-50 rounded-lg flex items-center justify-between transform transition-all duration-300 ${
              isOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            }`}
            style={{ transitionDelay: "200ms" }}
          >
            <span className="text-xs text-blue-800">
              {Math.floor((currentTime - refreshTime) / 1000)}s ago
            </span>
            <button
              disabled={refreshing}
              onClick={fetchPageData}
              className="px-3 py-1 bg-blue-100 text-blue-800 rounded hover:bg-blue-200 text-xs disabled:opacity-50 transition-colors duration-200"
            >
              {refreshing ? "Refreshing..." : "Refresh"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Library Hours Component
const LibraryHours = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const openHour = 7;
  const openMinute = 30;
  const closeHour = 18;
  const closeMinute = 0;

  const currentHour = currentTime.getHours();
  const currentMinute = currentTime.getMinutes();

  // Check if library is open
  const isOpen =
    (currentHour > openHour ||
      (currentHour === openHour && currentMinute >= openMinute)) &&
    (currentHour < closeHour ||
      (currentHour === closeHour && currentMinute < closeMinute));

  return (
    <div
      className={`p-4 rounded-lg border-2 ${
        isOpen ? "bg-green-50 border-green-300" : "bg-red-50 border-red-300"
      }`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span
            className={`inline-block w-3 h-3 rounded-full ${
              isOpen ? "bg-green-500 animate-pulse" : "bg-red-500"
            }`}
          ></span>
          <span
            className={`font-bold text-lg ${
              isOpen ? "text-green-700" : "text-red-700"
            }`}
          >
            {isOpen ? "Open Now" : "Closed"}
          </span>
        </div>
        <span className="text-gray-600 text-sm font-mono">
          {currentTime.toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
          })}
        </span>
      </div>
      <div className="mt-2 text-gray-600">
        <div className="flex items-center gap-2">
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <span className="text-sm">
            <strong>Hours:</strong> 7:30 AM - 6:00 PM
          </span>
        </div>
      </div>
    </div>
  );
};

export default function Home() {
  const [lockerData, setLockers] = useState<LockerSchema[]>([]);
  const [tableData, setTables] = useState<TableSchema[]>([]);
  const [roomData, setRooms] = useState<RoomSchema[]>([]);
  const [notification, setNotification] = useState({
    message: "",
    type: "" as "success" | "error",
    isVisible: false,
  });
  const [isLoadingLockers, setIsLoadingLockers] = useState(true);
  const [isLoadingTables, setIsLoadingTables] = useState(true);
  const [isLoadingRooms, setIsLoadingRooms] = useState(true);
  const [refreshTime, setRefreshTime] = useState(new Date().getTime());
  const [currentTime, setCurrentTime] = useState(new Date().getTime());
  const [refreshing, setRefreshing] = useState(false);
  // display time  = currentTime - refreshTime

  const lockerCount = lockerData.length;
  const tableCount = tableData.length;
  const lockerAvailableCount = lockerData.filter((l) => l.availability).length;
  const tableAvailableCount = tableData.filter((t) => t.availability).length;

  const fetchPageData = async () => {
    setRefreshing(true);
    await http(LOCKERS_URL, { method: "GET" })
      .then((res) => {
        setLockers(res.data);
        setNotification({
          message: "Successfully fetched lockers data",
          type: "success",
          isVisible: true,
        });
      })
      .catch(() => {
        setNotification({
          message: "Error fetching lockers data",
          type: "error",
          isVisible: true,
        });
      })
      .finally(() => {
        setIsLoadingLockers(false);
      });

    await http(TABLES_URL, { method: "GET" })
      .then((res) => {
        setTables(res.data);
        setNotification({
          message: "Successfully fetched tables data",
          type: "success",
          isVisible: true,
        });
      })
      .catch(() => {
        setNotification({
          message: "Error fetching tables data",
          type: "error",
          isVisible: true,
        });
      })
      .finally(() => {
        setIsLoadingTables(false);
      });
    await http(ROOM_URL, { method: "GET" })
      .then((res) => {
        setRooms(res.data);
        setNotification({
          message: "Successfully fetched rooms data",
          type: "success",
          isVisible: true,
        });
      })
      .catch(() => {
        setNotification({
          message: "Error fetching rooms data",
          type: "error",
          isVisible: true,
        });
      })
      .finally(() => {
        setIsLoadingRooms(false);
      });
    setRefreshing(false);
    setRefreshTime(new Date().getTime());
    setCurrentTime(new Date().getTime());
  };
  // Process and set the locker data as needed
  const getColorByYear = (username: string, isOccupied: boolean) => {
    if (!isOccupied) return "bg-green-100 text-green-800 hover:bg-green-200"; // Available tables are green
    // Determine color based on year encoded in tableId
    // Nam nhất (Freshmen): Blue
    // Năm hai (Sophomores): Orange
    // Năm ba (Juniors): Red
    // Năm tư+ (Seniors) / others: Purple
    // calculate year diff =current year - 1999 - first two digits of tableId  // e.g., 2352xxxx -> 2025 (current year) - 1999 - 23 = 3 (Junior)
    // const currentYear = new Date().getFullYear();
    // console.log("int year should be: ", parseInt(username.slice(0, 2)));

    const academicYear = currentYear - 1999 - parseInt(username.slice(0, 2));
    // console.log(username, "is ", yearDiff);

    if (academicYear <= 1) {
      return "bg-blue-100 text-blue-800 hover:bg-blue-200"; // Freshmen
    } else if (academicYear === 2) {
      return "bg-orange-100 text-orange-800 hover:bg-orange-200"; // Sophomores
    } else if (academicYear === 3) {
      return "bg-red-100 text-red-800 hover:bg-red-200"; // Juniors
    } else {
      // academicYear >=4 / others
      return "bg-purple-100 text-purple-800 hover:bg-purple-200"; // Seniors and others
    }
  };

  const getColorByAvailabilities = (total: number, available: number) => {
    if (available > total * 0.8) {
      // more than 80% available -> green
      return "text-green-600";
    } else if (available > total * 0.4) {
      // more than 40% available -> yellow
      return "text-yellow-400";
    } else if (available > total * 0.2) {
      // more than 20% available -> orange
      return "text-orange-500";
    } else {
      // less than 20% available -> red
      return "text-red-800";
    }
  };

  const getTableMapElement = (table: TableSchema) => {
    // table ID is S:id for single, G:id for group
    const prefix = table.type === "single" ? "S" : "G";
    const displayId = `${prefix}${table.tableId}`;
    const isOccupied = !tableData.find((t) => t.tableId === table.tableId)
      ?.availability;

    const buttonColor = getColorByYear(table.username, isOccupied);

    const handleClick = async () => {
      // check if occupied by fetch data
      // const isOccupied = await axios

      // Redirect to booking page with table ID
      window.location.href = `/dangky/tables/${displayId}`;
    };

    return (
      <button
        type="button"
        key={table.tableId} // Use the numerical ID as the key
        onClick={handleClick}
        className={`w-full aspect-square flex flex-col items-center justify-center text-xs font-bold rounded-lg shadow-md hover:shadow-lg transition-all duration-200 p-1
                          ${buttonColor} active:shadow-inner`}
        // disabled={isOccupied} // Disable if already occupied
        // show username who booked it e.g 2352xxxx
        title={
          isOccupied
            ? `${displayId} is occupied by ${table.username.slice(0, 4)}xxxx` // S:id is occupied by 2x52xxxx
            : `Click to reserve ${displayId}` // Click to reserve S:id
        }
      >
        {displayId}
        <span className="text-xs font-normal opacity-70 mt-0.5">
          ({table.type === "single" ? "Đơn" : "Nhóm"})
        </span>
      </button>
    );
  };
  const getLockerElement = (locker: LockerSchema) => {
    // this occupied status is from local data

    const prefix = "L";
    const displayId = `${prefix}${locker.lockerId}`;
    const isOccupied = !lockerData.find((l) => l.lockerId === locker.lockerId)
      ?.availability;

    const bgColor = isOccupied ? "bg-red-100" : "bg-green-100";
    const textColor = isOccupied ? "text-red-800" : "text-green-800";

    const handleClick = async () => {
      // check if occupied by fetch data before redirecting
      // const isOccupied = await axios
      //   .get(`/lockers/${lockerId}/status`)
      //   .then((res) => {
      //     return !res.data.availability;
      //   });

      // Redirect to locker booking page
      window.location.href = `/dangky/lockers/${displayId}`;
    };

    return (
      <button
        type="button"
        key={locker.lockerId} // Use the numerical ID as the key
        onClick={handleClick}
        className={`w-8 h-8 sm:w-10 sm:h-10 aspect-square flex items-center justify-center text-xs sm:text-sm font-bold rounded-lg shadow-md hover:shadow-lg transition-all duration-200
                          ${bgColor} ${textColor}
                          ${
                            isOccupied
                              ? "cursor-not-allowed opacity-70"
                              : "hover:bg-green-200 active:shadow-inner"
                          }`}
        // disabled={isOccupied}
        title={
          isOccupied
            ? `L${locker.lockerId} is occupied by ${locker.username}`
            : "Click to reserve"
        }
      >
        {displayId}
      </button>
    );
  };

  // Fetch locker and table data on component mount
  useEffect(() => {
    fetchPageData();
  }, []);
  // auto refresh data every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      fetchPageData();
      setCurrentTime(new Date().getTime());
    }, 30 * 1000); // 30 seconds in milliseconds
    return () => clearInterval(interval);
  }, []);

  // update refresh timer
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date().getTime());
    }, 1000); // 1 second in milliseconds
    return () => clearInterval(interval);
  }, []);

  // Auto-hide notification after 10 seconds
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
      {/* Work in progress */}
      {/* <Card title="Home" className="w-full max-w-2xl">
        <div className="text-center text-gray-600">
          Home Page - Coming Soon!
        </div>
      </Card> */}

      <Notification
        message={notification.message}
        type={notification.type}
        isVisible={notification.isVisible}
      />
      <div className="max-w-7xl mx-auto p-4 flex flex-col lg:flex-row gap-6">
        {/* Main Content */}
        <div className="flex-1 w-full lg:max-w-6xl">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-center mb-6 sm:mb-10 text-gray-800">
            Library Status
          </h1>

          {/* Mobile Legend (visible on small screens only) */}
          <MobileLegend
            legendInfo={legendInfo}
            featuresGroup={featuresGroup}
            lockerCount={lockerCount}
            tableCount={tableCount}
            lockerAvailableCount={lockerAvailableCount}
            tableAvailableCount={tableAvailableCount}
            getColorByAvailabilities={getColorByAvailabilities}
            refreshTime={refreshTime}
            currentTime={currentTime}
            refreshing={refreshing}
            fetchPageData={fetchPageData}
          />

          {/* Library Hours */}
          <div className="mb-6 sm:mb-8">
            <LibraryHours />
          </div>

          {/* Lockers Section */}
          <h2 className="text-xl sm:text-2xl font-bold mb-4 text-gray-700">
            Locker Status
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:gap-6 mb-8 sm:mb-10">
            {isLoadingLockers
              ? // Show loading skeletons while fetching
                lockerGroups.map((group, index) => (
                  <Card
                    key={index}
                    title={group.title}
                    className="lg:col-span-4"
                  >
                    <SkeletonLoading />
                  </Card>
                ))
              : // Show actual data when loaded
                lockerGroups.map((group, index) => {
                  const itemCount = group.end - group.start;
                  const cols = itemCount / 4; // Calculate columns for 4 rows

                  // Map column count to Tailwind classes (responsive)
                  const gridColsClass =
                    cols === 10
                      ? "grid-cols-5 sm:grid-cols-10"
                      : cols === 4
                      ? "grid-cols-4"
                      : cols === 8
                      ? "grid-cols-4 sm:grid-cols-8"
                      : cols === 6
                      ? "grid-cols-3 sm:grid-cols-6"
                      : cols === 5
                      ? "grid-cols-5"
                      : `grid-cols-${Math.min(cols, 5)} sm:grid-cols-${cols}`; // fallback for other values

                  return (
                    <Card
                      key={index}
                      title={group.title}
                      className="lg:col-span-4"
                    >
                      <div
                        className={`grid ${gridColsClass} gap-2 sm:gap-3 p-2 sm:p-4 border border-gray-200 rounded-lg overflow-x-auto`}
                      >
                        {lockerData
                          .slice(group.start, group.end)
                          .map((locker) => getLockerElement(locker))}
                      </div>
                      <NoteElement />
                    </Card>
                  );
                })}
          </div>

          {/* Library Seats Section */}
          <h2 className="text-xl sm:text-2xl font-bold mb-4 text-gray-700">
            Library Seats Status
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:gap-6 mb-8 sm:mb-10">
            {isLoadingTables || isLoadingRooms ? (
              // Show loading state while fetching tables or rooms
              <Card title="Loading Rooms..." className="block w-full">
                <SkeletonLoading />
              </Card>
            ) : (
              // Show actual data when loaded
              roomData.map((room) => (
                <Card
                  key={room.roomId}
                  title={`Room ${room.roomId}: ${room.type.toUpperCase()}`}
                  className="block w-full"
                >
                  {/* Table boxes */}
                  <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2 sm:gap-3 p-2 sm:p-4 border border-gray-200 rounded-lg bg-gray-50">
                    {tableData
                      .filter((table) => table.roomId === room.roomId)
                      .sort((a, b) => a.tableId - b.tableId)
                      .map((table) => getTableMapElement(table))}
                  </div>

                  <NoteElement />
                </Card>
              ))
            )}
          </div>
        </div>

        {/* Sticky Sidebar Card - Follows user scroll */}
        <aside className="hidden lg:block w-80 shrink-0">
          <StickyCard title="Quick Info" offsetTop="2rem" className="w-full">
            <div className="space-y-4 text-sm">
              <div className="p-3 bg-gray-50 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">
                  Status Legend
                </h3>
                <div className="space-y-1 text-sm">
                  {legendInfo.map((legend) => (
                    <div
                      key={legend.meaning}
                      className="flex items-center gap-2"
                    >
                      <span
                        className={`w-4 h-4 bg-${legend.color}-100 border border-${legend.color}-300 rounded`}
                      ></span>
                      <span>{legend.meaning}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-3 bg-gray-50 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">Statistics</h3>
                <div className="space-y-2 text-sm">
                  {featuresGroup.map((feature) => (
                    <div key={feature.type} className="mb-2">
                      <div className="flex justify-between">
                        <span>Total {feature.type}:</span>
                        <span className="font-semibold">
                          {feature.type === "Lockers"
                            ? lockerCount
                            : tableCount}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Available {feature.type}:</span>
                        <span
                          className={`font-semibold ${getColorByAvailabilities(
                            feature.type === "Lockers"
                              ? lockerCount
                              : tableCount,
                            feature.type === "Lockers"
                              ? lockerAvailableCount
                              : tableAvailableCount
                          )}`}
                        >
                          {feature.type === "Lockers"
                            ? lockerAvailableCount
                            : tableAvailableCount}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              {/* Refresh page */}

              <div className="p-3 bg-blue-50 rounded-lg">
                <p className="text-xs text-blue-800 flex flex-col ">
                  {Math.floor((currentTime - refreshTime) / 1000)} seconds since
                  last refresh.
                  {/* refresh button */}
                  <button
                    disabled={refreshing}
                    onClick={fetchPageData}
                    className="px-3 py-1 bg-blue-100 text-blue-800 rounded hover:bg-blue-200 text-xs disabled:opacity-50"
                  >
                    {refreshing ? "Refreshing..." : "Refresh"}
                  </button>
                </p>
              </div>
            </div>
          </StickyCard>
        </aside>
      </div>
    </>
  );
}
