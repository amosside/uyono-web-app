import { getFirestore, collection, addDoc, serverTimestamp } from "firebase/firestore";
import { signInAnonymously } from "firebase/auth";
import { app, auth } from "./firebase";

export type ContributionInput = {
  subjectSlug: string;
  subjectTitle: string;
  topicSlug: string | null;
  topicTitle: string;
  lessonTitle: string;
  isNewTopic: boolean;
  text: string;
  lines: string[];
  question: string;
  answer: string;
};

export async function submitContribution(data: ContributionInput) {
  let user = auth.currentUser;

  if (!user) {
    const credential = await signInAnonymously(auth);
    user = credential.user;
  }

  const db = getFirestore(app);

  await addDoc(collection(db, "contributions"), {
    ...data,
    contributorId: user.uid,
    status: "pending",
    createdAt: serverTimestamp(),
  });
}