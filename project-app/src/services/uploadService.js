// services/uploadService.js
import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { getFirestore, doc, updateDoc, setDoc } from 'firebase/firestore';
import { db } from "../config/firebase";


class UploadService {
  constructor() {
    // Eventuele config hier
  }

  /**
   * Universele upload functie - gebruikt door ALLE schermen
   * @param {string} fileUri - Lokale URI van de image
   * @param {string} collection - Firestore collectie naam
   * @param {string} docId - Document ID in Firestore
   * @param {string} fieldName - Veldnaam waar URL komt
   * @returns {Promise<string>} - De download URL
   */
  async uploadImage(fileUri, collection, docId, fieldName) {
    try {
      console.log(`Upload naar ${collection}/${docId}.${fieldName}`);
      
      // 1. Haal de file op als blob
      const response = await fetch(fileUri);
      const blob = await response.blob();
      
      // 2. Maak unieke bestandsnaam
      const timestamp = Date.now();
      const random = Math.random().toString(36).substring(7);
      const fileName = `img_${timestamp}_${random}.jpg`;
      
      // 3. Upload naar Firebase Storage
      const storageRef = ref(storage, `${collection}/${fileName}`);
      await uploadBytes(storageRef, blob);
      
      // 4. Haal download URL op
      const downloadUrl = await getDownloadURL(storageRef);
      
      // 5. Sla URL op in Firestore
      await this.saveToFirestore(collection, docId, fieldName, downloadUrl);
      
      console.log('Upload succesvol:', downloadUrl);
      return downloadUrl;
      
    } catch (error) {
      console.error('Upload mislukt:', error);
      throw error;
    }
  }

  /**
   * Upload met progress indicator
   */
  async uploadWithProgress(fileUri, collection, docId, fieldName, onProgress) {
    const uploadTask = uploadBytesResumable(/* ... */);
    
    uploadTask.on('state_changed', 
      (snapshot) => {
        const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        if (onProgress) onProgress(Math.round(progress));
      }
    );
    
    await uploadTask;
    return await getDownloadURL(uploadTask.snapshot.ref);
  }

  /**
   * Meerdere files uploaden
   */
  async uploadMultiple(files, collection, docId, fieldName) {
    const uploads = files.map(file => 
      this.uploadImage(file.uri, collection, docId, `${fieldName}_${Date.now()}`)
    );
    
    return await Promise.all(uploads);
  }

  /**
   * Helper: Sla URL op in Firestore
   */
  async saveToFirestore(collection, docId, fieldName, url) {
    const docRef = doc(db, collection, docId);
    
    try {
      // Probeer document te updaten
      await updateDoc(docRef, {
        [fieldName]: url,
        updatedAt: new Date().toISOString()
      });
    } catch (error) {
      // Document bestaat niet? Maak nieuw aan
      if (error.code === 'not-found') {
        await setDoc(docRef, {
          [fieldName]: url,
          createdAt: new Date().toISOString()
        });
      } else {
        throw error;
      }
    }
  }
}

// Exporteer als singleton
export default new UploadService();