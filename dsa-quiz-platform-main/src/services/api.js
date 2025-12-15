import { 
  collection, 
  addDoc, 
  getDocs, 
  doc, 
  updateDoc, 
  deleteDoc, 
  query, 
  orderBy, 
  where 
} from 'firebase/firestore'
import { db } from './firebase'

// DSA Problems
export const createDSAProblem = async (problemData) => {
  try {
    const docRef = await addDoc(collection(db, 'dsa_problems'), {
      ...problemData,
      createdAt: new Date(),
      updatedAt: new Date()
    })
    return docRef.id
  } catch (error) {
    throw error
  }
}

export const getDSAProblems = async () => {
  try {
    const q = query(collection(db, 'dsa_problems'), orderBy('createdAt', 'desc'))
    const querySnapshot = await getDocs(q)
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
  } catch (error) {
    throw error
  }
}

// Quizzes
export const createQuiz = async (quizData) => {
  try {
    const docRef = await addDoc(collection(db, 'quizzes'), {
      ...quizData,
      createdAt: new Date(),
      updatedAt: new Date()
    })
    return docRef.id
  } catch (error) {
    throw error
  }
}

export const getQuizzes = async () => {
  try {
    const q = query(collection(db, 'quizzes'), orderBy('createdAt', 'desc'))
    const querySnapshot = await getDocs(q)
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
  } catch (error) {
    throw error
  }
}

// Leaderboard
export const getLeaderboard = async () => {
  try {
    const q = query(collection(db, 'users'), orderBy('score', 'desc'))
    const querySnapshot = await getDocs(q)
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
  } catch (error) {
    throw error
  }
}