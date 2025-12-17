import { File, Directory, Paths } from 'expo-file-system';
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import { storage } from "../config/firebase";
import { db } from "../config/firebase";
import { UploadProgressCallback } from "../api/dataTypes";


    // fileUri: string, 
    // folderName: string = 'photos', 
    // onProgress?: UploadProgressCallback
    //     ): Promise<string> 


export const uploadWithProgress = async (
    fileUri, 
    folderName = 'photos', 
    onProgress= UploadProgressCallback
  )  => {
  try {
    console.log('Upload starten...');
    
    // 1. Maak unieke bestandsnaam
    const timestamp = Date.now();
    const fileName = `${folderName}/image_${timestamp}.jpg`;
    
    // 2. Zet file om naar blob
    const response = await fetch(fileUri);
    const blob = await response.blob();
    
    // 3. Firebase referentie
    const storageRef = ref(storage, fileName);
    
    // 4. Upload MET progress tracking
    const uploadTask = uploadBytesResumable(storageRef, blob);
    
    // Luister naar progress (deze blijft nodig)
    if (onProgress) {
      uploadTask.on('state_changed', 
        (snapshot) => {
          const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
          onProgress(Math.round(progress));
        }
      );
    }
    
    // 5. Wacht tot upload klaar is
    await uploadTask;
    
    // 6. Haal download URL op
    const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
    
    console.log('Upload klaar! URL:', downloadURL);
    return downloadURL;
    
  } catch (error) {
    console.error('Upload mislukt:', error);
    throw error;
  }
};

export const createLocalCopy = async (pickerUri) => {
  try {
    // 1. Definieer je eigen map (bijv. 'MijnProjectFotos')
    const customDir = new Directory(Paths.document);
    if (!customDir.exists) {
      await customDir.create();
    }

    const sourceFile = new File(pickerUri);
    //  extensie
    const extension = pickerUri.split('.').pop(); 
    const fileName = `photo_${Date.now()}.${extension}`; 
   // 4. Maak het doelbestand object aan binnen jouw nieuwe map
    const destinationFile = new File(customDir, fileName);
    await sourceFile.copy(destinationFile);
    return destinationFile.uri;
  } catch (error) {
    console.error("Fout bij kopiëren:", error);
    return null;
  }
};


// DELETE BESTAND
export const deleteImage = async (storagePath, userId, imageToRemove) => {
try {
  // Delete uit Firebase Storage
  const storageRef = ref(storage, storagePath);
  await deleteObject(storageRef);
  
  // Delete referentie uit Firestore
  const userRef = doc(db, 'users', userId);
  await updateDoc(userRef, {
    images: arrayRemove(imageToRemove)
  });
  
  return true;
} catch (error) {
  console.error('Delete error:', error);
  throw error;
}
};