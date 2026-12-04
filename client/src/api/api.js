// Send requests from React to the Express backend
export async function apiRequest(url, options = {}) {

    // Send the API request
    const response = await fetch(url, {
        ...options,
        credentials: 'same-origin',
        headers: {
            'Content-Type': 'application/json'
        }
    });

    // Convert the response into JavaScript data
    const data = await response.json();

    // Check whether the request was successful
    if (!response.ok) {
        throw new Error(data.message || 'Request failed');
    }

    // Return the API response
    return data;
}