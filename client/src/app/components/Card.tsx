export const Card = ({
  title,
  children,
  width,
}: Readonly<{
  title: string;
  children: React.ReactNode;
  width?: string;
}>) => {
  return (
    <>
      <div
        className={`${width} w-full max-w-3xl bg-white shadow-2xl rounded-xl p-6 sm:p-10 border border-gray-100`}
      >
        <div className="text-3xl font-bold text-center mb-6 text-gray-800">
          {title}
        </div>
        {children}
      </div>
    </>
  );
};
