# Database Visualization Guide

Bu fayl ERP tizimining database strukturasini vizualizatsiya qilish uchun mo'ljallangan.

## DrawSQL bilan ishlatish

1. **DrawSQL saytiga o'ting**: https://drawsql.app/
2. **Login** qiling yoki **Sign up** tugmasini bosing
3. **"New Diagram"** tugmasini bosing
4. **"Import Schema"** yoki **"Import SQL"** tugmasini tanlang
5. **`database.sql`** faylini yuklang yoki matnini nusxalang
6. **"Import"** tugmasini bosing

## Database tuzilmasi

### Asosiy jadvallar:

#### 1. Products (Mahsulotlar)
- Barcha mahsulotlar va ularning xususiyatlari
- Variant tizimi: parent-child munosabatlari
- Tracking turlari: SIMPLE, EXPIRABLE, SERIALIZED, LOT_TRACKED, VARIANT

#### 2. Purchase Receipts (Xarid hujjatlari)
- Sotuvchilardan kelgan mahsulotlar hujjatlari
- Holatlari: DRAFT → CONFIRMED → CANCELLED
- Purchase Receipt Lines orqali mahsulot qatorlari

#### 3. Sales (Sotish hujjatlari)
- Mijozlarga sotilgan mahsulotlar
- Sale Lines orqali mahsulot qatorlari
- To'lov turlari va holatlar

#### 4. Inventory (Zaxira)
- Har bir mahsulot va ombor bo'yicha haqiqiy zaxira
- Mavjud, band qilingan va umumiy miqdorlar
- O'rtacha narx hisoblamalari

#### 5. Stock Movements (Zaxira harakatlari)
- Barcha zaxira o'zgarishlarining tarixiy yozuvi
- Harakat turlari: IN, OUT, TRANSFER, ADJUSTMENT
- Audit trail uchun

### Tracking tizimi:

#### Serial Numbers (SERIALIZED mahsulotlar uchun)
- Har bir mahsulot birligi uchun individual raqam
- iPhone, Noutbuk kabi qimmat elektronika uchun

#### Lots (LOT_TRACKED mahsulotlar uchun)
- Partiya/batch bo'yicha kuzatish
- Tsement, bo'yoq kabi qurilish materiallari uchun

#### Expiration Stock (EXPIRABLE mahsulotlar uchun)
- Amal qilish muddati bo'yicha kuzatish
- Sut, dorilar uchun
- FIFO (First In, First Out) qoidasi

## Munosabatlar (Relationships):

```
products (1) ←→ (n) purchase_receipt_lines
products (1) ←→ (n) sale_lines  
products (1) ←→ (n) inventory
products (1) ←→ (n) stock_movements
products (1) ←→ (n) serial_numbers (agar SERIALIZED bo'lsa)
products (1) ←→ (n) lots (agar LOT_TRACKED bo'lsa)
products (1) ←→ (n) expiration_stock (agar EXPIRABLE bo'lsa)

purchase_receipts (1) ←→ (n) purchase_receipt_lines
sales (1) ←→ (n) sale_lines

products (1) ←→ (n) products (parent-child variants)
```

## ERP biznes qoidalari:

1. **Hujjat holatlar davri**:
   - DRAFT: o'zgartirilishi mumkin, zaxiraga ta'sir qilmaydi
   - CONFIRMED: o'zgarmas, zaxiraga ta'sir qiladi
   - CANCELLED: zaxirani tiklaydi, audit trail saqlanadi

2. **Zaxira qoidalari**:
   - Zaxira faqat Purchase Receipts orqali oshishi mumkin
   - Zaxira faqat Sales orqali kamayishi mumkin
   - Manfiy zaxira ruxsat etilmaydi
   - Barcha harakatlar uchun to'liq audit trail

3. **Mahsulot tracking turlari**:
   - **SIMPLE**: faqat miqdor
   - **EXPIRABLE**: amal qilish muddati (FIFO)
   - **SERIALIZED**: har bir birlik individual
   - **LOT_TRACKED**: partiya/batch boshqaruvi
   - **VARIANT**: parent-child bog'lanish

## Indekslar:

Tezlik uchun quyidagi indekslar yaratilgan:
- SKU, barcode bo'yicha qidiruv
- Sana oralig'i bo'yicha qidiruv
- Holatlar bo'yicha filtrlash
- Mahsulot-ombor kombinatsiyalari
- Serial raqamlar bo'yicha qidiruv

## Foydalanish:

Bu schema fayli orqali siz:
- Database strukturasini vizual ko'rishingiz mumkin
- Jadvallar orasidagi bog'lanishlarni tushunishingiz mumkin
- Yangi xususiyatlar qo'shishda strukturani tahlil qilishingiz mumkin
- Boshqa dasturchilarga tizim tuzilmasini tushuntirishingiz mumkin
