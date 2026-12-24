import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { RiDeleteBinLine } from "react-icons/ri";
import toast from "react-hot-toast";
import { removeCollection, clearCollection } from "../../REDUX/collection_slice";

const CollectionPage = () => {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.collection.item) || [];
  const [showConfirm, setShowConfirm] = useState(false);

  const handleConfirmClear = () => {
    dispatch(clearCollection());
    setShowConfirm(false);
    toast.success("Collection cleared");
  };

  const handleRemove = (item) => {
    dispatch(removeCollection(item));
    toast.error("Removed from collection");
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white px-6 py-8">
      <div className="flex items-center justify-between border-b border-zinc-800 pb-4 mb-6">
        <h1 className="text-2xl font-semibold">
          My Collection{" "}
          <span className="text-sm font-normal text-zinc-400">
            ({items.length} {items.length === 1 ? "item" : "items"})
          </span>
        </h1>

        {items.length > 0 && (
          <button
            onClick={() => setShowConfirm(true)}
            className="flex items-center gap-2 px-3.5 py-2 rounded-lg border border-red-500/40 bg-red-500/10 text-red-400 hover:bg-red-600 hover:text-white transition text-sm cursor-pointer"
          >
            <RiDeleteBinLine className="text-base" />
            Clear All
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="text-center py-28 text-zinc-400">
          <p className="text-lg font-medium">Abhi koi media saved nahi hai.</p>
          <p className="text-sm mt-2">
            <Link to="/" className="text-emerald-400 hover:underline">
              Home pe jaake
            </Link>{" "}
            apni pasand ki photos, videos ya GIFs save karo!
          </p>
        </div>
      ) : (
        <div className="flex flex-wrap gap-6">
          {items.map((item) => (
            <div
              key={item.id}
              className="relative group border border-zinc-800 rounded-xl overflow-hidden bg-zinc-900 h-72 w-full sm:w-[46%] md:w-[30%] lg:w-[18vw]"
            >
              <a
                className="block h-full w-full cursor-pointer"
                href={item.thumbnail}
                target="_blank"
                rel="noreferrer"
              >
                {item.type === "photos" && (
                  <img
                    className="h-full w-full object-cover object-center"
                    src={item.src}
                    alt={item.description || "saved photo"}
                  />
                )}
                {item.type === "videos" && (
                  <video
                    className="h-full w-full object-cover object-center"
                    autoPlay
                    loop
                    muted
                    src={item.src}
                  />
                )}
                {item.type === "gif" && (
                  <img
                    className="h-full w-full object-cover object-center"
                    src={item.src}
                    alt={item.description || "saved gif"}
                  />
                )}
              </a>

              <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition flex items-center justify-between gap-2">
                <p className="text-xs text-zinc-200 truncate capitalize">
                  {item.description || "Untitled"}
                </p>
                <button
                  onClick={() => handleRemove(item)}
                  className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white text-xs rounded-md cursor-pointer shrink-0 transition"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showConfirm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm px-4"
          onClick={() => setShowConfirm(false)}
        >
          <div
            className="w-full max-w-sm rounded-2xl bg-zinc-900 border border-zinc-800 p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-lg font-semibold text-white">
              Clear entire collection?
            </h2>
            <p className="text-sm text-zinc-400 mt-2">
              Saare {items.length} saved items permanently delete ho jayenge. Ye action undo nahi ho sakta.
            </p>
            <div className="flex items-center justify-end gap-3 mt-6">
              <button
                onClick={() => setShowConfirm(false)}
                className="px-4 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-sm cursor-pointer transition"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmClear}
                className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-medium cursor-pointer transition"
              >
                Yes, Clear All
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CollectionPage;