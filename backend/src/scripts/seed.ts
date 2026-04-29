import { Pool } from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

async function seedDatabase() {
  console.log('🌱 Seeding database...\n');

  try {
    // Test connection
    await pool.query('SELECT NOW()');
    console.log('✅ Database connection successful\n');

    // Seed AI models
    console.log('📝 Seeding AI models...');
    
    const models = [
      // Fair skin tone models
      {
        name: 'Priya - Fair North Indian',
        skinTone: 'fair',
        facialFeatures: 'north_indian',
        bodyType: 'slim',
        ageRange: '20-30',
        poseType: 'standing',
        tags: ['traditional', 'elegant', 'formal'],
      },
      {
        name: 'Anjali - Fair South Indian',
        skinTone: 'fair',
        facialFeatures: 'south_indian',
        bodyType: 'average',
        ageRange: '25-35',
        poseType: 'standing',
        tags: ['traditional', 'graceful'],
      },
      {
        name: 'Neha - Fair Northeast Indian',
        skinTone: 'fair',
        facialFeatures: 'northeast_indian',
        bodyType: 'slim',
        ageRange: '20-30',
        poseType: 'standing',
        tags: ['modern', 'youthful', 'casual'],
      },
      // Wheatish skin tone models
      {
        name: 'Meera - Wheatish North Indian',
        skinTone: 'wheatish',
        facialFeatures: 'north_indian',
        bodyType: 'average',
        ageRange: '20-30',
        poseType: 'standing',
        tags: ['modern', 'versatile'],
      },
      {
        name: 'Lakshmi - Wheatish South Indian',
        skinTone: 'wheatish',
        facialFeatures: 'south_indian',
        bodyType: 'curvy',
        ageRange: '25-35',
        poseType: 'standing',
        tags: ['traditional', 'elegant'],
      },
      {
        name: 'Riya - Wheatish East Indian',
        skinTone: 'wheatish',
        facialFeatures: 'east_indian',
        bodyType: 'slim',
        ageRange: '20-30',
        poseType: 'standing',
        tags: ['modern', 'festive'],
      },
      {
        name: 'Sanya - Wheatish North Indian',
        skinTone: 'wheatish',
        facialFeatures: 'north_indian',
        bodyType: 'slim',
        ageRange: '25-35',
        poseType: 'standing',
        tags: ['elegant', 'professional', 'formal'],
      },
      // Dusky skin tone models
      {
        name: 'Kavya - Dusky South Indian',
        skinTone: 'dusky',
        facialFeatures: 'south_indian',
        bodyType: 'average',
        ageRange: '25-35',
        poseType: 'standing',
        tags: ['traditional', 'bold'],
      },
      {
        name: 'Shreya - Dusky North Indian',
        skinTone: 'dusky',
        facialFeatures: 'north_indian',
        bodyType: 'curvy',
        ageRange: '30-40',
        poseType: 'standing',
        tags: ['elegant', 'mature'],
      },
      {
        name: 'Tanvi - Dusky East Indian',
        skinTone: 'dusky',
        facialFeatures: 'east_indian',
        bodyType: 'average',
        ageRange: '20-30',
        poseType: 'standing',
        tags: ['modern', 'confident', 'casual'],
      },
      // Dark skin tone models
      {
        name: 'Deepa - Dark South Indian',
        skinTone: 'dark',
        facialFeatures: 'south_indian',
        bodyType: 'average',
        ageRange: '25-35',
        poseType: 'standing',
        tags: ['traditional', 'confident'],
      },
      {
        name: 'Asha - Dark South Indian',
        skinTone: 'dark',
        facialFeatures: 'south_indian',
        bodyType: 'slim',
        ageRange: '20-30',
        poseType: 'standing',
        tags: ['modern', 'bold', 'elegant'],
      },
      // Plus size models
      {
        name: 'Pooja - Fair Plus Size',
        skinTone: 'fair',
        facialFeatures: 'north_indian',
        bodyType: 'plus_size',
        ageRange: '30-40',
        poseType: 'standing',
        tags: ['plus-size', 'confident', 'modern'],
      },
      {
        name: 'Divya - Wheatish Plus Size',
        skinTone: 'wheatish',
        facialFeatures: 'north_indian',
        bodyType: 'plus_size',
        ageRange: '25-35',
        poseType: 'standing',
        tags: ['plus-size', 'traditional'],
      },
      {
        name: 'Radha - Dusky Plus Size',
        skinTone: 'dusky',
        facialFeatures: 'south_indian',
        bodyType: 'plus_size',
        ageRange: '30-40',
        poseType: 'standing',
        tags: ['plus-size', 'elegant', 'traditional'],
      },
    ];

    for (const model of models) {
      const modelSlug = model.name.toLowerCase().replace(/\s+/g, '-');
      await pool.query(
        `INSERT INTO models (
          model_name, 
          model_image_url, 
          thumbnail_url,
          skin_tone, 
          facial_features, 
          body_type, 
          age_range, 
          pose_type, 
          tags,
          popularity_score
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
        ON CONFLICT DO NOTHING`,
        [
          model.name,
          `https://via.placeholder.com/800x1200/CCCCCC/666666?text=${encodeURIComponent(model.name)}`,
          `https://via.placeholder.com/200x300/CCCCCC/666666?text=${encodeURIComponent(model.name)}`,
          model.skinTone,
          model.facialFeatures,
          model.bodyType,
          model.ageRange,
          model.poseType,
          model.tags,
          Math.floor(Math.random() * 100), // Random popularity score
        ]
      );
    }

    console.log(`✅ Seeded ${models.length} AI models\n`);

    // Create a test user (for development only)
    if (process.env.NODE_ENV === 'development') {
      console.log('📝 Creating test user...');
      
      const bcrypt = require('bcrypt');
      const passwordHash = await bcrypt.hash('test123', 10);

      await pool.query(
        `INSERT INTO users (
          email, 
          password_hash, 
          full_name, 
          business_name,
          email_verified
        ) VALUES ($1, $2, $3, $4, $5)
        ON CONFLICT (email) DO NOTHING`,
        [
          'test@vastraai.com',
          passwordHash,
          'Test User',
          'Test Boutique',
          true,
        ]
      );

      console.log('✅ Test user created (email: test@vastraai.com, password: test123)\n');

      // Create a free subscription for test user
      const userResult = await pool.query(
        'SELECT id FROM users WHERE email = $1',
        ['test@vastraai.com']
      );

      if (userResult.rows.length > 0) {
        const userId = userResult.rows[0].id;
        const now = new Date();
        const periodEnd = new Date(now);
        periodEnd.setMonth(periodEnd.getMonth() + 1);

        await pool.query(
          `INSERT INTO subscriptions (
            user_id,
            plan_type,
            status,
            generation_quota,
            generations_used,
            current_period_start,
            current_period_end
          ) VALUES ($1, $2, $3, $4, $5, $6, $7)
          ON CONFLICT DO NOTHING`,
          [userId, 'free', 'active', 5, 0, now, periodEnd]
        );

        console.log('✅ Free subscription created for test user\n');
      }
    }

    console.log('✅ Database seeding completed successfully!');
  } catch (error: any) {
    console.error('❌ Seeding failed:', error.message);
    process.exit(1);
  } finally {
    await pool.end();
  }
}

seedDatabase();
