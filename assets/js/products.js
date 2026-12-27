/* ==========================================================================
   RANG DATA — Product catalogue (single source of truth)
   ========================================================================== */
(function (root) {
  'use strict';

  var SUMMER_SPEC = {
    shirt: { Material: 'Premium fine cotton lawn', Length: '2.5 metres', Work: 'Multi-head thread embroidery on front & sleeves' },
    dupatta: { Material: 'Lightweight voile / chiffon', Length: '2.5 metres', Colour: 'Matching to design' },
    trouser: { Material: 'Dyed matching lawn (unstitched)', Length: '2.5 metres', Colour: 'Matching to design' }
  };

  var WINTER_SPEC = {
     shirt: { Material: 'Premium fine lelin,khadder,dhank', Length: '2.5 metres', Work: 'Multi-head thread embroidery on front & sleeves' },
    dupatta: { Material: 'same fabric', Length: '2.5 metres', Colour: 'Matching to design' },
    trouser: { Material: 'Dyed matching trouser (unstitched)', Length: '2.5 metres', Colour: 'Matching to design' }
  };

  var PRODUCTS = [
    /* ---------------------------- SUMMER ---------------------------- */
    { id: 'rd0042', code: 'RD0042', collection: 'summer', name: 'Mustard Yellow Embroidered Suit', color: 'Mustard Yellow', pieces: 2, fabric: 'Cotton Lawn', price: 4499, status: 'stock-out',
      imgs: ['https://i.ibb.co/Xk3fzLCn/RD0042a.webp', 'https://i.ibb.co/Xx7yt5MZ/RD0042b.webp', 'https://i.ibb.co/ZR8np4rs/RD0042c.webp'] },
    { id: 'rd058', code: 'RD058', collection: 'summer', name: 'Golden Mustard Embroidered Suit', color: 'Golden Mustard', pieces: 3, fabric: 'Cotton Lawn', price: 5199, status: 'sold-out',
      imgs: ['https://i.ibb.co/jZVcKvPm/RD058a.webp', 'https://i.ibb.co/hJMHdLQ9/RD058b.webp', 'https://i.ibb.co/nMDs0k1G/RD058c.webp'] },
    { id: 'rd0545', code: 'RD0545', collection: 'summer', name: 'Deep Blue Embroidered Suit', color: 'Deep Blue', pieces: 3, fabric: 'Cotton Lawn', price: 4899, status: 'stock-out',
      imgs: ['https://i.ibb.co/W4pWGynm/RD0545a.webp', 'https://i.ibb.co/C32kjgjL/RD0545b.webp', 'https://i.ibb.co/0pDG9Hqb/RD0545c.webp'] },
    { id: 'rd0556', code: 'RD0556', collection: 'summer', name: 'Lilac Glow Embroidered Suit', color: 'Lilac Glow', pieces: 3, fabric: 'Cotton Lawn', price: 5199, status: 'sold-out',
      imgs: ['https://i.ibb.co/XfQ4QGrm/RD0556a.webp', 'https://i.ibb.co/ymsB67Sj/RD0556b.webp', 'https://i.ibb.co/vCMn27LD/RD0556c.webp'] },
    { id: 'rd0561', code: 'RD0561', collection: 'summer', name: 'Dark Brown Embroidered Suit', color: 'Dark Brown', pieces: 2, fabric: 'Lawn Slub', price: 4499, status: 'stock-out',
      imgs: ['https://i.ibb.co/PGXjp9J9/RD0561a.webp', 'https://i.ibb.co/vnkdgk3/RD0561b.webp', 'https://i.ibb.co/ycJBRhDb/RD0561c.webp'] },
    { id: 'rd0572', code: 'RD0572', collection: 'summer', name: 'Teal Green Embroidered Suit', color: 'Teal Green', pieces: 3, fabric: 'Cotton Lawn', price: 5699, status: 'stock-out',
      imgs: ['https://i.ibb.co/kV7ZxXcq/RD0572a.webp', 'https://i.ibb.co/Hf3zSrFN/RD0572b.webp', 'https://i.ibb.co/v4dQGtkW/RD0572c.webp'] },
    { id: 'rd0576', code: 'RD0576', collection: 'summer', name: 'Beige Nude Embroidered Suit', color: 'Beige Nude', pieces: 3, fabric: 'Cotton Lawn', price: 4899, status: 'sold-out',
      imgs: ['https://i.ibb.co/NgBNLkXQ/RD0576a.webp', 'https://i.ibb.co/qYYNVz11/RD0576b.webp', 'https://i.ibb.co/gLq3JtfG/RD0576c.webp'] },
    { id: 'rd0582', code: 'RD0582', collection: 'summer', name: 'Ivory White Embroidered Suit', color: 'Ivory White', pieces: 3, fabric: 'Cotton Lawn', price: 5199, status: 'stock-out',
      imgs: ['https://i.ibb.co/Sw99YFgw/RD0582a.webp', 'https://i.ibb.co/hxnCCw0L/RD0582b.webp', 'https://i.ibb.co/p6h83XPL/RD0582c.webp'] },
    { id: 'rd0585', code: 'RD0585', collection: 'summer', name: 'Maroon Luxury Embroidered Suit', color: 'Maroon', pieces: 3, fabric: 'Cotton Lawn', price: 5699, status: 'sold-out',
      imgs: ['https://i.ibb.co/gFSx2VYJ/RD0585a.webp', 'https://i.ibb.co/G3nYj4CC/RD0585b.webp', 'https://i.ibb.co/kgPk6Hrx/RD0585c.webp'] },
    { id: 'rd0586', code: 'RD0586', collection: 'summer', name: 'Mint Sage Embroidered Suit', color: 'Mint Sage', pieces: 3, fabric: 'Cotton Lawn', price: 5499, status: 'stock-out',
      imgs: ['https://i.ibb.co/5WVFN8Jd/RD0586a.webp', 'https://i.ibb.co/KcJmk7Pw/RD0586b.webp', 'https://i.ibb.co/zVWX0G31/RD0586c.webp'] },
    { id: 'rd0587', code: 'RD0587', collection: 'summer', name: 'Off White Embroidered Suit', color: 'Off White', pieces: 3, fabric: 'Cotton Lawn', price: 4899, status: 'stock-out',
      imgs: ['https://i.ibb.co/ty6G5zp/RD0587a.webp', 'https://i.ibb.co/DDnxWYCf/RD0587b.webp', 'https://i.ibb.co/v4NKMQZ9/RD0587c.webp'] },
    { id: 'rd0601', code: 'RD0601', collection: 'summer', name: 'Charcoal Grey Embroidered Suit', color: 'Charcoal Grey', pieces: 3, fabric: 'Cotton Lawn', price: 5499, status: 'sold-out',
      imgs: ['https://i.ibb.co/bg2GBqgD/RD0601a.webp', 'https://i.ibb.co/s9J65MKK/RD0601b.webp', 'https://i.ibb.co/cSnvFS6H/RD0601c.webp'] },
    { id: 'rd0605', code: 'RD0605', collection: 'summer', name: 'Forest Olive Embroidered Suit', color: 'Forest Olive', pieces: 3, fabric: 'Cotton Lawn', price: 5199, status: 'stock-out',
      imgs: ['https://i.ibb.co/zWB8T8FG/RD0605a.webp', 'https://i.ibb.co/fYbzXM4p/RD0605b.webp', 'https://i.ibb.co/5hCpTMh3/RD0605c.webp'] },
    { id: 'rd0608', code: 'RD0608', collection: 'summer', name: 'Royal Blue Embroidered Suit', color: 'Royal Blue', pieces: 3, fabric: 'Cotton Lawn', price: 5199, status: 'stock-out',
      imgs: ['https://i.ibb.co/SD5k8jGR/RD0608a.webp', 'https://i.ibb.co/7Jd0rGnf/RD0608b.webp', 'https://i.ibb.co/whDLCt2z/RD0608c.webp'] },
    { id: 'rd0609', code: 'RD0609', collection: 'summer', name: 'Sapphire Blue Embroidered Suit', color: 'Sapphire Blue', pieces: 3, fabric: 'Cotton Lawn', price: 5499, status: 'sold-out',
      imgs: ['https://i.ibb.co/BDfL7mD/RD0609a.webp', 'https://i.ibb.co/0pwpChBX/RD0609b.webp', 'https://i.ibb.co/G4K9p8HQ/RD0609c.webp'] },
    { id: 'rd0611', code: 'RD0611', collection: 'summer', name: 'Peach Glow Embroidered Suit', color: 'Peach Glow', pieces: 3, fabric: 'Cotton Lawn', price: 4899, status: 'stock-out',
      imgs: ['https://i.ibb.co/39nkCQ2p/RD0611a.webp', 'https://i.ibb.co/RmqYDbk/RD0611b.webp', 'https://i.ibb.co/0jsWTp28/RD0611c.webp'] },
    { id: 'rd0612', code: 'RD0612', collection: 'summer', name: 'Peacock Blue Embroidered Suit', color: 'Peacock Blue', pieces: 3, fabric: 'Cotton Lawn', price: 4899, status: 'stock-out',
      imgs: ['https://i.ibb.co/23hWjMFb/RD0612a.webp', 'https://i.ibb.co/B5wFqV05/RD0612b.webp', 'https://i.ibb.co/wFtMCYHn/RD0612c.webp', 'https://i.ibb.co/JwKZwkJX/RD0612d.webp'] },
    { id: 'rd0613', code: 'RD0613', collection: 'summer', name: 'Classic Multi Embroidered Suit', color: 'Classic Multi', pieces: 3, fabric: 'Cotton Lawn', price: 5199, status: 'sold-out',
      imgs: ['https://i.ibb.co/xKmp4DKD/RD0613a.webp', 'https://i.ibb.co/rGt1jXWt/RD0613b.webp', 'https://i.ibb.co/ks5k02Wr/RD0613c.webp'] },
    { id: 'rd0615', code: 'RD0615', collection: 'summer', name: 'Festive Tone Embroidered Suit', color: 'Festive Tone', pieces: 3, fabric: 'Cotton Lawn', price: 5499, status: 'stock-out',
      imgs: ['https://i.ibb.co/jvx3tpx6/RD0615a.webp', 'https://i.ibb.co/b5fv5t31/RD0615b.webp'] },
    { id: 'rd06007', code: 'RD06007', collection: 'summer', name: 'Crimson Red Embroidered Suit', color: 'Crimson Red', pieces: 3, fabric: 'Cotton Lawn', price: 5699, status: 'sold-out',
      imgs: ['https://i.ibb.co/3mTvHHHZ/RD06007a.webp', 'https://i.ibb.co/Q7ZTG9g8/RD06007b.webp', 'https://i.ibb.co/Cpryvg2H/RD06007c.webp'] },

    /* ---------------------------- WINTER ---------------------------- */
    { id: 'rd001', code: 'RD 001', collection: 'winter', name: 'Off White Heavy Viscose Suit', color: 'Off White', pieces: 3, fabric: 'Heavy Viscose', price: 6899, status: 'stock-out',
      imgs: ['https://i.ibb.co/TBfjb5f7/RD-001-visco-a.webp', 'https://i.ibb.co/jsKZ3Ry/RD-001-visco-b.webp', 'https://i.ibb.co/RGcRSBDQ/RD-001-visco-c.webp'] },
    { id: 'rd002', code: 'RD 002', collection: 'winter', name: 'Maroon Heavy Viscose Suit', color: 'Maroon', pieces: 3, fabric: 'Heavy Viscose', price: 6599, status: 'stock-out',
      imgs: ['https://i.ibb.co/6923q4m/RD-002-visco-a.webp', 'https://i.ibb.co/Yrwdxf6/RD-002-visco-b.webp', 'https://i.ibb.co/XfZtWLTq/RD-002-visco-c.webp'] },
    { id: 'rd003', code: 'RD 003', collection: 'winter', name: 'Teal Green Winter Khaddar Suit', color: 'Teal Green', pieces: 3, fabric: 'Winter Khaddar', price: 5799, status: 'stock-out',
      imgs: ['https://i.ibb.co/39Drfbz4/RD-003-khaddar-a.webp', 'https://i.ibb.co/gMzqh7jN/RD-003-khaddar-b.webp', 'https://i.ibb.co/YF5HtcfH/RD-003-khaddar-c.webp'] },
    { id: 'rd005', code: 'RD 005', collection: 'winter', name: 'Brown Warm Dhank Suit', color: 'Brown', pieces: 3, fabric: 'Warm Dhank', price: 4999, status: 'stock-out',
      imgs: ['https://i.ibb.co/Y7WPHnNX/RD-005-dhank-a.webp', 'https://i.ibb.co/5XfSKFyt/RD-005-dhank-b.webp', 'https://i.ibb.co/HD23MYL3/RD-005-dhank-c.webp'] },
    { id: 'rd006', code: 'RD 006', collection: 'winter', name: 'Purple Heavy Viscose Suit', color: 'Purple', pieces: 3, fabric: 'Heavy Viscose', price: 6599, status: 'stock-out',
      imgs: ['https://i.ibb.co/DPXTcMrJ/RD-006-visco-a.webp', 'https://i.ibb.co/zhyFQYYp/RD-006-visco-b.webp', 'https://i.ibb.co/z3nZxwc/RD-006-visco-c.webp'] },
    { id: 'rd008', code: 'RD 008', collection: 'winter', name: 'Charcoal Grey Heavy Viscose Suit', color: 'Charcoal Grey', pieces: 3, fabric: 'Heavy Viscose', price: 6799, status: 'stock-out',
      imgs: ['https://i.ibb.co/B230WDHY/RD-008-visco-a.webp', 'https://i.ibb.co/RkLK7Jf9/RD-008-visco-b.webp', 'https://i.ibb.co/3gD7p79/RD-008-visco-c.webp'] },
    { id: 'rd009', code: 'RD 009', collection: 'winter', name: 'Tea Pink Warm Dhank Suit', color: 'Tea Pink', pieces: 3, fabric: 'Warm Dhank', price: 5399, status: 'stock-out',
      imgs: ['https://i.ibb.co/23KqcGTz/RD-009-dhank-a.webp', 'https://i.ibb.co/TMP4J1YC/RD-009-dhank-b.webp', 'https://i.ibb.co/DDvLYDhk/RD-009-dhank-c.webp'] },
    { id: 'rd010', code: 'RD 010', collection: 'winter', name: 'Navy Blue Warm Dhank Suit', color: 'Navy Blue', pieces: 3, fabric: 'Warm Dhank', price: 5199, status: 'stock-out',
      imgs: ['https://i.ibb.co/0pJ5gtWf/RD-010dhank-a.webp', 'https://i.ibb.co/JFbrP6m4/RD-010dhank-b.webp', 'https://i.ibb.co/BHGTdjHm/RD-010dhank-c.webp'] },
    { id: 'rd011', code: 'RD 011', collection: 'winter', name: 'Deep Green Winter Khaddar Suit', color: 'Deep Green', pieces: 3, fabric: 'Winter Khaddar', price: 5999, status: 'stock-out',
      imgs: ['https://i.ibb.co/zLpzL3H/RD-011-Khaddar-a.webp', 'https://i.ibb.co/SXnhhTDF/RD-011-Khaddar-b.webp', 'https://i.ibb.co/HffbVRgD/RD-011-Khaddar-c.webp'] },
    { id: 'rd0162', code: 'RD 0162', collection: 'winter', name: 'Mustard Yellow Winter Khaddar Suit', color: 'Mustard Yellow', pieces: 3, fabric: 'Winter Khaddar', price: 5999, status: 'stock-out',
      imgs: ['https://i.ibb.co/hTxxjdp/RD-0162-Khaddar-a.webp', 'https://i.ibb.co/LzcM0v7q/RD-0162-Khaddar-b.webp', 'https://i.ibb.co/Y4zPcPLC/RD-0162-Khaddar-c.webp'] },
    { id: 'rd0253', code: 'RD 0253', collection: 'winter', name: 'Peach Warm Dhank Suit', color: 'Peach', pieces: 3, fabric: 'Warm Dhank', price: 5599, status: 'stock-out',
      imgs: ['https://i.ibb.co/5gcnxTwX/RD-0253-dannak-a.webp', 'https://i.ibb.co/Y7yhxBcs/RD-0253-dannak-b.webp', 'https://i.ibb.co/7Jy2RYQb/RD-0253-dannak-c.webp'] },
    { id: 'rd0265', code: 'RD 0265', collection: 'winter', name: 'Olive Green Heavy Viscose Suit', color: 'Olive Green', pieces: 3, fabric: 'Heavy Viscose', price: 6599, status: 'stock-out',
      imgs: ['https://i.ibb.co/nNL8V4BW/RD-0265-visco-a.webp', 'https://i.ibb.co/MDgpMvBj/RD-0265-visco-b.webp', 'https://i.ibb.co/HDgdhpbG/RD-0265-visco-c.webp'] },
    { id: 'rd0329', code: 'RD 0329', collection: 'winter', name: 'Black Heavy Viscose Suit', color: 'Black', pieces: 3, fabric: 'Heavy Viscose', price: 6699, status: 'stock-out',
      imgs: ['https://i.ibb.co/NdyjjYdx/RD-0329-visco-a.webp', 'https://i.ibb.co/TD212Js7/RD-0329-visco-b.webp', 'https://i.ibb.co/6RnKYXBk/RD-0329-visco-c.webp', 'https://i.ibb.co/xKZpx3rf/RD-0329-visco-d.webp'] },
    { id: 'rd0330', code: 'RD 0330', collection: 'winter', name: 'Emerald Green Heavy Viscose Suit', color: 'Emerald Green', pieces: 3, fabric: 'Heavy Viscose', price: 6699, status: 'stock-out',
      imgs: ['https://i.ibb.co/1tCj8xqC/RD-0330-visco-a.webp', 'https://i.ibb.co/wFCBsGvH/RD-0330-visco-b.webp', 'https://i.ibb.co/gFcYzWNp/RD-0330-visco-c.webp', 'https://i.ibb.co/nNFRQvVh/RD-0330-visco-d.webp'] },
    { id: 'rd0336', code: 'RD 0336', collection: 'winter', name: 'Olive Green Winter Khaddar Suit', color: 'Olive Green', pieces: 3, fabric: 'Winter Khaddar', price: 5999, status: 'stock-out',
      imgs: ['https://i.ibb.co/hxZxK7cd/RD-0336-khaddar-a.webp', 'https://i.ibb.co/YTf8ffC6/RD-0336-khaddar-b.webp', 'https://i.ibb.co/pj3Pmvc1/RD-0336-khaddar-c.webp', 'https://i.ibb.co/FkvDWTgk/RD-0336-khaddar-d.webp'] },
    { id: 'rd0363', code: 'RD 0363', collection: 'winter', name: 'Navy Blue Warm Dhank Suit', color: 'Navy Blue', pieces: 3, fabric: 'Warm Dhank', price: 5599, status: 'stock-out',
      imgs: ['https://i.ibb.co/JRb3pBN2/RD-0363-dhank-a.webp', 'https://i.ibb.co/5W2SbzC5/RD-0363-dhank-b.webp', 'https://i.ibb.co/MDFmjpF5/RD-0363-dhank-c.webp'] },
    { id: 'rd0395', code: 'RD 0395', collection: 'winter', name: 'Black Warm Dhank Suit', color: 'Black', pieces: 3, fabric: 'Warm Dhank', price: 5999, status: 'stock-out',
      imgs: ['https://i.ibb.co/QvQtNf0G/RD-0395-dhank-a.webp', 'https://i.ibb.co/Txs5DFcP/RD-0395-dhank-b.webp', 'https://i.ibb.co/XrPJ6TST/RD-0395-dhank-c.webp'] },
    { id: 'rd0417', code: 'RD 0417', collection: 'winter', name: 'Mustard Yellow Warm Dhank Suit', color: 'Mustard Yellow', pieces: 3, fabric: 'Warm Dhank', price: 5599, status: 'stock-out',
      imgs: ['https://i.ibb.co/RRQhWBz/RD-0417-dhank-a.webp', 'https://i.ibb.co/hRSXwpRL/RD-0417-dhank-b.webp', 'https://i.ibb.co/932kRJxY/RD-0417-dhank-c.webp'] },
    { id: 'rd0421', code: 'RD 0421', collection: 'winter', name: 'Magenta Heavy Viscose Suit', color: 'Magenta', pieces: 3, fabric: 'Heavy Viscose', price: 6699, status: 'stock-out',
      imgs: ['https://i.ibb.co/d4Mqbpd0/RD-0421-visco-a.webp', 'https://i.ibb.co/krMjG6T/RD-0421-visco-b.webp', 'https://i.ibb.co/pBC7GBP7/RD-0421-visco-c.webp', 'https://i.ibb.co/tMw9SZ8d/RD-0421-visco-d.webp'] },

    /* ---------------------------- PRINTED ---------------------------- */
    { id: 'rdk101', code: 'CODE K 101', collection: 'printed', season: 'winter', name: 'Chocolate Brown Printed Khaddar Suit', color: 'Chocolate Brown', pieces: 3, fabric: 'Winter Khaddar', price: 2500, status: 'in-stock',
      imgs: ['https://i.ibb.co/dw2ndqsq/CODE-K-101.webp', 'https://i.ibb.co/3mJ0qD5n/CODE-K-101-a.webp', 'https://i.ibb.co/B26c62hW/CODE-K-101-b.webp', 'https://i.ibb.co/Wv8C4PQm/CODE-K-101-c.webp'] },
    { id: 'rdk102', code: 'CODE K 102', collection: 'printed', season: 'winter', name: 'Coral Orange Printed Khaddar Suit', color: 'Coral Orange', pieces: 3, fabric: 'Winter Khaddar', price: 2500, status: 'in-stock',
      imgs: ['https://i.ibb.co/k60RsZ4m/CODE-K-102.webp', 'https://i.ibb.co/ch28PXGk/CODE-K-102-a.webp', 'https://i.ibb.co/zHHnyP2z/CODE-K-102-b.webp', 'https://i.ibb.co/pBmyfgzJ/CODE-K-102-c.webp'] },
    { id: 'rdk103', code: 'CODE K 103', collection: 'printed', season: 'winter', name: 'Black Leaf Printed Khaddar Suit', color: 'Black', pieces: 3, fabric: 'Winter Khaddar', price: 2500, status: 'stock-out',
      imgs: ['https://i.ibb.co/w8fzHFH/CODE-K-103.webp', 'https://i.ibb.co/6RwG4hwL/CODE-K-103-a.webp', 'https://i.ibb.co/Kj0Nqxtv/CODE-K-103-b.webp', 'https://i.ibb.co/gZgszTCb/CODE-K-103-c.webp'] },
    { id: 'rdk104', code: 'CODE K 104', collection: 'printed', season: 'winter', name: 'Lilac Pink Printed Khaddar Suit', color: 'Lilac Pink', pieces: 3, fabric: 'Winter Khaddar', price: 2500, status: 'stock-out',
      imgs: ['https://i.ibb.co/jZfRWPDt/CODE-K-104.webp', 'https://i.ibb.co/2Yjnbf3h/CODE-K-104-a.webp', 'https://i.ibb.co/1JjY6xJk/CODE-K-104-b.webp', 'https://i.ibb.co/Kx7m7N88/CODE-K-104-c.webp'] },
    { id: 'rdk105', code: 'CODE K 105', collection: 'printed', season: 'winter', name: 'Smoke Grey Printed Khaddar Suit', color: 'Smoke Grey', pieces: 3, fabric: 'Winter Khaddar', price: 2500, status: 'stock-out',
      imgs: ['https://i.ibb.co/pv1VzLr7/CODE-K-105.webp', 'https://i.ibb.co/7Nv4rsC1/CODE-K-105-a.webp', 'https://i.ibb.co/bgnZV4sM/CODE-K-105-b.webp'] },
    { id: 'rdd101', code: 'CODE D 101', collection: 'printed', season: 'winter', name: 'Mustard Yellow Printed Dhank Suit', color: 'Mustard Yellow', pieces: 3, fabric: 'Warm Dhank', price: 2500, status: 'in-stock',
      imgs: ['https://i.ibb.co/kV69vFTw/CODE-D-101.webp', 'https://i.ibb.co/N6PrwDMr/CODE-D-101-1.webp'] },
    { id: 'rdd102', code: 'CODE D 102', collection: 'printed', season: 'winter', name: 'Sage Green Printed Dhank Suit', color: 'Sage Green', pieces: 3, fabric: 'Warm Dhank', price: 2500, status: 'in-stock',
      imgs: ['https://i.ibb.co/7twd5Yn0/CODE-D-102.webp', 'https://i.ibb.co/fzDHxNCM/CODE-D-102-1.webp', 'https://i.ibb.co/k6hjhFC9/CODE-D-102b.webp'] },
    { id: 'rdd103', code: 'CODE D 103', collection: 'printed', season: 'winter', name: 'Aubergine Purple Printed Dhank Suit', color: 'Aubergine Purple', pieces: 3, fabric: 'Warm Dhank', price: 2500, status: 'in-stock',
      imgs: ['https://i.ibb.co/vMMNY4x/CODE-D-103.webp', 'https://i.ibb.co/vv1rdZmW/CODE-D-103-1.webp', 'https://i.ibb.co/0yPqmK6C/CODE-D-103a.webp'] },
    { id: 'rdd104', code: 'CODE D 104', collection: 'printed', season: 'winter', name: 'Navy Blue Printed Dhank Suit', color: 'Navy Blue', pieces: 3, fabric: 'Warm Dhank', price: 2500, status: 'in-stock',
      imgs: ['https://i.ibb.co/8D8VmHkB/CODE-D-104.webp', 'https://i.ibb.co/tPvdgfC1/CODE-D-104-1.webp', 'https://i.ibb.co/gFBZHcPR/CODE-D-104a.webp'] },
    { id: 'rdd105', code: 'CODE D 105', collection: 'printed', season: 'winter', name: 'Black Floral Printed Dhank Suit', color: 'Black', pieces: 3, fabric: 'Warm Dhank', price: 2500, status: 'in-stock',
      imgs: ['https://i.ibb.co/tMkVgd7R/CODE-D-105.webp', 'https://i.ibb.co/LDgvK8TG/CODE-D-105-1.webp', 'https://i.ibb.co/PZQCmWQ7/CODE-D-105a.webp'] },
    { id: 'rdd106', code: 'CODE D 106', collection: 'printed', season: 'winter', name: 'Soft Beige Printed Dhank Suit', color: 'Soft Beige', pieces: 3, fabric: 'Warm Dhank', price: 2500, status: 'in-stock',
      imgs: ['https://i.ibb.co/pjV1Wjcp/CODE-D-106.webp', 'https://i.ibb.co/zTb0bR1v/CODE-D-106-1.webp', 'https://i.ibb.co/RpGvHgL1/CODE-D-106a.webp'] },
    { id: 'rdd107', code: 'CODE D 107', collection: 'printed', season: 'winter', name: 'Red Floral Printed Dhank Suit', color: 'Red', pieces: 3, fabric: 'Warm Dhank', price: 2500, status: 'in-stock',
      imgs: ['https://i.ibb.co/TBQnddDy/CODE-D-107.webp', 'https://i.ibb.co/FkTvvMbr/7A.webp'] },
    { id: 'rdd108', code: 'CODE D 108', collection: 'printed', season: 'winter', name: 'Dusty Rose Printed Dhank Suit', color: 'Dusty Rose', pieces: 3, fabric: 'Warm Dhank', price: 2500, status: 'in-stock',
      imgs: ['https://i.ibb.co/xqmDcpVx/CODE-D-108.webp', 'https://i.ibb.co/jqtJ8ks/8A.webp'] },
    { id: 'rdc101', code: 'CODE C 101', collection: 'printed', season: 'winter', name: 'Sky Blue Embroidered Chiffon Suit', color: 'Sky Blue', pieces: 3, fabric: 'Embroidered Chiffon', price: 2300, status: 'in-stock',
      imgs: ['https://i.ibb.co/N2L4RwcX/CODE-C-101.webp', 'https://i.ibb.co/rG3BnYGr/CODE-C-101-a.webp'] },
    { id: 'rdc102', code: 'CODE C 102', collection: 'printed', season: 'winter', name: 'Bottle Green Embroidered Chiffon Suit', color: 'Bottle Green', pieces: 3, fabric: 'Embroidered Chiffon', price: 2300, status: 'in-stock',
      imgs: ['https://i.ibb.co/pjvY6NM2/CODE-C-102.webp', 'https://i.ibb.co/2YmVYCfm/CODE-C-102-a.webp'] },
    { id: 'rdc103', code: 'CODE C 103', collection: 'printed', season: 'winter', name: 'Maroon Embroidered Chiffon Suit', color: 'Maroon', pieces: 3, fabric: 'Embroidered Chiffon', price: 2300, status: 'in-stock',
      imgs: ['https://i.ibb.co/zVm7mcWC/CODE-C-103.webp', 'https://i.ibb.co/DDmKQ68L/CODE-C-103-a.webp'] },
    { id: 'rdc104', code: 'CODE C 104', collection: 'printed', season: 'winter', name: 'Mustard Yellow Embroidered Chiffon Suit', color: 'Mustard Yellow', pieces: 3, fabric: 'Embroidered Chiffon', price: 2300, status: 'in-stock',
      imgs: ['https://i.ibb.co/FqnsD3Kk/CODE-C-104.webp', 'https://i.ibb.co/twphKxMJ/CODE-C-104-a.webp'] },
    { id: 'rdc105', code: 'CODE C 105', collection: 'printed', season: 'winter', name: 'Slate Grey Embroidered Chiffon Suit', color: 'Slate Grey', pieces: 3, fabric: 'Embroidered Chiffon', price: 2300, status: 'in-stock',
      imgs: ['https://i.ibb.co/SwQgKH2b/CODE-C-105.webp', 'https://i.ibb.co/5hthD1y7/CODE-C-105-a.webp'] },
     { id: 'len101', code: 'LEN-101', collection: 'printed', season: 'winter', name: 'Mustard Lilen 3 Piece Suit', color: 'Mustard', pieces: 3, fabric: 'Lilen', price: 2300, status: 'in-stock',
      imgs: ['https://i.ibb.co/cc0THVzb/1.webp', 'https://i.ibb.co/60kptLLk/1a.webp', 'https://i.ibb.co/bM4h3PTW/1aa.webp'] },
    { id: 'len102', code: 'LEN-102', collection: 'printed', season: 'winter', name: 'Black Floral Lilen 3 Piece Suit', color: 'Black', pieces: 3, fabric: 'Lilen', price: 2300, status: 'in-stock',
      imgs: ['https://i.ibb.co/dsHS7gnY/2.webp', 'https://i.ibb.co/RGk78F8r/2a.webp', 'https://i.ibb.co/s9mWh27p/2aa.webp'] },
    { id: 'len103', code: 'LEN-103', collection: 'printed', season: 'winter', name: 'Brown Floral Lilen 3 Piece Suit', color: 'Brown', pieces: 3, fabric: 'Lilen', price: 2300, status: 'in-stock',
      imgs: ['https://i.ibb.co/whgGDWg9/3.webp', 'https://i.ibb.co/v4MShQcj/3a.webp', 'https://i.ibb.co/rRHq9nNp/3aa.webp', 'https://i.ibb.co/HfZYcths/3aaa.webp'] },
    { id: 'len104', code: 'LEN-104', collection: 'printed', season: 'winter', name: 'Teal Tulip Lilen 3 Piece Suit', color: 'Teal', pieces: 3, fabric: 'Lilen', price: 2300, status: 'in-stock',
      imgs: ['https://i.ibb.co/pjDWJFPJ/4.webp', 'https://i.ibb.co/Q7kF3jZn/4a.webp', 'https://i.ibb.co/tTbShtD0/4aa.webp', 'https://i.ibb.co/z39Wjyp/4aaa.webp'] },
    { id: 'len105', code: 'LEN-105', collection: 'printed', season: 'winter', name: 'Dark Brown Lily Lilen 3 Piece Suit', color: 'Dark Brown', pieces: 3, fabric: 'Lilen', price: 2300, status: 'in-stock',
      imgs: ['https://i.ibb.co/mLBgN8h/5.webp', 'https://i.ibb.co/gbZ0zZ5G/5a.webp', 'https://i.ibb.co/KxxB9KLv/5aa.webp', 'https://i.ibb.co/MqRTccD/5aaa.webp'] },
    { id: 'len201', code: 'LEN-201', collection: 'printed', season: 'winter', name: 'Mustard Floral Lilen 2 Piece Suit', color: 'Mustard', pieces: 2, fabric: 'Lilen', price: 1500, status: 'in-stock',
      imgs: ['https://i.ibb.co/60Bc5wqF/1.webp', 'https://i.ibb.co/0RSzjYvQ/1a.webp', 'https://i.ibb.co/YBHWB3dw/1aa.webp', 'https://i.ibb.co/35D13mN7/1aaa.webp'] },
    { id: 'len202', code: 'LEN-202', collection: 'printed', season: 'winter', name: 'Yellow Paisley Lilen 2 Piece Suit', color: 'Yellow', pieces: 2, fabric: 'Lilen', price: 1500, status: 'in-stock',
      imgs: ['https://i.ibb.co/xSdTkcx0/2.webp', 'https://i.ibb.co/qYnmptcv/2a.webp', 'https://i.ibb.co/mrbTpSxV/2aa.webp', 'https://i.ibb.co/DHr7wGD8/2aaa.webp'] },
    { id: 'len203', code: 'LEN-203', collection: 'printed', season: 'winter', name: 'Black Orange Floral Lilen 2 Piece Suit', color: 'Black', pieces: 2, fabric: 'Lilen', price: 1500, status: 'in-stock',
      imgs: ['https://i.ibb.co/C5NK05sH/3.webp', 'https://i.ibb.co/v6p0KwQ9/3a.webp', 'https://i.ibb.co/HDhG3nVm/3aa.webp', 'https://i.ibb.co/6RZvTCc8/3aaa.webp'] },
    { id: 'len204', code: 'LEN-204', collection: 'printed', season: 'winter', name: 'Yellow Floral Palazzo Lilen 2 Piece Suit', color: 'Yellow', pieces: 2, fabric: 'Lilen', price: 1500, status: 'in-stock',
      imgs: ['https://i.ibb.co/JVBrkVn/4.webp', 'https://i.ibb.co/cSt006Fb/4a.webp', 'https://i.ibb.co/G40hSrSf/4aa.webp', 'https://i.ibb.co/G41DdBBr/4aaa.webp'] },
    { id: 'len205', code: 'LEN-205', collection: 'printed', season: 'winter', name: 'Green Floral Lilen 2 Piece Suit', color: 'Bottle Green', pieces: 2, fabric: 'Lilen', price: 1500, status: 'in-stock',
      imgs: ['https://i.ibb.co/DDBxxbmY/5.webp', 'https://i.ibb.co/w8SP6sk/5a.webp', 'https://i.ibb.co/k2dtBpYL/5aa.webp', 'https://i.ibb.co/n8q0FMyb/5aaa.webp'] },
    { id: 'len206', code: 'LEN-206', collection: 'printed', season: 'winter', name: 'Red Floral Lilen 2 Piece Suit', color: 'Red', pieces: 2, fabric: 'Lilen', price: 1500, status: 'in-stock',
      imgs: ['https://i.ibb.co/ZpLcQHMw/6.webp', 'https://i.ibb.co/DPpMDQft/6a.webp', 'https://i.ibb.co/0j5Wj07s/6aa.webp', 'https://i.ibb.co/7NWzPBbz/6aaa.webp'] },

    { id: 'kh101', code: 'KH-101', collection: 'printed', season: 'winter', name: 'Red Floral Printed Khaddar Suit', color: 'Cream', pieces: 3, fabric: 'Winter Khaddar', price: 2500, status: 'in-stock',
      imgs: ['https://i.ibb.co/zhkfKtm0/1.webp', 'https://i.ibb.co/C5wn8MC9/1a.webp', 'https://i.ibb.co/zVy6CwFH/1aa.webp'] },

    { id: 'kh102', code: 'KH-102', collection: 'printed', season: 'winter', name: 'Lime Green Floral Printed Khaddar Suit', color: 'Lime Green', pieces: 3, fabric: 'Winter Khaddar', price: 2500, status: 'in-stock',
      imgs: ['https://i.ibb.co/bRr9QFV9/2.webp', 'https://i.ibb.co/4w8CQKzZ/2a.webp', 'https://i.ibb.co/Gv4k8xrd/2aa.webp'] },

    { id: 'kh103', code: 'KH-103', collection: 'printed', season: 'winter', name: 'Rust Floral Printed Khaddar Suit', color: 'Rust', pieces: 3, fabric: 'Winter Khaddar', price: 2500, status: 'in-stock',
      imgs: ['https://i.ibb.co/5XwjszcK/3.webp', 'https://i.ibb.co/jZj2T2Jx/3a.webp', 'https://i.ibb.co/DPqVWZQD/3aa.webp'] },

    { id: 'kh104', code: 'KH-104', collection: 'printed', season: 'winter', name: 'Mustard Peony Printed Khaddar Suit', color: 'Mustard', pieces: 3, fabric: 'Winter Khaddar', price: 2500, status: 'in-stock',
      imgs: ['https://i.ibb.co/fV5vMkPF/4.webp', 'https://i.ibb.co/6RcYbQYM/4a.webp', 'https://i.ibb.co/zhFpqQ8P/4aa.webp'] },

    { id: 'kh105', code: 'KH-105', collection: 'printed', season: 'winter', name: 'Chocolate Brown Floral Printed Khaddar Suit', color: 'Brown', pieces: 3, fabric: 'Winter Khaddar', price: 2500, status: 'in-stock',
      imgs: ['https://i.ibb.co/jPqsQvnj/5.webp', 'https://i.ibb.co/SXP98rTB/5a.webp', 'https://i.ibb.co/Q30Msyrx/5aa.webp'] },

    { id: 'kh201', code: 'KH-201', collection: 'printed', season: 'winter', name: 'Wine Leaf Printed Khaddar 2 Piece Suit', color: 'Wine', pieces: 2, fabric: 'Winter Khaddar', price: 1700, status: 'in-stock',
      imgs: ['https://i.ibb.co/YFJ9zR8w/1.webp', 'https://i.ibb.co/67rhdczM/1a.webp'] },

    { id: 'kh202', code: 'KH-202', collection: 'printed', season: 'winter', name: 'Blue Ikat Printed Khaddar 2 Piece Suit', color: 'Blue', pieces: 2, fabric: 'Winter Khaddar', price: 1700, status: 'in-stock',
      imgs: ['https://i.ibb.co/Xrz02qDt/2.webp', 'https://i.ibb.co/WvZD6RkB/2a.webp'] },

    { id: 'kh203', code: 'KH-203', collection: 'printed', season: 'winter', name: 'Mustard Sunflower Printed Khaddar 2 Piece Suit', color: 'Mustard', pieces: 2, fabric: 'Winter Khaddar', price: 1700, status: 'in-stock',
      imgs: ['https://i.ibb.co/PvWTh1pY/3.webp', 'https://i.ibb.co/27ChGqfR/3a.webp'] },

    { id: 'kh204', code: 'KH-204', collection: 'printed', season: 'winter', name: 'Navy Ikat Printed Khaddar 2 Piece Suit', color: 'Navy Blue', pieces: 2, fabric: 'Winter Khaddar', price: 1700, status: 'in-stock',
      imgs: ['https://i.ibb.co/2LTHG7r/4.webp', 'https://i.ibb.co/Kx3ZgSGD/4a.webp'] },

    { id: 'kh205', code: 'KH-205', collection: 'printed', season: 'winter', name: 'Rust Leaf Printed Khaddar 2 Piece Suit', color: 'Rust', pieces: 2, fabric: 'Winter Khaddar', price: 1700, status: 'in-stock',
      imgs: ['https://i.ibb.co/xKX3zVgr/5.webp', 'https://i.ibb.co/V0JvxRpF/5a.webp'] },

    { id: 'kh206', code: 'KH-206', collection: 'printed', season: 'winter', name: 'Steel Blue Leaf Printed Khaddar 2 Piece Suit', color: 'Steel Blue', pieces: 2, fabric: 'Winter Khaddar', price: 1700, status: 'in-stock',
      imgs: ['https://i.ibb.co/tTpH2jW5/6.webp', 'https://i.ibb.co/bgZy5Vrk/6a.webp'] },

    { id: 'kh207', code: 'KH-207', collection: 'printed', season: 'winter', name: 'Grey Ikat Printed Khaddar 2 Piece Suit', color: 'Grey', pieces: 2, fabric: 'Winter Khaddar', price: 1700, status: 'in-stock',
      imgs: ['https://i.ibb.co/GQZGNDH2/7.webp', 'https://i.ibb.co/dCzPpML/7a.webp'] },

    { id: 'kh208', code: 'KH-208', collection: 'printed', season: 'winter', name: 'Black Leaf Printed Khaddar 2 Piece Suit', color: 'Black', pieces: 2, fabric: 'Winter Khaddar', price: 1700, status: 'in-stock',
      imgs: ['https://i.ibb.co/DP7pt1Cm/8.webp', 'https://i.ibb.co/B2ZGD0Fd/8a.webp'] },

    { id: 'kh209', code: 'KH-209', collection: 'printed', season: 'winter', name: 'Black Geometric Printed Khaddar 2 Piece Suit', color: 'Black', pieces: 2, fabric: 'Winter Khaddar', price: 1700, status: 'in-stock',
      imgs: ['https://i.ibb.co/N2tWNfp3/9.webp', 'https://i.ibb.co/78QhXXD/9a.webp'] },

    { id: 'dh201', code: 'DH-201', collection: 'printed', season: 'winter', name: 'Magenta Chevron Printed Dhank 2 Piece Suit', color: 'Magenta', pieces: 2, fabric: 'Warm Dhank', price: 1600, status: 'in-stock',
      imgs: ['https://i.ibb.co/dwN8DCXj/1.webp', 'https://i.ibb.co/xSgvn2pj/1a.webp'] },

    { id: 'dh202', code: 'DH-202', collection: 'printed', season: 'winter', name: 'Black Rose Printed Dhank 2 Piece Suit', color: 'Black', pieces: 2, fabric: 'Warm Dhank', price: 1600, status: 'in-stock',
      imgs: ['https://i.ibb.co/k2Z10DN0/2.webp', 'https://i.ibb.co/fGPxFhrY/2a.webp'] },

    { id: 'dh203', code: 'DH-203', collection: 'printed', season: 'winter', name: 'Taupe Grey Floral Printed Dhank 2 Piece Suit', color: 'Taupe Grey', pieces: 2, fabric: 'Warm Dhank', price: 1600, status: 'in-stock',
      imgs: ['https://i.ibb.co/knYJjjJ/3.webp', 'https://i.ibb.co/C3LBBvMT/3a.webp'] },

    { id: 'dh204', code: 'DH-204', collection: 'printed', season: 'winter', name: 'Olive Green Lotus Printed Dhank 2 Piece Suit', color: 'Olive Green', pieces: 2, fabric: 'Warm Dhank', price: 1600, status: 'in-stock',
      imgs: ['https://i.ibb.co/Mk1GvQ6T/4.webp', 'https://i.ibb.co/kVQ8QwhP/4a.webp'] }

   ];

  var LEGACY_IDS = {
    '1': 'rd0042', '2': 'rd058', '3': 'rd0545', '4': 'rd0556', '5': 'rd0561',
    '6': 'rd0572', '7': 'rd0576', '8': 'rd0582', '9': 'rd0585', '10': 'rd0586',
    '11': 'rd0587', '12': 'rd0601', '13': 'rd0605', '14': 'rd0607', '15': 'rd0609',
    '16': 'rd0611', '17': 'rd0612', '18': 'rd0613', '19': 'rd0615', '20': 'rd06007'
  };

  var COLLECTIONS = {
    summer: { key: 'summer', label: 'Summer Collection', page: 'summer.html', tagline: 'Breathable lawn and slub suits with multi-head thread embroidery.', spec: SUMMER_SPEC },
    winter: { key: 'winter', label: 'Winter Collection', page: 'winter.html', tagline: 'Warm viscose, khaddar and dhank suits for the cold season.', spec: WINTER_SPEC },
    printed: { key: 'printed', label: 'Printed Collection', page: 'printed.html', tagline: 'Digital prints on premium fabric, in summer and winter editions.', spec: SUMMER_SPEC }
  };

  function winterShirtSpec(p) {
    return { Material: 'Premium ' + p.fabric.toLowerCase(), Length: '3 metres', Work: 'Multi-head thread embroidery on front & sleeves' };
  }

  var API = {
    all: function () { return PRODUCTS.slice(); },
    byCollection: function (key) { return PRODUCTS.filter(function (p) { return p.collection === key; }); },
    get: function (id) {
      if (!id) return null;
      var key = String(id).trim().toLowerCase();
      if (LEGACY_IDS[key]) key = LEGACY_IDS[key];
      var found = PRODUCTS.filter(function (p) { return p.id === key; })[0];
      if (found) return found;
      var flat = key.replace(/[\s-]/g, '');
      return PRODUCTS.filter(function (p) { return p.code.replace(/[\s-]/g, '').toLowerCase() === flat; })[0] || null;
    },
    collection: function (key) { return COLLECTIONS[key] || null; },
    specs: function (p) {
      var printed = p.collection === 'printed';
      var isWinter = p.collection === 'winter' || (printed && p.season === 'winter');
      var base = printed ? (isWinter ? WINTER_SPEC : SUMMER_SPEC) : COLLECTIONS[p.collection].spec;
      var shirt = printed
        ? { Material: 'Premium ' + p.fabric.toLowerCase(), Length: '3 metres', Work: 'Digital print' }
        : (isWinter ? winterShirtSpec(p) : base.shirt);
      var out = [{ title: 'Shirt fabric', rows: shirt }];
      var same = printed ? { Material: 'Premium ' + p.fabric.toLowerCase(), Length: '2.5 metres', Colour: 'Matching to design' } : null;
      if (p.pieces === 3) out.push({ title: 'Dupatta fabric', rows: printed ? same : base.dupatta });
      out.push({ title: 'Trouser fabric', rows: printed ? same : base.trouser });
      return out;
    },
    search: function (query) {
      var q = String(query || '').trim().toLowerCase();
      if (!q) return [];
      var terms = q.split(/\s+/);
      return PRODUCTS.filter(function (p) {
        var hay = [p.code, p.name, p.color, p.fabric, p.collection, p.pieces + ' pcs', p.pieces + ' piece'].join(' ').toLowerCase().replace(/\s+/g, ' ');
        var flat = hay.replace(/[\s-]/g, '');
        return terms.every(function (t) { return hay.indexOf(t) > -1 || flat.indexOf(t.replace(/[\s-]/g, '')) > -1; });
      });
    },
    related: function (p, limit) {
      var n = limit || 4;
      // Sab se pehle usi type ke design: same collection + same fabric + same pieces,
      // phir same fabric, phir same pieces, phir baqi. In-stock suits pehle.
      function tier(x) {
        var sameColl = x.collection === p.collection && (x.season || '') === (p.season || '');
        var sameFab = x.fabric === p.fabric;
        var samePcs = x.pieces === p.pieces;
        if (sameColl && sameFab && samePcs) return 1;
        if (sameColl && sameFab) return 2;
        if (sameColl && samePcs) return 3;
        if (sameColl) return 4;
        if (samePcs) return 5;
        return 6;
      }
      var list = PRODUCTS.filter(function (x) { return x.id !== p.id; }).map(function (x, idx) {
        return { x: x, score: tier(x) * 10 + (x.status === 'in-stock' ? 0 : 5), idx: idx };
      });
      list.sort(function (a, b) { return a.score - b.score || a.idx - b.idx; });
      return list.slice(0, n).map(function (r) { return r.x; });
    }
  };

  root.RD_PRODUCTS = API;
})(window);
