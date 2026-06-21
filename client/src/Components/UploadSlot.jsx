
const CATEGORIES = {
  Men: ["Topwear", "Bottomwear", "Winterwear", "Footwear", "Accessories"],
  Women: ["Topwear", "Bottomwear", "Winterwear", "Footwear", "Accessories"],
  Kids: ["Topwear", "Bottomwear", "Winterwear", "Footwear", "Accessories"],
};

const SIZES = ["S", "M", "L", "XL", "XXL"];

export function UploadSlot({ index }) {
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
