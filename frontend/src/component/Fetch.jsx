import { useState } from 'react';

const FetchPanel = () => {
    const [fetchConfigId, setFetchConfigId] = useState('');
    const [fetchResult, setFetchResult] = useState(null);
    const [fetchMessage, setFetchMessage] = useState('');
    const [loading, setLoading] = useState(false);

    const API_BASE_URL = `${import.meta.env.VITE_API_URL}/api/configurations`;

    const handleFetch = async () => {
        if (!fetchConfigId.trim()) {
            setFetchMessage('Please enter a Config ID.');
            return;
        }
        setLoading(true);
        setFetchMessage('');
        setFetchResult(null);

        try {
            const response = await fetch(`${API_BASE_URL}/${fetchConfigId}`);
            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
            }
            const data = await response.json();
            setFetchResult(data);
        } catch (error) {
            setFetchMessage(`Error: Could not fetch data. The backend server might not be running. Details: ${error.message}`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center p-8 pt-0 text-white">
            <h2 className="mb-6 text-2xl font-bold">Fetch Configuration</h2>
            <div className="w-full space-y-4">
                <div>
                    <label htmlFor="config-id-fetch" className="block mb-2 text-sm font-medium text-gray-400">Config ID</label>
                    <input
                        type="text"
                        id="config-id-fetch"
                        className="w-full p-3 text-black rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 border border-gray-600"
                        placeholder="Enter Config ID"
                        value={fetchConfigId}
                        onChange={(e) => setFetchConfigId(e.target.value)}
                    />
                </div>
                <button
                    onClick={handleFetch}
                    className="w-full py-3 font-semibold text-white transition-colors duration-200 bg-blue-600 rounded-lg shadow-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                    disabled={loading}
                >
                    {loading ? 'Fetching...' : 'Fetch'}
                </button>
                <div className="mt-4 p-4 border border-gray-700 rounded-lg text-left whitespace-pre-wrap break-words min-h-[10rem] overflow-auto bg-gray-800 text-sm">
                    {fetchResult ? (
                        <pre>{JSON.stringify(fetchResult, null, 2)}</pre>
                    ) : (
                        <p className="text-gray-500">Results will be displayed here...</p>
                    )}
                </div>
            </div>
            {fetchMessage && <div className="mt-4 text-sm text-red-400">{fetchMessage}</div>}
        </div>
    );
};

export default FetchPanel