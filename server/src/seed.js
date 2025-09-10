import 'dotenv/config';
import pool from './db.js';


async function seed(){
  await pool.query(`
    INSERT INTO products (name, slug, description, price, image)
    VALUES
    ('White Sneakers', 'white-sneakers', 'Classic everyday sneakers.', 32000, 'https://cdn.thewirecutter.com/wp-content/media/2025/06/BEST-WHITE-SNEAKERS-SUB-2048px-3783.jpg?auto=webp&quality=75&width=1024'),
    ('Wireless Earbuds', 'wireless-earbuds', 'Noise-cancelling wireless earbuds.', 18000, 'https://www.greenlion.net/web/image/product.product/3837/image_1024/%5BGNTWSPRO2BK%5D%20Green%20Lion%20True%20Wireless%20Earbuds%20Pro%202%20(%E2%80%8BBlack)?unique=2207a59'),
    ('Smart Watch', 'smart-watch', 'Track fitness & notifications.', 45000, 'https://cdn.mos.cms.futurecdn.net/v2/t:0,l:0,cw:2000,ch:1125,q:80,w:2000/FkGweMeB7hdPgaSFQdgsfj.jpg'),
    ('Backpack', 'backpack', 'Durable everyday backpack.', 25000, 'https://target.scene7.com/is/image/Target/GUEST_5beaff22-882d-4d15-be5b-85123ce3fecc?wid=300&hei=300&fmt=pjpeg'),
    ('Sunglasses', 'sunglasses', 'Stylish UV-protection sunglasses.', 15000, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTf860vdu5axXoBTGTnfjYhBgDMelbPTdE-qQ&s')
    ON CONFLICT DO NOTHING;
  `);

  await pool.query(`
    INSERT INTO shipping_options (name, price) VALUES
    ('Standard (3-5 days)', 2000),
    ('Express (1-2 days)', 5000)
    ON CONFLICT DO NOTHING;
  `);

  console.log("✅ Seed complete");
  process.exit();
}

seed().catch(err => { console.error(err); process.exit(1) });
