import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { auth, db } from '../firebase';
import { signInWithEmailAndPassword, signOut, onAuthStateChanged, User } from 'firebase/auth';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { LogOut, Upload, Image as ImageIcon, Loader2 } from 'lucide-react';

export default function Admin() {
  const [user, setUser] = useState<User | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Upload State
  const [uploadType, setUploadType] = useState<'photo' | 'instagram'>('photo');
  const [file, setFile] = useState<File | null>(null);
  const [instagramEmbed, setInstagramEmbed] = useState('');
  const [category, setCategory] = useState('Bridal');
  const [description, setDescription] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadMessage, setUploadMessage] = useState('');

  const CATEGORIES = ['Hero Background', 'Bridal', 'Traditional', 'Engagement', 'Haldi', 'Party', 'Jewelry'];

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setIsLoggingIn(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (error: any) {
      console.error("Login error:", error);
      setLoginError("Invalid email or passcode. Please ensure Email/Password auth is enabled in Firebase.");
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
  };

  const compressImage = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target?.result as string;
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const MAX_WIDTH = 1024;
          const MAX_HEIGHT = 1024;
          let width = img.width;
          let height = img.height;

          if (width > height) {
            if (width > MAX_WIDTH) {
              height *= MAX_WIDTH / width;
              width = MAX_WIDTH;
            }
          } else {
            if (height > MAX_HEIGHT) {
              width *= MAX_HEIGHT / height;
              height = MAX_HEIGHT;
            }
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx?.drawImage(img, 0, 0, width, height);
          
          // Compress to JPEG with 0.7 quality to keep it well under 1MB
          const dataUrl = canvas.toDataURL('image/jpeg', 0.7);
          resolve(dataUrl);
        };
        img.onerror = (error) => reject(error);
      };
      reader.onerror = (error) => reject(error);
    });
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    if (uploadType === 'photo' && !file) return;
    if (uploadType === 'instagram' && !instagramEmbed) return;

    setIsUploading(true);
    setUploadMessage('');

    try {
      if (uploadType === 'photo') {
        // 1. Compress image to Base64
        const base64Image = await compressImage(file!);
        
        // Check size (Firestore limit is 1MB, roughly 1.33MB in Base64)
        if (base64Image.length * 0.75 > 1000000) {
          throw new Error("Image is too large even after compression. Please choose a smaller image.");
        }

        // 2. Save metadata and image data to Firestore directly
        await addDoc(collection(db, 'photos'), {
          type: 'photo',
          url: base64Image,
          category,
          description,
          createdAt: serverTimestamp(),
          authorUid: user.uid
        });
      } else {
        // Extract permalink from instagram embed
        const match = instagramEmbed.match(/data-instgrm-permalink="([^"]+)"/);
        if (!match || !match[1]) {
          throw new Error("Invalid Instagram embed code. Please copy the embed code from Instagram.");
        }
        const permalink = match[1];
        
        await addDoc(collection(db, 'photos'), {
          type: 'instagram',
          url: permalink,
          category,
          description,
          createdAt: serverTimestamp(),
          authorUid: user.uid
        });
      }

      setUploadMessage('Uploaded successfully!');
      setFile(null);
      setInstagramEmbed('');
      setDescription('');
      // Reset file input
      const fileInput = document.getElementById('file-upload') as HTMLInputElement;
      if (fileInput) fileInput.value = '';
      
      setTimeout(() => setUploadMessage(''), 3000);
    } catch (error: any) {
      console.error("Upload error:", error);
      setUploadMessage(`Error uploading: ${error.message}`);
    } finally {
      setIsUploading(false);
    }
  };

  if (!user) {
    return (
      <div className="max-w-md mx-auto px-6 py-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100"
        >
          <h2 className="text-2xl font-bold text-center mb-6">Admin Login</h2>
          {loginError && (
            <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm mb-4">
              {loginError}
            </div>
          )}
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Email ID</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-[#D4AF37] outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Passcode</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-[#D4AF37] outline-none"
                required
              />
            </div>
            <button 
              type="submit" 
              disabled={isLoggingIn}
              className="w-full py-3 bg-[#1A202C] text-white rounded-xl font-semibold hover:bg-black transition-colors flex justify-center items-center"
            >
              {isLoggingIn ? <Loader2 className="animate-spin" size={20} /> : 'Login'}
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <button 
          onClick={handleLogout}
          className="flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-black transition-colors"
        >
          <LogOut size={16} />
          Logout
        </button>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-100"
      >
        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
          <Upload className="text-[#D4AF37]" />
          Upload New Photo
        </h2>

        {uploadMessage && (
          <div className={`p-4 rounded-xl mb-6 text-sm font-semibold ${uploadMessage.includes('Error') ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'}`}>
            {uploadMessage}
          </div>
        )}

        <form onSubmit={handleUpload} className="space-y-6">
          {/* Upload Type Toggle */}
          <div className="flex gap-4 border-b border-gray-100 pb-4">
            <button
              type="button"
              onClick={() => setUploadType('photo')}
              className={`text-sm font-bold pb-2 border-b-2 transition-colors ${
                uploadType === 'photo' ? 'border-[#D4AF37] text-black' : 'border-transparent text-gray-400 hover:text-gray-600'
              }`}
            >
              Upload Photo
            </button>
            <button
              type="button"
              onClick={() => setUploadType('instagram')}
              className={`text-sm font-bold pb-2 border-b-2 transition-colors ${
                uploadType === 'instagram' ? 'border-[#D4AF37] text-black' : 'border-transparent text-gray-400 hover:text-gray-600'
              }`}
            >
              Paste Instagram Embed
            </button>
          </div>

          {/* File Upload / Instagram Embed */}
          {uploadType === 'photo' ? (
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Select Photo</label>
              <div className="border-2 border-dashed border-gray-200 rounded-2xl p-8 text-center hover:bg-gray-50 transition-colors relative">
                <input 
                  type="file" 
                  id="file-upload"
                  accept="image/*"
                  onChange={(e) => setFile(e.target.files?.[0] || null)}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  required={uploadType === 'photo'}
                />
                <div className="flex flex-col items-center gap-2 text-gray-500">
                  <ImageIcon size={32} className={file ? "text-[#D4AF37]" : ""} />
                  <span className="text-sm font-medium">
                    {file ? file.name : 'Click or drag photo to upload'}
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Instagram Embed Code</label>
              <textarea
                value={instagramEmbed}
                onChange={(e) => setInstagramEmbed(e.target.value)}
                placeholder='Paste the full embed code here (e.g. <blockquote class="instagram-media"...)'
                className="w-full p-4 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:bg-white transition-all resize-none h-32 text-sm font-mono"
                required={uploadType === 'instagram'}
              />
              <p className="text-xs text-gray-500 mt-2">Go to an Instagram post, click the three dots (...), select "Embed", copy the code, and paste it here.</p>
            </div>
          )}

          {/* Category Selection */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Category Section</label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`py-2 px-4 rounded-xl text-sm font-semibold transition-colors ${
                    category === cat 
                      ? 'bg-[#D4AF37] text-white' 
                      : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Description (Optional)</label>
            <textarea 
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              placeholder="E.g., Beautiful bridal makeover for a morning wedding..."
              className="w-full px-4 py-3 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-[#D4AF37] outline-none resize-none"
            />
          </div>

          <button 
            type="submit" 
            disabled={isUploading || (uploadType === 'photo' && !file) || (uploadType === 'instagram' && !instagramEmbed)}
            className="w-full py-4 bg-[#1A202C] text-white rounded-xl font-bold tracking-wider uppercase hover:bg-black transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2"
          >
            {isUploading ? (
              <>
                <Loader2 className="animate-spin" size={20} />
                Uploading...
              </>
            ) : (
              <>
                <Upload size={20} />
                {uploadType === 'photo' ? 'Publish Photo' : 'Publish Instagram Post'}
              </>
            )}
          </button>
        </form>
      </motion.div>
    </div>
  );
}
