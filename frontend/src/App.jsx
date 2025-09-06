import { useState } from "react";
import FetchPanel from "./component/Fetch";
import UpdatePanel from "./component/Update";

const App = () => {

  const [panel, setPanel] = useState('fetch');

  return (
    <div className="flex flex-col items-center justify-center p-8  text-center transition-opacity duration-500 ease-in-out">
      <h1 className="text-3xl font-bold tracking-tight">Configuration Management</h1>
      <p className="text-gray-400">Select an option to manage configurations.</p>
      <div className="flex flex-col space-y-4 md:flex-row md:space-x-4 md:space-y-0 pt-7">
        <button
          onClick={() => setPanel('fetch')}
          className="px-6 py-3 font-semibold text-white transition-colors duration-200 bg-blue-600 rounded-lg shadow-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-900 cursor-pointer"
        >
          Fetch Config
        </button>
        <button
          onClick={() => setPanel('update')}
          className="px-6 py-3 font-semibold text-white transition-colors duration-200 bg-purple-600 rounded-lg shadow-lg hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-gray-900 cursor-pointer"
        >
          Update Config
        </button>
      </div>
      <div>
        {panel === "fetch" ? <FetchPanel /> : <UpdatePanel />}
      </div>
    </div>
  );

};


export default App;