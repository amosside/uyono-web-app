import { getFirestore, collection, addDoc, serverTimestamp } from "firebase/firestore";
import { app } from "./firebase";

export type FeedbackInput = {
  kind: "feedback" | "question" | "problem" | "idea";
  name: string;
  email: string;
  message: string;
};

export async function submitFeedback(data: FeedbackInput) {
  const db = getFirestore(app);
  await addDoc(collection(db, "feedback"), {
    ...data,
    createdAt: serverTimestamp(),
  });
}