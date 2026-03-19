import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
    console.log('🌱 Starting database seed...');

    // ============================================
    // CREATE ADMIN USER
    // ============================================
    const adminPassword = await bcrypt.hash('admin123', 12);
    const admin = await prisma.user.upsert({
        where: { email: 'admin@myworld.dz' },
        update: {},
        create: {
            email: 'admin@myworld.dz',
            password: adminPassword,
            fullName: 'مدير النظام',
            phone: '+213555000001',
            role: 'ADMIN',
            language: 'ar',
            isVerified: true
        }
    });
    console.log('✅ Admin user created:', admin.email);

    // ============================================
    // CREATE CATEGORIES
    // ============================================
    const categories = [
        { name: 'Gym & Fitness', nameAr: 'النوادي الرياضية', nameFr: 'Gym & Fitness', icon: '💪', sortOrder: 1 },
        { name: 'Clothing', nameAr: 'الألبسة', nameFr: 'Vêtements', icon: '👕', sortOrder: 2 },
        { name: 'Perfumes', nameAr: 'العطور', nameFr: 'Parfums', icon: '🌸', sortOrder: 3 },
        { name: 'Equipment', nameAr: 'المعدات', nameFr: 'Équipement', icon: '🔧', sortOrder: 4 },
        { name: 'Grocery', nameAr: 'البقالة', nameFr: 'Épicerie', icon: '🛒', sortOrder: 5 },
        { name: 'Restaurant', nameAr: 'مطاعم', nameFr: 'Restaurant', icon: '🍽️', sortOrder: 6 },
        { name: 'Pharmacy', nameAr: 'الصيدلية', nameFr: 'Pharmacie', icon: '💊', sortOrder: 7 },
        { name: 'Electronics', nameAr: 'الإلكترونيات', nameFr: 'Électronique', icon: '📱', sortOrder: 8 }
    ];

    for (const cat of categories) {
        await prisma.category.upsert({
            where: { id: cat.name.toLowerCase().replace(/\s+/g, '-') },
            update: cat,
            create: { id: cat.name.toLowerCase().replace(/\s+/g, '-'), ...cat }
        });
    }
    console.log('✅ Categories created:', categories.length);

    // ============================================
    // CREATE DEMO SELLER
    // ============================================
    const sellerPassword = await bcrypt.hash('seller123', 12);
    const seller = await prisma.user.upsert({
        where: { email: 'seller@myworld.dz' },
        update: {},
        create: {
            email: 'seller@myworld.dz',
            password: sellerPassword,
            fullName: 'أحمد البائع',
            phone: '+213555000002',
            role: 'SELLER',
            language: 'ar',
            isVerified: true
        }
    });
    console.log('✅ Demo seller created:', seller.email);

    // ============================================
    // CREATE DEMO DRIVER
    // ============================================
    const driverPassword = await bcrypt.hash('driver123', 12);
    const driver = await prisma.user.upsert({
        where: { email: 'driver@myworld.dz' },
        update: {},
        create: {
            email: 'driver@myworld.dz',
            password: driverPassword,
            fullName: 'خالد السائق',
            phone: '+213555000003',
            role: 'DRIVER',
            language: 'ar',
            isVerified: true,
            driverStatus: 'AVAILABLE',
            vehicleType: 'دراجة نارية',
            latitude: 36.7538,
            longitude: 3.0588
        }
    });
    console.log('✅ Demo driver created:', driver.email);

    // ============================================
    // CREATE DEMO CUSTOMER
    // ============================================
    const customerPassword = await bcrypt.hash('customer123', 12);
    const customer = await prisma.user.upsert({
        where: { email: 'customer@myworld.dz' },
        update: {},
        create: {
            email: 'customer@myworld.dz',
            password: customerPassword,
            fullName: 'محمد الزبون',
            phone: '+213555000004',
            role: 'CUSTOMER',
            language: 'ar',
            latitude: 36.7650,
            longitude: 3.0550
        }
    });
    console.log('✅ Demo customer created:', customer.email);

    // ============================================
    // CREATE DEMO STORES
    // ============================================
    const gymCategory = await prisma.category.findFirst({ where: { name: 'Gym & Fitness' } });
    const clothingCategory = await prisma.category.findFirst({ where: { name: 'Clothing' } });
    const perfumeCategory = await prisma.category.findFirst({ where: { name: 'Perfumes' } });
    const equipmentCategory = await prisma.category.findFirst({ where: { name: 'Equipment' } });

    if (gymCategory && clothingCategory && perfumeCategory && equipmentCategory) {
        // Gym Store
        const gymStore = await prisma.store.upsert({
            where: { id: 'demo-gym-store' },
            update: {},
            create: {
                id: 'demo-gym-store',
                sellerId: seller.id,
                name: 'Power Gym Algiers',
                nameAr: 'نادي باور الجزائر',
                description: 'أفضل نادي رياضي في الجزائر العاصمة',
                categoryId: gymCategory.id,
                address: 'شارع ديدوش مراد، الجزائر العاصمة',
                city: 'الجزائر',
                latitude: 36.7538,
                longitude: 3.0588,
                phone: '+213555100001',
                rating: 4.5,
                isVerified: true
            }
        });

        // Clothing Store
        const clothingStore = await prisma.store.upsert({
            where: { id: 'demo-clothing-store' },
            update: {},
            create: {
                id: 'demo-clothing-store',
                sellerId: seller.id,
                name: 'Fashion Mode',
                nameAr: 'فاشون مود',
                description: 'أحدث صيحات الموضة',
                categoryId: clothingCategory.id,
                address: 'باب الزوار، الجزائر',
                city: 'الجزائر',
                latitude: 36.7200,
                longitude: 3.0900,
                phone: '+213555100002',
                rating: 4.2,
                isVerified: true
            }
        });

        // Perfume Store
        const perfumeStore = await prisma.store.upsert({
            where: { id: 'demo-perfume-store' },
            update: {},
            create: {
                id: 'demo-perfume-store',
                sellerId: seller.id,
                name: 'Parfum Oriental',
                nameAr: 'عطور الشرق',
                description: 'عطور شرقية وعالمية أصلية',
                categoryId: perfumeCategory.id,
                address: 'حيدرة، الجزائر',
                city: 'الجزائر',
                latitude: 36.7600,
                longitude: 3.0450,
                phone: '+213555100003',
                rating: 4.8,
                isVerified: true
            }
        });

        // Equipment Store
        const equipmentStore = await prisma.store.upsert({
            where: { id: 'demo-equipment-store' },
            update: {},
            create: {
                id: 'demo-equipment-store',
                sellerId: seller.id,
                name: 'Pro Keepers Line',
                nameAr: 'برو كيبرز لاين',
                description: 'معدات رياضية احترافية',
                categoryId: equipmentCategory.id,
                address: 'الرويبة، الجزائر',
                city: 'الجزائر',
                latitude: 36.7400,
                longitude: 3.2000,
                phone: '+213555100004',
                rating: 4.7,
                isVerified: true
            }
        });

        console.log('✅ Demo stores created: 3');

        // ============================================
        // CREATE DEMO PRODUCTS
        // ============================================
        // Gym products (subscriptions)
        await prisma.product.createMany({
            data: [
                {
                    storeId: gymStore.id,
                    categoryId: gymCategory.id,
                    name: 'Monthly Subscription',
                    nameAr: 'اشتراك شهري',
                    description: 'اشتراك شهري كامل مع جميع الخدمات',
                    price: 5000,
                    stock: 999,
                    attributes: JSON.stringify({
                        type: 'gym',
                        duration: 30,
                        accessLevel: 'Standard',
                        features: ['Access to Gym', 'Locker Room', 'Showers']
                    }),
                    images: "[]"
                },
                {
                    storeId: gymStore.id,
                    categoryId: gymCategory.id,
                    name: 'Quarterly Subscription',
                    nameAr: 'اشتراك 3 أشهر',
                    description: 'اشتراك 3 أشهر مع خصم 15%',
                    price: 12750,
                    salePrice: 12000,
                    stock: 999,
                    attributes: JSON.stringify({
                        type: 'gym',
                        duration: 90,
                        accessLevel: 'Premium',
                        features: ['Access to Gym', 'Locker Room', 'Showers', 'Sauna Access', '10% Discount on Supplements']
                    }),
                    images: "[]"
                }
            ]
        });

        // Clothing products
        await prisma.product.createMany({
            data: [
                {
                    storeId: clothingStore.id,
                    categoryId: clothingCategory.id,
                    name: 'Classic T-Shirt',
                    nameAr: 'تيشرت كلاسيكي',
                    description: 'تيشرت قطن 100%',
                    price: 1500,
                    stock: 50,
                    attributes: JSON.stringify({
                        type: 'clothing',
                        availableSizes: ['S', 'M', 'L', 'XL'],
                        availableColors: ['White', 'Black', 'Gray']
                    }),
                    images: "[]"
                },
                {
                    storeId: clothingStore.id,
                    categoryId: clothingCategory.id,
                    name: 'Jeans Pants',
                    nameAr: 'بنطلون جينز',
                    description: 'جينز عالي الجودة',
                    price: 3500,
                    stock: 30,
                    attributes: JSON.stringify({
                        type: 'clothing',
                        availableSizes: ['30', '32', '34', '36'],
                        availableColors: ['Blue', 'Black']
                    }),
                    images: "[]"
                }
            ]
        });

        // Perfume products
        await prisma.product.createMany({
            data: [
                {
                    storeId: perfumeStore.id,
                    categoryId: perfumeCategory.id,
                    name: 'Oud Collection',
                    nameAr: 'مجموعة العود',
                    description: 'عطر العود الفاخر',
                    price: 8500,
                    stock: 20,
                    attributes: JSON.stringify({
                        type: 'perfume',
                        family: 'Oriental',
                        concentration: 'Eau de Parfum',
                        topNotes: ['Agarwood', 'Cinnamon'],
                        heartNotes: ['Rose', 'Amber'],
                        baseNotes: ['Musk', 'Sandalwood']
                    }),
                    images: "[]"
                },
                {
                    storeId: perfumeStore.id,
                    categoryId: perfumeCategory.id,
                    name: 'Rose Musk',
                    nameAr: 'مسك الورد',
                    description: 'عطر مسك بالورد الطبيعي',
                    price: 6000,
                    stock: 25,
                    attributes: JSON.stringify({
                        type: 'perfume',
                        family: 'Floral',
                        concentration: 'Parfum',
                        topNotes: ['Rose'],
                        heartNotes: ['Jasmine', 'Vanilla'],
                        baseNotes: ['White Musk']
                    }),
                    images: "[]"
                }
            ]
        });

        console.log('✅ Demo products created: 6');
    }

    // ============================================
    // CREATE COMMISSION SETTINGS
    // ============================================
    await prisma.commissionSettings.upsert({
        where: { id: 'default-commission' },
        update: {},
        create: {
            id: 'default-commission',
            percentage: 10,
            minAmount: 0,
            isActive: true
        }
    });
    console.log('✅ Commission settings created: 10%');

    console.log('\n🎉 Database seed completed successfully!\n');
    console.log('Demo Accounts:');
    console.log('─────────────────────────────────────');
    console.log('Admin:    admin@myworld.dz    / admin123');
    console.log('Seller:   seller@myworld.dz   / seller123');
    console.log('Driver:   driver@myworld.dz   / driver123');
    console.log('Customer: customer@myworld.dz / customer123');
    console.log('─────────────────────────────────────\n');
}

main()
    .catch((e) => {
        console.error('❌ Seed error:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
