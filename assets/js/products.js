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
    { id: 'rd0042', code: 'RD0042', collection: 'summer', name: 'Mustard Yellow Embroidered Suit', color: 'Mustard Yellow', pieces: 2, fabric: 'Cotton Lawn', price: 4499, status: 'in-stock',
      imgs: ['https://i.ibb.co/fGVWJRp8/RD0042a.jpg', 'https://i.ibb.co/YTw1L01y/RD0042b.jpg', 'https://i.ibb.co/BVYm8mQt/RD0042c.jpg'] },
    { id: 'rd058', code: 'RD058', collection: 'summer', name: 'Golden Mustard Embroidered Suit', color: 'Golden Mustard', pieces: 3, fabric: 'Cotton Lawn', price: 5199, status: 'sold-out',
      imgs: ['https://i.ibb.co/RkQJm1HY/RD058a.jpg', 'https://i.ibb.co/2VMnKYR/RD058b.jpg', 'https://i.ibb.co/cKF72dgX/RD058c.jpg'] },
    { id: 'rd0545', code: 'RD0545', collection: 'summer', name: 'Deep Blue Embroidered Suit', color: 'Deep Blue', pieces: 3, fabric: 'Cotton Lawn', price: 4899, status: 'in-stock',
      imgs: ['https://i.ibb.co/MyRsgCL2/RD0545a.jpg', 'https://i.ibb.co/Fvgqm0c/RD0545b.jpg', 'https://i.ibb.co/qYV3yPR2/RD0545c.jpg'] },
    { id: 'rd0556', code: 'RD0556', collection: 'summer', name: 'Lilac Glow Embroidered Suit', color: 'Lilac Glow', pieces: 3, fabric: 'Cotton Lawn', price: 5199, status: 'sold-out',
      imgs: ['https://i.ibb.co/FbRzNbFG/RD0556a.jpg', 'https://i.ibb.co/1JMGSqXw/RD0556b.jpg', 'https://i.ibb.co/jvzBbgWS/RD0556c.jpg'] },
    { id: 'rd0561', code: 'RD0561', collection: 'summer', name: 'Dark Brown Embroidered Suit', color: 'Dark Brown', pieces: 2, fabric: 'Lawn Slub', price: 4499, status: 'in-stock',
      imgs: ['https://i.ibb.co/xKQGkk4G/RD0561a.jpg', 'https://i.ibb.co/yBpRbpBC/RD0561b.jpg', 'https://i.ibb.co/Mk2BHF06/RD0561c.jpg'] },
    { id: 'rd0572', code: 'RD0572', collection: 'summer', name: 'Teal Green Embroidered Suit', color: 'Teal Green', pieces: 3, fabric: 'Cotton Lawn', price: 5699, status: 'in-stock',
      imgs: ['https://i.ibb.co/CpK5cxMb/RD0572a.jpg', 'https://i.ibb.co/ZRHP7FmV/RD0572b.jpg', 'https://i.ibb.co/hx5Pv0dP/RD0572c.jpg'] },
    { id: 'rd0576', code: 'RD0576', collection: 'summer', name: 'Beige Nude Embroidered Suit', color: 'Beige Nude', pieces: 3, fabric: 'Cotton Lawn', price: 4899, status: 'sold-out',
      imgs: ['https://i.ibb.co/BHThn7t1/RD0576a.jpg', 'https://i.ibb.co/j9PFqKMm/RD0576b.jpg', 'https://i.ibb.co/sJ2Q6bc9/RD0576c.jpg'] },
    { id: 'rd0582', code: 'RD0582', collection: 'summer', name: 'Ivory White Embroidered Suit', color: 'Ivory White', pieces: 3, fabric: 'Cotton Lawn', price: 5199, status: 'in-stock',
      imgs: ['https://i.ibb.co/sp8qJ9zX/RD0582a.jpg', 'https://i.ibb.co/Vp3vLbT5/RD0582ac.jpg', 'https://i.ibb.co/0jL490jZ/RD0582b.jpg'] },
    { id: 'rd0585', code: 'RD0585', collection: 'summer', name: 'Maroon Luxury Embroidered Suit', color: 'Maroon', pieces: 3, fabric: 'Cotton Lawn', price: 5699, status: 'sold-out',
      imgs: ['https://i.ibb.co/DP06yBRB/RD0585a.jpg', 'https://i.ibb.co/Q7w5Yc1N/RD0585b.jpg', 'https://i.ibb.co/4wdDbx7F/RD0585c.jpg'] },
    { id: 'rd0586', code: 'RD0586', collection: 'summer', name: 'Mint Sage Embroidered Suit', color: 'Mint Sage', pieces: 3, fabric: 'Cotton Lawn', price: 5499, status: 'in-stock',
      imgs: ['https://i.ibb.co/b5F3jF9w/RD0586a.jpg', 'https://i.ibb.co/tTpMhtLv/RD0586b.jpg', 'https://i.ibb.co/5W5PP5J8/RD0586c.jpg'] },
    { id: 'rd0587', code: 'RD0587', collection: 'summer', name: 'Off White Embroidered Suit', color: 'Off White', pieces: 3, fabric: 'Cotton Lawn', price: 4899, status: 'in-stock',
      imgs: ['https://i.ibb.co/NdmLSG1L/RD0587a.jpg', 'https://i.ibb.co/4wC8fSj4/RD0587b.jpg', 'https://i.ibb.co/bM8z9vTZ/RD0587c.jpg'] },
    { id: 'rd0601', code: 'RD0601', collection: 'summer', name: 'Charcoal Grey Embroidered Suit', color: 'Charcoal Grey', pieces: 3, fabric: 'Cotton Lawn', price: 5499, status: 'sold-out',
      imgs: ['https://i.ibb.co/CpysM06Q/RD0601a.jpg', 'https://i.ibb.co/bjtCWRxN/RD0601b.jpg', 'https://i.ibb.co/4wdLrLJm/RD0601c.jpg'] },
    { id: 'rd0605', code: 'RD0605', collection: 'summer', name: 'Forest Olive Embroidered Suit', color: 'Forest Olive', pieces: 3, fabric: 'Cotton Lawn', price: 5199, status: 'in-stock',
      imgs: ['https://i.ibb.co/FL0t58r9/RD0605a.jpg', 'https://i.ibb.co/27scKfL4/RD0605b.jpg', 'https://i.ibb.co/r8p6DRQ/RD0605c.jpg'] },
    { id: 'rd0608', code: 'RD0608', collection: 'summer', name: 'Royal Blue Embroidered Suit', color: 'Royal Blue', pieces: 3, fabric: 'Cotton Lawn', price: 5199, status: 'in-stock',
      imgs: ['https://i.ibb.co/QvcGNdMP/RD0608a.jpg', 'https://i.ibb.co/yFMxSMWF/RD0608b.jpg', 'https://i.ibb.co/mCMHmvKY/RD0608c.jpg'] },
    { id: 'rd0609', code: 'RD0609', collection: 'summer', name: 'Sapphire Blue Embroidered Suit', color: 'Sapphire Blue', pieces: 3, fabric: 'Cotton Lawn', price: 5499, status: 'sold-out',
      imgs: ['https://i.ibb.co/zMnJcqN/RD0609a.jpg', 'https://i.ibb.co/ZR0Dgzn4/RD0609b.jpg', 'https://i.ibb.co/hJfnwRXb/RD0609c.jpg'] },
    { id: 'rd0611', code: 'RD0611', collection: 'summer', name: 'Peach Glow Embroidered Suit', color: 'Peach Glow', pieces: 3, fabric: 'Cotton Lawn', price: 4899, status: 'in-stock',
      imgs: ['https://i.ibb.co/YBhZpwLm/RD0611a.jpg', 'https://i.ibb.co/v4W5GxNp/RD0611b.jpg', 'https://i.ibb.co/5xhp176T/RD0611c.jpg'] },
    { id: 'rd0612', code: 'RD0612', collection: 'summer', name: 'Peacock Blue Embroidered Suit', color: 'Peacock Blue', pieces: 3, fabric: 'Cotton Lawn', price: 4899, status: 'in-stock',
      imgs: ['https://i.ibb.co/vptjvbG/RD0612a.jpg', 'https://i.ibb.co/5hM6qDv9/RD0612b.jpg', 'https://i.ibb.co/rG0kKwXh/RD0612c.jpg', 'https://i.ibb.co/cSbkp7sk/RD0612d.jpg'] },
    { id: 'rd0613', code: 'RD0613', collection: 'summer', name: 'Classic Multi Embroidered Suit', color: 'Classic Multi', pieces: 3, fabric: 'Cotton Lawn', price: 5199, status: 'sold-out',
      imgs: ['https://i.ibb.co/TBq9tYDQ/RD0613a.jpg', 'https://i.ibb.co/RXr6Ydx/RD0613b.jpg', 'https://i.ibb.co/FkRzXWKX/RD0613c.jpg'] },
    { id: 'rd0615', code: 'RD0615', collection: 'summer', name: 'Festive Tone Embroidered Suit', color: 'Festive Tone', pieces: 3, fabric: 'Cotton Lawn', price: 5499, status: 'in-stock',
      imgs: ['https://i.ibb.co/rfLXP1pQ/RD0615a.jpg', 'https://i.ibb.co/mF4hSn9y/RD0615b.jpg'] },
    { id: 'rd06007', code: 'RD06007', collection: 'summer', name: 'Crimson Red Embroidered Suit', color: 'Crimson Red', pieces: 3, fabric: 'Cotton Lawn', price: 5699, status: 'sold-out',
      imgs: ['https://i.ibb.co/QvLRBdMX/RD06007a.jpg', 'https://i.ibb.co/tMd40ZBR/RD06007b.jpg', 'https://i.ibb.co/dJbpjTbx/RD06007c.jpg'] },

    /* ---------------------------- WINTER ---------------------------- */
    { id: 'rd001', code: 'RD 001', collection: 'winter', name: 'Off White Heavy Viscose Suit', color: 'Off White', pieces: 3, fabric: 'Heavy Viscose', price: 6899, status: 'in-stock',
      imgs: ['https://i.ibb.co/7NKQ3cvs/RD-001-visco-a.jpg', 'https://i.ibb.co/4R21jyT8/RD-001-visco-b.jpg', 'https://i.ibb.co/ttLhqF2/RD-001-visco-c.jpg'] },
    { id: 'rd002', code: 'RD 002', collection: 'winter', name: 'Maroon Heavy Viscose Suit', color: 'Maroon', pieces: 3, fabric: 'Heavy Viscose', price: 6599, status: 'in-stock',
      imgs: ['https://i.ibb.co/9jTj92H/RD-002-visco-a.jpg', 'https://i.ibb.co/JF3WJ1wy/RD-002-visco-b.jpg', 'https://i.ibb.co/pjz44mCx/RD-002-visco-c.jpg'] },
    { id: 'rd003', code: 'RD 003', collection: 'winter', name: 'Teal Green Winter Khaddar Suit', color: 'Teal Green', pieces: 3, fabric: 'Winter Khaddar', price: 5799, status: 'in-stock',
      imgs: ['https://i.ibb.co/BHW11CyW/RD-003-khaddar-a.jpg', 'https://i.ibb.co/8DDgnx2j/RD-003-khaddar-b.jpg', 'https://i.ibb.co/pB0LHCnv/RD-003-khaddar-c.jpg'] },
    { id: 'rd005', code: 'RD 005', collection: 'winter', name: 'Brown Warm Dhank Suit', color: 'Brown', pieces: 3, fabric: 'Warm Dhank', price: 4999, status: 'in-stock',
      imgs: ['https://i.ibb.co/VYhgZFqB/RD-005-dhank-a.jpg', 'https://i.ibb.co/0jHDRZ8D/RD-005-dhank-b.jpg', 'https://i.ibb.co/nMK87mtQ/RD-005-dhank-c.jpg'] },
    { id: 'rd006', code: 'RD 006', collection: 'winter', name: 'Purple Heavy Viscose Suit', color: 'Purple', pieces: 3, fabric: 'Heavy Viscose', price: 6599, status: 'in-stock',
      imgs: ['https://i.ibb.co/zHf1Wtxc/RD-006-visco-a.jpg', 'https://i.ibb.co/k6QpK1bX/RD-006-visco-b.jpg', 'https://i.ibb.co/MxJWMZGR/RD-006-visco-c.jpg'] },
    { id: 'rd008', code: 'RD 008', collection: 'winter', name: 'Charcoal Grey Heavy Viscose Suit', color: 'Charcoal Grey', pieces: 3, fabric: 'Heavy Viscose', price: 6799, status: 'in-stock',
      imgs: ['https://i.ibb.co/fzybQWb3/RD-008-visco-a.jpg', 'https://i.ibb.co/XxdD5CBH/RD-008-visco-b.jpg', 'https://i.ibb.co/RGbkhFkw/RD-008-visco-c.jpg'] },
    { id: 'rd009', code: 'RD 009', collection: 'winter', name: 'Tea Pink Warm Dhank Suit', color: 'Tea Pink', pieces: 3, fabric: 'Warm Dhank', price: 5399, status: 'in-stock',
      imgs: ['https://i.ibb.co/21508Bnv/RD-009-dhank-a.jpg', 'https://i.ibb.co/d4P6m9vH/RD-009-dhank-b.jpg', 'https://i.ibb.co/Y7qgF3FZ/RD-009-dhank-c.jpg'] },
    { id: 'rd010', code: 'RD 010', collection: 'winter', name: 'Navy Blue Warm Dhank Suit', color: 'Navy Blue', pieces: 3, fabric: 'Warm Dhank', price: 5199, status: 'in-stock',
      imgs: ['https://i.ibb.co/m5H80SkG/RD-010dhank-a.jpg', 'https://i.ibb.co/0p4SkyvZ/RD-010dhank-b.jpg', 'https://i.ibb.co/0pJYVsxf/RD-010dhank-c.jpg'] },
    { id: 'rd011', code: 'RD 011', collection: 'winter', name: 'Deep Green Winter Khaddar Suit', color: 'Deep Green', pieces: 3, fabric: 'Winter Khaddar', price: 5999, status: 'in-stock',
      imgs: ['https://i.ibb.co/38pkN1Y/RD-011-Khaddar-a.jpg', 'https://i.ibb.co/bgVVCYXw/RD-011-Khaddar-b.jpg', 'https://i.ibb.co/QFGDng5p/RD-011-Khaddar-c.jpg'] },
    { id: 'rd0162', code: 'RD 0162', collection: 'winter', name: 'Mustard Yellow Winter Khaddar Suit', color: 'Mustard Yellow', pieces: 3, fabric: 'Winter Khaddar', price: 5999, status: 'in-stock',
      imgs: ['https://i.ibb.co/d0TMsSMy/RD-0162-Khaddar-a.jpg', 'https://i.ibb.co/4wKxsBYR/RD-0162-Khaddar-b.jpg', 'https://i.ibb.co/DPyScrZC/RD-0162-Khaddar-c.jpg'] },
    { id: 'rd0253', code: 'RD 0253', collection: 'winter', name: 'Peach Warm Dhank Suit', color: 'Peach', pieces: 3, fabric: 'Warm Dhank', price: 5599, status: 'in-stock',
      imgs: ['https://i.ibb.co/FqHgz4k2/RD-0253-dannak-a.jpg', 'https://i.ibb.co/21tny5jG/RD-0253-dannak-b.jpg', 'https://i.ibb.co/VcsKyWKp/RD-0253-dannak-c.jpg'] },
    { id: 'rd0265', code: 'RD 0265', collection: 'winter', name: 'Olive Green Heavy Viscose Suit', color: 'Olive Green', pieces: 3, fabric: 'Heavy Viscose', price: 6599, status: 'in-stock',
      imgs: ['https://i.ibb.co/chJWbMVK/RD-0265-visco-a.jpg', 'https://i.ibb.co/0yNFFrKV/RD-0265-visco-b.jpg', 'https://i.ibb.co/dwprhVNN/RD-0265-visco-c.jpg'] },
    { id: 'rd0329', code: 'RD 0329', collection: 'winter', name: 'Black Heavy Viscose Suit', color: 'Black', pieces: 3, fabric: 'Heavy Viscose', price: 6699, status: 'in-stock',
      imgs: ['https://i.ibb.co/9mBG2rj3/RD-0329-visco-a.jpg', 'https://i.ibb.co/zDfJBdV/RD-0329-visco-b.jpg', 'https://i.ibb.co/ynk5RRn3/RD-0329-visco-c.jpg', 'https://i.ibb.co/8DJdT6X5/RD-0329-visco-d.jpg'] },
    { id: 'rd0330', code: 'RD 0330', collection: 'winter', name: 'Emerald Green Heavy Viscose Suit', color: 'Emerald Green', pieces: 3, fabric: 'Heavy Viscose', price: 6699, status: 'in-stock',
      imgs: ['https://i.ibb.co/Z6WTv3XD/RD-0330-visco-a.jpg', 'https://i.ibb.co/TDvHbTM7/RD-0330-visco-b.jpg', 'https://i.ibb.co/zVB0PNpD/RD-0330-visco-c.jpg', 'https://i.ibb.co/b5ZvNTz4/RD-0330-visco-d.jpg'] },
    { id: 'rd0336', code: 'RD 0336', collection: 'winter', name: 'Olive Green Winter Khaddar Suit', color: 'Olive Green', pieces: 3, fabric: 'Winter Khaddar', price: 5999, status: 'in-stock',
      imgs: ['https://i.ibb.co/XxG97sks/RD-0336-khaddar-a.jpg', 'https://i.ibb.co/whQCkQdF/RD-0336-khaddar-b.jpg', 'https://i.ibb.co/cSgGMgpX/RD-0336-khaddar-c.jpg', 'https://i.ibb.co/yFDS40RM/RD-0336-khaddar-d.jpg'] },
    { id: 'rd0363', code: 'RD 0363', collection: 'winter', name: 'Navy Blue Warm Dhank Suit', color: 'Navy Blue', pieces: 3, fabric: 'Warm Dhank', price: 5599, status: 'in-stock',
      imgs: ['https://i.ibb.co/d4SQ8sMY/RD-0363-dhank-a.jpg', 'https://i.ibb.co/R4spT6dy/RD-0363-dhank-b.jpg', 'https://i.ibb.co/JWWSrn8b/RD-0363-dhank-c.jpg'] },
    { id: 'rd0395', code: 'RD 0395', collection: 'winter', name: 'Black Warm Dhank Suit', color: 'Black', pieces: 3, fabric: 'Warm Dhank', price: 5999, status: 'in-stock',
      imgs: ['https://i.ibb.co/gLVbmXxP/RD-0395-dhank-a.jpg', 'https://i.ibb.co/rK8fzdWJ/RD-0395-dhank-b.jpg', 'https://i.ibb.co/VY0FTFZC/RD-0395-dhank-c.jpg'] },
    { id: 'rd0417', code: 'RD 0417', collection: 'winter', name: 'Mustard Yellow Warm Dhank Suit', color: 'Mustard Yellow', pieces: 3, fabric: 'Warm Dhank', price: 5599, status: 'in-stock',
      imgs: ['https://i.ibb.co/W4k2zw9T/RD-0417-dhank-a.jpg', 'https://i.ibb.co/k247v0M2/RD-0417-dhank-b.jpg', 'https://i.ibb.co/VWDm5v88/RD-0417-dhank-c.jpg'] },
    { id: 'rd0421', code: 'RD 0421', collection: 'winter', name: 'Magenta Heavy Viscose Suit', color: 'Magenta', pieces: 3, fabric: 'Heavy Viscose', price: 6699, status: 'in-stock',
      imgs: ['https://i.ibb.co/VY5Gc77B/RD-0421-visco-a.jpg', 'https://i.ibb.co/3y8bxHwd/RD-0421-visco-b.jpg', 'https://i.ibb.co/q3sQx0vx/RD-0421-visco-c.jpg', 'https://i.ibb.co/kgFwDp06/RD-0421-visco-d.jpg'] },

    /* ---------------------------- PRINTED ---------------------------- */
    { id: 'rdk101', code: 'CODE K 101', collection: 'printed', season: 'winter', name: 'Chocolate Brown Printed Khaddar Suit', color: 'Chocolate Brown', pieces: 3, fabric: 'Winter Khaddar', price: 2500, status: 'in-stock',
      imgs: ['https://i.ibb.co/RT9tqv43/CODE-K-101.jpg', 'https://i.ibb.co/xtFdDwsY/CODE-K-101-a.jpg', 'https://i.ibb.co/8gGBrkQQ/CODE-K-101-b.jpg', 'https://i.ibb.co/dsd8MfmZ/CODE-K-101-c.jpg'] },
    { id: 'rdk102', code: 'CODE K 102', collection: 'printed', season: 'winter', name: 'Coral Orange Printed Khaddar Suit', color: 'Coral Orange', pieces: 3, fabric: 'Winter Khaddar', price: 2500, status: 'in-stock',
      imgs: ['https://i.ibb.co/q391HbHK/CODE-K-102.jpg', 'https://i.ibb.co/kVPSknLw/CODE-K-102-a.jpg', 'https://i.ibb.co/XfzQKXSP/CODE-K-102-b.jpg', 'https://i.ibb.co/Xk5hMGjP/CODE-K-102-c.jpg'] },
    { id: 'rdk103', code: 'CODE K 103', collection: 'printed', season: 'winter', name: 'Black Leaf Printed Khaddar Suit', color: 'Black', pieces: 3, fabric: 'Winter Khaddar', price: 2500, status: 'stock-out',
      imgs: ['https://i.ibb.co/zTS4v7Jh/CODE-K-103.jpg', 'https://i.ibb.co/gFRyg8gZ/CODE-K-103-a.jpg', 'https://i.ibb.co/LX8FFnQ7/CODE-K-103-b.jpg', 'https://i.ibb.co/rG3Vd224/CODE-K-103-c.jpg'] },
    { id: 'rdk104', code: 'CODE K 104', collection: 'printed', season: 'winter', name: 'Lilac Pink Printed Khaddar Suit', color: 'Lilac Pink', pieces: 3, fabric: 'Winter Khaddar', price: 2500, status: 'stock-out',
      imgs: ['https://i.ibb.co/cc9gGx6k/CODE-K-104.jpg', 'https://i.ibb.co/k2ns1Gmv/CODE-K-104-a.jpg', 'https://i.ibb.co/8nKwmsS3/CODE-K-104-b.jpg', 'https://i.ibb.co/QjKLjx3L/CODE-K-104-c.jpg'] },
    { id: 'rdk105', code: 'CODE K 105', collection: 'printed', season: 'winter', name: 'Smoke Grey Printed Khaddar Suit', color: 'Smoke Grey', pieces: 3, fabric: 'Winter Khaddar', price: 2500, status: 'stock-out',
      imgs: ['https://i.ibb.co/7d06m5rN/CODE-K-105.jpg', 'https://i.ibb.co/jPFM4PT5/CODE-K-105-a.jpg', 'https://i.ibb.co/20gVn33d/CODE-K-105-b.jpg'] },
    { id: 'rdd101', code: 'CODE D 101', collection: 'printed', season: 'winter', name: 'Mustard Yellow Printed Dhank Suit', color: 'Mustard Yellow', pieces: 3, fabric: 'Warm Dhank', price: 2500, status: 'in-stock',
      imgs: ['https://i.ibb.co/L42sPY4/CODE-D-101.jpg', 'https://i.ibb.co/N6VyPf4k/CODE-D-101-1.jpg'] },
    { id: 'rdd102', code: 'CODE D 102', collection: 'printed', season: 'winter', name: 'Sage Green Printed Dhank Suit', color: 'Sage Green', pieces: 3, fabric: 'Warm Dhank', price: 2500, status: 'in-stock',
      imgs: ['https://i.ibb.co/Cs15Jfzk/CODE-D-102.jpg', 'https://i.ibb.co/8Dd74N49/CODE-D-102-1.jpg', 'https://i.ibb.co/sddzL7zz/CODE-D-102b.jpg'] },
    { id: 'rdd103', code: 'CODE D 103', collection: 'printed', season: 'winter', name: 'Aubergine Purple Printed Dhank Suit', color: 'Aubergine Purple', pieces: 3, fabric: 'Warm Dhank', price: 2500, status: 'in-stock',
      imgs: ['https://i.ibb.co/V07fpHRz/CODE-D-103.jpg', 'https://i.ibb.co/gMgT9mp2/CODE-D-103-1.jpg', 'https://i.ibb.co/FLDNKCdT/CODE-D-103a.jpg'] },
    { id: 'rdd104', code: 'CODE D 104', collection: 'printed', season: 'winter', name: 'Navy Blue Printed Dhank Suit', color: 'Navy Blue', pieces: 3, fabric: 'Warm Dhank', price: 2500, status: 'in-stock',
      imgs: ['https://i.ibb.co/kVwRgycY/CODE-D-104.jpg', 'https://i.ibb.co/NQ7ssVp/CODE-D-104-1.jpg', 'https://i.ibb.co/mVb4DkPB/CODE-D-104a.jpg'] },
    { id: 'rdd105', code: 'CODE D 105', collection: 'printed', season: 'winter', name: 'Black Floral Printed Dhank Suit', color: 'Black', pieces: 3, fabric: 'Warm Dhank', price: 2500, status: 'in-stock',
      imgs: ['https://i.ibb.co/nNhV31ms/CODE-D-105.jpg', 'https://i.ibb.co/tPWNLjFd/CODE-D-105-1.jpg', 'https://i.ibb.co/LX1Gscbn/CODE-D-105a.jpg'] },
    { id: 'rdd106', code: 'CODE D 106', collection: 'printed', season: 'winter', name: 'Soft Beige Printed Dhank Suit', color: 'Soft Beige', pieces: 3, fabric: 'Warm Dhank', price: 2500, status: 'in-stock',
      imgs: ['https://i.ibb.co/r2Tm5FSC/CODE-D-106.jpg', 'https://i.ibb.co/N6wKsWT1/CODE-D-106-1.jpg', 'https://i.ibb.co/rfKVbHZ8/CODE-D-106a.jpg'] },
    { id: 'rdd107', code: 'CODE D 107', collection: 'printed', season: 'winter', name: 'Red Floral Printed Dhank Suit', color: 'Red', pieces: 3, fabric: 'Warm Dhank', price: 2500, status: 'in-stock',
      imgs: ['https://i.ibb.co/ycPKMrbR/CODE-D-107.jpg', 'https://i.ibb.co/hxy7cyRJ/7A.jpg'] },
    { id: 'rdd108', code: 'CODE D 108', collection: 'printed', season: 'winter', name: 'Dusty Rose Printed Dhank Suit', color: 'Dusty Rose', pieces: 3, fabric: 'Warm Dhank', price: 2500, status: 'in-stock',
      imgs: ['https://i.ibb.co/wNjd1pf2/CODE-D-108.jpg', 'https://i.ibb.co/Rksg9x3R/8A.jpg'] },
     { id: 'len101', code: 'LEN-101', collection: 'printed', season: 'winter', name: 'Mustard Lilen 3 Piece Suit', color: 'Mustard', pieces: 3, fabric: 'Lilen', price: 2300, status: 'in-stock',
      imgs: ['https://i.ibb.co/Nd072LMZ/1.jpg', 'https://i.ibb.co/k6BF17gt/1a.jpg', 'https://i.ibb.co/HDyrZRz7/image-82a24dce-jpg-f3a648b9-2-K.jpg'] },
    { id: 'len102', code: 'LEN-102', collection: 'printed', season: 'winter', name: 'Black Floral Lilen 3 Piece Suit', color: 'Black', pieces: 3, fabric: 'Lilen', price: 2300, status: 'in-stock',
      imgs: ['https://i.ibb.co/YBbfYsQr/2.jpg', 'https://i.ibb.co/SXwdJCzf/2a.jpg', 'https://i.ibb.co/M51kPQBX/Fabric-presentation-photoshoot-f-1fa55784-2-K.jpg'] },
    { id: 'len103', code: 'LEN-103', collection: 'printed', season: 'winter', name: 'Brown Floral Lilen 3 Piece Suit', color: 'Brown', pieces: 3, fabric: 'Lilen', price: 2300, status: 'in-stock',
      imgs: ['https://i.ibb.co/jkLPNkw2/3.jpg', 'https://i.ibb.co/xSxJnWpg/3a.jpg', 'https://i.ibb.co/xts4w9Hy/3aa.jpg', 'https://i.ibb.co/k6SPv5hH/image-3fbd5796-jpg-98454ee3-2-K.jpg'] },
    { id: 'len104', code: 'LEN-104', collection: 'printed', season: 'winter', name: 'Teal Tulip Lilen 3 Piece Suit', color: 'Teal', pieces: 3, fabric: 'Lilen', price: 2300, status: 'in-stock',
      imgs: ['https://i.ibb.co/kVnJ5Fc7/4.jpg', 'https://i.ibb.co/93V5WdSQ/4a.jpg', 'https://i.ibb.co/N2J5zdC5/4aa.jpg', 'https://i.ibb.co/gFBdrBC1/Fabric-presentation-photoshoot-f-6983cd08-2-K.jpg'] },
    { id: 'len105', code: 'LEN-105', collection: 'printed', season: 'winter', name: 'Dark Brown Lily Lilen 3 Piece Suit', color: 'Dark Brown', pieces: 3, fabric: 'Lilen', price: 2300, status: 'in-stock',
      imgs: ['https://i.ibb.co/d0fwXdKk/5.jpg', 'https://i.ibb.co/Cp4hg9GL/5a.jpg', 'https://i.ibb.co/zVbHYpnn/5aa.jpg', 'https://i.ibb.co/FLGHpcBf/5aaa.jpg'] },
    { id: 'len201', code: 'LEN-201', collection: 'printed', season: 'winter', name: 'Mustard Floral Lilen 2 Piece Suit', color: 'Mustard', pieces: 2, fabric: 'Lilen', price: 1500, status: 'in-stock',
      imgs: ['https://i.ibb.co/zWFRMRN7/1.jpg', 'https://i.ibb.co/twLKPdkQ/1a.jpg', 'https://i.ibb.co/DDzybm5r/1aa.jpg', 'https://i.ibb.co/Zp6qk1Wy/1aaa.jpg'] },
    { id: 'len202', code: 'LEN-202', collection: 'printed', season: 'winter', name: 'Yellow Paisley Lilen 2 Piece Suit', color: 'Yellow', pieces: 2, fabric: 'Lilen', price: 1500, status: 'in-stock',
      imgs: ['https://i.ibb.co/fdjvB0pB/2.jpg', 'https://i.ibb.co/F4QxmZ0r/2a.jpg', 'https://i.ibb.co/jvVqSxbK/2aa.jpg', 'https://i.ibb.co/JFRs6V3t/2aaa.jpg'] },
    { id: 'len203', code: 'LEN-203', collection: 'printed', season: 'winter', name: 'Black Orange Floral Lilen 2 Piece Suit', color: 'Black', pieces: 2, fabric: 'Lilen', price: 1500, status: 'in-stock',
      imgs: ['https://i.ibb.co/3QGyt0X/3.jpg', 'https://i.ibb.co/ymZB8QdY/3a.jpg', 'https://i.ibb.co/XfhqfcnY/3aa.jpg', 'https://i.ibb.co/RWJgyWf/3aaa.jpg'] },
    { id: 'len204', code: 'LEN-204', collection: 'printed', season: 'winter', name: 'Yellow Floral Palazzo Lilen 2 Piece Suit', color: 'Yellow', pieces: 2, fabric: 'Lilen', price: 1500, status: 'in-stock',
      imgs: ['https://i.ibb.co/YT7SXymp/4.jpg', 'https://i.ibb.co/mVBxrd6z/4a.jpg', 'https://i.ibb.co/TDKTHZgH/4aa.jpg', 'https://i.ibb.co/j9WzTChr/4aaa.jpg'] },
    { id: 'len205', code: 'LEN-205', collection: 'printed', season: 'winter', name: 'Green Floral Lilen 2 Piece Suit', color: 'Bottle Green', pieces: 2, fabric: 'Lilen', price: 1500, status: 'in-stock',
      imgs: ['https://i.ibb.co/Xxtw7dJB/5.jpg', 'https://i.ibb.co/BHRdZrnq/5a.jpg', 'https://i.ibb.co/dwjx9P3Y/5aa.jpg', 'https://i.ibb.co/XxsBcfw8/5aaa.jpg'] },
    { id: 'len206', code: 'LEN-206', collection: 'printed', season: 'winter', name: 'Red Floral Lilen 2 Piece Suit', color: 'Red', pieces: 2, fabric: 'Lilen', price: 1500, status: 'in-stock',
      imgs: ['https://i.ibb.co/KxjvdwVP/6.jpg', 'https://i.ibb.co/tVjmbQP/6a.jpg', 'https://i.ibb.co/nNt1xpGJ/6aa.jpg', 'https://i.ibb.co/xtQgSd1c/6aaa.jpg'] },

    { id: 'kh101', code: 'KH-101', collection: 'printed', season: 'winter', name: 'Red Floral Printed Khaddar Suit', color: 'Cream', pieces: 3, fabric: 'Winter Khaddar', price: 2500, status: 'in-stock',
      imgs: ['https://i.ibb.co/nMSLYM5T/1.jpg', 'https://i.ibb.co/N60S4xfY/1a.jpg', 'https://i.ibb.co/V7Sv5v6/1aa.jpg'] },

    { id: 'kh102', code: 'KH-102', collection: 'printed', season: 'winter', name: 'Lime Green Floral Printed Khaddar Suit', color: 'Lime Green', pieces: 3, fabric: 'Winter Khaddar', price: 2500, status: 'in-stock',
      imgs: ['https://i.ibb.co/cSJfxsKB/2.jpg', 'https://i.ibb.co/zhDtPwxD/2a.jpg', 'https://i.ibb.co/V0DvKTLp/2aa.jpg'] },

    { id: 'kh103', code: 'KH-103', collection: 'printed', season: 'winter', name: 'Rust Floral Printed Khaddar Suit', color: 'Rust', pieces: 3, fabric: 'Winter Khaddar', price: 2500, status: 'in-stock',
      imgs: ['https://i.ibb.co/KccB0ZwN/3.jpg', 'https://i.ibb.co/Q3mtVZ5W/3a.jpg', 'https://i.ibb.co/2H4LmLn/3aa.jpg'] },

    { id: 'kh104', code: 'KH-104', collection: 'printed', season: 'winter', name: 'Mustard Peony Printed Khaddar Suit', color: 'Mustard', pieces: 3, fabric: 'Winter Khaddar', price: 2500, status: 'in-stock',
      imgs: ['https://i.ibb.co/8gRG0W33/4.jpg', 'https://i.ibb.co/Xrt8pTLH/4a.jpg', 'https://i.ibb.co/qYgp9759/4aa.jpg'] },

    { id: 'kh105', code: 'KH-105', collection: 'printed', season: 'winter', name: 'Chocolate Brown Floral Printed Khaddar Suit', color: 'Brown', pieces: 3, fabric: 'Winter Khaddar', price: 2500, status: 'in-stock',
      imgs: ['https://i.ibb.co/tM63TkDb/5.jpg', 'https://i.ibb.co/vx8CZMcf/5a.jpg', 'https://i.ibb.co/93GNY3n3/5aa.jpg'] },

    { id: 'kh201', code: 'KH-201', collection: 'printed', season: 'winter', name: 'Wine Leaf Printed Khaddar 2 Piece Suit', color: 'Wine', pieces: 2, fabric: 'Winter Khaddar', price: 1700, status: 'in-stock',
      imgs: ['https://i.ibb.co/xqFVjTdR/1.jpg', 'https://i.ibb.co/WNp2cdwV/1a.jpg'] },

    { id: 'kh202', code: 'KH-202', collection: 'printed', season: 'winter', name: 'Blue Ikat Printed Khaddar 2 Piece Suit', color: 'Blue', pieces: 2, fabric: 'Winter Khaddar', price: 1700, status: 'in-stock',
      imgs: ['https://i.ibb.co/VWZv9Qtd/2.jpg', 'https://i.ibb.co/yJxfN3L/2a.jpg'] },

    { id: 'kh203', code: 'KH-203', collection: 'printed', season: 'winter', name: 'Mustard Sunflower Printed Khaddar 2 Piece Suit', color: 'Mustard', pieces: 2, fabric: 'Winter Khaddar', price: 1700, status: 'in-stock',
      imgs: ['https://i.ibb.co/3mnM1NRL/3.jpg', 'https://i.ibb.co/Vc44q7KG/3a.jpg'] },

    { id: 'kh204', code: 'KH-204', collection: 'printed', season: 'winter', name: 'Navy Ikat Printed Khaddar 2 Piece Suit', color: 'Navy Blue', pieces: 2, fabric: 'Winter Khaddar', price: 1700, status: 'in-stock',
      imgs: ['https://i.ibb.co/6cRL2DtW/4.jpg', 'https://i.ibb.co/ksZDjsNz/4a.jpg'] },

    { id: 'kh205', code: 'KH-205', collection: 'printed', season: 'winter', name: 'Rust Leaf Printed Khaddar 2 Piece Suit', color: 'Rust', pieces: 2, fabric: 'Winter Khaddar', price: 1700, status: 'in-stock',
      imgs: ['https://i.ibb.co/Wvzvrfzt/5.jpg', 'https://i.ibb.co/Z6R59DMk/5a.jpg'] },

    { id: 'kh206', code: 'KH-206', collection: 'printed', season: 'winter', name: 'Steel Blue Leaf Printed Khaddar 2 Piece Suit', color: 'Steel Blue', pieces: 2, fabric: 'Winter Khaddar', price: 1700, status: 'in-stock',
      imgs: ['https://i.ibb.co/ZzPc685s/6.jpg', 'https://i.ibb.co/CKhK1kr8/6a.jpg'] },

    { id: 'kh207', code: 'KH-207', collection: 'printed', season: 'winter', name: 'Grey Ikat Printed Khaddar 2 Piece Suit', color: 'Grey', pieces: 2, fabric: 'Winter Khaddar', price: 1700, status: 'in-stock',
      imgs: ['https://i.ibb.co/sdw7J7Wf/7.jpg', 'https://i.ibb.co/VYM81Wkr/7a.jpg'] },

    { id: 'kh208', code: 'KH-208', collection: 'printed', season: 'winter', name: 'Black Leaf Printed Khaddar 2 Piece Suit', color: 'Black', pieces: 2, fabric: 'Winter Khaddar', price: 1700, status: 'in-stock',
      imgs: ['https://i.ibb.co/sz9fPxf/8.jpg', 'https://i.ibb.co/3yrCrQns/8a.jpg'] },

    { id: 'kh209', code: 'KH-209', collection: 'printed', season: 'winter', name: 'Black Geometric Printed Khaddar 2 Piece Suit', color: 'Black', pieces: 2, fabric: 'Winter Khaddar', price: 1700, status: 'in-stock',
      imgs: ['https://i.ibb.co/8LTXdBc8/9.jpg', 'https://i.ibb.co/dJDnbnrS/9a.jpg'] },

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
