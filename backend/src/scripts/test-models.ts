import { Pool } from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

async function testModels() {
  console.log('🧪 Testing model retrieval...\n');

  try {
    // Test connection
    await pool.query('SELECT NOW()');
    console.log('✅ Database connection successful\n');

    // Get total count
    const countResult = await pool.query('SELECT COUNT(*) FROM models');
    console.log(`📊 Total models in database: ${countResult.rows[0].count}\n`);

    // Get all models
    const modelsResult = await pool.query(`
      SELECT 
        model_name, 
        skin_tone, 
        facial_features, 
        body_type, 
        age_range,
        pose_type,
        tags,
        popularity_score
      FROM models 
      ORDER BY created_at
    `);

    console.log('📋 Models in database:\n');
    modelsResult.rows.forEach((model, index) => {
      console.log(`${index + 1}. ${model.model_name}`);
      console.log(`   Skin Tone: ${model.skin_tone}`);
      console.log(`   Facial Features: ${model.facial_features}`);
      console.log(`   Body Type: ${model.body_type}`);
      console.log(`   Age Range: ${model.age_range}`);
      console.log(`   Pose: ${model.pose_type}`);
      console.log(`   Tags: ${model.tags.join(', ')}`);
      console.log(`   Popularity: ${model.popularity_score}`);
      console.log('');
    });

    // Test filtering by characteristics
    console.log('🔍 Testing filter by characteristics (wheatish, south_indian, curvy):\n');
    const filterResult = await pool.query(`
      SELECT model_name, skin_tone, facial_features, body_type
      FROM models
      WHERE skin_tone = $1 AND facial_features = $2 AND body_type = $3
    `, ['wheatish', 'south_indian', 'curvy']);

    if (filterResult.rows.length > 0) {
      console.log('✅ Found matching models:');
      filterResult.rows.forEach(model => {
        console.log(`   - ${model.model_name}`);
      });
    } else {
      console.log('❌ No matching models found');
    }

    console.log('\n✅ Model retrieval test completed successfully!');
  } catch (error: any) {
    console.error('❌ Test failed:', error.message);
    process.exit(1);
  } finally {
    await pool.end();
  }
}

testModels();
