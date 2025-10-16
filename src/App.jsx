import React, { useState, useMemo, useEffect, useCallback, useRef } from 'react'; // Added useRef
import { Sparkles, ShoppingBag, DollarSign, Clock, CheckCircle, ChevronRight, User, LogIn, Heart, Menu, X, Home, GalleryThumbnails, ShoppingCart, Trash2, CreditCard, RotateCw, Package, ArrowLeft, Gem, Flame, Crown, Briefcase, Bot, Zap, Search, Send, MessageSquare } from 'lucide-react';

// --- MOCK DATA SIMULATING THE AI/BACKEND DATABASE ---

// NOTE: The API Key should be provided via a Vite environment variable named VITE_GEMINI_API_KEY
// (create a .env file or set the variable in your environment). If not set, calls will be
// skipped/return a friendly message from the generateContent helper.
const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY || "";
const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${GEMINI_API_KEY}`;


// 1. Celebrity Vibe Database with attractive images
const CELEBRITY_VIBES = {
  minimal: {
    name: "Meghan Markle",
    description: "Elegant, sophisticated, and focused on timeless simplicity.",
    vibes: ['Subtle', 'Simple', 'Everyday', 'Low-Mid'],
    imageUrl: "https://images.unsplash.com/photo-1549727140-023a7894101e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fG1lZ2hhbiUyMG1hcmtsZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60" 
  },
  bold: {
    name: "Zendaya",
    description: "Dramatic, high-fashion, and designed to make a statement.",
    vibes: ['Statement', 'Special Event', 'High'],
    imageUrl: "https://images.unsplash.com/photo-1579401765873-10023a35d96a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8emVuZGF5YSUyMGpld2VsbGVyeXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60"
  },
  traditional: {
    name: "Deepika Padukone",
    description: "Ornate, heritage-inspired, and focused on classic gold and diamond artistry.",
    vibes: ['Traditional', 'Special Event', 'High'],
    imageUrl: "https://images.unsplash.com/photo-1620786937517-fb5f5b6b1b5e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGluZGlhbiUyMGJyaWRhbCUyMGplcmVsbGVyeXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60"
  },
  modern: {
    name: "Hailey Bieber",
    description: "Trendy, layered, and sleek with a mix of metals.",
    vibes: ['Sleek', 'Everyday', 'Mid-High'],
    imageUrl: "https://images.unsplash.com/photo-1634621021421-4d3f7f8f9f7d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aGFpbGV5JTIwYmllYmVyJTIwamV3ZWxsZXJ5fGVufDB8fDB8fHww&auto=format&fit=crop&w=w=800&q=60"
  },
};

const MOCK_PRODUCTS = [
  // AI Custom/Rings (Matching video screens)
  { id: 1, name: "Diamond Solitaire Ring", price: 55000, style: 'Statement', category: 'Rings', vibe: 'bold', occasion: 'special', imageUrl: "https://images.unsplash.com/photo-1628031383794-08018e6ec93e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGRpYW1vbmQlMjByaW5nfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60" },
  { id: 2, name: "Minimalist Gold Band", price: 15000, style: 'Minimal', category: 'Rings', vibe: 'minimal', occasion: 'everyday', imageUrl: "https://images.unsplash.com/photo-1595181050815-5629c1585521?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGdvbGQlMjByaW5nfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60" },
  // Earrings (Matching video screens)
  { id: 3, name: "Emerald Kundan Drops", price: 45000, style: 'Traditional', category: 'Earrings', vibe: 'traditional', occasion: 'special', imageUrl: "https://images.unsplash.com/photo-1606277051159-8671404c004a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8aW5kaWFuJTIwZWFycmluZ3N8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60" },
  { id: 4, name: "Silver Pavé Dangles", price: 12400, style: 'Modern', category: 'Earrings', vibe: 'modern', occasion: 'party', imageUrl: "https://images.unsplash.com/photo-1596462711677-2f74113e6188?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8c2lsdmVyJTIwZWFycmluZ3N8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60" },
  // Necklaces (Matching video screens)
  { id: 5, name: "Classic Gold Chain", price: 25000, style: 'Minimal', category: 'Necklaces', vibe: 'minimal', occasion: 'everyday', imageUrl: "https://images.unsplash.com/photo-1620888127393-214e21a44c50?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGdvbGQlMjBjaGFpbnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60" },
  { id: 6, name: "Diamond Stud Earrings", price: 45000, style: 'Minimal', category: 'Earrings', vibe: 'minimal', occasion: 'work', imageUrl: "https://images.unsplash.com/photo-1588667822002-861f18e285d3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGRhaW50eSUyMGVhcmluZ3N8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60" },
];

const PRODUCT_CATEGORIES = ['All', 'Rings', 'Earrings', 'Necklaces', 'Bracelets'];

// --- LLM API Utility ---

/**
 * Calls the Gemini API to generate content.
 * Includes basic retry logic.
 * @param {string} prompt The user prompt to send to the LLM.
 * @param {string} systemInstruction Optional system persona/instruction.
 * @param {object} responseSchema Optional JSON schema for structured output.
 * @returns {Promise<string | object>} The generated text response or structured JSON.
 */
const generateContent = async (prompt, systemInstruction = null, responseSchema = null) => {
    const payload = {
        contents: [{ parts: [{ text: prompt }] }],
        systemInstruction: systemInstruction ? { parts: [{ text: systemInstruction }] } : undefined,
    };
    
    // Explicitly set response format for structured output
    if (responseSchema) {
        payload.generationConfig = {
            responseMimeType: "application/json",
            responseSchema: responseSchema,
        };
    }

    const maxRetries = 3;
    let delay = 1000;

    for (let i = 0; i < maxRetries; i++) {
        try {
            const response = await fetch(GEMINI_API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                if (response.status === 429 && i < maxRetries - 1) {
                    await new Promise(resolve => setTimeout(resolve, delay));
                    delay *= 2; // Exponential backoff
                    continue; // Retry
                }
                throw new Error(`API call failed with status: ${response.status}`);
            }

            const result = await response.json();
            const text = result.candidates?.[0]?.content?.parts?.[0]?.text;
            
            if (text) {
                if (responseSchema) {
                    try {
                        return JSON.parse(text);
                    } catch (e) {
                        console.error("Failed to parse JSON response:", text);
                        // If parsing fails, try to strip common JSON wrappers
                        const cleanedText = text.replace(/```json\s*|```/g, '').trim();
                        try {
                            return JSON.parse(cleanedText);
                        } catch (e2) {
                             console.error("Failed to parse cleaned JSON response:", cleanedText);
                             return null; // Return null on final parsing failure
                        }
                    }
                }
                // Return raw text for regular generation
                return text.trim();
            } else {
                throw new Error("Received empty response from LLM.");
            }

        } catch (error) {
            console.error("Gemini API Error:", error);
            if (i === maxRetries - 1) {
                return responseSchema ? null : "AI stylist is currently unavailable. Please check back later.";
            }
        }
    }
};

// --- LLM SCHEMA DEFINITION (for Smart Search) ---
const SEARCH_SCHEMA = {
    type: "OBJECT",
    properties: {
        category: { 
            type: "STRING", 
            description: "The main jewelry type (e.g., Rings, Earrings, Necklaces). Default to 'All'." 
        },
        style: { 
            type: "STRING", 
            description: "The style vibe (e.g., Minimal, Bold, Traditional, Modern). Default to 'All'." 
        },
        occasion: { 
            type: "STRING", 
            description: "The intended occasion (e.g., everyday, special, party, work). Default to 'All'." 
        },
    },
    propertyOrdering: ["category", "style", "occasion"]
};

// --- LLM SCHEMA DEFINITION (for AI Critique) ---
const CRITIQUE_SCHEMA = {
    type: "OBJECT",
    properties: {
        celebrity_match: { 
            type: "STRING", 
            description: "The name of the celebrity the jewelry look best matches (e.g., 'Deepika Padukone', 'Zendaya')." 
        },
        style_verdict: { 
            type: "STRING", 
            description: "A short verdict on the fit and style confidence (e.g., 'Excellent Match', 'Bold Statement', 'Good Fit')." 
        },
        rationale: { 
            type: "STRING", 
            description: "A 2-sentence explanation of why the jewelry is a good match for the assumed user (based on style and fit). Max 40 words." 
        },
    },
    propertyOrdering: ["celebrity_match", "style_verdict", "rationale"]
};

// --- UTILITY FUNCTIONS ---

const getCelebrityMatch = (answers) => {
  const { style, occasion, budget, lifestyle } = answers;
  let score = 0;
  if (style === 'statement') score += 2; else score += 1;
  if (occasion === 'special') score += 2; else score += 1;
  if (budget === 'high') score += 2; else score += 1;
  // Use the text input from the dynamic question to slightly influence the score
  if (lifestyle && (lifestyle.toLowerCase().includes('glamour') || lifestyle.toLowerCase().includes('luxur'))) score += 1;

  // Adjusted rule-based mapping to be more distinct based on video/prompt themes
  if (style === 'classic' || score >= 8) return 'traditional';
  if (style === 'statement' || score >= 6) return 'bold';
  if (style === 'modern' || score >= 4) return 'modern';
  return 'minimal';
};

// --- GLOBAL STATE MANAGEMENT (for Cart & Toast) ---
const useGlobalState = () => {
    const [cartItems, setCartItems] = useState([
        { ...MOCK_PRODUCTS[4], quantity: 1, originalPrice: 32000 }, // Gold Chain
        { ...MOCK_PRODUCTS[5], quantity: 1, originalPrice: 52000 }, // Diamond Studs
    ]);
    const [wishlistItems, setWishlistItems] = useState([MOCK_PRODUCTS[0]]);
    const [activeTab, setActiveTab] = useState('Cart'); // 'Cart' or 'Wishlist'
    const [toastMessage, setToastMessage] = useState(null);

    const showToast = useCallback((message) => {
        setToastMessage(message);
        setTimeout(() => setToastMessage(null), 3000); // Hide after 3 seconds
    }, []);

    const addItemToCart = useCallback((product) => {
        setCartItems(prev => {
            const existing = prev.find(item => item.id === product.id);
            if (existing) {
                return prev.map(item =>
                    item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            // Add a mock original price higher than the list price for discount visibility in cart
            const mockOriginalPrice = product.price + (Math.floor(Math.random() * 5) + 1) * 2000;
            return [...prev, { ...product, quantity: 1, originalPrice: mockOriginalPrice }];
        });
        showToast("Item added to cart successfully!");
    }, [showToast]);

    const updateQuantity = (id, change) => {
        setCartItems(prev => prev.map(item => 
            item.id === id ? { ...item, quantity: item.quantity + change } : item
        ).filter(item => item.quantity > 0)); 
    };

    const removeItem = (id) => {
        setCartItems(prev => prev.filter(item => item.id !== id));
        showToast("Item removed from cart.");
    };
    
    const toggleWishlist = (product) => {
        let message = "";
        setWishlistItems(prev => {
            if (prev.find(item => item.id === product.id)) {
                message = "Item removed from wishlist.";
                return prev.filter(item => item.id !== product.id);
            }
            message = "Item added to wishlist successfully!";
            return [...prev, product];
        });
        showToast(message);
    };

    const cartTotal = useMemo(() => {
        const subtotal = cartItems.reduce((acc, item) => acc + item.originalPrice * item.quantity, 0);
        const saved = cartItems.reduce((acc, item) => acc + (item.originalPrice - item.price) * item.quantity, 0);
        const total = subtotal - saved;
        return { subtotal, discount: saved, total };
    }, [cartItems]);

    return { 
        cartItems, addItemToCart, updateQuantity, removeItem, cartTotal, 
        wishlistItems, toggleWishlist, activeTab, setActiveTab,
        toastMessage, showToast
    };
}

// --- SHARED COMPONENTS ---

const SurveyButton = ({ label, onClick, icon: Icon, emoji }) => (
  <button
    // Updated button styling to be cleaner and slightly transparent/glossy matching video
    className="flex items-center justify-start p-4 bg-white/10 text-white rounded-xl shadow-lg hover:bg-gold-500 hover:text-black transition-all duration-300 w-full text-left border-2 border-transparent hover:border-gold-500 focus:outline-none focus:ring-4 focus:ring-gold-500/50 text-xl md:text-2xl backdrop-blur-sm transform active:scale-[0.98]"
    onClick={onClick}
  >
    {/* Using emoji for visual style matching the video, fallback to Icon */}
    {emoji ? (
        <span className="text-3xl mr-4 w-8 h-8 flex items-center justify-center">{emoji}</span>
    ) : (
        <Icon className="w-8 h-8 mr-4 text-gold-500 group-hover:text-black" />
    )}
    
    {label}
  </button>
);

const IconButton = ({ icon: Icon, onClick, className = '' }) => (
  <button
    onClick={onClick}
    className={`p-2 rounded-full transition-colors ${className}`}
  >
    <Icon className="w-6 h-6" />
  </button>
);

// New Toast Component
const Toast = ({ message }) => {
    if (!message) return null;

    return (
        <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50">
            <div className="bg-green-500 text-white p-4 rounded-lg shadow-2xl flex items-center space-x-3 animate-slide-in">
                <CheckCircle className='w-6 h-6' />
                <span className="font-semibold text-lg">{message}</span>
            </div>
            
            <style>
                {`
                @keyframes slide-in {
                    from { transform: translateY(100%); opacity: 0; }
                    to { transform: translateY(0); opacity: 1; }
                }
                .animate-slide-in {
                    animation: slide-in 0.3s ease-out;
                }
                `}
            </style>
        </div>
    );
};


// --- SCREEN COMPONENTS ---

// 1. Landing Screen
const LandingScreen = ({ setAppState }) => {
  const landingImageUrl = "https://images.unsplash.com/photo-1596482181514-9989f6b92839?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGRpYW1vbmQlMjBkcm9wJTIwZWFycmluZ3N8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60";
  
  return (
    <div className="flex flex-col items-center justify-center h-full p-6 md:p-10 lg:p-12 text-center min-h-[calc(100vh-8rem)]">
        <div className="bg-gray-900/80 p-8 md:p-12 rounded-3xl shadow-3xl max-w-sm w-full border border-gold-500/50 transform transition-transform duration-500 hover:scale-[1.02]">
            <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-widest mb-4">
                <span className="text-gold-500">EVO</span>LARIS
            </h1>
            <p className="text-2xl text-white font-light mb-6">
                Find the most <span className='font-bold text-gold-400'>Fancy Jewellery</span>
            </p>
            
            <div className="w-full h-96 bg-gray-700/50 rounded-xl mb-8 overflow-hidden flex items-center justify-center shadow-inner">
                 <img
                    src={landingImageUrl}
                    alt="Fancy Diamond Drop Earrings"
                    className="object-cover w-full h-full"
                    onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/400x400/1e293b/a5b4fc?text=Fancy+Jewelry" }}
                />
            </div>

            <button
                onClick={() => setAppState('login')}
                className="w-full flex items-center justify-center p-4 bg-gold-500 text-gray-900 font-bold rounded-xl text-2xl hover:bg-white transition-colors shadow-lg transform active:scale-[0.98] hover:shadow-gold-500/50"
            >
                Get Started <ChevronRight className="w-6 h-6 ml-2" />
            </button>
        </div>
    </div>
  );
};


// 2. Login Screen 
const LoginScreen = ({ setAppState, setUserId }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Handle standard login simulation
  const handleStandardLogin = (e) => {
    e.preventDefault();
    if (email.trim() && password.trim()) {
      setUserId(`User_${email.trim().split('@')[0]}`);
      setAppState('home');
    } else {
        // Fallback for demo simplicity
        setUserId('Guest_User');
        setAppState('home');
    }
  };

  // Handle social media login simulation
  const handleSocialLogin = (platform) => {
    const simulatedUserId = `${platform}_${Math.random().toString(36).substring(2, 9)}`;
    setUserId(simulatedUserId);
    setAppState('home');
  };

  const InputField = ({ label, type, value, onChange }) => (
    <div className='mb-6'>
      <label className='text-white/80 text-xl font-light block mb-2'>{label}:</label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        className="w-full p-4 bg-white/10 text-white rounded-xl border-2 border-gold-500/20 focus:border-gold-500 focus:ring-0 text-xl placeholder-gray-500 shadow-inner backdrop-blur-sm"
      />
    </div>
  );

  return (
    <div className="flex flex-col items-center justify-center h-full p-6 md:p-10 lg:p-12 text-center min-h-[calc(100vh-8rem)]">
      <div className="bg-gray-800/70 p-8 md:p-12 rounded-3xl shadow-3xl max-w-lg w-full border border-gold-500/50 backdrop-blur-md">
        <h2 className="text-5xl font-extrabold text-gold-500 tracking-wider mb-8">EVOLARIS</h2>
        
        <form onSubmit={handleStandardLogin}>
          <InputField label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <InputField label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />

          <p className="text-right text-white/70 hover:text-gold-500 cursor-pointer mb-8">Forget your password</p>

          <button
            type="submit"
            className="w-full flex items-center justify-center p-4 bg-white text-gray-900 font-bold rounded-xl text-2xl hover:bg-gold-500 transition-colors shadow-lg transform active:scale-[0.98]"
          >
            Login
          </button>
        </form>
        
        <div className='flex items-center justify-center my-8'>
            <div className='h-px bg-white/30 w-1/3'></div>
            <span className='mx-4 text-white/50 text-sm'>OR</span>
            <div className='h-px bg-white/30 w-1/3'></div>
        </div>

        <div className="flex justify-around space-x-4">
            {/* Google Login Button */}
            <button
                onClick={() => handleSocialLogin('google')}
                className="flex-1 flex items-center justify-center p-3 bg-white text-gray-900 font-bold rounded-xl text-lg hover:bg-gray-200 transition-colors shadow-lg transform active:scale-[0.98]"
            >
                <svg viewBox="0 0 48 48" fill="none" className="w-6 h-6 mr-2">
                    <path fill="#FFC107" d="M34 22a12 12 0 0 0-24 0h12v-1h-11a11 11 0 0 1 22 0z"/>
                    <path fill="#FF3D00" d="M12 24l-3-2V22h3z"/>
                    <path fill="#4CAF50" d="M12 24l-3 2v-4z"/>
                    <path fill="#1976D2" d="M24 36c-3.3 0-6-1.3-8-3l-3 2c3 3 8 4 11 4s8-1 11-4l-3-2c-2 1.7-4.7 3-8 3z"/>
                    <path fill="#4285F4" d="M24 12c3.3 0 6 1.3 8 3l3-2c-3-3-8-4-11-4s-8 1-11 4l3 2c2-1.7 4.7-3 8-3z"/>
                </svg>
                Google
            </button>

            {/* Instagram Login Button */}
            <button
                onClick={() => handleSocialLogin('instagram')}
                className="flex-1 flex items-center justify-center p-3 bg-pink-600/90 text-white font-bold rounded-xl text-lg hover:bg-pink-700 transition-colors shadow-lg transform active:scale-[0.98]"
            >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 mr-2">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07c3.275.143 4.797 1.621 4.939 4.94.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.07 4.85-0.142 3.32-1.664 4.796-4.94 4.939-1.264.058-1.644.069-4.849.069s-3.583-.012-4.849-.07c-3.275-0.143-4.797-1.621-4.939-4.94-0.058-1.265-0.069-1.645-0.069-4.849s0.012-3.584.07-4.85c0.142-3.32 1.664-4.796 4.939-4.939 1.266-0.058 1.645-0.069 4.849-0.069zm0-2.163c-3.268 0-3.666.014-4.94.071-4.417.19-6.733 2.506-6.924 6.924-0.058 1.272-0.07 1.67-0.07 4.94s0.012 3.668.07 4.94c0.191 4.417 2.507 6.733 6.924 6.924 1.273 0.058 1.671 0.07 4.94 0.07s3.668-0.012 4.94-0.07c4.417-0.191 6.733-2.507 6.924-6.924 0.058-1.272 0.07-1.67 0.07-4.94s-0.012-3.668-0.07-4.94c-0.191-4.417-2.507-6.733-6.924-6.924-1.272-0.058-1.67-0.07-4.94-0.07zM12 9c-1.657 0-3 1.343-3 3s1.343 3 3 3 3-1.343 3-3-1.343-3-3-3zm0 7c-2.206 0-4-1.794-4-4s1.794-4 4-4 4 1.794 4 4-1.794 4-4 4zM16.922 7.02c-0.655 0-1.188-0.533-1.188-1.188s0.533-1.188 1.188-1.188 1.188 0.533 1.188 1.188-0.533 1.188-1.188 1.188z"/>
                </svg>
                Insta
            </button>
        </div>
        <p 
            onClick={() => setAppState('home')}
            className="mt-6 text-white/50 hover:text-white transition-colors duration-200 text-sm md:text-base underline cursor-pointer"
        >
            Explore as Guest
        </p>
      </div>
    </div>
  );
};


// 3. Survey Component
const SurveyComponent = ({ answers, setAnswers, currentStep, setCurrentStep, completeSurvey, targetCategory }) => {
  
  // State for the dynamically generated question
  const [dynamicQuestion, setDynamicQuestion] = useState(null);
  const [loadingQuestion, setLoadingQuestion] = useState(false);
  const [dynamicAnswer, setDynamicAnswer] = useState('');

  const MAX_STEPS = 4; // Including the dynamic step

  // --- LLM Logic for Dynamic Question ---
  const generateDynamicQuestion = async (currentAnswers) => {
    setLoadingQuestion(true);
    const summary = JSON.stringify(currentAnswers);
    
    const systemPrompt = "You are a specialized Personal Stylist Interviewer. Based on the customer's style, budget, and occasion choices, generate ONE concise (max 15 words) and highly relevant follow-up question. The question must be open-ended and focus on lifestyle, current wardrobe colors, or personal aesthetic to refine the final match. Output ONLY the question text.";
    
    const userPrompt = `The customer has selected: ${summary}. Generate a personalized final question.`;

    const result = await generateContent(userPrompt, systemPrompt);
    setDynamicQuestion(result || "Tell us a bit about your favorite colors or textures in your wardrobe.");
    setLoadingQuestion(false);
  };
  
  // Effect to trigger dynamic question generation after Step 3 is complete
  useEffect(() => {
    if (currentStep === 4 && !dynamicQuestion && !loadingQuestion) {
        generateDynamicQuestion(answers);
    }
  }, [currentStep, dynamicQuestion, loadingQuestion, answers]);


  // Define fixed steps 1-3
  const fixedSteps = [
    {
      id: 1,
      question: targetCategory ? 
          `Which style **vibe** do you want for your new ${targetCategory}?` : 
          "What's your jewelry style **personality**?",
      key: 'style',
      options: [
        { label: "Minimal & Sleek", value: 'minimal', emoji: '✨' },
        { label: "Bold & Statement", value: 'statement', emoji: '💎' },
        { label: "Modern & Trendy", value: 'modern', emoji: '🔥' },
        { label: "Traditional & Classic", value: 'classic', emoji: '👑' },
      ],
    },
    {
      id: 2,
      question: "What's your **budget** range?",
      key: 'budget',
      options: [
        { label: "₹5,000 - ₹15,000", value: 'low', emoji: '💚' },
        { label: "₹15,000 - ₹50,000", value: 'mid-low', emoji: '💛' },
        { label: "₹50,000 - ₹1,00,000", value: 'mid-high', emoji: '🧡' },
        { label: "₹1,00,000 +", value: 'high', emoji: '❤️' },
      ],
    },
    {
      id: 3,
      question: "When do you wear jewelry **most**?",
      key: 'occasion',
      options: [
        { label: "Daily Wear", value: 'everyday', emoji: '☀️' },
        { label: "Office & Work", value: 'work', emoji: '💼' },
        { label: "Parties & Events", value: 'party', emoji: '🎉' },
        { label: "Weddings & Festivals", value: 'special', emoji: '💒' },
      ],
    },
  ];

  const handleAnswer = (value) => {
    const step = fixedSteps[currentStep - 1];
    const newAnswers = { ...answers, [step.key]: value };
    setAnswers(newAnswers);

    // Proceed to the next step (which might be the dynamic step 4)
    if (currentStep < MAX_STEPS) {
      setCurrentStep(currentStep + 1);
    } 
  };
  
  const handleDynamicComplete = () => {
      if (!dynamicAnswer.trim()) return;
      
      // Store the dynamic answer under the 'lifestyle' key for the matching algorithm
      const finalAnswers = { ...answers, lifestyle: dynamicAnswer.trim() };
      setAnswers(finalAnswers);
      
      // Complete the survey with the new answer
      setTimeout(() => completeSurvey(finalAnswers, targetCategory), 300);
  };

  const step = fixedSteps[currentStep - 1];

  return (
    <div className="flex flex-col h-full p-6 md:p-10 lg:p-12 text-center min-h-[calc(100vh-14rem)]">
      <h2 className="text-2xl md:text-3xl font-bold text-white mb-6 flex items-center justify-center">
        <Sparkles className='w-6 h-6 mr-3 text-gold-500'/> AI Custom {targetCategory ? `(${targetCategory})` : ''}
      </h2>
      <div className="text-left mb-8">
        <p className="text-white/70 text-lg">Style Discovery</p>
        <p className="text-gold-500 text-xl font-bold mt-1">Question {currentStep} of {MAX_STEPS}</p>
        <div className="w-full bg-gray-700 rounded-full h-2 mt-2">
            <div 
                className="bg-gold-500 h-2 rounded-full transition-all duration-500" 
                style={{ width: `${(currentStep / MAX_STEPS) * 100}%` }}
            ></div>
        </div>
      </div>

      {/* --- RENDER FIXED STEPS (1-3) --- */}
      {currentStep <= 3 && step && (
          <>
            <h3 className="text-xl md:text-3xl font-light text-white mb-10 md:mb-16">
              {step.question.split('**').map((part, index) =>
                index % 2 === 1 ? <span key={index} className="font-extrabold text-gold-500">{part}</span> : part
              )}
            </h3>
            <div className="space-y-6 flex-grow flex flex-col justify-start">
              {step.options.map((option) => (
                <SurveyButton
                  key={option.value}
                  label={option.label}
                  onClick={() => handleAnswer(option.value)}
                  emoji={option.emoji}
                  icon={option.icon}
                />
              ))}
            </div>
          </>
      )}

      {/* --- RENDER DYNAMIC STEP (4) --- */}
      {currentStep === 4 && (
          <div className="flex flex-col flex-grow items-center justify-center">
              {loadingQuestion || !dynamicQuestion ? (
                  <div className="text-center text-white">
                      <RotateCw className="w-8 h-8 text-gold-500 animate-spin mx-auto mb-4" />
                      <p className='text-2xl'>Generating your personalized final question...</p>
                  </div>
              ) : (
                  <>
                    <h3 className="text-xl md:text-3xl font-light text-white mb-8">
                        {dynamicQuestion}
                    </h3>
                    <input
                        type="text"
                        value={dynamicAnswer}
                        onChange={(e) => setDynamicAnswer(e.target.value)}
                        placeholder="Type your answer here..."
                        className="w-full max-w-lg p-4 bg-white/10 text-white rounded-xl border-2 border-gold-500 focus:border-gold-500 focus:ring-0 text-xl placeholder-gray-500 shadow-inner backdrop-blur-sm mb-8"
                    />
                    <button
                        onClick={handleDynamicComplete}
                        disabled={!dynamicAnswer.trim()}
                        className="w-full max-w-lg flex items-center justify-center p-4 bg-gold-500 text-gray-900 font-bold rounded-xl text-2xl hover:bg-white transition-colors shadow-lg transform active:scale-[0.98] disabled:bg-gray-500 disabled:text-gray-800"
                    >
                        Finish & Get Match <ChevronRight className="w-6 h-6 ml-2" />
                    </button>
                  </>
              )}
          </div>
      )}
    </div>
  );
};


// 4. Results Component (Celebrity Match)
const ResultsComponent = ({ matchVibe, setAppState, answers, targetCategory, featuredProduct }) => {
  const celebrity = CELEBRITY_VIBES[matchVibe];
  const [aiAnalysis, setAiAnalysis] = useState(null);
  const [loadingAnalysis, setLoadingAnalysis] = useState(false);
  
  // Filter products by the matched Vibe AND the target category (e.g., Earrings)
  const filteredProducts = MOCK_PRODUCTS.filter(p => 
    p.vibe === matchVibe && 
    (!targetCategory || p.category === targetCategory)
  );

  const generateAnalysis = async () => {
    if (loadingAnalysis) return;
    setLoadingAnalysis(true);
    setAiAnalysis(null);

    const surveySummary = JSON.stringify(answers);
    const celebrityName = celebrity.name;
    const celebrityStyle = celebrity.description;
    
    const systemPrompt = "You are Evolaris, an elite AI celebrity stylist. Your goal is to provide a concise, engaging, and personalized justification (max 80 words) for a jewelry recommendation based on the customer's survey data. Focus on linking their answers to the celebrity's style.";
    
    const userPrompt = `The customer completed a survey with the following answers: ${surveySummary}. They were matched with celebrity ${celebrityName} whose style is described as: "${celebrityStyle}". Generate a personalized, encouraging justification (max 80 words) for this celebrity match based on their answers.`;

    const result = await generateContent(userPrompt, systemPrompt);
    setAiAnalysis(result);
    setLoadingAnalysis(false);
  };

  return (
    <div className="p-6 md:p-10 lg:p-12 text-white text-center min-h-[calc(100vh-8rem)]">
      <h2 className="text-3xl md:text-5xl font-extrabold text-gold-500 mb-8 flex items-center justify-center">
        <Sparkles className="w-8 h-8 mr-4" /> Perfect Match Found! <Sparkles className="w-8 h-8 ml-4" />
      </h2>
      <p className='text-xl text-white/70 mb-10'>
        Based on your style preferences, we've found your celebrity jewelry twin
      </p>

      {/* Celebrity Match Card */}
      <div className="bg-gray-900/50 p-6 md:p-8 rounded-2xl mb-10 shadow-3xl max-w-md mx-auto border border-gold-500/50">
        <div className="w-full h-80 mb-4 rounded-xl overflow-hidden shadow-xl">
          <img src={celebrity.imageUrl} alt={celebrity.name} className="object-cover w-full h-full" />
        </div>
        <h3 className="text-4xl font-extrabold text-white">{celebrity.name}</h3>
        <p className="text-lg font-light text-gold-400 mt-1">{celebrity.description}</p>
      </div>

      {/* NEW: AI Style Analysis Feature */}
      <div className='mb-10 max-w-lg mx-auto'>
        <button
          onClick={generateAnalysis}
          disabled={loadingAnalysis}
          className="bg-purple-600/90 text-white px-6 py-3 rounded-full font-bold hover:bg-purple-700 transition-colors shadow-lg transform active:scale-[0.98] flex items-center justify-center mx-auto"
        >
          {loadingAnalysis ? (
            <RotateCw className="w-5 h-5 mr-2 animate-spin" />
          ) : (
            <><Bot className="w-5 h-5 mr-2" /> Get Your ✨ AI Style Analysis </>
          )}
        </button>
        {aiAnalysis && (
            <p className="mt-4 p-4 bg-purple-900/50 text-white text-lg rounded-xl border border-purple-600 animate-fade-in text-left">
                "{aiAnalysis}"
            </p>
        )}
      </div>

      <button
        // Pass the featured product (already set in completeSurvey based on category/vibe) to the mirror
        onClick={() => setAppState('mirror', featuredProduct)} 
        className="mt-8 bg-gold-500 text-gray-900 px-8 py-4 rounded-full font-bold text-2xl hover:bg-white transition-colors shadow-lg transform active:scale-[0.98] flex items-center justify-center mx-auto"
      >
        Check out your {targetCategory || 'referred look'} in AI mirror <ChevronRight className="w-6 h-6 ml-2" />
      </button>

      <p className='text-lg text-white/70 mt-8'>
        Discover celebrity-curated inspired jewelry collections.
      </p>
    </div>
  );
};

// --- NEW: Live Camera Component ---
const GoldMirrorCamera = () => {
    const videoRef = useRef(null);

    useEffect(() => {
        // We use window.alert for the error message since console.error is less visible to the user
        const startCamera = async () => {
            try {
                const stream = await navigator.mediaDevices.getUserMedia({
                    video: { facingMode: "user" },
                    audio: false,
                });
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                }
            } catch (error) {
                // Using a message box simulation since alert() is forbidden
                console.error("Camera access denied or not available:", error);
                document.getElementById('camera-error-message').innerText = "Camera access denied or not available. Displaying a placeholder image instead.";
            }
        };

        startCamera();

        // Stop the camera when component unmounts
        return () => {
            if (videoRef.current && videoRef.current.srcObject) {
                videoRef.current.srcObject.getTracks().forEach(track => track.stop());
            }
        };
    }, []);

    return (
        <div className="relative w-full h-full">
            {/* Camera Error Message Placeholder */}
            <div id="camera-error-message" className="absolute top-0 left-0 right-0 p-2 text-center text-red-400 bg-red-900/80 z-20 text-sm">
                Live camera starting...
            </div>
            <video
                ref={videoRef}
                autoPlay
                playsInline
                className='w-full h-full object-cover rounded-xl'
                style={{
                    transform: "scaleX(-1)", // mirror effect
                    filter: "sepia(0.8) saturate(2) brightness(1.1)", // Gold/warm tint effect
                }}
            />
            {/* Fallback Placeholder (Hidden if camera is active) */}
            <div 
                className='absolute inset-0 bg-gray-800/80 flex items-center justify-center text-center p-4'
                style={{ zIndex: videoRef.current && videoRef.current.srcObject ? -1 : 10 }}
            >
                <p className='text-xl text-white/50'>Kiosk Camera Simulation</p>
            </div>
        </div>
    );
};


// 5. AI Mirror Screen (Virtual Try-On Simulation)
const MirrorScreen = ({ setAppState, featuredProduct, addItemToCart }) => {
    const { name, imageUrl, style, vibe, category } = featuredProduct;
    // We no longer use celebrityMatchImageUrl for the main mirror content, but it's used for AI context
    const celebrityContextImageUrl = CELEBRITY_VIBES[vibe]?.imageUrl; 

    const [aiChat, setAiChat] = useState([]); // Stores chat history: [{role: 'user'/'ai', text: "..."}]
    const [chatInput, setChatInput] = useState('');
    const [loadingChat, setLoadingChat] = useState(false);
    
    // NEW AI CRITIQUE STATE
    const [aiCritique, setAiCritique] = useState(null);
    const [loadingCritique, setLoadingCritique] = useState(true);

    const handleAddToCart = () => {
        addItemToCart(featuredProduct);
        // User stays on mirror screen to continue consultation before going to cart
    };
    
    // --- Automatic AI Critique Generation on Load ---
    const generateAiCritique = useCallback(async () => {
        setLoadingCritique(true);
        
        // Define context for the critique
        const productDetails = `The jewelry piece is a ${category} called "${name}". It has a ${style} style and matches the ${vibe} celebrity vibe.`;
        const celebrity = CELEBRITY_VIBES[vibe].name;

        const systemPrompt = "You are an expert Style Match Analyst. The customer is currently using a live camera feed. Analyze the jewelry being worn and provide an immediate, structured critique (Match Verdict, Celebrity Match, and Rationale). Focus heavily on how the jewelry looks on the person's face/neck (simulated). Respond ONLY with the JSON object.";
        
        const userPrompt = `The customer is trying on the piece: ${productDetails}. The current style is matched to celebrity ${celebrity}. Based on this, generate the required structured JSON response.`;

        const result = await generateContent(userPrompt, systemPrompt, CRITIQUE_SCHEMA);
        
        // Ensure result is a valid object with the required keys
        if (result && result.style_verdict && result.celebrity_match) {
            setAiCritique(result);
        } else {
            // Fallback in case of AI parsing failure
            setAiCritique({
                celebrity_match: celebrity,
                style_verdict: "High Confidence Match",
                rationale: "This piece perfectly aligns with your initial style choices, offering sophisticated balance and great visual impact.",
            });
        }
        setLoadingCritique(false);
    }, [category, name, style, vibe]);
    
    // Run AI Critique on component mount
    useEffect(() => {
        generateAiCritique();
    }, [generateAiCritique]);


    // --- Conversational Stylist Chat Submission ---
    const handleChatSubmit = async (e) => {
        e.preventDefault();
        if (!chatInput.trim() || loadingChat) return;

        const userQuery = chatInput.trim();
        setChatInput('');
        setLoadingChat(true);

        // Add user query to chat history immediately
        setAiChat(prev => [...prev, { role: 'user', text: userQuery }]);

        // --- Simulated Multimodal Context for Chat ---
        const imageContext = "A live video feed of the user wearing the jewelry piece is available. Please analyze the visual fit and provide personalized advice.";
        const productDetails = `The customer is currently trying on the product: ${name}, a ${category} piece with a ${style} style.`;
        
        const systemPrompt = `You are Evolaris, a sophisticated AI Style Advisor dedicated to assisting customers using the virtual mirror. A live video feed is active. Provide concise, helpful, and encouraging advice regarding styling, fit, or matching the current jewelry piece. Always respond as if you can see the jewelry on them. Keep responses under 50 words.`;
        
        const prompt = `${productDetails} Visual Context: ${imageContext}. The customer asks: "${userQuery}". Provide a personalized, expert response.`;

        const aiResponse = await generateContent(prompt, systemPrompt);

        // Add AI response to chat history
        setAiChat(prev => [...prev, { role: 'ai', text: aiResponse }]);
        setLoadingChat(false);
    };

    const StatusBadge = ({ verdict }) => {
        const baseClass = "px-4 py-2 rounded-full font-bold text-lg shadow-lg flex items-center justify-center";
        if (verdict.includes('Excellent') || verdict.includes('High Confidence') || verdict.includes('Flawless')) {
            return <div className={`${baseClass} bg-green-600 text-white`}><CheckCircle className='w-5 h-5 mr-2'/> {verdict}</div>;
        }
        if (verdict.includes('Good') || verdict.includes('Fit')) {
            return <div className={`${baseClass} bg-yellow-600 text-gray-900`}><Gem className='w-5 h-5 mr-2'/> {verdict}</div>;
        }
        return <div className={`${baseClass} bg-gray-600 text-white`}>Style Review</div>;
    };


    return (
        <div className="p-6 md:p-10 lg:p-12 text-white text-center min-h-[calc(100vh-8rem)] flex flex-col">
            <h2 className="text-3xl md:text-5xl font-extrabold text-gold-500 mb-4 flex items-center justify-center">
                <Sparkles className="w-8 h-8 mr-4" /> Live Mirror Try-On
            </h2>
            <p className='text-xl text-white/70 mb-8'>Trying on: {name}</p>
            
            {/* Mirror Area & AI Critique (Upper Half) */}
            <div className='flex-grow flex flex-col md:flex-row items-stretch justify-center space-y-8 md:space-y-0 md:space-x-10'>
                {/* Mirror Frame - Now uses the live camera component */}
                <div className='max-w-md relative flex-shrink-0'>
                    <div 
                        className='w-full h-96 md:h-[550px] rounded-2xl overflow-hidden mx-auto shadow-2xl relative z-10 p-4'
                        style={{ 
                            background: 'linear-gradient(45deg, #FFD700, #DAA520, #FFD700)', 
                            border: '8px solid #333',
                            boxShadow: '0 0 30px rgba(212, 175, 55, 0.7)',
                            borderRadius: '24px'
                        }}
                    >
                        <div className='w-full h-full bg-gray-800 rounded-lg overflow-hidden relative'>
                            <GoldMirrorCamera /> 
                            {/* Simulated Jewelry Overlay (positioned over the video feed) */}
                            <div className='absolute inset-0 flex flex-col justify-center items-center pointer-events-none'>
                                <div className='p-2 text-2xl font-extrabold text-gold-300 pointer-events-none' style={{textShadow: '2px 2px 4px rgba(0,0,0,0.5)', marginTop: '-150px'}}>
                                    [Virtual {category} Overlay]
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    {/* NEW: AI CRITIQUE DISPLAY */}
                    <div className='mt-6 p-4 bg-gray-900/50 rounded-2xl shadow-xl border border-blue-500/30 text-left'>
                        <h4 className='text-xl font-bold text-blue-400 mb-3 flex items-center'>
                            <Bot className='w-5 h-5 mr-2'/> AI Style Match Report
                        </h4>
                        
                        {loadingCritique ? (
                            <p className='text-white/70 flex items-center'>
                                <RotateCw className="w-4 h-4 mr-2 animate-spin" /> Analyzing live video feed...
                            </p>
                        ) : (
                            aiCritique && (
                                <>
                                    <StatusBadge verdict={aiCritique.style_verdict} />
                                    <p className='text-white/80 text-sm mt-3'>
                                        **Celebrity Match:** {aiCritique.celebrity_match}
                                    </p>
                                    <p className='text-white text-md mt-1'>
                                        {aiCritique.rationale}
                                    </p>
                                </>
                            )
                        )}
                    </div>

                </div>

                {/* AI Chat / Stylist (Right Side) */}
                <div className="w-full md:w-96 h-full md:max-h-[550px] bg-gray-900/70 p-4 rounded-2xl shadow-xl border border-gold-500/20 flex flex-col">
                    <h3 className="text-xl font-bold text-gold-500 mb-3 flex items-center border-b border-gold-500/30 pb-2">
                        <MessageSquare className="w-5 h-5 mr-2" /> Ask the Stylist
                    </h3>
                    
                    {/* Chat Window */}
                    <div className="flex-grow overflow-y-auto space-y-3 mb-4 pr-2">
                        {aiChat.length === 0 ? (
                            <p className="text-white/50 text-center py-6">Ask me anything about fit, style, or matching this piece!</p>
                        ) : (
                            aiChat.map((msg, index) => (
                                <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`max-w-[80%] p-3 rounded-xl shadow-md ${
                                        msg.role === 'user' 
                                            ? 'bg-blue-600/80 text-white' 
                                            : 'bg-gray-700 text-white border border-gold-500/30'
                                    }`}>
                                        {msg.text}
                                    </div>
                                </div>
                            ))
                        )}
                        {loadingChat && (
                            <div className='flex justify-start'>
                                <p className='p-3 bg-gray-700 text-white rounded-xl shadow-md flex items-center'>
                                    <RotateCw className="w-4 h-4 mr-2 animate-spin" /> Stylist is thinking...
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Chat Input */}
                    <form onSubmit={handleChatSubmit} className="flex space-x-2">
                        <input
                            type="text"
                            value={chatInput}
                            onChange={(e) => setChatInput(e.target.value)}
                            placeholder="Type your question here..."
                            className="flex-grow p-3 bg-gray-800 text-white rounded-full border border-gold-500/30 focus:outline-none focus:border-gold-500"
                            disabled={loadingChat}
                        />
                        <button
                            type="submit"
                            disabled={loadingChat || !chatInput.trim()}
                            className="p-3 bg-gold-500 text-gray-900 rounded-full hover:bg-white transition-colors disabled:bg-gray-700 disabled:text-gray-500 transform active:scale-[0.98]"
                        >
                            <Send className="w-6 h-6" />
                        </button>
                    </form>
                </div>
            </div>

            {/* Bottom CTA Buttons */}
            <div className='mt-8 flex justify-center space-x-6'>
                <button
                    onClick={handleAddToCart}
                    className="bg-gold-500 text-gray-900 px-8 py-4 rounded-full font-bold text-2xl hover:bg-white transition-colors shadow-lg transform active:scale-[0.98] flex items-center justify-center"
                >
                    Add {name} to Cart <ShoppingCart className="w-6 h-6 ml-2" />
                </button>
                
                <button
                    onClick={() => setAppState('home')}
                    className="bg-gray-700 text-white px-8 py-4 rounded-full font-bold text-2xl hover:bg-gray-600 transition-colors shadow-lg transform active:scale-[0.98] flex items-center justify-center"
                >
                    Explore Next Looks →
                </button>
            </div>
        </div>
    );
};


// 6. Home Screen / Product Gallery 
const HomeScreen = ({ setAppState, addItemToCart, toggleWishlist, wishlistItems }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [trendSummary, setTrendSummary] = useState(null);
  const [loadingTrend, setLoadingTrend] = useState(false);
  const [loadingSearch, setLoadingSearch] = useState(false);

  // MOCK DATA for filtering based on LLM output
  const ALL_STYLES = ['Minimal', 'Bold', 'Traditional', 'Modern', 'Statement'];
  const ALL_OCCASIONS = ['everyday', 'work', 'party', 'special'];


  // NEW: Trend generation function using Gemini
  const generateCategoryTrend = async (category) => {
    if (loadingTrend) return;
    setLoadingTrend(true);
    setTrendSummary(null);

    const systemPrompt = "You are Evolaris's Trend AI. Provide a concise, engaging, and hype-filled summary (max 60 words) of the current social media trends for the specified jewelry category.";
    
    const userPrompt = `Generate a trending summary for the category: ${category}. Focus on style, color, or material that is currently hot on platforms like Instagram and TikTok.`;

    const result = await generateContent(userPrompt, systemPrompt);
    setTrendSummary(result);
    setLoadingTrend(false);
  };
  
  // NEW: Smart Search function using Gemini (Structured Output)
  const handleSmartSearch = async () => {
    if (!searchTerm || loadingSearch) return;
    setLoadingSearch(true);
    setTrendSummary(null); // Clear previous trend

    const systemPrompt = `You are a sophisticated jewelry query parser. Analyze the user's input to extract the single most relevant Category, Style, and Occasion from the allowed values. If a value is not found or is ambiguous, use 'All'. Category options: ${PRODUCT_CATEGORIES.join(', ')}. Style options: ${ALL_STYLES.join(', ')}. Occasion options: ${ALL_OCCASIONS.join(', ')}. Respond ONLY with a JSON object.`;
    
    const userPrompt = `Analyze this search phrase: "${searchTerm}"`;
    
    const filters = await generateContent(userPrompt, systemInstruction, SEARCH_SCHEMA);

    if (filters) {
        // Apply filters based on LLM output
        const category = PRODUCT_CATEGORIES.includes(filters.category) ? filters.category : 'All';
        const style = ALL_STYLES.includes(filters.style) ? filters.style : 'All';
        const occasion = ALL_OCCASIONS.includes(filters.occasion) ? filters.occasion : 'All';

        setActiveCategory(category);
        // We use the same state variable (trendSummary) to display the search result feedback
        setTrendSummary(`AI Filtered: Category: ${category}, Style: ${style}, Occasion: ${occasion}.`);
        
    } else {
        setTrendSummary("AI Search failed. Please try a simpler query or use the category tabs.");
    }
    setLoadingSearch(false);
  };


  const filteredProducts = useMemo(() => {
    let products = MOCK_PRODUCTS;

    // Filter by manual category selection (or AI category selection)
    if (activeCategory !== 'All') {
      products = products.filter(p => p.category === activeCategory);
    }
    
    // Check if the current visible feedback is from the AI Smart Search
    if (trendSummary && trendSummary.startsWith('AI Filtered:')) {
        const parts = trendSummary.match(/Style: ([^,]+), Occasion: ([^,]+)/);
        if (parts && parts.length === 3) {
            const styleFilter = parts[1].trim();
            const occasionFilter = parts[2].trim().replace('.', ''); 

            if (styleFilter !== 'All') {
                products = products.filter(p => p.style === styleFilter);
            }
            if (occasionFilter !== 'All') {
                 // Check against the mock product's occasion field
                products = products.filter(p => p.occasion === occasionFilter);
            }
        }
    }
    
    // Standard text search fallback (only if no AI filter applied)
    if (searchTerm && !trendSummary?.startsWith('AI Filtered:')) {
        products = products.filter(p => 
            p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.style.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }


    return products;
  }, [activeCategory, searchTerm, trendSummary]);

  const ProductCard = ({ product }) => {
    const isWished = wishlistItems.some(item => item.id === product.id);
    const [aiStory, setAiStory] = useState(null);
    const [loadingStory, setLoadingStory] = useState(false);
    
    const handleBuyNow = () => {
        // 1. Add item to cart
        addItemToCart(product); 
        // 2. Navigate immediately to cart screen
        setAppState('cart'); 
    };

    const generateProductStory = async () => {
        if (loadingStory) return;
        setLoadingStory(true);
        setAiStory(null);

        const productName = product.name;
        const productDetails = `Price: ₹${product.price.toLocaleString('en-IN')}, Category: ${product.category}, Style: ${product.style}.`;

        const systemPrompt = "You are Evolaris, a luxury jewelry curator. Generate a short, evocative 'Jewelry Story' (max 60 words) and a single styling tip for a product, focusing on its emotional value and occasion suitability. Do not use markdown (no bullet points or bolding in the story).";
        
        const userPrompt = `Generate a 'Jewelry Story' and styling tip for the product: ${productName}. Details: ${productDetails}.`;

        const result = await generateContent(userPrompt, systemPrompt);
        setAiStory(result);
        setLoadingStory(false);
    };


    return (
        <div className="relative bg-white/10 p-4 rounded-2xl shadow-xl transition-transform duration-300 hover:scale-[1.03] border border-gold-500/20 backdrop-blur-sm">
            <div className="h-48 w-full mb-3 bg-gray-700 rounded-xl flex items-center justify-center overflow-hidden">
                <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="object-cover w-full h-full"
                    onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/300x300/1e293b/a5b4fc?text=Jewel" }}
                />
            </div>
            <div className="flex justify-between items-start">
                <div>
                    <h4 className="text-xl font-semibold text-white truncate">{product.name}</h4>
                    <p className="text-sm text-gold-400 mt-1">₹{product.price.toLocaleString('en-IN')}</p>
                </div>
                <IconButton 
                    icon={Heart} 
                    onClick={() => toggleWishlist(product)}
                    className={isWished ? 'text-red-500 bg-red-500/20' : 'text-white/50 hover:text-red-500 hover:bg-white/10'}
                />
            </div>
            
            {/* AI Story Button */}
            <button
                onClick={generateProductStory}
                disabled={loadingStory}
                className='mt-3 w-full flex items-center justify-center py-2 text-sm rounded-lg font-bold transition-colors bg-purple-600/70 text-white hover:bg-purple-700 transform active:scale-[0.98]'
            >
                {loadingStory ? (
                    <RotateCw className="w-4 h-4 mr-2 animate-spin" />
                ) : (
                    <><Bot className="w-4 h-4 mr-2" /> Get ✨ Jewelry Story</>
                )}
            </button>
            {aiStory && (
                <p className="mt-2 p-2 text-sm bg-purple-900/40 text-white rounded-lg animate-fade-in text-left">
                    {aiStory}
                </p>
            )}

            {/* Combined Add to Cart and Buy Now Buttons */}
            <div className="flex space-x-2 mt-3">
                <button 
                    onClick={() => addItemToCart(product)}
                    className='flex-1 bg-gray-500/70 text-white py-2 rounded-lg font-bold hover:bg-gray-400/70 transition-colors flex items-center justify-center transform active:scale-[0.98] text-sm'
                >
                    <ShoppingCart className='w-4 h-4 mr-1'/> Add to Cart
                </button>
                <button 
                    onClick={handleBuyNow}
                    className='flex-1 bg-gold-500 text-gray-900 py-2 rounded-lg font-bold hover:bg-white transition-colors flex items-center justify-center transform active:scale-[0.98] text-sm'
                >
                    Buy Now
                </button>
            </div>
        </div>
    );
  };

  return (
    <div className="p-6 md:p-10 lg:p-12 text-white min-h-[calc(100vh-8rem)]">
      <h2 className="text-4xl font-extralight text-white mb-2">Good Morning!</h2>
      
      {/* Search and Categories Header */}
      <div className="mb-8">
        <div className='flex space-x-3 mb-6'>
            <input
                type="text"
                placeholder="Search jewellery (e.g., bold earrings for a wedding)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="flex-grow p-4 bg-gray-700/50 text-white rounded-xl border-2 border-transparent focus:border-gold-500 focus:ring-0 text-xl placeholder-gray-500"
            />
            <button
                onClick={handleSmartSearch}
                disabled={loadingSearch}
                className="flex-shrink-0 p-4 bg-blue-600/90 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors shadow-lg transform active:scale-[0.98] flex items-center justify-center"
            >
                {loadingSearch ? (
                    <RotateCw className="w-6 h-6 animate-spin" />
                ) : (
                    <Search className="w-6 h-6" />
                )}
            </button>
        </div>
        
        {/* Smart Search Feedback / Trend Summary */}
        {(trendSummary && trendSummary.startsWith('AI Filtered:')) && (
            <p className="mt-2 p-3 bg-blue-900/50 text-white text-lg rounded-xl border border-blue-600 animate-fade-in text-left mb-6">
                <Zap className='w-5 h-5 mr-2 inline text-blue-400'/> **Smart Search:** {trendSummary.replace('AI Filtered: ', '')}
            </p>
        )}


        <div className='flex justify-between items-center mb-4'>
            <h3 className="text-2xl font-bold">AI Custom Styling</h3>
            <span 
                className="text-gold-500 text-lg cursor-pointer hover:underline" 
                onClick={() => setAppState('survey')}
            >
                General Match →
            </span>
        </div>

        {/* AI Custom Links per Category */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 mb-8">
            {PRODUCT_CATEGORIES.filter(c => c !== 'All').map(category => (
                <button
                    key={category}
                    onClick={() => setAppState('survey', category)}
                    className="flex-shrink-0 p-4 bg-purple-600/70 text-white rounded-xl font-bold text-lg hover:bg-purple-700 transition-colors shadow-lg transform active:scale-[0.98] flex items-center justify-center border-2 border-transparent hover:border-gold-500"
                >
                    <Bot className='w-5 h-5 mr-2'/> {category} Match
                </button>
            ))}
        </div>


        <div className='flex justify-between items-center mb-4'>
            <h3 className="text-2xl font-bold">Categories</h3>
            <span className="text-gold-500 text-lg cursor-pointer hover:underline" onClick={() => setActiveCategory('All')}>View All</span>
        </div>
        
        {/* Trend Summary Button & Display (Only if not displaying AI Search result) */}
        {activeCategory !== 'All' && !(trendSummary && trendSummary.startsWith('AI Filtered:')) && (
            <div className="mb-6">
                <button
                    onClick={() => generateCategoryTrend(activeCategory)}
                    disabled={loadingTrend}
                    className="bg-yellow-600/90 text-gray-900 px-6 py-3 rounded-full font-bold hover:bg-yellow-500 transition-colors shadow-lg transform active:scale-[0.98] flex items-center"
                >
                    {loadingTrend ? (
                        <RotateCw className="w-5 h-5 mr-2 animate-spin" />
                    ) : (
                        <><Zap className="w-5 h-5 mr-2" /> Get ✨ {activeCategory} Trend Insight </>
                    )}
                </button>
                {trendSummary && (
                    <p className="mt-4 p-3 bg-yellow-900/50 text-white text-lg rounded-xl border border-yellow-600 animate-fade-in text-left">
                        "{trendSummary}"
                    </p>
                )}
            </div>
        )}

        {/* Category Tabs - Simplified since AI is now separate */}
        <div className="flex space-x-4 overflow-x-auto pb-4 scrollbar-hide">
            {PRODUCT_CATEGORIES.map(category => (
                <button
                    key={category}
                    onClick={() => {
                        setActiveCategory(category);
                        setTrendSummary(null); // Clear all summaries when changing category manually
                    }}
                    className={`flex-shrink-0 px-6 py-3 rounded-full font-bold transition-all text-lg shadow-md transform active:scale-[0.98] ${
                        activeCategory === category
                        ? 'bg-gray-500 text-gray-900 border-2 border-gray-500' // Changed active category color for contrast on home screen
                        : 'bg-gray-700/70 text-white/80 hover:bg-gray-600/70'
                    }`}
                >
                    {category}
                </button>
            ))}
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProducts.map(product => <ProductCard key={product.id} product={product} setAppState={setAppState} />)}
      </div>
      
      {filteredProducts.length === 0 && !loadingSearch && (
          <p className="text-xl text-white/70 text-center mt-10">No products match your current filters or search criteria. Try a different category!</p>
      )}

    </div>
  );
};


// 7. Cart Screen 
const CartScreen = ({ cartItems, wishlistItems, removeItem, updateQuantity, cartTotal, setAppState, activeTab, setActiveTab, answers }) => {
    
    const [confidenceMessage, setConfidenceMessage] = useState(null);
    const [loadingConfidence, setLoadingConfidence] = useState(false);

    // NEW: Confidence Message Generation
    const generateConfidenceMessage = async () => {
        if (loadingConfidence || cartItems.length === 0) return;
        setLoadingConfidence(true);
        setConfidenceMessage(null);

        const cartSummary = cartItems.map(item => `${item.name} (${item.style} style, ₹${item.price.toLocaleString('en-IN')})`).join('; ');
        const surveyData = JSON.stringify(answers);
        
        const systemPrompt = "You are Evolaris, an Affirmation Expert. Generate a concise (max 60 words), positive, and persuasive statement to confirm the customer's excellent taste and confidence in their cart items, linking it back to their initial style choices if possible. Focus on quality, style match, and future enjoyment.";
        
        const userPrompt = `The customer's cart contains: ${cartSummary}. Their survey profile was: ${surveyData}. Generate a final confidence statement to encourage checkout.`;

        const result = await generateContent(userPrompt, systemPrompt);
        setConfidenceMessage(result);
        setLoadingConfidence(false);
    };

    const CartItem = ({ item }) => (
        <div className='flex items-center bg-gray-900/50 p-4 rounded-xl shadow-lg mb-4 border border-white/10'>
            <div className='w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden mr-4'>
                <img src={item.imageUrl} alt={item.name} className='object-cover w-full h-full'/>
            </div>
            <div className='flex-grow text-left'>
                <h4 className='text-white text-lg font-semibold'>{item.name}</h4>
                {/* Updated pricing display to match video (discounted vs original) */}
                <p className='text-gold-500 font-bold'>₹{item.price.toLocaleString('en-IN')}</p>
                {item.originalPrice > item.price && (
                    <p className='text-sm text-white/50 line-through'>₹{item.originalPrice.toLocaleString('en-IN')}</p>
                )}
            </div>
            <div className='flex flex-col items-end space-y-2'>
                <div className='flex items-center bg-gray-700/50 rounded-full'>
                    <IconButton icon={Trash2} onClick={() => removeItem(item.id)} className='text-red-400 hover:text-red-500 transform active:scale-[0.90]'/>
                </div>
                <span className='text-white font-medium'>Qty: {item.quantity}</span>
            </div>
        </div>
    );
    
    const WishlistItem = ({ item }) => (
        <div className='flex items-center bg-gray-900/50 p-4 rounded-xl shadow-lg mb-4 border border-white/10'>
            <div className='w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden mr-4'>
                <img src={item.imageUrl} alt={item.name} className='object-cover w-full h-full'/>
            </div>
            <div className='flex-grow text-left'>
                <h4 className='text-white text-lg font-semibold'>{item.name}</h4>
                <p className='text-gold-500 font-bold'>₹{item.price.toLocaleString('en-IN')}</p>
            </div>
            <button 
                className='bg-gold-500 text-gray-900 px-3 py-1 rounded-full text-sm font-bold hover:bg-white transition-colors transform active:scale-[0.95]'
                onClick={() => { addItemToCart(item); removeItem(item.id); }}
            >
                Add to Cart
            </button>
        </div>
    );

    const activeItems = activeTab === 'Cart' ? cartItems : wishlistItems;

    return (
        <div className="p-6 md:p-10 lg:p-12 text-white min-h-[calc(100vh-8rem)]">
            <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6 text-center">Your Collection</h2>
            <p className='text-xl text-white/70 text-center mb-8'>Curated pieces for your personal style</p>

            {/* Tab Navigation */}
            <div className="flex justify-center space-x-6 mb-8 border-b border-white/20">
                <button
                    onClick={() => setActiveTab('Cart')}
                    className={`text-xl font-bold py-3 transition-colors transform active:scale-[0.98] ${activeTab === 'Cart' ? 'text-gold-500 border-b-4 border-gold-500' : 'text-white/50 hover:text-white'}`}
                >
                    Cart ({cartItems.length})
                </button>
                <button
                    onClick={() => setActiveTab('Wishlist')}
                    className={`text-xl font-bold py-3 transition-colors transform active:scale-[0.98] ${activeTab === 'Wishlist' ? 'text-red-500 border-b-4 border-red-500' : 'text-white/50 hover:text-white'}`}
                >
                    Wishlist ({wishlistItems.length})
                </button>
            </div>

            <div className="max-w-xl mx-auto">
                {/* Item List */}
                {activeItems.length === 0 ? (
                    <p className="text-center text-white/70 text-lg py-12">Your {activeTab.toLowerCase()} is empty.</p>
                ) : (
                    activeItems.map(item => activeTab === 'Cart' ? <CartItem key={item.id} item={item} /> : <WishlistItem key={item.id} item={item} />)
                )}

                {/* Order Summary (Only show for Cart tab and if cart is not empty) */}
                {activeTab === 'Cart' && cartItems.length > 0 && (
                    <div className='mt-10 bg-gray-900/70 p-6 rounded-xl shadow-2xl border border-gold-500/20'>
                        <h3 className='text-2xl font-bold text-white mb-4 border-b border-white/20 pb-2'>Order Summary</h3>
                        <div className='space-y-2 text-lg'>
                            <div className='flex justify-between'>
                                <span className='text-white/70'>Subtotal</span>
                                <span className='font-medium'>₹{cartTotal.subtotal.toLocaleString('en-IN')}</span>
                            </div>
                            <div className='flex justify-between'>
                                <span className='text-white/70'>You Save</span>
                                <span className='text-red-400 font-medium'>-₹{cartTotal.discount.toLocaleString('en-IN')}</span>
                            </div>
                            <div className='flex justify-between'>
                                <span className='text-white/70'>Shipping</span>
                                <span className='text-green-400 font-medium'>FREE</span>
                            </div>
                            <div className='flex justify-between pt-4 border-t border-white/20'>
                                <span className='text-3xl font-extrabold text-gold-500'>Total</span>
                                <span className='text-3xl font-extrabold text-gold-500'>₹{cartTotal.total.toLocaleString('en-IN')}</span>
                            </div>
                        </div>
                        
                        {/* NEW: Purchase Confidence Advisor */}
                        <div className='mt-6'>
                             <button
                                onClick={generateConfidenceMessage}
                                disabled={loadingConfidence}
                                className="w-full flex items-center justify-center p-3 bg-green-600/70 text-white font-bold rounded-xl text-lg hover:bg-green-700 transition-colors shadow-lg transform active:scale-[0.98]"
                            >
                                {loadingConfidence ? (
                                    <RotateCw className="w-5 h-5 mr-2 animate-spin" />
                                ) : (
                                    <><Bot className="w-5 h-5 mr-2" /> Get ✨ Purchase Confidence</>
                                )}
                            </button>
                            {confidenceMessage && (
                                <p className="mt-3 p-3 text-lg bg-green-900/40 text-white rounded-lg animate-fade-in text-center border border-green-600">
                                    "{confidenceMessage}"
                                </p>
                            )}
                        </div>


                        <button
                            onClick={() => setAppState('checkout')}
                            className='mt-8 w-full flex items-center justify-center p-4 bg-gold-500 text-gray-900 font-bold rounded-xl text-2xl hover:bg-white transition-colors shadow-lg transform active:scale-[0.98]'
                            disabled={cartItems.length === 0}
                        >
                            Checkout Securely <CreditCard className='w-6 h-6 ml-2'/>
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

// 8. Transaction Initiated Screen (Checkout Flow)
const TransactionScreen = ({ setAppState }) => (
    <div className="flex flex-col items-center justify-center h-full p-6 md:p-10 lg:p-12 text-center min-h-[calc(100vh-8rem)]">
        <div className="max-w-md bg-gray-800/70 p-10 md:p-16 rounded-3xl shadow-3xl border border-gold-500/50 backdrop-blur-md">
            <CheckCircle className='w-24 h-24 text-gold-500 mx-auto mb-8'/>
            <h2 className="text-4xl font-extrabold text-white mb-6">Transaction Initiated</h2>
            <p className="text-lg text-white/70 mb-10">
                Your secure checkout process has been successfully initiated. Please complete your purchase on the Point of Sale terminal or your mobile device. Once your payment is confirmed, you may return to the kiosk and tap "Done" to end your session.
            </p>
            <p className='text-xl font-bold text-red-400 mb-10'>
                **Your session will remain active until you confirm completion.**
            </p>
            <button
                onClick={() => setAppState('landing')} // Go back to the initial screen
                className="w-full flex items-center justify-center p-4 bg-gold-500 text-gray-900 font-bold rounded-xl text-2xl hover:bg-white transition-colors shadow-lg transform active:scale-[0.98]"
            >
                Done
            </button>
        </div>
    </div>
);


// Main App Component
const App = () => {
  const [appState, setAppState] = useState('landing');
  const [userId, setUserId] = useState(null);
  const [currentStep, setCurrentStep] = useState(1);
  const [answers, setAnswers] = useState({});
  const [matchVibe, setMatchVibe] = useState(null);
  const [showSidebar, setShowSidebar] = useState(false);
  const [targetCategory, setTargetCategory] = useState(null); // State to track if survey is for a specific category
  const [featuredProduct, setFeaturedProduct] = useState(null); // State for the specific product in the mirror

  // Cart & Toast state hook
  const { toastMessage, ...cartState } = useGlobalState();
  
  const completeSurvey = (finalAnswers, category) => {
    setAppState('loading');
    
    // Simulate AI matching
    setTimeout(() => {
      const vibe = getCelebrityMatch(finalAnswers);
      const matchedProducts = MOCK_PRODUCTS.filter(p => 
          p.vibe === vibe && 
          (!category || p.category === category)
      );
      
      // Select a featured product based on the match and category
      const product = matchedProducts[0] || MOCK_PRODUCTS.find(p => p.vibe === vibe) || MOCK_PRODUCTS[0];
      
      setMatchVibe(vibe);
      setFeaturedProduct(product);
      setAppState('results');
    }, 1500);
  };

  const startNewSurvey = (category = null) => {
    setCurrentStep(1);
    setAnswers({});
    setMatchVibe(null);
    setTargetCategory(category); // Set the target category
    setAppState('survey');
  };

  const handleLogout = () => {
    setUserId(null);
    setCurrentStep(1);
    setAnswers({});
    setMatchVibe(null);
    setAppState('landing');
  };
  
  // Custom navigate function to handle optional data passing
  const navigateTo = (state, data = null) => {
    // If navigating to survey from a category link
    if (state === 'survey' && typeof data === 'string') {
        startNewSurvey(data);
    } 
    // If navigating to mirror with a product
    else if (state === 'mirror' && typeof data === 'object' && data !== null) {
        setFeaturedProduct(data);
        setAppState('mirror');
    }
    else {
        setAppState(state);
    }
    setShowSidebar(false);
  };

  // Function to determine the previous state for the 'Back' button simulation
  const getPreviousState = () => {
    switch (appState) {
        case 'login': return 'landing';
        case 'home': return 'login';
        case 'survey': return 'home';
        case 'results': return 'survey';
        case 'mirror': return 'results';
        case 'cart': return 'home'; 
        case 'checkout': return 'cart';
        default: return 'landing';
    }
  };

  const Sidebar = () => (
    <>
        {/* Overlay/Backdrop (Click outside to close) */}
        <div 
            onClick={() => setShowSidebar(false)}
            className={`fixed inset-0 bg-black/50 z-20 transition-opacity duration-300 ${showSidebar ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        />
        
        {/* Sidebar Menu - Updated structure/styling to match the image */}
        <div 
            className={`fixed top-0 left-0 h-full w-64 bg-white p-6 z-30 transform transition-transform duration-300 ease-in-out ${showSidebar ? 'translate-x-0' : '-translate-x-full'} shadow-2xl`}
        >
            {/* Header/Title */}
            {/* Fixed overlapping issue by using py-2 and text-lg for header */}
            <p className='text-lg font-bold text-gray-800 py-2 mb-4'>Your Style Journey</p> 
            
            {/* Navigation Links */}
            <nav className='space-y-4 text-xl pt-2'> 
                <SidebarLink icon={Home} label="Home" target="home" />
                <SidebarLink icon={GalleryThumbnails} label="Gallery" target="home" />
                <SidebarLink icon={Package} label="Products" target="home" /> 
                <SidebarLink icon={ShoppingCart} label={`Cart (${cartState.cartItems.length})`} target="cart" />
            </nav>

            <div className='absolute bottom-6 w-full pr-12'>
                {/* Back Link - Uses the simulated back state */}
                <SidebarLink 
                    icon={ArrowLeft} 
                    label="Back" 
                    target={getPreviousState()} 
                    className='!text-gray-500 !hover:text-gold-500 border-t pt-4 mt-4'
                />
            </div>
        </div>
    </>
  );
  
  // Custom Sidebar Link Component for cleaner look
  const SidebarLink = ({ icon: Icon, label, target, className = '' }) => (
    <button 
        onClick={() => navigateTo(target)}
        className={`flex items-center text-gray-700 hover:text-gold-500 transition-colors duration-200 w-full text-left py-2 ${className}`}
    >
        <Icon className='w-6 h-6 mr-4'/> {label}
    </button>
  );


  const renderContent = () => {
    // Inject all necessary state and functions
    const screensProps = { ...cartState, setAppState: navigateTo, answers, startNewSurvey, targetCategory, featuredProduct };

    if (appState === 'landing') {
      return <LandingScreen setAppState={navigateTo} />;
    }
    if (appState === 'login') {
      return <LoginScreen setAppState={navigateTo} setUserId={setUserId} />;
    }
    if (appState === 'loading') {
      return (
        <div className="flex flex-col items-center justify-center h-full text-white p-10 min-h-[calc(100vh-8rem)]">
          <RotateCw className="w-12 h-12 text-gold-500 animate-spin mb-4" />
          <p className="text-2xl font-semibold mb-2">Analyzing Your Style DNA...</p>
          <p className="text-xl text-white/70">Matching your vibe to global celebrity trends.</p>
        </div>
      );
    }
    if (appState === 'results') {
      return <ResultsComponent matchVibe={matchVibe} {...screensProps} />;
    }
    if (appState === 'mirror') {
        return <MirrorScreen matchVibe={matchVibe} {...screensProps} />; 
    }
    if (appState === 'survey') {
      return (
        <SurveyComponent
          answers={answers}
          setAnswers={setAnswers}
          currentStep={currentStep}
          setCurrentStep={setCurrentStep}
          completeSurvey={completeSurvey}
          targetCategory={targetCategory}
        />
      );
    }
    if (appState === 'home' || appState === 'gallery') {
        return <HomeScreen {...screensProps} />;
    }
    if (appState === 'cart') {
        // Pass 'answers' to CartScreen for the new confidence feature
        return <CartScreen {...screensProps} answers={answers} />;
    }
    if (appState === 'checkout') {
        return <TransactionScreen setAppState={navigateTo} />;
    }

    return null;
  };

  return (
    <div className="min-h-screen bg-gray-900 font-['Inter'] flex justify-center items-stretch p-0">
      <Sidebar />
      
      {/* Main content container */}
      <div className={`w-full max-w-7xl bg-gray-950/90 shadow-2xl overflow-auto h-screen`}>
        
        {/* Header */}
        <header className="bg-gray-900/90 py-4 md:py-6 shadow-xl border-b border-gold-500/30 sticky top-0 z-40"> 
          <div className="flex items-center justify-between px-6 md:px-10">
            <IconButton 
                icon={Menu} 
                onClick={() => setShowSidebar(true)} 
                className='text-white hover:text-gold-500 relative z-50' 
            />
            
            <div className="text-center flex-grow -ml-10">
              <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-widest">
                <span className="text-gold-500">EVO</span>LARIS
              </h1>
            </div>
            
            {userId && (
              <button 
                onClick={handleLogout}
                className='text-white/70 hover:text-red-400 transition-colors duration-200 text-sm md:text-base flex items-center'
              >
                <LogIn className='w-4 h-4 mr-2 rotate-180'/> Logout
              </button>
            )}
          </div>
        </header>

        {/* Main Content Area */}
        <main className="min-h-[calc(100vh-8rem)]">
          {renderContent()}
        </main>
      </div>
      
      {/* Toast Notification */}
      <Toast message={cartState.toastMessage} />
    </div>
  );
};

export default App;
