import { Product, BlogPost } from '@/types';
import { saveProduct, saveBlogPost, getProducts, getBlogPosts } from './storage';
import ashwagandhaImg from '@/assets/product-ashwagandha-new.jpg';
import turmericImg from '@/assets/product-turmeric-new.jpg';
import triphalaImg from '@/assets/product-triphala-new.jpg';
import brahmiImg from '@/assets/product-brahmi.jpg';
import neemImg from '@/assets/product-neem.jpg';
import chyawanprashImg from '@/assets/product-chyawanprash.jpg';

const sampleProducts: Omit<Product, 'id'>[] = [
  {
    sellerId: 'sample-seller-1',
    name: 'Organic Ashwagandha Root Powder',
    description: 'Premium quality Ashwagandha root powder for stress relief and vitality. 100% organic and laboratory tested.',
    ingredients: ['Ashwagandha Root', 'Withania Somnifera'],
    usage: 'Take 1-2 teaspoons daily with warm milk or water. Best taken before bedtime.',
    source: 'Himalayan Region',
    traditions: 'Used in Ayurveda for over 3000 years as a Rasayana (rejuvenator)',
    imageUrl: ashwagandhaImg,
    price: 599,
    condition: ['Stress', 'Anxiety', 'Fatigue', 'Insomnia'],
    symptoms: ['Stress', 'Anxiety', 'Fatigue', 'Insomnia'],
    verified: true,
    rating: 4.8,
    reviews: [],
    createdAt: new Date().toISOString(),
  },
  {
    sellerId: 'sample-seller-1',
    name: 'Turmeric Golden Milk Powder',
    description: 'Traditional turmeric blend with black pepper for enhanced absorption. Perfect for making golden milk.',
    ingredients: ['Organic Turmeric', 'Black Pepper', 'Ginger', 'Cinnamon'],
    usage: 'Mix 1 teaspoon with warm milk. Consume daily before bed for best results.',
    source: 'Kerala, India',
    traditions: 'Based on ancient Ayurvedic texts and traditional healing practices',
    imageUrl: turmericImg,
    price: 449,
    condition: ['Inflammation', 'Joint Pain', 'Immunity'],
    symptoms: ['Joint Pain', 'Inflammation', 'Weak Immunity'],
    verified: true,
    rating: 4.7,
    reviews: [],
    createdAt: new Date().toISOString(),
  },
  {
    sellerId: 'sample-seller-2',
    name: 'Triphala Powder - Digestive Blend',
    description: 'Classic three-fruit Ayurvedic formula for digestive health and detoxification. 100% natural and pure.',
    ingredients: ['Amalaki', 'Bibhitaki', 'Haritaki'],
    usage: 'Mix 1 teaspoon with warm water before bed. Start with smaller doses and gradually increase.',
    source: 'Traditional Ayurvedic Gardens, Tamil Nadu',
    traditions: 'Classical Ayurvedic formulation from Charaka Samhita',
    imageUrl: triphalaImg,
    price: 399,
    condition: ['Digestion Issues', 'Constipation', 'Detoxification'],
    symptoms: ['Digestion Issues', 'Constipation', 'Fatigue'],
    verified: true,
    rating: 4.6,
    reviews: [],
    createdAt: new Date().toISOString(),
  },
  {
    sellerId: 'sample-seller-2',
    name: 'Brahmi Essential Oil',
    description: 'Premium Brahmi oil for mental clarity and hair nourishment. Cold-pressed and pure.',
    ingredients: ['Brahmi', 'Bacopa Monnieri', 'Sesame Oil'],
    usage: 'Apply to scalp and massage gently. Leave for 30 minutes before washing. For mental clarity, inhale the aroma.',
    source: 'South Indian Wetlands',
    traditions: 'Medhya Rasayana (brain rejuvenator) from classical Ayurveda',
    imageUrl: brahmiImg,
    price: 799,
    condition: ['Memory', 'Focus', 'Hair Health', 'Stress'],
    symptoms: ['Hair Loss', 'Stress', 'Poor Memory'],
    verified: true,
    rating: 4.9,
    reviews: [],
    createdAt: new Date().toISOString(),
  },
  {
    sellerId: 'sample-seller-1',
    name: 'Neem Face Pack',
    description: 'Natural neem powder face pack for clear, glowing skin. Antibacterial and purifying properties.',
    ingredients: ['Neem Powder', 'Tulsi Extract', 'Multani Mitti'],
    usage: 'Mix with water or rose water to form a paste. Apply to face and leave for 15-20 minutes. Rinse with lukewarm water.',
    source: 'Organic Farms, Rajasthan',
    traditions: 'Traditional Ayurvedic skin care formulation',
    imageUrl: neemImg,
    price: 349,
    condition: ['Acne', 'Skin Problems', 'Oil Control'],
    symptoms: ['Acne', 'Skin Problems', 'Oily Skin'],
    verified: true,
    rating: 4.5,
    reviews: [],
    createdAt: new Date().toISOString(),
  },
  {
    sellerId: 'sample-seller-2',
    name: 'Premium Chyawanprash',
    description: 'Traditional immunity booster with 40+ herbs. Perfect for daily wellness and vitality.',
    ingredients: ['Amla', 'Ashwagandha', 'Giloy', 'Saffron', 'Honey', '40+ Herbs'],
    usage: 'Take 1-2 teaspoons daily with warm milk or water, preferably in the morning.',
    source: 'Ayurvedic Kitchens, Uttarakhand',
    traditions: 'Recipe from Charaka Samhita, over 2000 years old',
    imageUrl: chyawanprashImg,
    price: 899,
    condition: ['Immunity', 'Fatigue', 'Weakness', 'Respiratory Issues'],
    symptoms: ['Fatigue', 'Weakness', 'Frequent Colds'],
    verified: true,
    rating: 4.8,
    reviews: [],
    createdAt: new Date().toISOString(),
  },
  {
    sellerId: 'sample-seller-2',
    name: 'Giloy Satva',
    description: 'Pure Giloy stem extract powder. Powerful immunomodulator and fever reducer known as "Amrita" (divine nectar) in Ayurveda.',
    ingredients: ['Giloy Stem Extract', 'Tinospora Cordifolia'],
    usage: 'Mix half teaspoon with honey or warm water twice daily. Best on empty stomach.',
    source: 'Wild-harvested, Central India',
    traditions: 'Mentioned in all classical Ayurvedic texts for immunity',
    imageUrl: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800&h=600&fit=crop',
    price: 449,
    condition: ['Immunity', 'Fever', 'Chronic Infections', 'Liver Health'],
    symptoms: ['Fever', 'Weakness', 'Skin Problems'],
    verified: true,
    rating: 4.7,
    reviews: [],
    createdAt: new Date().toISOString(),
  },
  {
    sellerId: 'sample-seller-3',
    name: 'Moringa Leaf Powder',
    description: 'Nutrient-dense superfood from the "Miracle Tree". Rich in vitamins, minerals, and antioxidants for complete nutrition.',
    ingredients: ['Organic Moringa Leaves', 'Drumstick Tree Leaves'],
    usage: 'Mix 1 teaspoon in smoothies, juice, or warm water. Can be added to meals.',
    source: 'Organic Farms, Tamil Nadu',
    traditions: 'Used in Siddha and Ayurvedic medicine for centuries',
    imageUrl: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&h=600&fit=crop',
    price: 349,
    condition: ['Nutrition', 'Energy', 'Blood Sugar', 'Detoxification'],
    symptoms: ['Fatigue', 'Weakness', 'Poor Nutrition'],
    verified: false,
    rating: 4.5,
    reviews: [],
    createdAt: new Date().toISOString(),
  },
  {
    sellerId: 'sample-seller-1',
    name: 'Shilajit Resin',
    description: 'Pure Himalayan Shilajit resin harvested at 16,000 feet. Ancient mineral-rich substance for strength, stamina, and vitality.',
    ingredients: ['Pure Shilajit', 'Fulvic Acid', '85+ Minerals'],
    usage: 'Dissolve rice grain sized portion in warm water or milk. Take once daily morning.',
    source: 'Himalayan Mountains, 16,000 ft altitude',
    traditions: 'Considered the most powerful Rasayana in Ayurveda',
    imageUrl: 'https://images.unsplash.com/photo-1611070923149-5233b6d1d6c8?w=800&h=600&fit=crop',
    price: 1299,
    condition: ['Energy', 'Stamina', 'Anti-aging', 'Vitality', 'Testosterone'],
    symptoms: ['Fatigue', 'Weakness', 'Low Energy'],
    verified: true,
    rating: 4.9,
    reviews: [],
    createdAt: new Date().toISOString(),
  },
  {
    sellerId: 'sample-seller-2',
    name: 'Shatavari Root Powder',
    description: 'Premium Shatavari root powder for women\'s health. Supports hormonal balance, reproductive health, and lactation.',
    ingredients: ['Shatavari Root', 'Asparagus Racemosus'],
    usage: 'Mix 1 teaspoon with warm milk twice daily. Best with honey or ghee.',
    source: 'Organic Farms, Maharashtra',
    traditions: 'Primary herb for female reproductive system in Ayurveda',
    imageUrl: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800&h=600&fit=crop',
    price: 399,
    condition: ['Women\'s Health', 'Hormonal Balance', 'Lactation', 'Fertility'],
    symptoms: ['Hormonal Issues', 'Weakness', 'Stress'],
    verified: true,
    rating: 4.6,
    reviews: [],
    createdAt: new Date().toISOString(),
  },
  {
    sellerId: 'sample-seller-3',
    name: 'Gokshura Extract',
    description: 'Tribulus terrestris extract for strength, stamina, and urinary health. Excellent for athletes and active individuals.',
    ingredients: ['Gokshura', 'Tribulus Terrestris'],
    usage: 'Take 1-2 capsules twice daily with meals. Consult practitioner for athletic use.',
    source: 'Arid Regions, Rajasthan',
    traditions: 'Used in Ayurveda for vitality and reproductive health',
    imageUrl: 'https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=800&h=600&fit=crop',
    price: 549,
    condition: ['Stamina', 'Urinary Health', 'Kidney Health', 'Vitality'],
    symptoms: ['Weakness', 'Low Energy', 'Urinary Issues'],
    verified: false,
    rating: 4.4,
    reviews: [],
    createdAt: new Date().toISOString(),
  },
  {
    sellerId: 'sample-seller-1',
    name: 'Tulsi Drops',
    description: 'Concentrated Holy Basil extract drops for immunity, respiratory health, and stress relief. The "Queen of Herbs".',
    ingredients: ['Tulsi Extract', 'Holy Basil', 'Ocimum Sanctum'],
    usage: 'Add 5-10 drops to water, tea, or juice. Take 2-3 times daily.',
    source: 'Sacred Tulsi Gardens, Vrindavan',
    traditions: 'Revered in Ayurveda as the most sacred and medicinal plant',
    imageUrl: 'https://images.unsplash.com/photo-1587735243615-c03f25aaff15?w=800&h=600&fit=crop',
    price: 299,
    condition: ['Immunity', 'Respiratory Health', 'Stress', 'Cold & Flu'],
    symptoms: ['Stress', 'Cough', 'Cold', 'Weak Immunity'],
    verified: true,
    rating: 4.7,
    reviews: [],
    createdAt: new Date().toISOString(),
  },
  {
    sellerId: 'sample-seller-2',
    name: 'Amla Juice',
    description: 'Pure Indian Gooseberry juice. Richest natural source of Vitamin C, powerful antioxidant for hair, skin, and immunity.',
    ingredients: ['Fresh Amla', 'Indian Gooseberry', 'Preservative Free'],
    usage: 'Take 30ml diluted in water on empty stomach. Can mix with honey.',
    source: 'Organic Orchards, Uttar Pradesh',
    traditions: 'Most important rejuvenating fruit in Ayurveda',
    imageUrl: 'https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=800&h=600&fit=crop',
    price: 349,
    condition: ['Immunity', 'Hair Health', 'Skin Health', 'Digestion', 'Anti-aging'],
    symptoms: ['Hair Loss', 'Skin Problems', 'Weak Immunity'],
    verified: true,
    rating: 4.8,
    reviews: [],
    createdAt: new Date().toISOString(),
  },
  {
    sellerId: 'sample-seller-3',
    name: 'Guggul Extract',
    description: 'Pure Guggul resin extract for cholesterol management, weight loss, and joint health. Powerful detoxifier.',
    ingredients: ['Guggul Resin', 'Commiphora Mukul'],
    usage: 'Take 1 capsule twice daily with warm water after meals.',
    source: 'Arid Regions, Gujarat',
    traditions: 'Used since Vedic times for purification and rejuvenation',
    imageUrl: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800&h=600&fit=crop',
    price: 599,
    condition: ['Cholesterol', 'Weight Management', 'Joint Pain', 'Detoxification'],
    symptoms: ['Joint Pain', 'Weight Issues', 'High Cholesterol'],
    verified: false,
    rating: 4.3,
    reviews: [],
    createdAt: new Date().toISOString(),
  },
  {
    sellerId: 'sample-seller-1',
    name: 'Arjuna Bark Powder',
    description: 'Pure Terminalia Arjuna bark powder for heart health and cardiovascular support. The cardiac tonic of Ayurveda.',
    ingredients: ['Arjuna Bark', 'Terminalia Arjuna'],
    usage: 'Mix 1 teaspoon with warm water twice daily. Best before meals.',
    source: 'Riverbanks, Madhya Pradesh',
    traditions: 'Primary herb for heart health in Ayurvedic cardiology',
    imageUrl: 'https://images.unsplash.com/photo-1505944357154-28f7d0c06ab3?w=800&h=600&fit=crop',
    price: 449,
    condition: ['Heart Health', 'Blood Pressure', 'Cholesterol', 'Circulation'],
    symptoms: ['Chest Discomfort', 'High Blood Pressure', 'Poor Circulation'],
    verified: true,
    rating: 4.7,
    reviews: [],
    createdAt: new Date().toISOString(),
  },
];

const sampleBlogPosts: Omit<BlogPost, 'id'>[] = [
  {
    title: 'Understanding the Three Doshas: Vata, Pitta, and Kapha',
    content: `Ayurveda, the ancient Indian system of medicine, is built on the concept of three fundamental energies or doshas: Vata, Pitta, and Kapha. These doshas govern all physical and mental processes and provide every living being with an individual blueprint for health and fulfillment.

Vata Dosha represents the elements of space and air. It is the energy of movement and governs all biological movement, including breathing, heartbeat, and muscle contractions. When Vata is balanced, it promotes creativity and flexibility. When out of balance, it can cause anxiety, dry skin, and digestive issues.

Pitta Dosha embodies the elements of fire and water. It controls digestion, metabolism, and energy production. Balanced Pitta leads to good digestion, intelligence, and courage. Imbalanced Pitta can manifest as anger, inflammation, and skin rashes.

Kapha Dosha represents earth and water elements. It provides structure, lubrication, and stability. Balanced Kapha creates strength, stamina, and immunity. When excessive, it can lead to weight gain, congestion, and lethargy.

Understanding your dominant dosha can help you make better choices about diet, lifestyle, and daily routines to maintain optimal health and prevent disease.`,
    imageUrl: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1200&h=600&fit=crop',
    author: 'Dr. Priya Sharma',
    published: true,
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    title: 'The Healing Power of Turmeric in Ayurvedic Medicine',
    content: `Turmeric, known as "Haridra" in Sanskrit, has been a cornerstone of Ayurvedic medicine for thousands of years. This golden spice is not just a culinary delight but a powerful medicinal herb with remarkable healing properties.

The active compound in turmeric, curcumin, has been extensively studied for its anti-inflammatory and antioxidant properties. In Ayurveda, turmeric is considered a natural antibiotic and is used to treat a wide range of conditions from digestive issues to skin problems.

According to Ayurvedic principles, turmeric balances all three doshas but is particularly beneficial for Kapha conditions. It purifies the blood, improves digestion, and supports liver function. Traditional practitioners recommend taking turmeric with black pepper and healthy fats to enhance its absorption.

Daily consumption of turmeric can help reduce inflammation, boost immunity, improve skin health, and support overall well-being. Whether taken as a supplement, mixed in warm milk (golden milk), or used in cooking, turmeric remains one of Ayurveda's most treasured remedies.`,
    imageUrl: 'https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=1200&h=600&fit=crop',
    author: 'Dr. Rajesh Kumar',
    published: true,
    createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    title: 'Ayurvedic Daily Routine: Dinacharya for Optimal Health',
    content: `Dinacharya, or daily routine, is a cornerstone of Ayurvedic practice. Following a consistent daily routine helps balance the doshas, maintain health, and prevent disease. Here's a comprehensive guide to an Ayurvedic daily routine.

Wake up early, ideally before sunrise (around 5-6 AM). This is when the Vata time of day begins, making it easier to wake up feeling refreshed. Start your day by cleansing your senses: scrape your tongue, rinse your mouth, and splash your face with cool water.

Practice oil pulling by swishing sesame or coconut oil in your mouth for 5-10 minutes to remove toxins and strengthen teeth and gums. Follow this with self-massage using warm oil (Abhyanga) to nourish the skin and calm the nervous system.

Morning exercise should be moderate and appropriate for your dosha. Practice yoga, walking, or other gentle activities to energize the body without overexertion. Follow exercise with meditation and breathing exercises (Pranayama) to center the mind.

Eat your main meal at midday when your digestive fire (Agni) is strongest. Dinner should be lighter and eaten at least 2-3 hours before bed. Wind down your day with calming activities, avoid screens before bed, and aim to sleep by 10 PM.

Following these principles consistently can transform your health and well-being over time.`,
    imageUrl: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=1200&h=600&fit=crop',
    author: 'Dr. Anita Desai',
    published: true,
    createdAt: new Date(Date.now() - 21 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    title: 'Meditation and Mindfulness: Ancient Practices for Modern Life',
    content: `In today's fast-paced world, the ancient practice of meditation offers a sanctuary for the mind and spirit. Ayurveda has always emphasized the connection between mental and physical health, recognizing that true wellness comes from balancing both.

Meditation, or Dhyana, is one of the eight limbs of yoga and a fundamental practice in Ayurvedic healing. It helps calm the Vata dosha, which governs the nervous system and mental activities. Regular meditation practice can reduce stress, improve focus, and enhance emotional well-being.

Start with just 5-10 minutes daily. Find a quiet space, sit comfortably with your spine straight, and focus on your breath. Allow thoughts to come and go without judgment. Over time, you'll notice improved clarity, better sleep, and greater resilience to stress.

Combine meditation with pranayama (breathing exercises) for enhanced benefits. Alternate nostril breathing (Nadi Shodhana) is particularly effective for balancing the doshas and calming the mind. Practice in the early morning or before bed for best results.`,
    imageUrl: '/src/assets/blog-meditation.jpg',
    author: 'Dr. Meera Patel',
    published: true,
    createdAt: new Date(Date.now() - 28 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    title: 'Ayurvedic Massage: The Art of Abhyanga',
    content: `Abhyanga, the traditional Ayurvedic oil massage, is more than just a luxury spa treatment. It's a powerful therapeutic practice that nourishes the body, calms the mind, and balances the doshas. Regular self-massage can transform your health and well-being.

The practice involves massaging warm oil into the entire body before bathing. Different oils are recommended based on your dosha: sesame oil for Vata, coconut oil for Pitta, and mustard or sunflower oil for Kapha. The oil penetrates deep into tissues, nourishing from within.

Benefits include improved circulation, lymphatic drainage, better sleep quality, glowing skin, and reduced stress. The massage also helps eliminate toxins (ama) from the body and strengthens the immune system. Practitioners recommend doing Abhyanga daily or at least 3-4 times per week.

To practice, warm the oil slightly and massage in long strokes on limbs and circular motions on joints. Spend 10-15 minutes ensuring the oil is absorbed. Leave it on for at least 20 minutes before bathing with warm water. This ancient practice brings profound healing to modern life.`,
    imageUrl: '/src/assets/blog-massage.jpg',
    author: 'Dr. Vikram Singh',
    published: true,
    createdAt: new Date(Date.now() - 35 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    title: 'Herbal Teas for Every Season: Ayurvedic Wisdom',
    content: `Ayurvedic herbal teas are more than beverages—they're liquid medicine tailored to balance your doshas and support seasonal health. Each herb carries specific properties that align with nature's rhythms and your body's needs.

In spring (Kapha season), lighter teas with ginger, turmeric, and black pepper help combat excess mucus and sluggishness. Summer (Pitta season) calls for cooling herbs like mint, coriander, and fennel to prevent inflammation and overheating. Fall and winter (Vata season) benefit from warming, grounding teas with cinnamon, cardamom, and ashwagandha.

Tulsi (holy basil) tea is considered the queen of herbs in Ayurveda, promoting immunity, reducing stress, and supporting respiratory health. Brahmi tea enhances mental clarity and memory. Triphala tea before bed aids digestion and gentle detoxification.

Prepare your herbal teas mindfully. Boil water, add herbs, let them steep for 5-10 minutes, strain, and sip slowly. Add honey or jaggery after the tea has cooled slightly to preserve their beneficial properties. Make herbal tea a daily ritual for optimal health.`,
    imageUrl: '/src/assets/blog-herbal-tea.jpg',
    author: 'Dr. Kavita Reddy',
    published: true,
    createdAt: new Date(Date.now() - 42 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    title: 'Natural Skincare: Ayurvedic Beauty Secrets',
    content: `Ayurvedic skincare is rooted in the principle that true beauty radiates from within. By balancing your doshas and using natural ingredients, you can achieve healthy, glowing skin without harsh chemicals.

For Vata skin (dry, delicate), use nourishing oils like almond or sesame, and masks with avocado, honey, and oatmeal. Pitta skin (sensitive, prone to inflammation) benefits from cooling ingredients like cucumber, aloe vera, rose water, and sandalwood. Kapha skin (oily, thick) responds well to clarifying herbs like neem, turmeric, and fuller's earth (multani mitti).

The famous Ayurvedic face mask Ubtan combines chickpea flour, turmeric, sandalwood powder, and rose water. This time-tested recipe brightens skin, reduces blemishes, and promotes even tone. Apply weekly for best results.

Don't forget internal beauty practices: drink plenty of water, eat fresh fruits and vegetables, get adequate sleep, and manage stress through meditation. External treatments work best when supported by healthy lifestyle choices. Remember, Ayurvedic beauty is holistic—it encompasses body, mind, and spirit.`,
    imageUrl: '/src/assets/blog-skincare.jpg',
    author: 'Dr. Sunita Iyer',
    published: true,
    createdAt: new Date(Date.now() - 49 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    title: 'Seasonal Eating: Align Your Diet with Nature',
    content: `Ayurveda teaches us to eat in harmony with the seasons, as each season brings different qualities that affect our doshas. Seasonal eating ensures optimal digestion, immunity, and overall health by aligning our diet with nature's rhythms.

Spring brings warmth and moisture (Kapha season), so favor light, dry, and warming foods. Include bitter greens, sprouts, berries, and light grains like quinoa and millet. Reduce dairy, sweet, and heavy foods that can increase congestion.

Summer's heat (Pitta season) calls for cooling, hydrating foods like cucumbers, melons, coconut, cilantro, and mint. Avoid spicy, fried, and sour foods that can aggravate Pitta. Eat fresh salads and drink cooling herbal teas.

Fall and winter (Vata season) require warm, moist, grounding foods. Cook with healthy fats, root vegetables, warming spices, and whole grains. Favor soups, stews, and cooked meals over raw foods. This prevents Vata imbalances like anxiety, dry skin, and poor digestion.

By eating seasonally and locally, you naturally consume what your body needs for each time of year. This ancient wisdom remains profoundly relevant for modern health.`,
    imageUrl: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=1200&h=600&fit=crop',
    author: 'Dr. Arjun Malhotra',
    published: true,
    createdAt: new Date(Date.now() - 56 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export const seedInitialData = () => {
  // Only seed if data doesn't exist
  const existingProducts = getProducts();
  const existingBlogPosts = getBlogPosts(false);

  if (existingProducts.length === 0) {
    console.log('Seeding sample products...');
    sampleProducts.forEach((product, index) => {
      const fullProduct: Product = {
        ...product,
        id: `product-seed-${index + 1}`,
      };
      saveProduct(fullProduct);
    });
  }

  if (existingBlogPosts.length === 0) {
    console.log('Seeding sample blog posts...');
    sampleBlogPosts.forEach((post, index) => {
      const fullPost: BlogPost = {
        ...post,
        id: `blog-seed-${index + 1}`,
      };
      saveBlogPost(fullPost);
    });
  }
};
