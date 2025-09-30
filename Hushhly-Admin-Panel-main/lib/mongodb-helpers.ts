/**
 * Helper functions for MongoDB document conversion
 */

/**
 * Convert MongoDB document to plain object
 * Handles _id conversion to id and removes MongoDB specific fields
 */
export function convertDocumentToObject<T>(document: any): T {
  if (!document) return null

  // Create a new object without MongoDB specific fields
  const { _id, ...rest } = document

  // Convert _id to string id if it doesn't already exist
  const result = {
    ...rest,
    id: rest.id || _id.toString(),
  }

  return result as T
}

/**
 * Convert an array of MongoDB documents to plain objects
 */
export function convertDocumentsToObjects<T>(documents: any[]): T[] {
  if (!documents) return []
  return documents.map((doc) => convertDocumentToObject<T>(doc))
}

/**
 * Prepare object for MongoDB by converting id to _id if needed
 */
export function prepareForMongoDB(object: any): any {
  if (!object) return null

  const { id, ...rest } = object

  // Only add _id if id exists and _id doesn't
  if (id && !object._id) {
    return {
      ...rest,
      _id: id,
      id, // Keep the id field as well
    }
  }

  return object
}
