 function Header() {
  return (
    <header className="bg-white border-b border-gray-100 px-6 py-3.5 flex items-center justify-between sticky top-0 z-20">
      <div className="flex flex-col leading-none">
        <span
          className="text-xl font-black tracking-tight text-gray-900"
          style={{ fontFamily: "Georgia, serif", letterSpacing: "-0.04em" }}
        >
          FOREVER<span className="text-[#c0185e] ml-0.5 text-2xl">•</span>
        </span>
        <span className="text-[10px] font-semibold tracking-[0.18em] text-gray-400 uppercase mt-0.5">
          Admin Panel
        </span>
      </div>
      <button className="bg-gray-900 hover:bg-gray-700 text-white text-sm font-semibold px-5 py-2 rounded-lg transition-colors duration-150">
        Logout
      </button>
    </header>
  );
}
export default Header