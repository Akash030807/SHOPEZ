const mongoose = require('mongoose');
require('dotenv').config();
const { Product } = require('./models/Schema');

const products = [
    {
        title: "Pro-Fit Running Sneakers",
        description: "High-performance sneakers with breathable mesh and responsive cushioning. Perfect for long distance runs or casual wear.",
        mainImg: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
        price: 129.99,
        discount: 15,
        category: "Footwear",
        gender: "Unisex",
        sizes: ["7", "8", "9", "10", "11"]
    },
    {
        title: "Classic Crimson Hoodie",
        description: "Ultra-soft cotton blend hoodie in a vibrant crimson red. Features a front pocket and adjustable drawstring hood.",
        mainImg: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80",
        price: 59.99,
        discount: 10,
        category: "Apparel",
        gender: "Men",
        sizes: ["S", "M", "L", "XL"]
    },
    {
        title: "Forest Green Yoga Mat",
        description: "Eco-friendly, non-slip yoga mat with superior grip and support for all types of yoga and floor exercises.",
        mainImg: "https://images.unsplash.com/photo-1592431690192-349f257a075e?auto=format&fit=crop&w=800&q=80",
        price: 45.00,
        discount: 5,
        category: "Fitness",
        gender: "All",
        sizes: ["Standard"]
    },
    {
        title: "Limited Edition Leather Watch",
        description: "Sleek minimalist watch with a genuine leather strap and scratch-resistant sapphire crystal face.",
        mainImg: "https://images.unsplash.com/photo-1524592091214-8c97af7c4a17?auto=format&fit=crop&w=800&q=80",
        price: 199.99,
        discount: 20,
        category: "Accessories",
        gender: "Men",
        sizes: ["One Size"]
    },
    {
        title: "Denim Sherpa Jacket",
        description: "Timeless denim jacket lined with warm sherpa fleece. A rugged staple for the modern wardrobe.",
        mainImg: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
        price: 89.99,
        discount: 10,
        category: "Apparel",
        gender: "Unisex",
        sizes: ["M", "L", "XL"]
    },
    {
        title: "Smart Noise-Cancelling Buds",
        description: "Immersive sound quality with active noise cancellation and 24-hour battery life. Water-resistant and touch-controlled.",
        mainImg: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80",
        price: 159.00,
        discount: 0,
        category: "Electronics",
        gender: "All",
        sizes: ["N/A"]
    },
    {
        title: "Organic Cotton Polo",
        description: "Premium polo shirt made from 100% organic cotton. Breathable and durable for everyday professional look.",
        mainImg: "https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?auto=format&fit=crop&w=800&q=80",
        price: 34.99,
        discount: 0,
        category: "Apparel",
        gender: "Men",
        sizes: ["S", "M", "L", "XL"]
    },
    {
        title: "Retro Canvas Backpack",
        description: "Spacious and stylish backpack with vintage aesthetics. Multiple compartments for laptops and accessories.",
        mainImg: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80",
        price: 74.99,
        discount: 15,
        category: "Accessories",
        gender: "All",
        sizes: ["One Size"]
    },
    {
        title: "Titanium Sport Frames",
        description: "Ultra-lightweight titanium glasses frames designed for active lifestyles. Includes blue-light filtering lenses.",
        mainImg: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=800&q=80",
        price: 110.00,
        discount: 10,
        category: "Eyewear",
        gender: "Unisex",
        sizes: ["Standard"]
    },
    {
        title: "Corduroy Tote Bag",
        description: "Trendy corduroy tote bag in olive green. Large enough for groceries, books, or beach essentials.",
        mainImg: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=800&q=80",
        price: 24.99,
        discount: 0,
        category: "Accessories",
        gender: "Women",
        sizes: ["Large"]
    },
    {
        title: "V-Neck Evening Gown",
        description: "Elegant silk blend evening gown with a flattering V-neck cut. Perfect for formal occasions and celebrations.",
        mainImg: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=80",
        price: 249.99,
        discount: 25,
        category: "Apparel",
        gender: "Women",
        sizes: ["XS", "S", "M", "L"]
    },
    {
        title: "Wireless Mechanical Keyboard",
        description: "Compact mechanical keyboard with RGB lighting and hotswappable switches. Connect via Bluetooth or 2.4G.",
        mainImg: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&w=800&q=80",
        price: 120.00,
        discount: 10,
        category: "Electronics",
        gender: "All",
        sizes: ["60%", "TKL", "Full"]
    }
];

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to MongoDB for seeding...");
        
        await Product.deleteMany({});
        console.log("Cleared existing products.");

        await Product.insertMany(products);
        console.log("Database seeded successfully with 12 items!");
        
        process.exit();
    } catch (err) {
        console.error("Seeding error:", err);
        process.exit(1);
    }
};

seedDB();
