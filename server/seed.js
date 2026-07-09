const mongoose = require('mongoose');
const User = require('./models/User');
const Category = require('./models/Category');
const Product = require('./models/Product');
const Store = require('./models/Store');
const StoreReview = require('./models/StoreReview');
const Promo = require('./models/Promo');

const toSlug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const connectDB = async () => {
  await mongoose.connect('mongodb://localhost:27017/ecomapp');
  console.log('MongoDB connected for seeding');
};

const seed = async () => {
  await connectDB();

  await User.deleteMany();
  await Category.deleteMany();
  await Product.deleteMany();
  await Store.deleteMany();
  await StoreReview.deleteMany();
  await Promo.deleteMany();

  await Category.collection.dropIndexes().catch(() => {});
  await Product.collection.dropIndexes().catch(() => {});
  await StoreReview.collection.dropIndexes().catch(() => {});

  const admin = await User.create({ name: 'Admin', email: 'admin@shop.com', password: 'admin123', role: 'admin' });
  const buyer1 = await User.create({ name: 'John Doe', email: 'john@test.com', password: '123456' });
  const buyer2 = await User.create({ name: 'Jane Smith', email: 'jane@test.com', password: '123456' });
  const buyer3 = await User.create({ name: 'Bob Wilson', email: 'bob@test.com', password: '123456' });
  const seller1 = await User.create({ name: 'Tech Store Owner', email: 'seller@shop.com', password: 'seller123', role: 'seller' });
  const seller2 = await User.create({ name: 'Fashion Store Owner', email: 'seller2@shop.com', password: 'seller123', role: 'seller' });

  const store1 = await Store.create({
    name: 'TechHub Official',
    slug: 'techhub-official',
    owner: seller1._id,
    description: 'Premium electronics, gadgets & accessories. Authentic products with warranty.',
    logo: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=200',
    banner: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200',
    rating: 0,
    numReviews: 0,
  });

  const store2 = await Store.create({
    name: 'StyleVerse Fashion',
    slug: 'styleverse-fashion',
    owner: seller2._id,
    description: 'Trendy fashion, clothing & accessories for men and women.',
    logo: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=200',
    banner: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1200',
    rating: 0,
    numReviews: 0,
  });

  const catData = [
    { name: 'Electronics', image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800', description: 'Latest gadgets & devices' },
    { name: 'Fashion', image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=800', description: 'Trendy clothing & accessories' },
    { name: 'Home & Living', image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800', description: 'Beautiful home decor & furniture' },
    { name: 'Sports', image: 'https://images.unsplash.com/photo-1461896836934-bd45ba8fcf9b?w=800', description: 'Sports gear & equipment' },
    { name: 'Beauty', image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800', description: 'Premium beauty & skincare' },
    { name: 'Books', image: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=800', description: 'Books & media' },
    { name: 'Automotive', image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=800', description: 'Car parts & accessories' },
    { name: 'Toys', image: 'https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=800', description: 'Toys & games for all ages' },
  ];
  const categories = await Category.insertMany(catData.map(c => ({ ...c, slug: toSlug(c.name) })));

  // Store 1 products (TechHub - zero initial ratings)
  const techProducts = [
    { name: 'Wireless Noise-Cancelling Headphones Pro', price: 349.99, comparePrice: 449.99, images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800'], description: 'Premium wireless headphones with active noise cancellation, 30hr battery life.', category: categories[0]._id, countInStock: 25, features: ['Active Noise Cancellation', '30hr Battery', 'Hi-Res Audio'], isFeatured: true, isNew: true, store: store1._id, rating: 0, numReviews: 0 },
    { name: 'Smart Watch Ultra', price: 599.99, comparePrice: 699.99, images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800'], description: 'Advanced smartwatch with health monitoring, GPS, and 5-day battery.', category: categories[0]._id, countInStock: 15, features: ['Health Monitor', 'GPS', 'Water Resistant'], isFeatured: true, isNew: true, store: store1._id, rating: 0, numReviews: 0 },
    { name: '4K Ultra HD Camera', price: 1299.99, images: ['https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800'], description: 'Professional mirrorless camera with 4K video, 24MP sensor.', category: categories[0]._id, countInStock: 10, isFeatured: true, store: store1._id, rating: 0, numReviews: 0 },
    { name: 'Pro Basketball', price: 39.99, images: ['https://images.unsplash.com/photo-1519861531473-9200262188bf?w=800'], description: 'Official size and weight basketball for indoor/outdoor play.', category: categories[3]._id, countInStock: 60, isFeatured: true, store: store1._id, rating: 0, numReviews: 0 },
    { name: 'Running Shoes Elite', price: 159.99, comparePrice: 199.99, images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800'], description: 'Lightweight running shoes with responsive cushioning.', category: categories[3]._id, countInStock: 35, sizes: ['7', '8', '9', '10', '11', '12'], colors: ['Red', 'Blue', 'Black'], isFeatured: true, isNew: true, store: store1._id, rating: 0, numReviews: 0 },
    { name: 'Car Dash Camera', price: 149.99, comparePrice: 189.99, images: ['https://images.unsplash.com/photo-1585829365295-ab7cd400c167?w=800'], description: '4K dash cam with night vision and parking mode.', category: categories[6]._id, countInStock: 22, isFeatured: true, store: store1._id, rating: 0, numReviews: 0 },
    { name: 'Car Phone Mount', price: 24.99, images: ['https://images.unsplash.com/photo-1588013273468-315fd88ea34c?w=800'], description: 'Universal magnetic phone mount for car dashboard.', category: categories[6]._id, countInStock: 90, isNew: true, store: store1._id, rating: 0, numReviews: 0 },
    { name: 'Building Blocks Castle', price: 89.99, images: ['https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=800'], description: '1500-piece building block castle set for ages 6+.', category: categories[7]._id, countInStock: 40, isFeatured: true, store: store1._id, rating: 0, numReviews: 0 },
  ];

  // Store 2 products (StyleVerse - zero initial ratings)
  const fashionProducts = [
    { name: 'Premium Leather Jacket', price: 299.99, comparePrice: 399.99, images: ['https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800'], description: 'Genuine leather jacket with modern slim fit design.', category: categories[1]._id, countInStock: 30, sizes: ['S', 'M', 'L', 'XL'], colors: ['Black', 'Brown'], isFeatured: true, isNew: true, store: store2._id, rating: 0, numReviews: 0 },
    { name: 'Designer Handbag', price: 189.99, comparePrice: 249.99, images: ['https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800'], description: 'Elegant handbag crafted from premium materials.', category: categories[1]._id, countInStock: 20, colors: ['Beige', 'Black', 'White'], isFeatured: true, store: store2._id, rating: 0, numReviews: 0 },
    { name: 'Slim Fit Cotton Shirt', price: 49.99, images: ['https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800'], description: 'Comfortable 100% cotton shirt, perfect for any occasion.', category: categories[1]._id, countInStock: 50, sizes: ['S', 'M', 'L', 'XL', 'XXL'], colors: ['White', 'Blue', 'Black'], isNew: true, store: store2._id, rating: 0, numReviews: 0 },
    { name: 'Modern Sofa Set', price: 1499.99, comparePrice: 1899.99, images: ['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800'], description: 'Luxurious 3-seater sofa with premium fabric upholstery.', category: categories[2]._id, countInStock: 5, colors: ['Gray', 'Beige', 'Navy'], isFeatured: true, store: store2._id, rating: 0, numReviews: 0 },
    { name: 'Minimalist Desk Lamp', price: 79.99, images: ['https://images.unsplash.com/photo-1507473885765-e6ed057ab6fe?w=800'], description: 'LED desk lamp with adjustable brightness and wireless charging.', category: categories[2]._id, countInStock: 40, isNew: true, store: store2._id, rating: 0, numReviews: 0 },
    { name: 'Ceramic Dinner Set', price: 129.99, comparePrice: 159.99, images: ['https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800'], description: '12-piece ceramic dinner set, dishwasher safe.', category: categories[2]._id, countInStock: 25, isNew: true, store: store2._id, rating: 0, numReviews: 0 },
    { name: 'Vitamin C Serum', price: 44.99, comparePrice: 54.99, images: ['https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800'], description: 'Brightening vitamin C serum with hyaluronic acid.', category: categories[4]._id, countInStock: 80, isFeatured: true, store: store2._id, rating: 0, numReviews: 0 },
    { name: 'Perfume Collection', price: 129.99, images: ['https://images.unsplash.com/photo-1541643600914-78b084683601?w=800'], description: 'Long-lasting luxury fragrance with floral notes.', category: categories[4]._id, countInStock: 30, isNew: true, store: store2._id, rating: 0, numReviews: 0 },
    { name: 'Skincare Starter Kit', price: 89.99, images: ['https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800'], description: 'Complete skincare routine with cleanser, toner, and moisturizer.', category: categories[4]._id, countInStock: 50, isNew: true, store: store2._id, rating: 0, numReviews: 0 },
    { name: 'Bestseller Novel Collection', price: 49.99, images: ['https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800'], description: 'Set of 5 bestselling novels in hardcover.', category: categories[5]._id, countInStock: 100, isFeatured: true, store: store2._id, rating: 0, numReviews: 0 },
  ];

  const allProducts = [...techProducts, ...fashionProducts];
  const createdProducts = await Product.insertMany(allProducts.map(p => ({ ...p, slug: toSlug(p.name) })));

  // Add some sample store reviews (buyer1 -> store1, buyer2 -> store1, buyer3 -> store2, buyer1 -> store2)
  await StoreReview.insertMany([
    { user: buyer1._id, store: store1._id, product: createdProducts[0]._id, rating: 5, title: 'Amazing headphones!', comment: 'Best noise cancelling I have ever used. Sound quality is incredible.' },
    { user: buyer2._id, store: store1._id, product: createdProducts[1]._id, rating: 4, title: 'Great smartwatch', comment: 'Battery lasts very long. Health features are accurate.' },
    { user: buyer3._id, store: store2._id, product: createdProducts[8]._id, rating: 5, title: 'Love this jacket!', comment: 'Perfect fit and the leather quality is premium.' },
    { user: buyer1._id, store: store2._id, product: createdProducts[10]._id, rating: 4, title: 'Nice shirt', comment: 'Good cotton quality. Fits well.' },
    { user: buyer2._id, store: store2._id, product: createdProducts[12]._id, rating: 5, title: 'Beautiful sofa', comment: 'Looks amazing in my living room. Very comfortable.' },
  ]);

  // Update store ratings
  const s1Reviews = await StoreReview.find({ store: store1._id });
  store1.rating = s1Reviews.reduce((a, r) => a + r.rating, 0) / s1Reviews.length;
  store1.numReviews = s1Reviews.length;
  await store1.save();

  const s2Reviews = await StoreReview.find({ store: store2._id });
  store2.rating = s2Reviews.reduce((a, r) => a + r.rating, 0) / s2Reviews.length;
  store2.numReviews = s2Reviews.length;
  await store2.save();

  // Update product ratings from reviews
  for (const review of s1Reviews.concat(s2Reviews)) {
    if (review.product) {
      const allProdReviews = await StoreReview.find({ product: review.product });
      await Product.findByIdAndUpdate(review.product, {
        rating: allProdReviews.reduce((a, r) => a + r.rating, 0) / allProdReviews.length,
        numReviews: allProdReviews.length,
      });
    }
  }

  // Promo banners
  await Promo.insertMany([
    { title: 'Summer Mega Sale', subtitle: 'Up to 50% off on Electronics', image: 'https://images.unsplash.com/photo-1607082349566-187342175e2f?w=1200', link: '/shop', isActive: true, position: 'hero', discount: 50, code: 'SUMMER50' },
    { title: 'Free Shipping Week', subtitle: 'On all orders above $30', image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200', link: '/shop', isActive: true, position: 'hero', code: 'FREESHIP' },
    { title: 'Fashion Deals', subtitle: 'New arrivals at 30% off', image: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1200', link: '/shop?category=fashion', isActive: true, position: 'hero', discount: 30, code: 'STYLE30' },
  ]);

  console.log('Seed data inserted!');
  process.exit();
};

seed().catch(err => { console.error(err); process.exit(); });
