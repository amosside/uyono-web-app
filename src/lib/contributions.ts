import { getFirestore, collection, addDoc, serverTimestamp } from "firebase/firestore";
import { app } from "./firebase";

export type ContributionInput = {
  subjectSlug: string;
  subjectTitle: string;
  topicSlug: string | null;
  topicTitle: string;
  isNewTopic: boolean;
  text: string;
  lines: string[];
  question: string;
  answer: string;
};

export async function submitContribution(data: ContributionInput) {
  const db = getFirestore(app);
  await addDoc(collection(db, "contributions"), {
    ...data,
    status: "pending",
    createdAt: serverTimestamp(),
  });
}