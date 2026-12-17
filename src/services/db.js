import {
  doc,
  getDoc,
  onSnapshot,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { db } from '../firebase';

export function normalizeUsername(raw) {
  return (raw || '').trim().toLowerCase();
}

export function validateUsernameFormat(raw) {
  const clean = normalizeUsername(raw);
  if (clean.length < 3) return 'Username must be at least 3 characters.';
  if (clean.length > 20) return 'Username must be 20 characters or less.';
  if (!/^[a-z0-9._-]+$/.test(clean)) {
    return 'Use only letters, numbers, dots, underscores, or hyphens (no spaces).';
  }
  return null;
}

export async function getUserData(username) {
  const clean = normalizeUsername(username);
  if (!clean) return null;
  const snap = await getDoc(doc(db, 'users', clean));
  return snap.exists() ? snap.data() : null;
}

export async function checkUsernameAvailable(username) {
  const data = await getUserData(username);
  return !data;
}

export async function createUser(username, pin = '') {
  const clean = normalizeUsername(username);
  const existing = await getUserData(clean);
  if (existing) {
    throw new Error('That username is already taken.');
  }

  await setDoc(doc(db, 'users', clean), {
    username: clean,
    pin: pin ? pin.trim() : '',
    answers: {},
    createdAt: serverTimestamp(),
  });
  return clean;
}

export async function verifyExistingUser(username, pin = '') {
  const clean = normalizeUsername(username);
  const user = await getUserData(clean);
  if (!user) throw new Error('Username not found.');
  if (user.pin && user.pin !== pin.trim()) {
    throw new Error('Incorrect 4-digit PIN for this username.');
  }
  return clean;
}

export async function saveUserAnswers(username, category, quizItems) {
  const clean = normalizeUsername(username);
  await setDoc(
    doc(db, 'users', clean),
    {
      username: clean,
      answers: {
        [category]: quizItems,
      },
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );
}

export function buildRoomId(userA, userB, category) {
  const sorted = [normalizeUsername(userA), normalizeUsername(userB)].sort();
  return `${sorted[0]}_${sorted[1]}_${category}`;
}

export async function createOrJoinRoom(myUsername, partnerUsername, category) {
  const me = normalizeUsername(myUsername);
  const partner = normalizeUsername(partnerUsername);

  if (!partner) throw new Error("Please enter the other person's username.");
  if (me === partner) throw new Error("You can't play against yourself!");

  const partnerDoc = await getUserData(partner);
  if (!partnerDoc) {
    throw new Error(`No user found with username "@${partner}".`);
  }

  const partnerQuiz = partnerDoc.answers?.[category];
  if (!Array.isArray(partnerQuiz) || partnerQuiz.length < 8) {
    throw new Error(
      `@${partner} hasn't filled their "${category}" answers yet! Ask them to finish first.`
    );
  }

  const roomId = buildRoomId(me, partner, category);
  const roomRef = doc(db, 'rooms', roomId);
  const roomSnap = await getDoc(roomRef);

  if (!roomSnap.exists()) {
    await setDoc(roomRef, {
      roomId,
      category,
      players: [me, partner].sort(),
      scores: {
        [me]: null,
        [partner]: null,
      },
      done: {
        [me]: false,
        [partner]: false,
      },
      createdAt: serverTimestamp(),
    });
  }

  return { roomId, partner, partnerQuiz };
}

export async function submitQuizScore(roomId, username, score) {
  const clean = normalizeUsername(username);
  const roomRef = doc(db, 'rooms', roomId);
  await updateDoc(roomRef, {
    [`scores.${clean}`]: score,
    [`done.${clean}`]: true,
    updatedAt: serverTimestamp(),
  });
}

export function subscribeToRoom(roomId, onUpdate, onError) {
  const roomRef = doc(db, 'rooms', roomId);
  return onSnapshot(
    roomRef,
    (snap) => {
      onUpdate(snap.exists() ? snap.data() : null);
    },
    (err) => {
      if (onError) onError(err);
    }
  );
}
