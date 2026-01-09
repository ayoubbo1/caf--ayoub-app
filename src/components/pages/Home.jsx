import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Coffee, Clock, Heart, Upload, Camera, Loader2 } from 'lucide-react';
import * as mobilenet from '@tensorflow-models/mobilenet';
import '@tensorflow/tfjs';

const Home = () => {
  const [uploadedImage, setUploadedImage] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const imageRef = useRef(null);

  const handleImageUpload = (event) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setUploadedImage(e.target?.result);
        setResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeImageWithIA = async () => {
    if (!imageRef.current) return;
    setAnalyzing(true);

    try {
      const model = await mobilenet.load();
      const predictions = await model.classify(imageRef.current);

      // 1. Extensive and categorized keywords (Weighted Keywords)
      const coldKeywords = [
        // Drinks by their specific names
        'juice', 'soda', 'cola', 'smoothie', 'shake', 'frappe', 'cocktail', 'beer', 'wine', 'lemonade',
        'iced tea', 'iced coffee', 'punch', 'cider', 'tonic', 'spritz', 'mojito', 'margarita',

        // Fruits and Garnishes (Crucial as MobileNet often focuses on these)
        'orange', 'lemon', 'citrus', 'lime', 'fruit', 'strawberry', 'mint', 'pineapple', 'cherry',
        'grapefruit', 'pomegranate', 'apple juice',

        // Ice and Glassware (Visual cues)
        'ice cube', 'ice', 'glass', 'goblet', 'beer glass', 'wine bottle', 'water bottle', 
        'carafe', 'beverage', 'drink', 'refresher', 'condensate',

        // Keywords to handle common errors (Negative fix)
        'bubble', 'fizz', 'straw'
      ];

      const hotKeywords = [
        // Hot drink specific names
        'coffee', 'espresso', 'cappuccino', 'latte', 'mocha', 'macchiato', 'tea', 
        'hot chocolate', 'cocoa', 'herbal tea', 'infusion', 'americano',

        // Containers and Dishware (These carry heavy weight in classification)
        'cup', 'mug', 'teacup', 'saucer', 'coffee mug', 'coffee cup', 
        'teapot', 'coffee pot', 'cafetiere', 'french press', 'percolator',

        // Heat and preparation visual cues
        'steam', 'steaming', 'kettle', 'coffeemaker', 'espresso maker',
        
        // Keywords for common misidentifications (Negative context)
        'soup bowl', 'consomme', 'demitasse' // MobileNet sometimes sees coffee as soup
      ];

      let coldScore = 0;
      let hotScore = 0;

      // 2. Calculate scores based on all returned probabilities
      predictions.forEach(p => {
        const label = p.className.toLowerCase();
        const prob = p.probability;

        if (coldKeywords.some(key => label.includes(key))) {
          coldScore += prob;
        }
        
        // Trick: If the AI detects a "candle" (a known common error), assign it to the cold score
        if (label.includes('candle') || label.includes('wax') || label.includes('taper')) {
          coldScore += (prob * 0.8); // Assign 80% weight as if it were a cold juice
        }

        if (hotKeywords.some(key => label.includes(key))) {
          hotScore += prob;
        }
      });

      // 3. Final Decision: Determine if it's hot or cold based on scores
      let finalType = 'chaude'; // Default fallback
      
      if (coldScore > hotScore) {
        finalType = 'froide';
      } else if (hotScore > coldScore) {
        finalType = 'chaude';
      } else {
        // Fallback: If no keywords match, check the top prediction label
        const topLabel = predictions[0].className.toLowerCase();
        if (topLabel.includes('candle') || topLabel.includes('taper')) {
           finalType = 'froide'; // MobileNet frequently confuses juice with candles
        }
      }

      setResult({
        type: finalType,
        confidence: Math.round(predictions[0].probability * 100),
        details: predictions[0].className
      });

    } catch (error) {
      console.error("Erreur:", error);
      alert("Mouchkil f-l-analyse, 3awed t-swira okhra.");
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/Cafe.jpg" alt="background" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Bienvenue au Café Ayoub</h1>
          <p className="text-xl md:text-2xl mb-8">L'art du café artisanal depuis 2010</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/menu" className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 rounded-lg transition">Découvrir notre menu</Link>
            <Link to="/contact" className="bg-white text-amber-900 px-8 py-3 rounded-lg transition">Nous contacter</Link>
          </div>
        </div>
      </section>

      {/* AI Detector Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-gradient-to-br from-amber-50 to-orange-50 p-8 rounded-2xl shadow-lg border-2 border-amber-200">
            <div className="text-center mb-6">
              <Camera className="size-12 text-amber-900 mx-auto mb-4" />
              <h2 className="text-3xl font-bold text-amber-900">Détecteur de Boisson IA</h2>
              <p className="text-gray-600 mt-2">Notre Intelligence Artificielle va reconnaître votre boisson</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex flex-col items-center">
                <label className="w-full h-64 border-3 border-dashed border-amber-300 rounded-xl flex items-center justify-center cursor-pointer bg-white overflow-hidden relative">
                  {uploadedImage ? (
                    <img ref={imageRef} src={uploadedImage} alt="Uploaded" className="w-full h-full object-cover" />
                  ) : (
                    <div className="text-center p-4">
                      <Upload className="size-10 text-amber-600 mx-auto mb-2" />
                      <p className="text-amber-900 font-medium">Cliquez pour ajouter une photo</p>
                    </div>
                  )}
                  <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                </label>
                
                {uploadedImage && !result && !analyzing && (
                  <button onClick={analyzeImageWithIA} className="mt-4 w-full py-3 bg-amber-900 text-white rounded-xl font-bold hover:bg-amber-800 transition">
                    Analyser la boisson
                  </button>
                )}
              </div>

              <div className="bg-white p-6 rounded-xl border-2 border-amber-200 flex flex-col items-center justify-center min-h-[250px]">
                {analyzing ? (
                  <div className="text-center">
                    <Loader2 className="size-12 text-amber-600 animate-spin mx-auto mb-4" />
                    <p className="font-bold text-amber-900">L'IA analyse l'image...</p>
                  </div>
                ) : result ? (
                  <div className="text-center w-full">
                    <span className="text-6xl mb-4 block">{result.type === 'chaude' ? '☕' : '🍹'}</span>
                    <h3 className="text-2xl font-bold text-amber-900">C'est une boisson {result.type} !</h3>
                    
                    <div className="mt-6 bg-amber-50 p-4 rounded-lg">
                      <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                        <div className={`h-full ${result.type === 'chaude' ? 'bg-orange-500' : 'bg-blue-500'}`} style={{ width: `${result.confidence}%` }}></div>
                      </div>
                      <p className="mt-1 font-bold">{result.confidence}% de confiance</p>
                    </div>
                    <button onClick={() => {setUploadedImage(null); setResult(null);}} className="mt-6 text-sm text-amber-700 underline">Essayer une autre</button>
                  </div>
                ) : (
                  <p className="text-gray-400">En attente d'une image...</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Rest of your static sections (Horaires, Features, etc.) */}
    </div>
  );
};

export default Home;