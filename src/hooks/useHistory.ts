import { useEffect, useState } from 'react';

import {
  collection,
  query,
  orderBy,
  onSnapshot,
  deleteDoc,
  doc,
  getDocs,
  writeBatch
} from 'firebase/firestore';

import { db } from '../firebase';

import { AnalysisResult as AnalysisResultType } from '../types/analysis';

import { User } from 'firebase/auth';


export function useHistory(user: User | null) {

  const [history, setHistory] =
    useState<AnalysisResultType[]>([]);


  // --------------------------------------------------
  // LISTEN TO USER HISTORY
  // --------------------------------------------------

  useEffect(() => {

    if (!user) {

      setHistory([]);

      return;

    }


    const q = query(
      collection(
        db,
        'users',
        user.uid,
        'history'
      ),

      orderBy(
        'scannedAt',
        'desc'
      )
    );


    const unsubscribe = onSnapshot(

      q,

      (snapshot) => {

        const historyData: AnalysisResultType[] = [];


        snapshot.forEach((document) => {

          historyData.push({

            id: document.id,

            ...document.data()

          } as AnalysisResultType);

        });


        setHistory(historyData);

      },


      (error) => {

        console.error(
          'Error fetching history:',
          error
        );

      }

    );


    return () => unsubscribe();

  }, [user]);


  // --------------------------------------------------
  // DELETE ONE HISTORY ITEM
  // --------------------------------------------------

  const deleteHistoryItem = async (
    id: string
  ) => {

    if (!user) {
      return;
    }


    try {

      await deleteDoc(

        doc(
          db,
          'users',
          user.uid,
          'history',
          id
        )

      );

    } catch (error) {

      console.error(
        'Failed to delete history item:',
        error
      );

    }

  };


  // --------------------------------------------------
  // CLEAR ALL HISTORY
  // --------------------------------------------------

  const clearAllHistory = async () => {

    if (!user) {
      return;
    }


    try {

      const q = query(

        collection(
          db,
          'users',
          user.uid,
          'history'
        )

      );


      const snapshot =
        await getDocs(q);


      const batch =
        writeBatch(db);


      snapshot.docs.forEach(
        (document) => {

          batch.delete(
            document.ref
          );

        }
      );


      await batch.commit();

    } catch (error) {

      console.error(
        'Failed to clear history:',
        error
      );

    }

  };


  return {

    history,

    deleteHistoryItem,

    clearAllHistory

  };

}