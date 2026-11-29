import 'dotenv/config';
import mongoose from 'mongoose';
import User from '../models/User.js';
import Recipe from '../models/Recipe.js';

const sampleRecipes = [
  {
    title: 'Creamy Tomato Pasta',
    description: 'Pasta coated in a smooth tomato and cream sauce with garlic and fresh basil.',
    category: 'Dinner',
    imageUrl: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=1200&q=85',
    ingredients: ['200 g pasta', '2 tbsp olive oil', '3 garlic cloves, finely chopped', '1 cup tomato puree', '1/2 cup cooking cream', '1/2 tsp salt, or to taste', '1/4 tsp black pepper', '6 fresh basil leaves', '2 tbsp reserved pasta water, as needed'],
    steps: ['Bring a pot of water to a boil, salt it, and cook the pasta according to the packet instructions until al dente. Reserve 2 tbsp of pasta water, then drain.', 'Heat olive oil in a pan over medium-low heat. Add the chopped garlic and cook for about 30 seconds without browning it.', 'Add tomato puree, salt and black pepper. Simmer gently for 5–6 minutes, stirring occasionally.', 'Lower the heat and stir in the cooking cream until the sauce is evenly coloured.', 'Add the drained pasta and toss to coat. Add a little reserved pasta water if the sauce is too thick.', 'Tear in the basil leaves, taste and adjust seasoning. Serve warm.']
  },
  {
    title: 'Fluffy Banana Pancakes',
    description: 'Soft breakfast pancakes naturally sweetened with ripe banana and served with fruit or syrup.',
    category: 'Breakfast',
    imageUrl: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=1200&q=85',
    ingredients: ['1 ripe medium banana', '1 cup all-purpose flour', '3/4 cup milk', '1 tsp baking powder', '1 large egg', '1 tbsp melted butter, plus a little for the pan', '1 tsp sugar (optional)', 'A pinch of salt', 'Maple syrup or sliced fruit, to serve'],
    steps: ['Mash the banana until mostly smooth in a mixing bowl.', 'Whisk in the milk, egg and melted butter.', 'In a second bowl, mix flour, baking powder, optional sugar and salt.', 'Add the dry ingredients to the banana mixture and fold just until combined. A few small lumps are fine; do not overmix.', 'Warm a non-stick pan over medium-low heat and lightly grease it with butter.', 'Pour about 1/4 cup batter per pancake. Cook until bubbles appear and the edges look set, then flip and cook the second side until golden and cooked through.', 'Serve warm with maple syrup or sliced fruit.']
  },
  {
    title: 'Fresh Garden Salad',
    description: 'A crisp salad of cucumber, tomato, carrot and lettuce with a quick lemon dressing.',
    category: 'Lunch',
    imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=85',
    ingredients: ['1 medium cucumber', '2 medium tomatoes', '1 medium carrot', '2 cups lettuce leaves', '1 tbsp olive oil', '1 tbsp fresh lemon juice', '1/4 tsp salt, or to taste', 'A pinch of black pepper'],
    steps: ['Wash and dry the cucumber, tomatoes, carrot and lettuce.', 'Slice the cucumber and tomatoes, grate the carrot, and tear the lettuce into bite-sized pieces.', 'Whisk olive oil, lemon juice, salt and black pepper in a small bowl.', 'Place the vegetables in a large bowl and toss gently with the dressing just before serving.']
  },
  {
    title: 'Paneer Tikka Rice Bowl',
    description: 'Yoghurt-marinated paneer and vegetables cooked until golden and served over rice.',
    category: 'Vegetarian',
    imageUrl: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=1200&q=85',
    ingredients: ['200 g paneer, cut into cubes', '1/2 cup plain yoghurt', '1 tbsp tikka masala', '1 tsp lemon juice', '1 medium bell pepper, cut into pieces', '1 small onion, cut into wedges', '1 tbsp oil', '1/2 tsp salt, or to taste', '2 cups cooked rice'],
    steps: ['Mix yoghurt, tikka masala, lemon juice and salt in a bowl.', 'Add paneer, bell pepper and onion. Toss gently to coat and leave to marinate for 15 minutes.', 'Heat oil in a non-stick pan over medium heat.', 'Add the marinated paneer and vegetables in a single layer. Cook, turning gently, until the vegetables soften and the paneer is lightly golden on the edges.', 'Divide the cooked rice between bowls and top with the paneer and vegetables. Serve hot.']
  },
  {
    title: 'Chocolate Mug Cake',
    description: 'A quick single-serving chocolate cake mixed and cooked in a microwave-safe mug.',
    category: 'Dessert',
    imageUrl: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1200&q=85',
    ingredients: ['4 tbsp all-purpose flour', '2 tbsp unsweetened cocoa powder', '2 tbsp sugar', '1/4 tsp baking powder', '3 tbsp milk', '1 tbsp neutral vegetable oil', '1 tbsp chocolate chips (optional)'],
    steps: ['Use a large microwave-safe mug. Add flour, cocoa powder, sugar and baking powder, then mix well.', 'Add milk and oil. Stir until no dry pockets remain, scraping the bottom and sides of the mug.', 'Fold in the chocolate chips, if using.', 'Microwave on high for about 60–90 seconds, checking at 60 seconds. Microwave power varies, so stop when the cake has risen and the centre is just set.', 'Allow the mug to cool for 1–2 minutes before eating. The mug may be hot.']
  },
  {
    title: 'Mango Yoghurt Smoothie',
    description: 'A chilled, creamy mango smoothie made with ripe mango, yoghurt and milk.',
    category: 'Drinks',
    imageUrl: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?auto=format&fit=crop&w=1200&q=85',
    ingredients: ['1 large ripe mango, peeled and diced (about 1 cup)', '1/2 cup plain yoghurt', '1/2 cup chilled milk', '1 tsp honey, optional', '4–5 ice cubes'],
    steps: ['Peel and dice the mango, discarding the stone.', 'Add mango, yoghurt, chilled milk and optional honey to a blender.', 'Add the ice cubes and blend until smooth.', 'Taste and adjust sweetness if needed. Pour into a glass and serve immediately.']
  },
  {
    title: 'Vegetable Fried Rice',
    description: 'A quick one-pan meal made with chilled rice, mixed vegetables and a light soy seasoning.',
    category: 'Lunch',
    imageUrl: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=1200&q=85',
    ingredients: ['2 cups cooked rice, chilled', '1/2 cup finely diced carrot', '1/2 cup peas', '2 spring onions, sliced', '1 tbsp neutral cooking oil', '1 tbsp soy sauce', '1/4 tsp black pepper'],
    steps: ['Use rice that has been cooked, cooled promptly and refrigerated; separate any clumps before cooking.', 'Heat the oil in a large pan or wok over medium-high heat.', 'Add carrot and peas. Stir-fry for 3–4 minutes until tender but still slightly crisp.', 'Add the chilled rice and toss until hot throughout, breaking up remaining clumps.', 'Stir in soy sauce and black pepper.', 'Turn off the heat, add sliced spring onions and serve immediately.']
  },
  {
    title: 'Classic Veggie Sandwich',
    description: 'A fresh sandwich layered with crunchy vegetables and a creamy spread.',
    category: 'Snacks',
    imageUrl: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=1200&q=85',
    ingredients: ['4 slices sandwich bread', '1 medium tomato, thinly sliced', '1/2 cucumber, thinly sliced', '1/4 small onion, thinly sliced', '2 lettuce leaves, washed and dried', '2 tbsp mayonnaise or hummus', 'A pinch of salt', 'A pinch of black pepper'],
    steps: ['Wash and dry the vegetables. Slice the tomato, cucumber and onion thinly.', 'Spread mayonnaise or hummus evenly over one side of each bread slice.', 'Layer lettuce, tomato, cucumber and onion on two slices of bread.', 'Season lightly with salt and black pepper.', 'Top with the remaining bread slices, cut in half and serve.']
  }
];

try {
  if (!process.env.MONGO_URI) throw new Error('MONGO_URI is missing from backend/.env');
  await mongoose.connect(process.env.MONGO_URI);
  const adminEmail = (process.env.ADMIN_EMAIL || 'admin@recipehub.local').toLowerCase();
  const admin = await User.findOne({ email: adminEmail });
  if (!admin) throw new Error('Admin account not found. Run npm run seed:admin first.');

  let created = 0;
  let updated = 0;
  for (const item of sampleRecipes) {
    const result = await Recipe.updateOne(
      { title: item.title, author: admin._id },
      { $set: { ...item, isApproved: true }, $setOnInsert: { author: admin._id } },
      { upsert: true, runValidators: true }
    );
    if (result.upsertedCount) created += 1;
    else if (result.modifiedCount) updated += 1;
  }
  console.log(`Recipe seeding complete: ${created} created, ${updated} updated, ${sampleRecipes.length - created - updated} already current.`);
} catch (error) {
  console.error('Recipe seeding failed:', error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect().catch(() => {});
}
