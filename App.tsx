
import React, { useState, useCallback } from 'react';
import ControlPanel from './components/ControlPanel';
import ResultDisplay from './components/ResultDisplay';
import { GENDER_CONFIG } from './constants';
import type { Gender } from './constants';
import { generateMidAutumnImage } from './services/geminiService';
import type { UploadedImage } from './types';

function App() {
  const [gender, setGender] = useState<Gender>('Nữ');
  const [uploadedImage, setUploadedImage] = useState<UploadedImage | null>(null);
  
  const [scene, setScene] = useState<string>(GENDER_CONFIG[gender].scenes[0]);
  const [outfit, setOutfit] = useState<string>(GENDER_CONFIG[gender].outfits[0]);
  const [poses, setPoses] = useState<string[]>([GENDER_CONFIG[gender].poses[0]]);
  const [aspectRatio, setAspectRatio] = useState<string>('4:5');
  
  const [customPrompt, setCustomPrompt] = useState<string>('');
  const [generatedImages, setGeneratedImages] = useState<string[] | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenderChange = useCallback((newGender: Gender) => {
    setGender(newGender);
    setScene(GENDER_CONFIG[newGender].scenes[0]);
    setOutfit(GENDER_CONFIG[newGender].outfits[0]);
    setPoses([GENDER_CONFIG[newGender].poses[0]]);
    setCustomPrompt('');
  }, []);

  const getRandomItem = <T,>(arr: T[], exclude: T[] = []): T => {
    const filteredArr = arr.filter(item => !exclude.includes(item) && item !== "Ngẫu nhiên");
    return filteredArr[Math.floor(Math.random() * filteredArr.length)];
  };

  const handleGenerate = useCallback(async () => {
    if (!uploadedImage) return;

    setIsLoading(true);
    setError(null);
    setGeneratedImages(null);

    const currentGenderConfig = GENDER_CONFIG[gender];

    try {
      const outfitLabel = outfit === "Ngẫu nhiên" ? getRandomItem(currentGenderConfig.outfits) : outfit;
      const finalOutfitPrompt = currentGenderConfig.outfitPrompts[outfitLabel] || outfitLabel;
      
      let finalPoses: string[];
      if (poses.includes("Ngẫu nhiên") || poses.length === 0) {
        const pose1 = getRandomItem(currentGenderConfig.poses);
        const pose2 = getRandomItem(currentGenderConfig.poses, [pose1]);
        const numPoses = Math.random() > 0.5 ? 1 : 2;
        finalPoses = numPoses === 1 ? [pose1] : [pose1, pose2];
      } else {
        finalPoses = poses;
      }
      const posesString = finalPoses.join(' và ');

      const negPrompt = "blurry, low-res, extra fingers, duplicate face, text, watermark, oversaturated skin, mask, occluded face, artifacts, animation, 3d render, cartoon, drawing, painting.";
      const customPromptText = customPrompt ? ` Additional details: ${customPrompt}.` : '';
      const personText = currentGenderConfig.promptPerson;

      const generationPromises = Array(4).fill(0).map(() => {
        const seed = Math.floor(Math.random() * 1000000);
        const enPrompt = `An ultra-detailed, 8k quality, hyper-realistic, sharp focus portrait photograph of a ${personText}, based on the user's uploaded face, accurately preserving facial features. Scene: ${scene}, outfit: ${finalOutfitPrompt}, pose: ${posesString}.${customPromptText} Cinematic lighting, warm glow from lanterns, festive mood. No distortions, no occluded face, no text overlays. Negative prompt: ${negPrompt}. Aspect ratio ${aspectRatio}. Seed ${seed}.`;
        
        return generateMidAutumnImage(
          uploadedImage.base64,
          uploadedImage.file.type,
          enPrompt
        );
      });
      
      const results = await Promise.allSettled(generationPromises);

      // FIX: Replaced `flatMap` with `reduce` to fix a type inference issue where
      // `validImages` was incorrectly typed as `unknown[]`. The `reduce` method
      // with an explicit type for the accumulator ensures it is correctly typed as `string[]`.
      const validImages = results.reduce<string[]>((acc, result) => {
        if (result.status === "fulfilled" && result.value) {
          acc.push(result.value);
        } else if (result.status === "rejected") {
          console.error("An image generation promise failed:", result.reason);
        }
        return acc;
      }, []);

      if (validImages.length > 0) {
        setGeneratedImages(validImages);
      } else {
        throw new Error("Không thể tạo ảnh. Vui lòng thử lại với một bức ảnh hoặc yêu cầu khác.");
      }

    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An unknown error occurred.");
    } finally {
      setIsLoading(false);
    }
  }, [uploadedImage, scene, outfit, poses, customPrompt, gender, aspectRatio]);


  return (
    <div className="min-h-screen text-slate-800 font-sans p-4 sm:p-8">
      <header className="text-center mb-8">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-red-800">
          Tạo Ảnh Trung Thu Bằng Chân Dung
        </h1>
        <p className="mt-2 text-lg text-red-700">
          App tạo bởi Media trần Minh Quang
        </p>
      </header>
      <main className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
        <div className="max-h-[85vh]">
          <ControlPanel
            gender={gender}
            onGenderChange={handleGenderChange}
            scenes={GENDER_CONFIG[gender].scenes}
            outfits={GENDER_CONFIG[gender].outfits}
            posesData={GENDER_CONFIG[gender].poses}
            uploadedImage={uploadedImage}
            onImageUpload={setUploadedImage}
            aspectRatio={aspectRatio}
            setAspectRatio={setAspectRatio}
            scene={scene}
            setScene={setScene}
            outfit={outfit}
            setOutfit={setOutfit}
            poses={poses}
            setPoses={setPoses}
            customPrompt={customPrompt}
            setCustomPrompt={setCustomPrompt}
            onGenerate={handleGenerate}
            isLoading={isLoading}
          />
        </div>
        <div className="max-h-[85vh]">
          <ResultDisplay
            generatedImages={generatedImages}
            isLoading={isLoading}
            onRegenerate={handleGenerate}
            error={error}
          />
        </div>
      </main>
    </div>
  );
}

export default App;
