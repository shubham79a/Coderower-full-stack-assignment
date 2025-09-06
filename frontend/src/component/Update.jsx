import { useState } from "react";

const UpdatePanel = () => {
    const [updateConfigId, setUpdateConfigId] = useState('');
    const [updateRemark, setUpdateRemark] = useState('');
    const [updateMessage, setUpdateMessage] = useState('');
    const [loading, setLoading] = useState(false);

    const API_BASE_URL = `${import.meta.env.VITE_API_URL}/api/configurations`;

    const handleUpdate = async () => {
        if (!updateConfigId.trim() || !updateRemark.trim()) {
            setUpdateMessage('Please enter both Config ID and a remark.');
            return;
        }
        setLoading(true);
        setUpdateMessage('');

        try {
            const response = await fetch(`${API_BASE_URL}/${updateConfigId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ remark: updateRemark }),
            });

            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.message || `HTTP error! Status: ${response.status}`);
            }
            setUpdateMessage('Successfully updated config!');
            setUpdateConfigId('');
            setUpdateRemark('');
        } catch (error) {
            setUpdateMessage(`Error: Could not update config. The backend server might not be running. Details: ${error.message}`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center p-8 text-white">
            <h2 className="mb-6 text-2xl font-bold">Update Configuration</h2>
            <div className="w-full space-y-4">
                <div>
                    <label htmlFor="config-id-update" className="block mb-2 text-sm font-medium text-gray-400">Config ID</label>
                    <input
                        type="text"
                        id="config-id-update"
                        className="w-full p-3 text-black rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 border border-gray-600"
                        placeholder="Enter Config ID"
                        value={updateConfigId}
                        onChange={(e) => setUpdateConfigId(e.target.value)}
                    />
                </div>
                <div>
                    <label htmlFor="remark-update" className="block mb-2 text-sm font-medium text-gray-400">Remark</label>
                    <textarea
                        id="remark-update"
                        className="w-full p-3 text-black rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 h-32 border border-gray-600"
                        placeholder="Enter new remark"
                        value={updateRemark}
                        onChange={(e) => setUpdateRemark(e.target.value)}
                    ></textarea>
                </div>
                <button
                    onClick={handleUpdate}
                    className="w-full py-3 font-semibold text-white transition-colors duration-200 bg-purple-600 rounded-lg shadow-lg hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 cursor-pointer"
                    disabled={loading}
                >
                    {loading ? 'Updating...' : 'Update'}
                </button>
            </div>
            {updateMessage && (
                <div className={`mt-4 text-sm ${updateMessage.includes('Successfully') ? 'text-green-400' : 'text-red-400'}`}>
                    {updateMessage}
                </div>
            )}
        </div>
    );
};


export default UpdatePanel;