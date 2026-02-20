// Simulate network delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const analyzeImage = async (imageFile) => {
    await delay(1500); // Simulate processing time

    // In a real app, we'd send the image to a backend/API
    // return randomized mock data based on "visual analysis"
    const mockCategories = ['Clothing', 'Home Decor', 'Art', 'Accessories'];
    const randomCategory = mockCategories[Math.floor(Math.random() * mockCategories.length)];

    return {
        category: randomCategory,
        tags: ['Handmade', 'Eco-friendly', 'Traditional', 'Artisan'],
        confidence: 0.95
    };
};

export const generateCaption = async (category, tags) => {
    await delay(1000);
    const captions = {
        'Clothing': "Beautiful handwoven saree made with 100% organic cotton. Perfect for festivals and daily wear. Crafted by skilled artisans.",
        'Home Decor': "Elegant handcrafted item to brighten up your living space. Made with sustainable materials and traditional techniques.",
        'Art': "One-of-a-kind traditional painting that tells a story of rural life. A perfect masterpiece for art collectors.",
        'Accessories': "Stylish and durable accessory made from natural fibers. Adds a touch of tradition to your modern look.",
        'Food': "Pure, organic, and homemade with love. Sourced directly from the farm to your table."
    };

    return captions[category] || "A unique handmade product from rural India.";
};

export const suggestPrice = async (category) => {
    await delay(800);
    const basePrices = {
        'Clothing': 1200,
        'Home Decor': 800,
        'Art': 2500,
        'Accessories': 400,
        'Food': 300
    };

    const base = basePrices[category] || 500;
    const min = Math.floor(base * 0.9);
    const max = Math.floor(base * 1.3);
    const suggested = Math.floor((min + max) / 2);

    return { min, max, suggested };
};

export const predictDemand = async (category) => {
    await delay(1200);
    const demand = Math.floor(Math.random() * 100);
    let level = 'Medium';
    let bg = 'bg-yellow-50';
    let color = 'text-yellow-800';
    let message = 'Moderate demand expected for this category.';
    
    if (demand > 75) {
        level = 'High';
        bg = 'bg-green-50';
        color = 'text-green-800';
        message = 'High demand expected! Great time to list this product.';
    } else if (demand < 30) {
        level = 'Low';
        bg = 'bg-red-50';
        color = 'text-red-800';
        message = 'Lower demand currently. Consider seasonal timing or marketing.';
    }

    return {
        score: demand,
        level: level,
        trend: demand > 50 ? 'Rising' : 'Stable',
        bg: bg,
        color: color,
        message: message
    };
};

export const chatWithAI = async (message, type = 'text') => {
    await delay(1500);

    const lowerMsg = message.toLowerCase();

    // 1. Image Analysis Context
    if (type === 'image') {
        if (lowerMsg.includes('design') || lowerMsg.includes('analyze')) {
            return "This design features intricate geometric patterns typical of Madhubani art. \n\n**Suggestions:**\n1. Market this as 'Heritage Decor'.\n2. Works well on tote bags or wall hangings.\n3. Suggested Price Range: ₹1500 - ₹2200.";
        }
        return "That looks like a high-quality product! Ensure you take photos in natural light to highlight the textures.";
    }

    // 2. Mock Responses based on keywords
    if (lowerMsg.includes('price') || lowerMsg.includes('pricing')) {
        return "To price your product effectively, verify your material costs and labor time. \n\nFor handmade items, a common formula is: \n(Materials + Labor) x 2 = Wholesale Price\nWholesale Price x 2 = Retail Price.";
    }

    if (lowerMsg.includes('trend') || lowerMsg.includes('summer')) {
        return "Current trends for this season include:\n• Pastel colors (Mint Green, Soft Pink)\n• Sustainable/Eco-friendly packaging\n• Minimalist jewelry designs\n\nWould you like to see some example images?";
    }

    if (lowerMsg.includes('marketing') || lowerMsg.includes('sell')) {
        return "Here are 3 tips to boost sales:\n1. Share behind-the-scenes videos of you making the product.\n2. Use local hashtags like #HandmadeInIndia on Instagram.\n3. Run a limited-time 'Bundle Offer' (e.g., Buy 2 Get 10% Off).";
    }

    if (lowerMsg.includes('hello') || lowerMsg.includes('hi')) {
        return "Hello! I'm ready to help you grow your business. What's on your mind today?";
    }

    return "That's an interesting question! Based on market data, focusing on quality and storytelling usually attracts more customers. Can you tell me more about your specific product?";
};
