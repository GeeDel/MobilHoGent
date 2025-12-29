import { File, Directory, Paths } from 'expo-file-system';
import { ref, uploadBytesResumable, getDownloadURL, deleteObject } from 'firebase/storage';
import { storage } from "../config/firebase";
import { UploadProgressCallback } from "../api/dataTypes";
import { ProgressBarAndroidBase } from 'react-native';

export const uploadWithProgress = async (
  fileUri: string,
  folderName: string,
  onProgress?: UploadProgressCallback
): Promise<string>   => {
  try {
    console.log('Imgaeservice Upload starten...');

    // 1. Unieke bestandsnaam
    const timestamp = Date.now();
    const fileName = `images/${folderName}/image_${timestamp}.jpg`;

    // 2. Zet file om naar blob; kopieer eerste naar lokale dir
    const response = await fetch(fileUri)

    const blob = await response.blob();

    // 3. Firebase referentie
   const storageRef = ref(storage, fileName);

    // 4. Upload met progress tracking
    return new Promise((resolve, reject) => {
      const uploadTask = uploadBytesResumable(
        storageRef,
        blob,
        { contentType: 'image/jpeg' }
      );


      uploadTask.on(
        'state_changed',
        (snapshot) => {
          const progress =
            (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
          if (onProgress) onProgress(Math.round(progress));
        },
        (error) => reject(error),
        async () => {
          const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
          console.log('Uploadservice klaar! URL:', downloadURL);
          resolve(downloadURL);
        }
      );

    });

  } catch (error) {
    console.error('Upload mislukt:', error);
    throw new Error('Upload mislukt');
  };

};


export const createLocalCopy = async (pickerUri: string) => {
  try {
    const customDir = new Directory(Paths.document);
    if (!customDir.exists) {
      customDir.create();
    }

    const sourceFile = new File(pickerUri);
    //  extensie
    const extension = pickerUri.split('.').pop(); 
    const fileName = `photo_${Date.now()}.${extension}`; 
    const destinationFile = new File(customDir, fileName);
    sourceFile.copy(destinationFile);
    return destinationFile.uri;
  } catch (error) {
    console.error("Fout bij kopiëren:", error);
    throw new Error("Kopie mislukt");
  }
};

// delete local file
export const deleteLocalFile = async (fileUri: string) => {
  try {
  console.log("Verwijderen lokale file:", fileUri);
    const file = new File(fileUri);
    console.log("file", file);

    if (file.exists) {
      await file.delete();
      console.log("Lokale file verwijderd:", fileUri);
    } else {
      console.log("Bestand bestaat niet:", fileUri);
    }
  } catch (error) {
    console.error("Kon lokale file niet verwijderen:", error);
    //throw new Error("Verwijderen van lokaal bestand is mislukt");
    return;
  }
};

// DELETE BESTAND
export const deleteRemoteImage = async (fullPath: string) =>{
  let url = null;
  try {
    const storageRef = ref(storage, fullPath);
    url = await getDownloadURL(storageRef);
    await deleteObject(storageRef);
    console.log("Image succesvol verwijderd:", fullPath);
  } catch (error) {
    if(!url){
      console.log("Bestand bestaat niet op remote:", fullPath);
      return;
    }
    console.error("Kon image niet verwijderen:", error);
    throw error;
  }
};