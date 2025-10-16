'use client';
import {
  Auth,
  signInWithPopup,
  GoogleAuthProvider,
  TwitterAuthProvider,
  UserCredential,
  getAdditionalUserInfo,
  User as FirebaseUser,
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { useFirestore } from '@/firebase';

const handleNewUser = async (
  db: any,
  user: FirebaseUser,
  additionalInfo?: any
) => {
  const userRef = doc(db, 'users', user.uid);
  const userDoc = await getDoc(userRef);

  if (!userDoc.exists()) {
    const { displayName, email, photoURL } = user;
    const twitterHandle =
      additionalInfo?.profile?.screen_name ||
      additionalInfo?.username ||
      null;

    const userData = {
      id: user.uid,
      displayName: displayName || 'Anonymous',
      email,
      photoURL,
      twitterHandle,
      walletAddress: '',
    };
    await setDoc(userRef, userData);
  }
};

export function initiateSocialSignIn(
  auth: Auth,
  providerName: 'google' | 'twitter'
) {
  const provider =
    providerName === 'google'
      ? new GoogleAuthProvider()
      : new TwitterAuthProvider();

  signInWithPopup(auth, provider)
    .then((result: UserCredential) => {
      const db = getFirestore(auth.app);
      const additionalInfo = getAdditionalUserInfo(result);
      handleNewUser(db, result.user, additionalInfo);
    })
    .catch((error) => {
      console.error('Social sign-in error:', error);
      // Here you could use a toast notification to show the error to the user
    });
}
