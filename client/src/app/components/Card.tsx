export const Card = ({
  title,
  children,
  className = "",
}: Readonly<{
  title: string;
  children: React.ReactNode;
  className?: string;
}>) => {
  return (
    <>
      {/* <div
        className={`${className} w-full max-w-3xl bg-white shadow-2xl rounded-xl p-6 sm:p-10 border border-gray-100`}
      >
        <div className="text-3xl font-bold text-center mb-6 text-gray-800">
          {title}
        </div>
        {children}
      </div> */}
      <div
        className={`${className}  max-w-3xl mx-auto bg-white shadow-2xl rounded-xl p-6 sm:p-10 border border-gray-100`}
      >
        <div className="text-3xl font-bold text-center mb-6 text-gray-800">
          {title}
        </div>
        {children}
      </div>
    </>
  );
};
