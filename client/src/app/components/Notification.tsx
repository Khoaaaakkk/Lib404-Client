const Notification = ({
  message,
  type,
  isVisible,
  onClick,
}: {
  message: string;
  type?: "success" | "error" | "";
  isVisible: boolean;
  onClick?: () => void;
}) => {
  if (!isVisible) return null;

  const typeClasses = {
    success: "bg-green-100 text-green-800 border-green-400",
    error: "bg-red-100 text-red-800 border-red-400",
  };
  return (
    <div
      className={`fixed top-4 left-1/2 -translate-x-1/2 p-4 rounded-lg border shadow-lg z-50 transition-all duration-300 ease-in-out w-11/12 md:w-auto max-w-lg ${
        type === "success" ? typeClasses.success : typeClasses.error
      }`}
      role="alert"
    >
      <div className="flex justify-between items-center">
        <span>{message}</span>
        <button
          onClick={() => {
            document
              .querySelector("div[role='alert']")
              ?.classList.add("hidden");
          }}
          className="ml-4 font-bold"
        >
          &times;
        </button>
      </div>
    </div>
  );
};

export default Notification;
