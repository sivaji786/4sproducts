/**
 * Image Helper Utility
 * Prepends server base URL to relative image paths for environment-agnostic image handling
 */

/**
 * Get full image URL by prepending server base URL to relative path
 * @param relativePath - Relative path from database (e.g., "/uploads/products/image.jpeg")
 * @param size - Optional size suffix ('thumb' | 'medium' | 'large')
 * @returns Full image URL
 */
export const getImageUrl = (
    relativePath: string | File | null | undefined,
    size?: 'thumb' | 'medium' | 'large'
): string => {
    // Handle null/undefined paths
    if (!relativePath) {
        return '';
    }

    // Handle File objects (newly uploaded but not yet persisted)
    if (relativePath instanceof File) {
        return URL.createObjectURL(relativePath);
    }

    // If path is already a full URL or data URL/blob, return as-is
    if (relativePath.startsWith('http://') ||
        relativePath.startsWith('https://') ||
        relativePath.startsWith('data:') ||
        relativePath.startsWith('blob:')) {
        return relativePath;
    }

    // Get server base URL (without /api) from environment variable or default to localhost
    let serverBaseUrl = (import.meta as any).env?.VITE_SERVER_BASE_URL;

    if (!serverBaseUrl) {
        const apiBaseUrl = (import.meta as any).env?.VITE_API_BASE_URL || 'http://localhost:8080/api';
        // Remove /api suffix if present
        serverBaseUrl = apiBaseUrl.replace(/\/api\/?$/, '');
    }

    // Remove trailing slash from server base URL if present
    const baseUrl = serverBaseUrl.endsWith('/') ? serverBaseUrl.slice(0, -1) : serverBaseUrl;

    // Apply size suffix if requested
    let finalPath = relativePath.startsWith('/') ? relativePath : `/${relativePath}`;
    if (size) {
        const lastDotIndex = finalPath.lastIndexOf('.');
        if (lastDotIndex !== -1) {
            finalPath = finalPath.substring(0, lastDotIndex) + `_${size}` + finalPath.substring(lastDotIndex);
        }
    }

    return `${baseUrl}${finalPath}`;
};
