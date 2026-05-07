import { 
  collection, 
  addDoc, 
  getDocs, 
  query, 
  where, 
  orderBy, 
  serverTimestamp,
  doc,
  updateDoc,
  getDoc,
  runTransaction
} from 'firebase/firestore';
import { db, auth } from '../lib/firebase';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: any;
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const isOffline = error instanceof Error && error.message.includes('offline');
  
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
    },
    operationType,
    path
  };

  if (isOffline) {
    console.warn(`Firestore is offline during ${operationType} on ${path}. Falling back to default behavior.`);
    return null; // Return null to indicate failure without crashing
  }

  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export interface Review {
  id?: string;
  productId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: any;
}

export async function addReview(productId: string, rating: number, comment: string, userName: string) {
  if (!auth.currentUser) throw new Error('Not authenticated');
  
  const path = `products/${productId}/reviews`;
  try {
    await runTransaction(db, async (transaction) => {
      // 1. Add review
      const reviewRef = doc(collection(db, path));
      transaction.set(reviewRef, {
        productId,
        userId: auth.currentUser!.uid,
        userName,
        rating,
        comment,
        createdAt: serverTimestamp()
      });

      // 2. Update product stats
      const productRef = doc(db, 'products', productId);
      const productDoc = await transaction.get(productRef);
      
      let newRating = rating;
      let newCount = 1;

      if (productDoc.exists()) {
        const data = productDoc.data();
        const currentTotal = data.rating * data.reviewCount;
        newCount = data.reviewCount + 1;
        newRating = (currentTotal + rating) / newCount;
      }

      transaction.set(productRef, {
        rating: Math.round(newRating * 10) / 10,
        reviewCount: newCount
      }, { merge: true });
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function getReviews(productId: string) {
  const path = `products/${productId}/reviews`;
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Review));
  } catch (error) {
    const result = handleFirestoreError(error, OperationType.LIST, path);
    return result === null ? [] : result; // Return empty array on offline
  }
}

export async function getProductStats(productId: string) {
  const path = `products/${productId}`;
  try {
    const docSnap = await getDoc(doc(db, path));
    if (docSnap.exists()) {
      return docSnap.data() as { rating: number; reviewCount: number };
    }
    return null;
  } catch (error) {
    return handleFirestoreError(error, OperationType.GET, path);
  }
}
