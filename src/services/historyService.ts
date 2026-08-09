import {
  collection,
  addDoc,
  serverTimestamp
} from 'firebase/firestore';

import { db } from '../firebase';

import {
  AnalysisResult as AnalysisResultType
} from '../types/analysis';


export async function saveAnalysisToHistory(
  userId: string,
  result: AnalysisResultType,
  file: File,
  base64Data: string
) {

  await addDoc(

    collection(
      db,
      'users',
      userId,
      'history'
    ),

    {
      ...result,

      userId,

      imageUrl:
        `data:${file.type};base64,${base64Data}`,

      scannedAt:
        serverTimestamp()
    }

  );

}