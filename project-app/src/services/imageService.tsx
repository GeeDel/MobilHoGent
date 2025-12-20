import { File, Directory, Paths, getContentUriAsync } from 'expo-file-system';
import { ref, uploadBytesResumable, getDownloadURL, deleteObject } from 'firebase/storage';
import { storage } from "../config/firebase";
import { UploadProgressCallback } from "../api/dataTypes";

export const uploadWithProgress = async (
  fileUri: string,
  folderName: string,
  onProgress?: UploadProgressCallback
): Promise<string> => {
  try {
    console.log('Upload starten...');

    // 1. Unieke bestandsnaam
    const timestamp = Date.now();
    const fileName = `images/${folderName}/image_${timestamp}.jpg`;

    // 2. Zet file om naar blob
    const localUri = await createLocalCopy(fileUri);
    const response = await fetch(localUri)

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
          console.log('Upload klaar! URL:', downloadURL);
          resolve(downloadURL);
        }
      );
    });

  } catch (error) {
    console.error('Upload mislukt:', error);
    throw new Error('Upload mislukt');
  }
};


export const createLocalCopy = async (pickerUri: string) => {
  try {
    // 1. Definieer je eigen map (bijv. 'MijnProjectFotos')
    const customDir = new Directory(Paths.document);
    if (!customDir.exists) {
      customDir.create();
    }

    const sourceFile = new File(pickerUri);
    //  extensie
    const extension = pickerUri.split('.').pop(); 
    const fileName = `photo_${Date.now()}.${extension}`; 
   // 4. Maak het doelbestand object aan binnen jouw nieuwe map
    const destinationFile = new File(customDir, fileName);
    sourceFile.copy(destinationFile);
    return destinationFile.uri;
  } catch (error) {
    console.error("Fout bij kopiëren:", error);
    throw new Error("Kopie mislukt");
  }
};


// DELETE BESTAND
export const deleteImage = async (fullPath: string) =>{
  try {
    const storageRef = ref(storage, fullPath);
    await deleteObject(storageRef);
    console.log("Image succesvol verwijderd:", fullPath);
  } catch (error) {
    console.error("Kon image niet verwijderen:", error);
    throw error;
  }
};