import { useState, useRef } from "react";

const CATEGORIES = {
  Men: ["Topwear", "Bottomwear", "Winterwear", "Footwear", "Accessories"],
  Women: ["Topwear", "Bottomwear", "Winterwear", "Footwear", "Accessories"],
  Kids: ["Topwear", "Bottomwear", "Winterwear", "Footwear", "Accessories"],
};

const SIZES = ["S", "M", "L", "XL", "XXL"];

function UploadSlot({ index }) {
  const [preview, setPreview] = useState(null);
  const inputRef = useRef();

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setPreview(url);
    }
  };

  return (
    <div
      onClick={() => inputRef.current.click()}
      className="relative group w-[88px] h-[88px] border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center cursor-pointer overflow-hidden transition-all duration-200 hover:border-pink-500 hover:bg-pink-50"
    >
      {preview ? (
        <>
          <img src={preview} alt="preview" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <span className="text-white text-xs font-semibold">Change</span>
          </div>
        </>
      ) : (
        <>
          <svg className="w-7 h-7 text-gray-300 group-hover:text-pink-400 transition-colors mb-1" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 16.5V9.75m0 0 3 3m-3-3-3 3M6.75 19.5a4.5 4.5 0 0 1-1.41-8.775 5.25 5.25 0 0 1 10.338-2.32 5.25 5.25 0 0 1 1.283 10.351" />
          </svg>
          <span className="text-[10px] text-gray-400 group-hover:text-pink-400 transition-colors font-medium">Upload</span>
        </>
      )}
      <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={handleFile} />
    </div>
  );
}

function Sidebar({ active, setActive }) {
  const navItems = [
    {
      id: "add",
      label: "Add Items",
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10" /><path strokeLinecap="round" d="M12 8v8M8 12h8" />
        </svg>
      ),
    },
    {
      id: "list",
      label: "List Items",
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <rect x="3" y="5" width="18" height="14" rx="2" /><path strokeLinecap="round" d="M7 9h10M7 13h6" />
        </svg>
      ),
    },
    {
      id: "orders",
      label: "Orders",
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <rect x="3" y="5" width="18" height="14" rx="2" /><path strokeLinecap="round" d="M9 9h6M9 13h4" />
        </svg>
      ),
    },
  ];

  return (
    <aside className="w-56 bg-white border-r border-gray-100 min-h-full pt-4 flex-shrink-0">
      <nav className="flex flex-col gap-1 px-3">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActive(item.id)}
            className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 text-left
              ${active === item.id
                ? "bg-pink-50 text-pink-600 border border-pink-200"
                : "text-gray-600 hover:bg-gray-50 hover:text-gray-900 border border-transparent"
              }`}
          >
            <span className={active === item.id ? "text-pink-500" : "text-gray-400"}>{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>
    </aside>
  );
}

export default function ForeverAdminPanel() {
  const [activeNav, setActiveNav] = useState("add");
  const [productName, setProductName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Men");
  const [subCategory, setSubCategory] = useState("Topwear");
  const [price, setPrice] = useState(25);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [bestseller, setBestseller] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const toggleSize = (size) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const handleCategoryChange = (val) => {
    setCategory(val);
    setSubCategory(CATEGORIES[val][0]);
  };

  const handleSubmit = () => {
    if (!productName.trim()) return;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 2500);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      {/* Banner */}
      <div className="bg-[#c0185e] text-white text-xs px-6 py-2.5 flex items-center justify-between">
        <span>This is a sample UI platform designed exclusively for testing and prototyping.</span>
        <a href="#" className="underline font-semibold hover:opacity-80 transition-opacity">Get Source Code</a>
      </div>

      {/* Header */}
      <header className="bg-white border-b border-gray-100 px-6 py-3.5 flex items-center justify-between sticky top-0 z-20">
        <div className="flex flex-col leading-none">
          <span className="text-xl font-black tracking-tight text-gray-900" style={{ fontFamily: "Georgia, serif", letterSpacing: "-0.04em" }}>
            FOREVER<span className="text-[#c0185e] ml-0.5 text-2xl">•</span>
          </span>
          <span className="text-[10px] font-semibold tracking-[0.18em] text-gray-400 uppercase mt-0.5">Admin Panel</span>
        </div>
        <button className="bg-gray-900 hover:bg-gray-700 text-white text-sm font-semibold px-5 py-2 rounded-lg transition-colors duration-150">
          Logout
        </button>
      </header>

      {/* Body */}
      <div className="flex flex-1">
        <Sidebar active={activeNav} setActive={setActiveNav} />

        {/* Main Content */}
        <main className="flex-1 p-8 max-w-2xl">
          {activeNav === "add" && (
            <div className="space-y-7">
              {/* Upload Images */}
              <section>
                <label className="block text-sm font-semibold text-gray-700 mb-3">Upload Image</label>
                <div className="flex gap-3">
                  {[0, 1, 2, 3].map((i) => (
                    <UploadSlot key={i} index={i} />
                  ))}
                </div>
              </section>

              {/* Product Name */}
              <section>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Product name</label>
                <input
                  type="text"
                  placeholder="Type here"
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm text-gray-800 placeholder-gray-400 outline-none focus:ring-2 focus:ring-pink-300 focus:border-pink-400 transition bg-white"
                />
              </section>

              {/* Product Description */}
              <section>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Product description</label>
                <textarea
                  placeholder="Write content here"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={4}
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm text-gray-800 placeholder-gray-400 outline-none focus:ring-2 focus:ring-pink-300 focus:border-pink-400 transition resize-none bg-white"
                />
              </section>

              {/* Category / Sub / Price */}
              <section className="flex gap-4 flex-wrap">
                <div className="flex-1 min-w-[120px]">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Product category</label>
                  <select
                    value={category}
                    onChange={(e) => handleCategoryChange(e.target.value)}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-800 outline-none focus:ring-2 focus:ring-pink-300 focus:border-pink-400 transition bg-white"
                  >
                    {Object.keys(CATEGORIES).map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div className="flex-1 min-w-[120px]">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Sub category</label>
                  <select
                    value={subCategory}
                    onChange={(e) => setSubCategory(e.target.value)}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-800 outline-none focus:ring-2 focus:ring-pink-300 focus:border-pink-400 transition bg-white"
                  >
                    {CATEGORIES[category].map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div className="flex-1 min-w-[100px]">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Product Price</label>
                  <input
                    type="number"
                    value={price}
                    min={0}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-800 outline-none focus:ring-2 focus:ring-pink-300 focus:border-pink-400 transition bg-white"
                  />
                </div>
              </section>

              {/* Sizes */}
              <section>
                <label className="block text-sm font-semibold text-gray-700 mb-3">Product Sizes</label>
                <div className="flex gap-2.5 flex-wrap">
                  {SIZES.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => toggleSize(size)}
                      className={`px-4 py-1.5 rounded-lg text-sm font-semibold border transition-all duration-150
                        ${selectedSizes.includes(size)
                          ? "bg-gray-900 text-white border-gray-900 shadow-sm"
                          : "bg-white text-gray-600 border-gray-200 hover:border-gray-400"
                        }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </section>

              {/* Bestseller */}
              <section className="flex items-center gap-2.5">
                <input
                  type="checkbox"
                  id="bestseller"
                  checked={bestseller}
                  onChange={(e) => setBestseller(e.target.checked)}
                  className="w-4 h-4 accent-pink-600 cursor-pointer"
                />
                <label htmlFor="bestseller" className="text-sm font-medium text-gray-700 cursor-pointer select-none">
                  Add to bestseller
                </label>
              </section>

              {/* Submit */}
              <button
                onClick={handleSubmit}
                className={`relative px-8 py-2.5 rounded-lg text-sm font-bold text-white transition-all duration-200
                  ${submitted
                    ? "bg-green-500"
                    : "bg-gray-900 hover:bg-gray-700 active:scale-95"
                  }`}
              >
                {submitted ? (
                  <span className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" /></svg>
                    Added!
                  </span>
                ) : (
                  "ADD"
                )}
              </button>
            </div>
          )}

          {activeNav === "list" && (
            <div className="flex items-center justify-center h-64 text-gray-400 text-sm">
              <span>List Items — coming soon</span>
            </div>
          )}

          {activeNav === "orders" && (
            <div className="flex items-center justify-center h-64 text-gray-400 text-sm">
              <span>Orders — coming soon</span>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
