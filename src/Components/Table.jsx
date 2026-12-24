import { setactiveTab } from "../../REDUX/search_slice";
import { useDispatch, useSelector } from "react-redux";

const Table = () => {
    const Tabs = ["Photos", "Videos", "GIF's"];
    const activeTab = useSelector((state) => state.search.activeTab);
    const dispatch = useDispatch();

    return (
        <div className="w-full flex justify-center py-2">
            <div className="inline-flex bg-zinc-900 border border-zinc-800 rounded-full p-1.5 shadow-xl">
                {Tabs.map((elem, idx) => {
                    const isActive = activeTab === elem;
                    return (
                        <button
                            onClick={() => dispatch(setactiveTab(elem))}
                            key={idx}
                            className={`cursor-pointer px-6 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                                isActive
                                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                                    : 'text-gray-400 hover:text-white hover:bg-zinc-800'
                            }`}
                        >
                            {elem}
                        </button>
                    );
                })}
            </div>
        </div>
    );
};

export default Table;