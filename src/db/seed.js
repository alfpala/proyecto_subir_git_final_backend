// Module: api/src/db/seed.js


// Run: node api/src/db/seed.js
import bcrypt from "bcrypt";
import pool from "../config/db.js";
import dotenv from "dotenv";
dotenv.config();

// Rellena la base con categorías y productos de ejemplo para desarrollo local.
/**
 * Describe the responsibility of seed.
 */
async function seed() {
  const client = await pool.connect();
  try {
    // 1. Restablecer contraseña de administrador
    const hash = await bcrypt.hash("admin123", 10);
    await client.query(
      "UPDATE users SET password=$1, name=$2 WHERE email=$3",
      [hash, "Administrador", "admin@admin.com"]
    );
    console.log("Contraseña de administrador restablecida  →  admin@admin.com / admin123");

    // 2. Categorías Iniciales (solo si está vacío)
    const existingCats = await client.query("SELECT COUNT(*) FROM categories");
    let catCount = 0;
    if (parseInt(existingCats.rows[0].count) === 0) {
      const catRes = await client.query(`
        INSERT INTO categories(name,description) VALUES
          ('Electrónica','Smartphones, laptops, tablets y más'),
          ('Ropa','Moda masculina, femenina e infantil'),
          ('Hogar','Muebles, decoración y electrodomésticos'),
          ('Deportes','Equipamiento deportivo y fitness'),
          ('Libros','Literatura, ciencia, tecnología'),
          ('Juguetes','Juguetes y juegos para todas las edades'),
          ('Belleza','Cosméticos, perfumes y cuidado personal'),
          ('Herramientas','Herramientas y materiales de construcción')
        RETURNING id,name`);
      catCount = catRes.rowCount;
    } else {
      catCount = parseInt(existingCats.rows[0].count);
      console.log("  (categorías ya existen, salteado)");
    }
    console.log(` ${catCount} categorías disponibles`);

    // 3. Obtener IDs de categorías
    const cats = await client.query("SELECT id,name FROM categories ORDER BY id LIMIT 8");
    const byName = {};
    cats.rows.forEach(c => (byName[c.name] = c.id));
    const E = byName["Electrónica"];
    const R = byName["Ropa"];
    const H = byName["Hogar"];
    const D = byName["Deportes"];
    const L = byName["Libros"];
    const J = byName["Juguetes"];
    const B = byName["Belleza"];
    const He = byName["Herramientas"];

    // 4. Obtener ID del usuario administrador
    const adminRes = await client.query(
      "SELECT id FROM users WHERE email=$1",
      ["admin@admin.com"]
    );
    const uid = adminRes.rows[0].id;

    // 5. Insertar productos (5 por cada categoría)
    const products = [
      // ELECTRÓNICA (5 productos)
      [uid, E, "Smartphone Galaxy Pro",
       "Pantalla AMOLED 6.7\", 256GB, 5G, batería 5000mAh",
       899.99, 25, true,
       "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600"],
      [uid, E, "Laptop UltraBook 14\"",
       "Intel i7, 16GB RAM, SSD 512GB, pantalla Full HD",
       1199.99, 12, true,
       "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600"],
      [uid, E, "Auriculares Bluetooth",
       "Cancelación de ruido activa, 30h batería, audio Hi-Fi",
       149.99, 40, false,
       "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"],
      [uid, E, "Tablet 10\" HD",
       "Octa-core, 4GB RAM, 64GB, WiFi y 4G LTE",
       349.99, 18, true,
       "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600"],
      [uid, E, "Smartwatch Pro Series 5",
       "GPS integrado, monitor cardíaco, 7 días de batería, resistente al agua",
       199.99, 30, true,
       "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"],
      
      // ELECTRÓNICA adicionales
      [uid, E, "Cámara Digital 4K",
       "Sensor 1 pulgada, video 4K 60fps, zoom 3x, WiFi",
       699.99, 10, false,
       "https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=600"],
      [uid, E, "Monitor Gaming 27\"",
       "144Hz, 1ms respuesta, curvo 1500R, HDR, AMD FreeSync",
       349.99, 15, false,
       "https://images.unsplash.com/photo-1527814050087-3793815479db?w=600"],
      [uid, E, "SSD Externo 2TB",
       "Velocidad 1050MB/s, resistente al agua y caídas, USB-C",
       149.99, 50, false,
       "https://images.unsplash.com/photo-1579540189176-2918c5be61c8?w=600"],
      [uid, E, "Cargador Rápido 65W",
       "Compatible con múltiples dispositivos, carga rápida, compacto",
       49.99, 100, false,
       "https://images.unsplash.com/photo-1625948515291-69613efd103f?w=600"],
      [uid, E, "Cable USB-C Trenzado 2M",
       "Transferencia 480Mbps, carga rápida 100W, durabilidad 10000 ciclos",
       19.99, 150, false,
       "https://images.unsplash.com/photo-1591695821749-e1e6e7bcb722?w=600"],

      // ROPA (5 productos)
      [uid, R, "Zapatillas Running Pro",
       "Suela amortiguadora, material transpirable, talla 36-48",
       89.99, 60, false,
       "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"],
      [uid, R, "Camiseta Premium Básica",
       "100% algodón orgánico, ajuste perfecto, disponible en 10 colores",
       24.99, 200, false,
       "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600"],
      [uid, R, "Pantalón Denim Clásico",
       "Cintura 28-40, stretch confortable, acabado vintage",
       59.99, 80, false,
       "https://images.unsplash.com/photo-1542272604-787c62d465d1?w=600"],
      [uid, R, "Sudadera con Capucha",
       "Forro polar interno, bolsillos laterales, puños ajustables",
       79.99, 45, false,
       "https://images.unsplash.com/photo-1556821552-5db8054e5bb8?w=600"],
      [uid, R, "Chaqueta de Cuero",
       "Cuero genuino, forro de algodón, cremalleras de metal YKK",
       199.99, 25, false,
       "https://images.unsplash.com/photo-1551028719-00167b16ebc5?w=600"],
      
      // ROPA adicionales
      [uid, R, "Calcetines Deportivos Pack 6",
       "Tela transpirable, acolchonamiento especial, anti-olor",
       19.99, 120, false,
       "https://images.unsplash.com/photo-1545635519150-76694232c70d?w=600"],
      [uid, R, "Gorro de Invierno",
       "Acrílico suave, forro polar, disponible en 8 colores",
       29.99, 70, false,
       "https://images.unsplash.com/photo-1529380711147-c3fe5f7e1d3e?w=600"],
      [uid, R, "Cinturón de Cuero",
       "Hebilla de metal, ajustable, clásico y versátil",
       39.99, 90, false,
       "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600"],
      [uid, R, "Bufanda de Lana",
       "100% lana merino, suave, cálida, 180x30cm",
       44.99, 55, false,
       "https://images.unsplash.com/photo-1560343676-04071c5f467b?w=600"],
      [uid, R, "Guantes Tácticos",
       "Cuero y neopreno, palma antideslizante, dedo touchscreen",
       34.99, 80, false,
       "https://images.unsplash.com/photo-1584207687671-4cd5dd3d5686?w=600"],

      // HOGAR (5 productos)
      [uid, H, "Cafetera Espresso Italiana",
       "Bomba 15 bar, cappuccinatore integrado, depósito 1.5L",
       199.99, 15, false,
       "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=600"],
      [uid, H, "Lámpara LED Smart",
       "16 millones de colores, control por app, 40,000 horas vida útil",
       49.99, 35, false,
       "https://images.unsplash.com/photo-1565636192335-14f6e7c1477b?w=600"],
      [uid, H, "Almohada Memory Foam",
       "Ergonómica, enfriamiento gel, funda removible lavable",
       59.99, 40, false,
       "https://images.unsplash.com/photo-1584105160162-4b7147c900a8?w=600"],
      [uid, H, "Juego de Sábanas 100% Algodón",
       "300 hilos, hipoalergénicas, incluye 2 almohadas",
       89.99, 50, false,
       "https://images.unsplash.com/photo-1540932239986-310128078e6c?w=600"],
      [uid, H, "Cortinas Blackout",
       "100% oscuridad, aislamiento térmico, 140x200cm",
       79.99, 30, false,
       "https://images.unsplash.com/photo-1561233411-4f1b5a8e9f37?w=600"],
      
      // HOGAR adicionales
      [uid, H, "Escoba Eléctrica Inalámbrica",
       "Batería 60 min, succión potente, sin bolsa",
       249.99, 12, false,
       "https://images.unsplash.com/photo-1578520494395-f3f068fd4e4f?w=600"],
      [uid, H, "Espejo Retroiluminado",
       "LED blanco frío, control táctil, 60x80cm",
       129.99, 20, false,
       "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=600"],
      [uid, H, "Maceta Decorativa",
       "Cerámica, acabado mate, drenaje integrado, 25cm",
       34.99, 60, false,
       "https://images.unsplash.com/photo-1578500494198-246f612d03b3?w=600"],
      [uid, H, "Organizador de Cocina",
       "Acero inoxidable, 4 compartimentos, montable en pared",
       44.99, 75, false,
       "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600"],
      [uid, H, "Difusor de Aromas",
       "Ultrasónico, 300ml, 7 colores LED, silencioso",
       39.99, 55, false,
       "https://images.unsplash.com/photo-1597318911727-8d2e61dab70e?w=600"],

      // DEPORTES (5 productos)
      [uid, D, "Bicicleta MTB 29\"",
       "Cambios Shimano 21v, frenos de disco, horquilla con suspensión",
       499.99, 8, false,
       "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=600"],
      [uid, D, "Tapete Yoga Antideslizante",
       "TPE 6mm, marca líneas, 173x61cm, ligero portátil",
       29.99, 100, false,
       "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600"],
      [uid, D, "Mancuernas Ajustables 20kg",
       "Hierro cromado, cómodo agarre, par completo",
       89.99, 30, false,
       "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600"],
      [uid, D, "Cuerda de Saltar Profesional",
       "Cojinetes de bola, velocidad variable, peso 300g",
       24.99, 80, false,
       "https://images.unsplash.com/photo-1554284926-1487d3eb8309?w=600"],
      [uid, D, "Botella de Agua Inteligente",
       "Recordatorio hidratación por app, 1 litro, BPA free",
       34.99, 70, false,
       "https://images.unsplash.com/photo-1490904014842-bc8549d1a8fc?w=600"],
      
      // DEPORTES adicionales
      [uid, D, "Guantes Boxeo Profesionales",
       "14 oz, gel protector, cierre ajustable, para sparring",
       69.99, 25, false,
       "https://images.unsplash.com/photo-1554980210-c61cebe83caf?w=600"],
      [uid, D, "Rodilleras para Skateboard",
       "EVA espuma, ajuste elástico, protección máxima",
       39.99, 45, false,
       "https://images.unsplash.com/photo-1602080113235-7d716ed3491d?w=600"],
      [uid, D, "Banda Elástica Resistencia",
       "Set 5 bandas, peso variable, con bolsa transporte",
       24.99, 90, false,
       "https://images.unsplash.com/photo-1588286840104-8957b019727f?w=600"],
      [uid, D, "Bola de Equilibrio 65cm",
       "Resistencia 200kg, anti-explosión, con bomba aire",
       34.99, 40, false,
       "https://images.unsplash.com/photo-1599821834519-b404f5ee9a1f?w=600"],
      [uid, D, "Traje de Baño Deportivo",
       "Tela rápido secado, resistente cloro, talla XXS-3XL",
       49.99, 55, false,
       "https://images.unsplash.com/photo-1584863528370-31c7e5f8e48e?w=600"],

      // LIBROS (5 productos)
      [uid, L, "Aprende Python 3 Completo",
       "Guía definitiva con 400 ejercicios prácticos y proyectos reales",
       29.99, 200, false,
       "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600"],
      [uid, L, "JavaScript: The Good Parts",
       "Domina los mejores de JavaScript, 176 páginas",
       24.99, 150, false,
       "https://images.unsplash.com/photo-1507842217343-583f20270319?w=600"],
      [uid, L, "Clean Code de Robert C. Martin",
       "Escribir código profesional y mantenible, 464 páginas",
       39.99, 80, false,
       "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=600"],
      [uid, L, "Sapiens: De animales a dioses",
       "Historia de la humanidad, bestseller internacional, 496 páginas",
       19.99, 120, false,
       "https://images.unsplash.com/photo-1507842217343-583f20270319?w=600"],
      [uid, L, "Hábitos Atómicos",
       "Cambios pequeños resultados extraordinarios, 350 páginas",
       22.99, 160, false,
       "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600"],
      
      // LIBROS adicionales
      [uid, L, "Docker para Desarrolladores",
       "Containerización completa con ejercicios prácticos, 320 páginas",
       34.99, 60, false,
       "https://images.unsplash.com/photo-1507842217343-583f20270319?w=600"],
      [uid, L, "La Mentalidad de Crecimiento",
       "Carol Dweck - Desarrolla tu potencial máximo, 288 páginas",
       21.99, 110, false,
       "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600"],
      [uid, L, "SQL Avanzado Guía Completa",
       "Optimización, indexación y performance, 400 páginas",
       37.99, 55, false,
       "https://images.unsplash.com/photo-1507842217343-583f20270319?w=600"],
      [uid, L, "Pensar Rápido Pensar Lento",
       "Daniel Kahneman - Economía del comportamiento, 528 páginas",
       26.99, 95, false,
       "https://images.unsplash.com/photo-1507842217343-583f20270319?w=600"],
      [uid, L, "El Innovador en la Sombra",
       "Historia de la tecnología moderna, 672 páginas",
       31.99, 70, false,
       "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600"],

      // BELLEZA (5 productos)
      [uid, B, "Perfume Elegance 100ml",
       "Extracto de perfume floral-amaderado, duración superior a 12 horas",
       79.99, 30, false,
       "https://images.unsplash.com/photo-1541643600914-78b084683702?w=600"],
      [uid, B, "Sérum Vitamina C",
       "Antioxidante, ilumina piel, botella 30ml con pipeta",
       44.99, 50, false,
       "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600"],
      [uid, B, "Mascarilla de Arcilla",
       "Desintoxicante, purificante, 200g",
       24.99, 85, false,
       "https://images.unsplash.com/photo-1556235555-2a000b844519?w=600"],
      [uid, B, "Set Cuidado Facial 4 pasos",
       "Limpiador, tónico, sérum, crema hidratante",
       59.99, 40, false,
       "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600"],
      [uid, B, "Bálsamo Labial SPF 30",
       "Protección solar, 4.5g, sabor natural frambuesa",
       12.99, 150, false,
       "https://images.unsplash.com/photo-1599599810694-ad5c61f7c5a9?w=600"],
      
      // BELLEZA adicionales
      [uid, B, "Aceite de Jojoba 100% Puro",
       "Prensado en frío, 100ml, libre de aditivos",
       34.99, 60, false,
       "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600"],
      [uid, B, "Rímel Volumen Extremo",
       "Fórmula a prueba de agua, cepillo TurboFiber, 8ml",
       19.99, 100, false,
       "https://images.unsplash.com/photo-1599599810694-ad5c61f7c5a9?w=600"],
      [uid, B, "Crema Noche Regeneradora",
       "Reafirmante, con retinol, 50ml",
       54.99, 35, false,
       "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600"],
      [uid, B, "Tónico Facial Balanceador",
       "Alcohol free, 250ml, para todo tipo de piel",
       22.99, 70, false,
       "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600"],
      [uid, B, "Gel Limpiador Profundo",
       "Espuma activa, 200ml, deja piel fresca",
       16.99, 120, false,
       "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600"],

      // JUGUETES (5 productos)
      [uid, J, "Cubo Rubik Profesional",
       "3x3, mecanismo suave, torneo legal, 5.7cm",
       19.99, 80, false,
       "https://images.unsplash.com/photo-1557821552-17105176677c?w=600"],
      [uid, J, "Dron de Control Remoto",
       "Batería 15 min, cámara HD, altura máxima 20m",
       149.99, 20, false,
       "https://images.unsplash.com/photo-1501492673258-2bcfc17241fd?w=600"],
      [uid, J, "LEGO Arquitectura Torre Eiffel",
       "649 piezas, modelo detallado, para +12 años",
       49.99, 45, false,
       "https://images.unsplash.com/photo-1419283899033-6461ffad8d80?w=600"],
      [uid, J, "Puzzle 3D Wooden Buildings",
       "400 piezas, edificios históricos, envase regalo",
       34.99, 55, false,
       "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600"],
      [uid, J, "Juguete de Fidget Spinner Anti-Estrés",
       "Rodamiento cerámico, 2 minutos giro, múltiples colores",
       14.99, 100, false,
       "https://images.unsplash.com/photo-1517849845537-1d51a20414de?w=600"],
      
      // JUGUETES adicionales
      [uid, J, "Pista Hot Wheels Loop Completo",
       "Vehículos incluidos, altura 120cm, construcción modular",
       79.99, 25, false,
       "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600"],
      [uid, J, "Scooter de 3 Ruedas Infantil",
       "LED en ruedas, altura ajustable, máximo peso 50kg",
       59.99, 30, false,
       "https://images.unsplash.com/photo-1594787318286-3d835c1cab83?w=600"],
      [uid, J, "Patineta para Niños",
       "Tabla maple, ruedas PU, freno trasero de presión",
       69.99, 20, false,
       "https://images.unsplash.com/photo-1517849845537-1d51a20414de?w=600"],
      [uid, J, "Juego de Boliche Mini",
       "10 pines + 2 bolas, tamaño compacto, para interior",
       24.99, 50, false,
       "https://images.unsplash.com/photo-1610827516102-2a64c7c1a10c?w=600"],
      [uid, J, "Kit de Construcción Magnética",
       "60 piezas, formas geométricas, desarrollo espacial",
       39.99, 65, false,
       "https://images.unsplash.com/photo-1519915212116-7cfef71f1d3e?w=600"],

      // HERRAMIENTAS (5 productos)
      [uid, He, "Martillo Combinado 20 oz",
       "Acero forjado, mango anti-vibración, ligero",
       24.99, 100, false,
       "https://images.unsplash.com/photo-1586864388620-a86c04e4ffe9?w=600"],
      [uid, He, "Taladro Inalámbrico 20V",
       "Batería 2 Ah, velocidad variable, 2 baterías incluidas",
       149.99, 15, false,
       "https://images.unsplash.com/photo-1587826080693-fd7dc11ff5de?w=600"],
      [uid, He, "Set de Destornilladores 32 piezas",
       "Puntas magnéticas, mango ergonómico, estuche organizador",
       34.99, 60, false,
       "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=600"],
      [uid, He, "Cinta Métrica 5 metros",
       "Gancho magnético, parada automática, clip metálico",
       14.99, 90, false,
       "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=600"],
      [uid, He, "Nivel Profesional 60cm",
       "Tres niveles burbuja, base antideslizante, magnético",
       44.99, 40, false,
       "https://images.unsplash.com/photo-1586864388620-a86c04e4ffe9?w=600"],
      
      // HERRAMIENTAS adicionales
      [uid, He, "Sierra Manual Ergonómica",
       "Hoja de acero inoxidable, mango confortable, 20 pulgadas",
       29.99, 55, false,
       "https://images.unsplash.com/photo-1586864388620-a86c04e4ffe9?w=600"],
      [uid, He, "Alicates Set 6 piezas",
       "Acero cromado, puntas de agarre fuerte, estuche",
       39.99, 70, false,
       "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=600"],
      [uid, He, "Broca Set Titanio 13 piezas",
       "Revestimiento de titanio, adaptador incluido",
       19.99, 85, false,
       "https://images.unsplash.com/photo-1587826080693-fd7dc11ff5de?w=600"],
      [uid, He, "Linterna LED Táctica",
       "1000 lúmenes, resistente al agua, batería 12h",
       34.99, 50, false,
       "https://images.unsplash.com/photo-1586864388620-a86c04e4ffe9?w=600"],
      [uid, He, "Guantes de Trabajo de Cuero",
       "Palma reforzada, resistentes al corte, talla L-XL",
       22.99, 75, false,
       "https://images.unsplash.com/photo-1584157287919-c8571bb54ffd?w=600"],
    ];

    // Insertar productos (siempre inserta nuevos)
    let inserted = 0;
    for (const p of products) {
      try {
        await client.query(
          `INSERT INTO products(user_id,category_id,name,description,price,stock,featured,image_url)
           VALUES($1,$2,$3,$4,$5,$6,$7,$8)`,
          p
        );
        inserted++;
      } catch (err) {
        // Ignorar errores de duplicados si existen
      }
    }
    console.log(` ${inserted} productos insertados`);

    const total = await client.query("SELECT COUNT(*) FROM products");
    console.log(`Total productos en BD: ${total.rows[0].count}`);
    console.log("\n=== SEED COMPLETO ===");
    console.log("  Login admin: admin@admin.com");
    console.log("  Password:    admin123");
  } finally {
    client.release();
    await pool.end();
  }
}

seed().catch(e => { console.error("SEED ERROR:", e.message); process.exit(1); });


// Section: Main



