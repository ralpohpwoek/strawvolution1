import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  Pressable,
  TextInput,
  Switch,
  Modal,
  StyleSheet,
  Platform,
  StatusBar,
  Linking,
} from 'react-native';

const C = {
  forest: '#1E6B3B',
  forestDark: '#16522d',
  leaf: '#7FBF6A',
  bg: '#F7F5E9',
  gold: '#D9A94A',
  goldTint: '#FBF1D7',
  card: '#FFFFFF',
  ink: '#1C2A21',
  mute: '#6B786F',
  line: '#E4E2D3',
  tint: '#EAF4E3',
  purple: '#7E65C4',
  blue: '#3A7FC2',
};

const F = {
  heading: Platform.select({
    ios: 'System',
    android: 'sans-serif-medium',
    web: '"Poppins", system-ui, sans-serif',
  }),
  body: Platform.select({
    ios: 'System',
    android: 'sans-serif',
    web: '"Inter", system-ui, sans-serif',
  }),
};

const fmt = (n) => {
  try {
    return Number(n).toLocaleString('vi-VN');
  } catch {
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }
};
const fmtQty = (kg) => (kg >= 1000 ? `${kg / 1000} tấn` : `${kg} kg`);

const ROLES = [
  {
    id: 'A',
    title: 'Nông dân',
    english: 'Farmers',
    color: '#7FBF6A',
    bg: '#EAF4E3',
    tone: 'green',
    emoji: '🌱',
    shortDesc: 'Cung cấp mía và bã mía sau thu hoạch.',
    provides: 'Mía cây, bã mía ẩm tại ruộng',
    receives: 'Thu nhập, sợi/phân hữu cơ hoàn trả từ B',
    connections: 'Bán cho B (chính) · Bán thẳng cho D (nhánh linh hoạt)',
    demoCount: '142 hộ (Demo)',
  },
  {
    id: 'B',
    title: 'Thương lái / Thu mua',
    english: 'Vendors',
    color: '#D9A94A',
    bg: '#FBF1D7',
    tone: 'gold',
    emoji: '🚚',
    shortDesc: 'Thu gom, phân loại, sơ chế và buôn bán bã mía.',
    provides: 'Bã mía ẩm, khô, lên men đạt kiểm định',
    receives: 'Bã mía tươi từ nông dân A',
    connections: 'Bán cho C (chính) · Trả sợi về A (nhánh linh hoạt)',
    demoCount: '38 đơn vị (Demo)',
  },
  {
    id: 'C',
    title: 'Nhà sản xuất',
    english: 'Manufacturers',
    color: '#7E65C4',
    bg: '#F1ECFA',
    tone: 'purple',
    emoji: '🏭',
    shortDesc: 'Biến bã mía thành bao bì, giấy, vật liệu sinh học.',
    provides: 'Hộp, ly, khay, viên nén, vật liệu xanh',
    receives: 'Bã mía chuẩn hoá từ B',
    connections: 'Nhận từ B · Phân phối tới D',
    demoCount: '24 nhà máy (Demo)',
  },
  {
    id: 'D',
    title: 'Người tiêu dùng',
    english: 'Consumers',
    color: '#3A7FC2',
    bg: '#E8F2FC',
    tone: 'blue',
    emoji: '🛍️',
    shortDesc: 'Mua sản phẩm xanh từ bã mía, giảm rác thải nhựa.',
    provides: 'Nhu cầu tiêu dùng bền vững & phản hồi',
    receives: 'Sản phẩm từ C hoặc nguyên liệu từ A',
    connections: 'Mua từ C (chính) · Mua thẳng từ A (nhánh linh hoạt)',
    demoCount: '1.280+ KH (Demo)',
  },
];

const CATEGORIES = [
  { id: 'all', label: 'Tất cả' },
  { id: 'wet', label: 'Bã mía ẩm' },
  { id: 'dry', label: 'Bã mía khô' },
  { id: 'fermented', label: 'Bã mía lên men' },
];

const INITIAL_ITEMS = [
  {
    id: 0,
    cat: 'wet',
    name: 'Bã mía ẩm',
    subtitle: 'Độ ẩm ~50% · Đóng kiện ép',
    stockTons: 80,
    lo: 3800,
    hi: 9000,
    seller: 'TTC Tây Ninh (B)',
    location: 'Tây Ninh',
    rating: 4.7,
    reviews: 126,
    color: '#DCE9C8',
    accent: '#4F8A3D',
    emoji: '💧',
    certCode: 'COA-TN-2026-014',
    quality: [
      { key: 'Độ ẩm', value: 50.2, standard: '≤ 55%', pct: 50 },
      { key: 'Tro', value: 2.4, standard: '≤ 4%', pct: 24 },
      { key: 'Cellulose', value: 40.1, standard: '≥ 36%', pct: 76 },
      { key: 'Lignin', value: 20.6, standard: '16–24%', pct: 58 },
    ],
  },
  {
    id: 1,
    cat: 'dry',
    name: 'Bã mía khô',
    subtitle: 'Độ ẩm 8–12% · Sấy sạch',
    stockTons: 50,
    lo: 5800,
    hi: 18000,
    seller: 'Nhà máy Hậu Giang (B)',
    location: 'Hậu Giang',
    rating: 4.8,
    reviews: 94,
    color: '#EFE0B2',
    accent: '#9E731B',
    emoji: '☀️',
    certCode: 'COA-HG-2026-032',
    quality: [
      { key: 'Độ ẩm', value: 9.8, standard: '≤ 12%', pct: 20 },
      { key: 'Tro', value: 2.1, standard: '≤ 4%', pct: 21 },
      { key: 'Cellulose', value: 42.5, standard: '≥ 38%', pct: 85 },
      { key: 'Lignin', value: 21.3, standard: '16–24%', pct: 62 },
    ],
  },
  {
    id: 2,
    cat: 'fermented',
    name: 'Bã mía lên men',
    subtitle: 'Ủ vi sinh · Đóng bao 25 kg',
    stockTons: 20,
    lo: 7800,
    hi: 32000,
    seller: 'Nhà máy đường TTC (B)',
    location: 'Bình Dương',
    rating: 4.6,
    reviews: 61,
    color: '#E6D6B8',
    accent: '#7A542E',
    emoji: '🧪',
    certCode: 'COA-BD-2026-009',
    quality: [
      { key: 'Độ ẩm', value: 18.5, standard: '≤ 22%', pct: 36 },
      { key: 'Tro', value: 2.8, standard: '≤ 4%', pct: 28 },
      { key: 'Cellulose', value: 38.2, standard: '≥ 35%', pct: 72 },
      { key: 'Lignin', value: 19.4, standard: '16–24%', pct: 52 },
    ],
  },
];

const QUANTITIES = [
  { kg: 1, label: '1 kg' },
  { kg: 5, label: '5 kg' },
  { kg: 10, label: '10 kg' },
  { kg: 50, label: '50 kg' },
  { kg: 100, label: '100 kg' },
  { kg: 500, label: '500 kg' },
  { kg: 1000, label: '1 tấn' },
];

const INITIAL_ORDERS = [
  {
    id: '#SV10234',
    product: 'Bã mía khô',
    qtyLabel: '50 tấn',
    partner: 'Nông trại Hậu Giang (A)',
    route: 'Hậu Giang → Tây Ninh',
    status: 'Đang vận chuyển',
    step: 3,
    eta: 'Dự kiến giao 14:30 hôm nay',
  },
  {
    id: '#SV10218',
    product: 'Bã mía ẩm',
    qtyLabel: '20 tấn',
    partner: 'Nhà máy đường TTC (B)',
    route: 'Tây Ninh → Bình Dương',
    status: 'Hoàn thành',
    step: 4,
    eta: 'Đã giao thành công',
  },
  {
    id: '#SV10197',
    product: 'Bã mía lên men',
    qtyLabel: '30 tấn',
    partner: 'Nhà máy đường TTC (B)',
    route: 'Tây Ninh → TP.HCM',
    status: 'Đang xử lý',
    step: 1,
    eta: 'Đang chờ xác nhận lô hàng',
  },
];

const INITIAL_THREADS = [
  {
    id: 'ttc',
    name: 'Nhà máy TTC (B)',
    online: true,
    messages: [
      {
        id: 'm1',
        from: 'them',
        type: 'text',
        text: 'Chào bạn, hiện chúng tôi có khoảng 50 tấn bã mía khô, độ ẩm ~10%. Bạn quan tâm lô này chứ?',
        time: '09:12',
      },
      {
        id: 'm2',
        from: 'me',
        type: 'text',
        text: 'Bên em đang cần 500 kg – 1 tấn thử nghiệm. Gửi giúp kết quả kiểm định mẫu nhé!',
        time: '09:14',
      },
    ],
  },
  {
    id: 'hg',
    name: 'Nông trại Hậu Giang (A)',
    online: true,
    messages: [
      {
        id: 'm3',
        from: 'them',
        type: 'text',
        text: 'Vụ này dư ~80 tấn bã mía ẩm. Cần xe vào nhận trực tiếp tại ruộng nhé.',
        time: '08:40',
      },
    ],
  },
  {
    id: 'bd',
    name: 'Bao bì Xanh BD (C)',
    online: false,
    messages: [
      {
        id: 'm4',
        from: 'them',
        type: 'text',
        text: 'Chúng tôi cần nguồn bã mía khô ổn định 100 tấn/tháng cho dây chuyền ép khay.',
        time: 'Hôm qua',
      },
    ],
  },
];

const FACILITIES = [
  {
    id: 'A1',
    role: 'A',
    name: 'Nông trại Hậu Giang',
    area: 'Phụng Hiệp, Hậu Giang',
    lat: 9.7845,
    lng: 105.4701,
    color: '#7FBF6A',
    stats: '80 tấn bã mía ẩm sẵn sàng',
  },
  {
    id: 'A2',
    role: 'A',
    name: 'HTX Mía Long An',
    area: 'Bến Lức, Long An',
    lat: 10.6375,
    lng: 106.4892,
    color: '#5FA649',
    stats: '45 tấn bã mía tươi sẵn sàng',
  },
  {
    id: 'B1',
    role: 'B',
    name: 'Trạm TTC Tây Ninh',
    area: 'TP. Tây Ninh',
    lat: 11.31,
    lng: 106.0983,
    color: '#D9A94A',
    stats: '150 tấn tồn kho · 3 xe trực',
  },
  {
    id: 'B2',
    role: 'B',
    name: 'Kho Bã mía Tiền Giang',
    area: 'Mỹ Tho, Tiền Giang',
    lat: 10.36,
    lng: 106.36,
    color: '#C59230',
    stats: '90 tấn bã mía khô · 2 xe trực',
  },
  {
    id: 'C1',
    role: 'C',
    name: 'NM Bao bì Xanh BD',
    area: 'Thủ Dầu Một, Bình Dương',
    lat: 10.9804,
    lng: 106.6519,
    color: '#7E65C4',
    stats: 'Công suất 45 tấn/tuần (Demo)',
  },
  {
    id: 'C2',
    role: 'C',
    name: 'Xưởng Sinh học Đồng Nai',
    area: 'Biên Hoà, Đồng Nai',
    lat: 10.9465,
    lng: 106.8235,
    color: '#644BA8',
    stats: 'Công suất 30 tấn/tuần (Demo)',
  },
  {
    id: 'D1',
    role: 'D',
    name: 'Trung tâm Xanh TP.HCM',
    area: 'Quận 1, TP.HCM',
    lat: 10.7769,
    lng: 106.7009,
    color: '#3A7FC2',
    stats: '28 cửa hàng xanh nhận giao',
  },
  {
    id: 'D2',
    role: 'D',
    name: 'Cửa hàng Xanh Thủ Đức',
    area: 'TP. Thủ Đức',
    lat: 10.8494,
    lng: 106.7537,
    color: '#2967A3',
    stats: '15 điểm bán lẻ xanh (Demo)',
  },
];

const MAP_ROUTES = [
  {
    id: 'A1-B1',
    from: 'A1',
    to: 'B1',
    fromRole: 'A',
    toRole: 'B',
    label: 'A1 → B1 · Thu gom Hậu Giang → Tây Ninh',
    distance: '~205 km',
    color: '#1E6B3B',
    dashed: false,
  },
  {
    id: 'A2-B2',
    from: 'A2',
    to: 'B2',
    fromRole: 'A',
    toRole: 'B',
    label: 'A2 → B2 · Thu gom Long An → Tiền Giang',
    distance: '~42 km',
    color: '#1E6B3B',
    dashed: false,
  },
  {
    id: 'B1-C1',
    from: 'B1',
    to: 'C1',
    fromRole: 'B',
    toRole: 'C',
    label: 'B1 → C1 · Giao bã khô Tây Ninh → Bình Dương',
    distance: '~78 km',
    color: '#1E6B3B',
    dashed: false,
  },
  {
    id: 'B2-C2',
    from: 'B2',
    to: 'C2',
    fromRole: 'B',
    toRole: 'C',
    label: 'B2 → C2 · Giao bã khô Tiền Giang → Đồng Nai',
    distance: '~96 km',
    color: '#1E6B3B',
    dashed: false,
  },
  {
    id: 'C1-D1',
    from: 'C1',
    to: 'D1',
    fromRole: 'C',
    toRole: 'D',
    label: 'C1 → D1 · Sản phẩm xanh BD → TP.HCM',
    distance: '~28 km',
    color: '#3A7FC2',
    dashed: false,
  },
  {
    id: 'C2-D2',
    from: 'C2',
    to: 'D2',
    fromRole: 'C',
    toRole: 'D',
    label: 'C2 → D2 · Sản phẩm xanh ĐN → Thủ Đức',
    distance: '~18 km',
    color: '#3A7FC2',
    dashed: false,
  },
  {
    id: 'B1-A1',
    from: 'B1',
    to: 'A1',
    fromRole: 'B',
    toRole: 'A',
    label: 'B1 → A1 · Trả sợi về nông dân (linh hoạt)',
    distance: '~205 km',
    color: '#D9A94A',
    dashed: true,
  },
  {
    id: 'A2-D1',
    from: 'A2',
    to: 'D1',
    fromRole: 'A',
    toRole: 'D',
    label: 'A2 → D1 · Bán thẳng tới NTD (linh hoạt)',
    distance: '~34 km',
    color: '#7FBF6A',
    dashed: true,
  },
];

const INITIAL_TRUCKS = [
  {
    id: 'XE-01',
    plate: '65C-102.34',
    driver: 'Tài xế Minh (Demo)',
    eta: '15:10 hôm nay',
    routeId: 'A1-B1',
    order: '#SV10234',
    cargo: 'Bã mía ẩm · 25 tấn',
    speed: 0.012,
    start: 0.3,
  },
  {
    id: 'XE-02',
    plate: '62C-088.19',
    driver: 'Tài xế Hùng (Demo)',
    eta: '13:45 hôm nay',
    routeId: 'A2-B2',
    order: '#SV10239',
    cargo: 'Bã mía tươi · 18 tấn',
    speed: 0.018,
    start: 0.62,
  },
  {
    id: 'XE-03',
    plate: '70C-154.22',
    driver: 'Tài xế Tuấn (Demo)',
    eta: '14:30 hôm nay',
    routeId: 'B1-C1',
    order: '#SV10241',
    cargo: 'Bã mía khô · 30 tấn',
    speed: 0.015,
    start: 0.42,
  },
  {
    id: 'XE-04',
    plate: '63C-209.45',
    driver: 'Tài xế Phát (Demo)',
    eta: '16:00 hôm nay',
    routeId: 'B2-C2',
    order: '#SV10245',
    cargo: 'Bã mía khô · 22 tấn',
    speed: 0.013,
    start: 0.68,
  },
  {
    id: 'XE-05',
    plate: '61C-311.08',
    driver: 'Tài xế Khoa (Demo)',
    eta: '11:50 hôm nay',
    routeId: 'C1-D1',
    order: '#SV10248',
    cargo: 'Hộp/ly bã mía · 12 tấn',
    speed: 0.022,
    start: 0.5,
  },
  {
    id: 'XE-06',
    plate: '60C-412.67',
    driver: 'Tài xế Nam (Demo)',
    eta: '12:15 hôm nay',
    routeId: 'C2-D2',
    order: '#SV10250',
    cargo: 'Khay sinh học · 9 tấn',
    speed: 0.024,
    start: 0.28,
  },
  {
    id: 'XE-07',
    plate: '70C-199.11',
    driver: 'Tài xế Sơn (Demo)',
    eta: '17:20 hôm nay',
    routeId: 'B1-A1',
    order: '#SV10252',
    cargo: 'Sợi trả về A · 10 tấn',
    speed: 0.011,
    start: 0.55,
  },
  {
    id: 'XE-08',
    plate: '62C-501.77',
    driver: 'Tài xế Long (Demo)',
    eta: '13:20 hôm nay',
    routeId: 'A2-D1',
    order: '#SV10255',
    cargo: 'Bán thẳng A→D · 5 tấn',
    speed: 0.02,
    start: 0.45,
  },
];

const ROLE_MAP_DESC = {
  A: 'Bên A chỉ hiện các cơ sở & xe chạy tuyến A→B, B→A (nhận sợi) và A→D (bán thẳng).',
  B: 'Bên B chỉ hiện các cơ sở & xe chạy tuyến A→B (thu gom), B→C (giao NM) và B→A.',
  C: 'Bên C chỉ hiện các cơ sở & xe chạy tuyến B→C (nhận bã khô) và C→D (giao hàng xanh).',
  D: 'Bên D chỉ hiện các cơ sở & xe chạy tuyến C→D (nhận từ NM) và A→D (mua thẳng từ A).',
};

const TILE_SIZE = 256;
const toWorldPx = (lat, lng, zoom) => {
  const s = Math.sin((lat * Math.PI) / 180);
  const scale = TILE_SIZE * Math.pow(2, zoom);
  return {
    x: ((lng + 180) / 360) * scale,
    y: (0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * scale,
  };
};
const getTileUrl = (tx, ty, zoom, satellite) =>
  `https://mt1.google.com/vt/lyrs=${
    satellite ? 'y' : 'm'
  }&hl=vi&x=${tx}&y=${ty}&z=${zoom}`;
const getGMapDir = (from, to) =>
  `https://www.google.com/maps/dir/?api=1&origin=${from.lat},${from.lng}&destination=${to.lat},${to.lng}&travelmode=driving`;

const MONTHLY_VOL = [
  { month: 'T6', tons: 300 },
  { month: 'T7', tons: 380 },
  { month: 'T8', tons: 470 },
  { month: 'T9', tons: 560 },
  { month: 'T10', tons: 690 },
  { month: 'T11', tons: 800 },
];

const NAV_TABS = [
  { key: 'home', label: 'Trang chủ', emoji: '🏠' },
  { key: 'orders', label: 'Giao dịch', emoji: '📦' },
  { key: 'map', label: 'Live Map', emoji: '🗺️' },
  { key: 'chat', label: 'Chat', emoji: '💬' },
  { key: 'stats', label: 'Thống kê', emoji: '📊' },
];

const LogoMark = ({ size = 40 }) => (
  <View
    style={{
      width: size,
      height: size * 0.92,
      borderRadius: size * 0.24,
      backgroundColor: C.forest,
      alignItems: 'center',
      justifyContent: 'center',
    }}>
    <View
      style={{
        width: size * 0.64,
        height: size * 0.64,
        borderRadius: size * 0.32,
        borderWidth: Math.max(2, size * 0.06),
        borderColor: C.gold,
        alignItems: 'center',
        justifyContent: 'center',
      }}>
      <View
        style={{
          width: size * 0.28,
          height: size * 0.28,
          backgroundColor: C.leaf,
          borderRadius: 3,
          transform: [{ rotate: '45deg' }],
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <View
          style={{
            width: size * 0.12,
            height: size * 0.12,
            backgroundColor: C.bg,
            borderRadius: 2,
          }}
        />
      </View>
    </View>
  </View>
);

const SegmentLine = ({
  x1,
  y1,
  x2,
  y2,
  color,
  thickness = 3,
  dashed = false,
  opacity = 1,
}) => {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.sqrt(dx * dx + dy * dy);
  const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
  const cx = (x1 + x2) / 2;
  const cy = (y1 + y2) / 2;
  return (
    <View
      pointerEvents="none"
      style={{
        position: 'absolute',
        left: cx - len / 2,
        top: cy - thickness / 2,
        width: len,
        height: dashed ? 0 : thickness,
        borderTopWidth: dashed ? thickness : 0,
        borderStyle: dashed ? 'dashed' : 'solid',
        borderColor: color,
        backgroundColor: dashed ? 'transparent' : color,
        borderRadius: thickness,
        opacity,
        transform: [{ rotate: `${angle}deg` }],
      }}
    />
  );
};

const T = ({ style, bold, h, children, ...p }) => (
  <Text
    style={[
      {
        color: C.ink,
        fontSize: 14,
        fontFamily: h ? F.heading : F.body,
        fontWeight: h || bold ? '700' : '400',
      },
      style,
    ]}
    {...p}>
    {children}
  </Text>
);

const Card = ({ children, style, onPress }) =>
  onPress ? (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [st.card, pressed && { opacity: 0.9 }, style]}>
      {children}
    </Pressable>
  ) : (
    <View style={[st.card, style]}>{children}</View>
  );

const Btn = ({ title, onPress, alt, style }) => (
  <Pressable
    onPress={onPress}
    style={({ pressed }) => [
      st.btn,
      { backgroundColor: alt ? C.tint : C.forest },
      pressed && { opacity: 0.85 },
      style,
    ]}>
    <T bold style={{ color: alt ? C.forest : '#fff', fontSize: 13.5 }}>
      {title}
    </T>
  </Pressable>
);

const Badge = ({ label, tone = 'green' }) => {
  const m = {
    green: [C.tint, C.forest],
    gold: [C.goldTint, '#8A6410'],
    blue: ['#E8F2FC', '#2C6BA8'],
    purple: ['#F1ECFA', '#6248A8'],
  };
  const [bg, fg] = m[tone] || m.green;
  return (
    <View
      style={{
        backgroundColor: bg,
        borderRadius: 99,
        paddingHorizontal: 8,
        paddingVertical: 3,
        alignSelf: 'flex-start',
      }}>
      <T bold style={{ fontSize: 10.5, color: fg }}>
        {label}
      </T>
    </View>
  );
};

const DemoBanner = ({
  text = 'Demo data · Số liệu, tên nhà máy & kết quả kiểm định chỉ để minh hoạ.',
}) => (
  <View style={st.demo}>
    <T style={{ fontSize: 13, marginRight: 6 }}>ℹ️</T>
    <T style={{ flex: 1, fontSize: 11.5, color: '#7A560B', lineHeight: 16 }}>
      {text}
    </T>
  </View>
);

const Header = ({ title, sub, onBack, right }) => (
  <View style={st.header}>
    {onBack ? (
      <Pressable onPress={onBack} style={st.iconBtn}>
        <T bold style={{ fontSize: 22, lineHeight: 24, color: C.ink }}>
          ‹
        </T>
      </Pressable>
    ) : (
      <View style={{ width: 38 }} />
    )}
    <View style={{ flex: 1, alignItems: 'center', paddingHorizontal: 6 }}>
      <T h numberOfLines={1} style={{ fontSize: 17 }}>
        {title}
      </T>
      {sub ? (
        <T numberOfLines={1} style={{ fontSize: 11, color: C.mute }}>
          {sub}
        </T>
      ) : null}
    </View>
    {right || <View style={{ width: 38 }} />}
  </View>
);

const Thumb = ({ color, accent, emoji, w = 74, h = 74, label }) => (
  <View
    style={{
      width: w,
      height: h,
      borderRadius: 12,
      backgroundColor: color,
      alignItems: 'center',
      justifyContent: 'center',
    }}>
    <T style={{ fontSize: h >= 120 ? 44 : 28 }}>{emoji}</T>
    {label ? (
      <T bold style={{ fontSize: 11, color: accent, marginTop: 4 }}>
        {label}
      </T>
    ) : null}
  </View>
);

export default function App() {
  useEffect(() => {
    if (Platform.OS === 'web' && typeof document !== 'undefined') {
      const id = 'sv-google-fonts';
      if (!document.getElementById(id)) {
        const link = document.createElement('link');
        link.id = id;
        link.rel = 'stylesheet';
        link.href =
          'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&family=Poppins:wght@600;700&display=swap';
        document.head.appendChild(link);
      }
    }
  }, []);

  const [role, setRole] = useState('B');
  const [view, setView] = useState('role');
  const [tab, setTab] = useState('home');
  const [items, setItems] = useState(INITIAL_ITEMS);
  const [sel, setSel] = useState(0);
  const [qty, setQty] = useState(100);
  const [cat, setCat] = useState('all');
  const [query, setQuery] = useState('');
  const [sellOpen, setSellOpen] = useState(false);
  const [newName, setNewName] = useState('Bã mía khô');
  const [newTons, setNewTons] = useState('25');
  const [newLoc, setNewLoc] = useState('Long An');
  const [loopNode, setLoopNode] = useState('B');
  const [branchBA, setBranchBA] = useState(true);
  const [branchAD, setBranchAD] = useState(true);
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [orderFilter, setOrderFilter] = useState('Tất cả');
  const [threads, setThreads] = useState(INITIAL_THREADS);
  const [threadId, setThreadId] = useState('ttc');
  const [draft, setDraft] = useState('');

  const [mapScopeRole, setMapScopeRole] = useState('B');
  const [mapZoom, setMapZoom] = useState(8);
  const [satellite, setSatellite] = useState(false);
  const [mapRoute, setMapRoute] = useState('ALL');
  const [selectedMapItem, setSelectedMapItem] = useState(null);
  const [tick, setTick] = useState(0);
  const [moving, setMoving] = useState(true);
  const [mapWidth, setMapWidth] = useState(330);

  const [statMonth, setStatMonth] = useState(5);
  const [toast, setToast] = useState('');

  useEffect(() => {
    setMapScopeRole(role);
    setMapRoute('ALL');
    setSelectedMapItem(null);
    setMapZoom(role === 'C' || role === 'D' ? 9 : 8);
  }, [role]);

  useEffect(() => {
    if (view !== 'map' || !moving) return undefined;
    const t = setInterval(() => setTick((n) => n + 1), 160);
    return () => clearInterval(t);
  }, [view, moving]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast((cur) => (cur === msg ? '' : cur)), 2200);
  };

  const go = (v, t) => {
    setView(v);
    if (t) setTab(t);
  };
  const openItem = (id) => {
    setSel(id);
    go('detail', 'home');
  };
  const selectedItem = items.find((x) => x.id === sel) || items[0];
  const activeOrder = orders.find((o) => o.step < 4) || orders[0];

  const placeOrder = () => {
    const o = {
      id: `#SV${10235 + orders.length}`,
      product: selectedItem.name,
      qtyLabel: fmtQty(qty),
      partner: selectedItem.seller,
      route: `${selectedItem.location} → Điểm nhận (${role})`,
      status: 'Đang xử lý',
      step: 1,
      eta: 'Chờ xác nhận (Demo)',
    };
    setOrders((p) => [o, ...p]);
    go('orders', 'orders');
    showToast(`Đã tạo đơn ${o.id} (Demo data)`);
  };

  const advanceOrder = (id) => {
    setOrders((p) =>
      p.map((o) => {
        if (o.id !== id || o.step >= 4) return o;
        const ns = o.step + 1;
        const m = {
          2: ['Đang xử lý', 'Đối tác đã xác nhận'],
          3: ['Đang vận chuyển', 'Xe đang giao hàng'],
          4: ['Hoàn thành', 'Đã giao thành công (Demo)'],
        };
        return { ...o, step: ns, status: m[ns][0], eta: m[ns][1] };
      })
    );
  };

  const publishListing = () => {
    const tons = Math.max(1, parseInt(newTons, 10) || 10);
    const ck =
      newName === 'Bã mía ẩm'
        ? 'wet'
        : newName === 'Bã mía lên men'
        ? 'fermented'
        : 'dry';
    const rg =
      ck === 'wet'
        ? [3800, 9000]
        : ck === 'fermented'
        ? [7800, 32000]
        : [5800, 18000];
    setItems((p) => [
      {
        id: p.length,
        cat: ck,
        name: newName,
        subtitle: 'Tin đăng thử · Demo data',
        stockTons: tons,
        lo: rg[0],
        hi: rg[1],
        seller: `Tin của bạn (${newLoc})`,
        location: newLoc,
        rating: 5.0,
        reviews: 1,
        color:
          ck === 'wet' ? '#DCE9C8' : ck === 'fermented' ? '#E6D6B8' : '#EFE0B2',
        accent:
          ck === 'wet' ? '#4F8A3D' : ck === 'fermented' ? '#7A542E' : '#9E731B',
        emoji: ck === 'wet' ? '💧' : ck === 'fermented' ? '🧪' : '☀️',
        certCode: 'DEMO-NEW-2026',
        quality: [
          {
            key: 'Độ ẩm',
            value: ck === 'wet' ? 49.5 : ck === 'fermented' ? 18.0 : 10.2,
            standard: 'Mẫu demo',
            pct: 40,
          },
          { key: 'Tro', value: 2.3, standard: '≤ 4%', pct: 23 },
          { key: 'Cellulose', value: 41.0, standard: '≥ 36%', pct: 80 },
          { key: 'Lignin', value: 20.5, standard: '16–24%', pct: 58 },
        ],
      },
      ...p,
    ]);
    setSellOpen(false);
    showToast('Đã đăng tin mẫu vào Marketplace!');
  };

  const sendMsg = () => {
    if (!draft.trim()) return;
    const text = draft.trim();
    setDraft('');
    setThreads((p) =>
      p.map((t) =>
        t.id === threadId
          ? {
              ...t,
              messages: [
                ...t.messages,
                {
                  id: `m-${Date.now()}`,
                  from: 'me',
                  type: 'text',
                  text,
                  time: 'Vừa xong',
                },
              ],
            }
          : t
      )
    );
    setTimeout(() => {
      setThreads((p) =>
        p.map((t) =>
          t.id === threadId
            ? {
                ...t,
                messages: [
                  ...t.messages,
                  {
                    id: `r-${Date.now()}`,
                    from: 'them',
                    type: 'text',
                    text: 'Đã nhận thông tin! Bên mình sẽ gửi báo giá hôm nay (Demo).',
                    time: 'Vừa xong',
                  },
                ],
              }
            : t
        )
      );
    }, 800);
  };

  const sendCert = () => {
    const it = selectedItem;
    setThreads((p) =>
      p.map((t) =>
        t.id === threadId
          ? {
              ...t,
              messages: [
                ...t.messages,
                {
                  id: `f-${Date.now()}`,
                  from: 'me',
                  type: 'file',
                  fileName: `COA_${it.cat}_${it.certCode}.pdf`,
                  summary: it.quality
                    .map((x) => `${x.key} ${x.value}%`)
                    .join(' · '),
                  time: 'Vừa xong',
                },
              ],
            }
          : t
      )
    );
    showToast('Đã gửi phiếu kiểm định mẫu!');
  };

  const renderRole = () => (
    <View>
      <View style={{ alignItems: 'center', paddingVertical: 14 }}>
        <LogoMark size={62} />
        <T h style={{ fontSize: 25, color: C.forest, marginTop: 8 }}>
          Strawvolution
        </T>
        <T bold style={{ fontSize: 13.5, color: '#9A7214', marginTop: 2 }}>
          "From Waste to Worth"
        </T>
        <T
          style={{
            fontSize: 12.5,
            color: C.mute,
            textAlign: 'center',
            marginTop: 6,
          }}>
          Chọn vai trò của bạn trong chuỗi tuần hoàn bã mía A–B–C–D.
        </T>
      </View>
      <DemoBanner />
      {ROLES.map((r) => {
        const active = role === r.id;
        return (
          <Pressable
            key={r.id}
            onPress={() => setRole(r.id)}
            style={[
              st.roleCard,
              active && {
                borderColor: C.forest,
                borderWidth: 2,
                backgroundColor: '#F4FAF0',
              },
            ]}>
            <View
              style={{
                width: 50,
                height: 50,
                borderRadius: 15,
                backgroundColor: r.bg,
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <T style={{ fontSize: 24 }}>{r.emoji}</T>
            </View>
            <View style={{ flex: 1, marginLeft: 11 }}>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: 6,
                }}>
                <T h style={{ fontSize: 14.5 }}>
                  {r.id} · {r.title}
                </T>
                <Badge label={r.english} tone={r.tone} />
              </View>
              <T style={{ fontSize: 12, color: C.mute, marginTop: 3 }}>
                {r.shortDesc}
              </T>
              <T style={{ fontSize: 11, color: C.forest, marginTop: 3 }}>
                {r.connections}
              </T>
            </View>
            <View
              style={[
                st.radio,
                active && { borderColor: C.forest, backgroundColor: C.forest },
              ]}>
              {active ? (
                <T bold style={{ fontSize: 12, color: '#fff' }}>
                  ✓
                </T>
              ) : null}
            </View>
          </Pressable>
        );
      })}
      <Btn
        title={`Vào Trang chủ với vai trò ${role} →`}
        onPress={() => go('home', 'home')}
        style={{ marginTop: 6 }}
      />
      <Btn
        title="Xem sơ đồ vòng tuần hoàn A–B–C–D"
        alt
        onPress={() => go('loop', 'home')}
        style={{ marginTop: 8 }}
      />
    </View>
  );

  const renderLoop = () => {
    const r = ROLES.find((x) => x.id === loopNode) || ROLES[0];
    const nodes = {
      A: { x: 64, y: 60 },
      B: { x: 256, y: 60 },
      C: { x: 256, y: 205 },
      D: { x: 64, y: 205 },
    };
    return (
      <View>
        <Header
          title="Sơ đồ vòng tuần hoàn"
          sub="Circular Model · A–B–C–D"
          onBack={() => go('home', 'home')}
        />
        <DemoBanner text="Demo data · Bật/tắt nhánh linh hoạt hoặc nhấn A, B, C, D." />
        <Card style={{ alignItems: 'center' }}>
          <View style={st.loopCanvas}>
            <View style={st.loopRing} />
            <View style={st.loopCenter}>
              <T h style={{ fontSize: 12.5, color: C.forest }}>
                Strawvolution
              </T>
              <T style={{ fontSize: 9.5, color: C.mute }}>
                From Waste to Worth
              </T>
            </View>
            <SegmentLine
              x1={nodes.A.x}
              y1={nodes.A.y}
              x2={nodes.B.x}
              y2={nodes.B.y}
              color={C.forest}
              thickness={3}
            />
            <T
              bold
              style={{
                position: 'absolute',
                left: 112,
                top: 34,
                fontSize: 10.5,
                color: C.forest,
              }}>
              Thu gom bã mía ›
            </T>
            <SegmentLine
              x1={nodes.B.x}
              y1={nodes.B.y}
              x2={nodes.C.x}
              y2={nodes.C.y}
              color={C.forest}
              thickness={3}
            />
            <T
              bold
              style={{
                position: 'absolute',
                left: 266,
                top: 122,
                fontSize: 10,
                color: C.forest,
              }}>
              Giao C{'\n'}↓
            </T>
            <SegmentLine
              x1={nodes.C.x}
              y1={nodes.C.y}
              x2={nodes.D.x}
              y2={nodes.D.y}
              color={C.blue}
              thickness={3}
            />
            <T
              bold
              style={{
                position: 'absolute',
                left: 110,
                top: 218,
                fontSize: 10.5,
                color: C.blue,
              }}>
              ‹ Sản phẩm xanh
            </T>
            {branchBA ? (
              <>
                <SegmentLine
                  x1={nodes.B.x - 16}
                  y1={nodes.B.y + 24}
                  x2={nodes.A.x + 16}
                  y2={nodes.A.y + 24}
                  color={C.gold}
                  thickness={2.5}
                  dashed
                />
                <T
                  bold
                  style={{
                    position: 'absolute',
                    left: 112,
                    top: 90,
                    fontSize: 10,
                    color: '#9A7214',
                  }}>
                  ‹ B → A (trả sợi)
                </T>
              </>
            ) : null}
            {branchAD ? (
              <>
                <SegmentLine
                  x1={nodes.A.x}
                  y1={nodes.A.y}
                  x2={nodes.D.x}
                  y2={nodes.D.y}
                  color={C.leaf}
                  thickness={2.5}
                  dashed
                />
                <T
                  bold
                  style={{
                    position: 'absolute',
                    left: 8,
                    top: 120,
                    fontSize: 10,
                    color: '#3C7D29',
                  }}>
                  A → D{'\n'}↓
                </T>
              </>
            ) : null}
            {ROLES.map((n) => {
              const p = nodes[n.id];
              const active = loopNode === n.id;
              return (
                <Pressable
                  key={n.id}
                  onPress={() => setLoopNode(n.id)}
                  style={[
                    st.loopNode,
                    {
                      left: p.x - 30,
                      top: p.y - 30,
                      backgroundColor: n.color,
                      borderColor: active ? C.forest : '#fff',
                      borderWidth: active ? 4 : 2.5,
                    },
                  ]}>
                  <T h style={{ color: '#fff', fontSize: 18, lineHeight: 20 }}>
                    {n.id}
                  </T>
                  <T style={{ color: '#fff', fontSize: 8.5 }}>
                    {n.english.slice(0, 7)}
                  </T>
                </Pressable>
              );
            })}
          </View>
        </Card>
        <Card>
          <T h style={{ fontSize: 15, marginBottom: 8 }}>
            Chuyển nhánh linh hoạt
          </T>
          <View style={st.switchRow}>
            <View style={{ flex: 1, paddingRight: 8 }}>
              <T bold style={{ fontSize: 13 }}>
                B → A (Trả sợi về nông dân)
              </T>
              <T style={{ fontSize: 12, color: C.mute }}>
                Hoàn trả phụ phẩm để ủ phân, phủ gốc mía.
              </T>
            </View>
            <Switch
              value={branchBA}
              onValueChange={setBranchBA}
              trackColor={{ false: C.line, true: '#EBD191' }}
              thumbColor={branchBA ? C.gold : '#fff'}
            />
          </View>
          <View
            style={[
              st.switchRow,
              {
                borderTopWidth: 1,
                borderTopColor: C.line,
                paddingTop: 10,
                marginTop: 10,
              },
            ]}>
            <View style={{ flex: 1, paddingRight: 8 }}>
              <T bold style={{ fontSize: 13 }}>
                A → D (Mua thẳng từ nông dân)
              </T>
              <T style={{ fontSize: 12, color: C.mute }}>
                Người tiêu dùng đặt trực tiếp từ hộ A.
              </T>
            </View>
            <Switch
              value={branchAD}
              onValueChange={setBranchAD}
              trackColor={{ false: C.line, true: '#BCE0AA' }}
              thumbColor={branchAD ? C.forest : '#fff'}
            />
          </View>
        </Card>
        <Card>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginBottom: 6,
            }}>
            <T h style={{ fontSize: 15.5 }}>
              {r.id} · {r.title}
            </T>
            <Badge label={r.demoCount} tone="gold" />
          </View>
          <T style={{ fontSize: 12.5, color: C.mute }}>{r.shortDesc}</T>
          <T style={{ fontSize: 12.5, marginTop: 6 }}>
            <T bold style={{ fontSize: 12.5 }}>
              Đầu ra:{' '}
            </T>
            {r.provides}
          </T>
          <T style={{ fontSize: 12.5, marginTop: 4 }}>
            <T bold style={{ fontSize: 12.5 }}>
              Đầu vào:{' '}
            </T>
            {r.receives}
          </T>
        </Card>
      </View>
    );
  };

  const renderHome = () => {
    const shortcuts = [
      ['🛒', 'Mua bã mía', '#EAF4E3', () => go('market', 'home')],
      [
        '➕',
        'Đăng bán',
        '#FBF1D7',
        () => {
          setSellOpen(true);
          go('market', 'home');
        },
      ],
      ['🔄', 'Vòng A–D', '#F1ECFA', () => go('loop', 'home')],
      ['🗺️', 'Live Map', '#E8F2FC', () => go('map', 'map')],
      ['📍', 'Theo dõi', '#EAF4E3', () => go('orders', 'orders')],
      ['💬', 'Chat', '#FBF1D7', () => go('chat', 'chat')],
      ['🌿', 'ESG', '#E6F5EA', () => go('esg', 'home')],
      ['📊', 'Thống kê', '#E8F2FC', () => go('stats', 'stats')],
    ];
    return (
      <View>
        <View style={st.brandRow}>
          <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
            <LogoMark size={40} />
            <View style={{ marginLeft: 9 }}>
              <T h style={{ fontSize: 18, color: C.forest }}>
                Strawvolution
              </T>
              <T style={{ fontSize: 11, color: C.mute }}>From Waste to Worth</T>
            </View>
          </View>
          <Pressable onPress={() => go('role')} style={st.rolePill}>
            <T bold style={{ fontSize: 12, color: C.forest }}>
              Vai trò {role} ⇄
            </T>
          </Pressable>
        </View>
        <Pressable onPress={() => go('market', 'home')} style={st.searchBar}>
          <T style={{ fontSize: 15 }}>🔍</T>
          <T style={{ color: C.mute, marginLeft: 8, flex: 1, fontSize: 13.5 }}>
            Tìm bã mía ẩm, khô, lên men, nhà máy…
          </T>
        </Pressable>
        <Card
          onPress={() => go('loop', 'home')}
          style={{
            backgroundColor: C.forest,
            borderColor: C.forestDark,
            flexDirection: 'row',
            alignItems: 'center',
          }}>
          <View style={{ flex: 1 }}>
            <Badge label="DEMO DATA · A–B–C–D" tone="gold" />
            <T h style={{ color: '#fff', fontSize: 15.5, marginTop: 7 }}>
              Chuỗi tuần hoàn bã mía linh hoạt
            </T>
            <T style={{ color: '#DCEFD7', fontSize: 12, marginTop: 2 }}>
              Chạm xem sơ đồ A–B–C–D, nhánh B→A & A→D
            </T>
          </View>
          <T style={{ fontSize: 28, marginLeft: 8 }}>♻️</T>
        </Card>
        <View style={st.grid}>
          {shortcuts.map(([em, l, bg, fn]) => (
            <Pressable key={l} onPress={fn} style={st.shortcut}>
              <View style={[st.shortcutBox, { backgroundColor: bg }]}>
                <T style={{ fontSize: 24 }}>{em}</T>
              </View>
              <T
                numberOfLines={1}
                style={{ fontSize: 11.5, marginTop: 5, fontWeight: '500' }}>
                {l}
              </T>
            </Pressable>
          ))}
        </View>
        {activeOrder ? (
          <Card onPress={() => go('orders', 'orders')}>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}>
              <T h style={{ fontSize: 14 }}>
                🚚 Đơn {activeOrder.id}
              </T>
              <Badge
                label={activeOrder.status}
                tone={activeOrder.step === 4 ? 'green' : 'gold'}
              />
            </View>
            <View style={st.progressTrack}>
              <View
                style={[
                  st.progressFill,
                  { width: `${(activeOrder.step / 4) * 100}%` },
                ]}
              />
            </View>
            <T style={{ fontSize: 12, color: C.mute }}>
              {activeOrder.product} · {activeOrder.qtyLabel} · {activeOrder.eta}
            </T>
          </Card>
        ) : null}
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: 4,
          }}>
          <T h style={{ fontSize: 15.5 }}>
            Mới đăng gần bạn
          </T>
          <Pressable onPress={() => go('market', 'home')}>
            <T bold style={{ fontSize: 12.5, color: C.forest }}>
              Xem tất cả ›
            </T>
          </Pressable>
        </View>
        <T style={{ fontSize: 11.5, color: C.mute, marginBottom: 8 }}>
          Giá tham khảo bán lẻ (đ/kg). Mua số lượng lớn thường thấp hơn.
        </T>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {items.map((it) => (
            <Card key={it.id} style={{ width: 202, marginRight: 10 }}>
              <Thumb
                color={it.color}
                accent={it.accent}
                emoji={it.emoji}
                w="100%"
                h={84}
                label={`${it.stockTons} tấn`}
              />
              <T h style={{ fontSize: 14.5, marginTop: 8 }}>
                {it.name}
              </T>
              <T bold style={{ color: C.forest, fontSize: 13 }}>
                {fmt(it.lo)} – {fmt(it.hi)}đ/kg
              </T>
              <T
                numberOfLines={1}
                style={{ fontSize: 11.5, color: C.mute, marginTop: 2 }}>
                {it.seller} · ★ {it.rating}
              </T>
              <Btn
                title="Đặt nhanh"
                onPress={() => openItem(it.id)}
                style={{ marginTop: 9, minHeight: 40, paddingVertical: 8 }}
              />
            </Card>
          ))}
        </ScrollView>
      </View>
    );
  };

  const renderMarket = () => {
    const filtered = items.filter((it) => {
      const mc = cat === 'all' || it.cat === cat;
      const q = query.trim().toLowerCase();
      return (
        mc &&
        (!q ||
          it.name.toLowerCase().includes(q) ||
          it.seller.toLowerCase().includes(q) ||
          it.location.toLowerCase().includes(q))
      );
    });
    return (
      <View>
        <Header
          title="Marketplace"
          sub="Giá tham khảo bán lẻ (đ/kg)"
          onBack={() => go('home', 'home')}
          right={
            <Pressable
              onPress={() => setSellOpen(true)}
              style={[
                st.iconBtn,
                { backgroundColor: C.forest, borderColor: C.forest },
              ]}>
              <T bold style={{ fontSize: 20, color: '#fff', lineHeight: 22 }}>
                +
              </T>
            </Pressable>
          }
        />
        <View style={st.searchInputBox}>
          <T style={{ fontSize: 14 }}>🔍</T>
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Tìm loại bã mía, nhà máy, tỉnh..."
            placeholderTextColor={C.mute}
            style={st.searchInput}
          />
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ marginBottom: 10 }}>
          {CATEGORIES.map((c) => (
            <Pressable
              key={c.id}
              onPress={() => setCat(c.id)}
              style={[
                st.chip,
                cat === c.id && {
                  backgroundColor: C.forest,
                  borderColor: C.forest,
                },
              ]}>
              <T
                bold
                style={{
                  fontSize: 12.5,
                  color: cat === c.id ? '#fff' : C.forest,
                }}>
                {c.label}
              </T>
            </Pressable>
          ))}
        </ScrollView>
        <DemoBanner text="Giá tham khảo bán lẻ (đồng/kg). Mua số lượng lớn thường thấp hơn · Demo data." />
        {filtered.map((it) => (
          <Card key={it.id}>
            <Pressable
              onPress={() => openItem(it.id)}
              style={{ flexDirection: 'row' }}>
              <Thumb color={it.color} accent={it.accent} emoji={it.emoji} />
              <View style={{ flex: 1, marginLeft: 11 }}>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}>
                  <T h style={{ fontSize: 15 }}>
                    {it.name}
                  </T>
                  <Badge label={`Còn ${it.stockTons} tấn`} />
                </View>
                <T style={{ fontSize: 12, color: C.mute, marginTop: 2 }}>
                  {it.subtitle} · {it.location}
                </T>
                <T
                  bold
                  style={{ color: C.forest, fontSize: 14.5, marginTop: 4 }}>
                  {fmt(it.lo)} – {fmt(it.hi)}đ/kg
                </T>
              </View>
            </Pressable>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginTop: 10,
                paddingTop: 9,
                borderTopWidth: 1,
                borderTopColor: C.line,
              }}>
              <T style={{ flex: 1, fontSize: 12, color: C.mute }}>
                {it.seller} · ★ {it.rating}
              </T>
              <Btn
                alt
                title="Chi tiết"
                onPress={() => openItem(it.id)}
                style={{
                  minHeight: 38,
                  paddingVertical: 7,
                  paddingHorizontal: 12,
                  marginRight: 6,
                }}
              />
              <Btn
                title="Chat"
                onPress={() => go('chat', 'chat')}
                style={{
                  minHeight: 38,
                  paddingVertical: 7,
                  paddingHorizontal: 13,
                }}
              />
            </View>
          </Card>
        ))}
        <Modal
          visible={sellOpen}
          transparent
          animationType="slide"
          onRequestClose={() => setSellOpen(false)}>
          <View style={st.modalBg}>
            <View style={st.modalCard}>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  marginBottom: 8,
                }}>
                <T h style={{ fontSize: 17 }}>
                  Đăng bán bã mía (Demo)
                </T>
                <Pressable onPress={() => setSellOpen(false)}>
                  <T bold style={{ fontSize: 20 }}>
                    ✕
                  </T>
                </Pressable>
              </View>
              <T style={{ fontSize: 12, color: C.mute, marginBottom: 10 }}>
                Chỉ lưu tạm trên Snack (Bước 2 sẽ nối Supabase).
              </T>
              <View
                style={{
                  flexDirection: 'row',
                  flexWrap: 'wrap',
                  gap: 6,
                  marginBottom: 10,
                }}>
                {['Bã mía ẩm', 'Bã mía khô', 'Bã mía lên men'].map((n) => (
                  <Pressable
                    key={n}
                    onPress={() => setNewName(n)}
                    style={[
                      st.chip,
                      { marginRight: 0 },
                      newName === n && {
                        backgroundColor: C.forest,
                        borderColor: C.forest,
                      },
                    ]}>
                    <T
                      bold
                      style={{
                        fontSize: 12,
                        color: newName === n ? '#fff' : C.forest,
                      }}>
                      {n}
                    </T>
                  </Pressable>
                ))}
              </View>
              <T bold style={{ fontSize: 12, marginBottom: 4 }}>
                Sản lượng (tấn)
              </T>
              <TextInput
                value={newTons}
                onChangeText={setNewTons}
                keyboardType="numeric"
                style={st.modalInput}
              />
              <T bold style={{ fontSize: 12, marginTop: 10, marginBottom: 4 }}>
                Tỉnh / Khu vực
              </T>
              <TextInput
                value={newLoc}
                onChangeText={setNewLoc}
                style={st.modalInput}
              />
              <Btn
                title="Đăng tin mẫu"
                onPress={publishListing}
                style={{ marginTop: 14 }}
              />
            </View>
          </View>
        </Modal>
      </View>
    );
  };

  const renderDetail = () => {
    const it = selectedItem;
    return (
      <View>
        <Header
          title={it.name}
          sub={it.seller}
          onBack={() => go('market', 'home')}
        />
        <Thumb
          color={it.color}
          accent={it.accent}
          emoji={it.emoji}
          w="100%"
          h={150}
          label={`${it.name} · ${it.location}`}
        />
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            marginVertical: 12,
          }}>
          <View style={{ flex: 1, marginRight: 8 }}>
            <T h style={{ fontSize: 21, color: C.forest }}>
              {fmt(it.lo)} – {fmt(it.hi)}đ/kg
            </T>
            <T style={{ fontSize: 12, color: C.mute }}>
              Giá tham khảo bán lẻ · Mua sỉ thường thấp hơn
            </T>
          </View>
          <Badge label={`Còn ${it.stockTons} tấn`} />
        </View>
        <DemoBanner
          text={`Demo data · Mã phiếu kiểm định mẫu: ${it.certCode}`}
        />
        <Card>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginBottom: 6,
            }}>
            <T h style={{ fontSize: 15 }}>
              Kết quả kiểm định chất lượng
            </T>
            <Badge label="Đạt (Demo)" />
          </View>
          {it.quality.map((q) => (
            <View
              key={q.key}
              style={{
                paddingVertical: 8,
                borderBottomWidth: 1,
                borderBottomColor: C.line,
              }}>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                }}>
                <T style={{ fontSize: 13 }}>{q.key}</T>
                <T style={{ fontSize: 12.5, color: C.mute }}>
                  Chuẩn {q.standard} ·{' '}
                  <T bold style={{ color: C.forest }}>
                    {q.value}%
                  </T>
                </T>
              </View>
              <View style={st.progressTrack}>
                <View style={[st.progressFill, { width: `${q.pct}%` }]} />
              </View>
            </View>
          ))}
        </Card>
        <Card style={{ marginBottom: 20 }}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginBottom: 8,
            }}>
            <T h style={{ fontSize: 15 }}>
              Chọn số lượng
            </T>
            <Badge label={fmtQty(qty)} tone="gold" />
          </View>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {QUANTITIES.map((opt) => (
              <Pressable
                key={opt.kg}
                onPress={() => setQty(opt.kg)}
                style={[
                  st.chip,
                  { marginRight: 0 },
                  qty === opt.kg && {
                    backgroundColor: C.forest,
                    borderColor: C.forest,
                  },
                ]}>
                <T
                  bold
                  style={{
                    fontSize: 12.5,
                    color: qty === opt.kg ? '#fff' : C.forest,
                  }}>
                  {opt.label}
                </T>
              </Pressable>
            ))}
          </View>
        </Card>
      </View>
    );
  };

  const renderOrders = () => {
    const steps = ['Đặt hàng', 'Xác nhận', 'Vận chuyển', 'Hoàn thành'];
    const filters = ['Tất cả', 'Đang xử lý', 'Đang vận chuyển', 'Hoàn thành'];
    const list = orders.filter(
      (o) => orderFilter === 'Tất cả' || o.status === orderFilter
    );
    return (
      <View>
        <Header
          title="Giao dịch của tôi"
          sub={`${orders.length} đơn · Demo data`}
        />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ marginBottom: 10 }}>
          {filters.map((f) => (
            <Pressable
              key={f}
              onPress={() => setOrderFilter(f)}
              style={[
                st.chip,
                orderFilter === f && {
                  backgroundColor: C.forest,
                  borderColor: C.forest,
                },
              ]}>
              <T
                bold
                style={{
                  fontSize: 12,
                  color: orderFilter === f ? '#fff' : C.forest,
                }}>
                {f}
              </T>
            </Pressable>
          ))}
        </ScrollView>
        <DemoBanner text="Demo data · Nhấn 'Cập nhật bước tiếp' để mô phỏng quy trình 4 bước." />
        {list.map((o) => (
          <Card key={o.id}>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}>
              <T h style={{ fontSize: 15 }}>
                Đơn hàng {o.id}
              </T>
              <Badge
                label={o.status}
                tone={o.step === 4 ? 'green' : o.step === 3 ? 'gold' : 'blue'}
              />
            </View>
            <T style={{ fontSize: 12.5, marginTop: 4 }}>
              {o.product} · <T bold>{o.qtyLabel}</T> ·{' '}
              <T style={{ color: C.mute, fontSize: 12 }}>{o.route}</T>
            </T>
            <T style={{ fontSize: 11.5, color: C.forest, marginTop: 2 }}>
              {o.eta}
            </T>
            <View style={{ flexDirection: 'row', marginTop: 12 }}>
              {steps.map((s, k) => (
                <View key={s} style={{ flex: 1, alignItems: 'center' }}>
                  <View
                    style={{
                      width: 18,
                      height: 18,
                      borderRadius: 9,
                      backgroundColor:
                        k < o.step
                          ? k === o.step - 1 && o.step < 4
                            ? C.gold
                            : C.leaf
                          : C.line,
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: 4,
                    }}>
                    {k < o.step ? (
                      <T bold style={{ fontSize: 10, color: '#fff' }}>
                        ✓
                      </T>
                    ) : null}
                  </View>
                  <T
                    style={{
                      fontSize: 10.5,
                      color: k < o.step ? C.ink : C.mute,
                      textAlign: 'center',
                    }}>
                    {s}
                  </T>
                </View>
              ))}
            </View>
            <View
              style={{
                flexDirection: 'row',
                marginTop: 12,
                paddingTop: 10,
                borderTopWidth: 1,
                borderTopColor: C.line,
                gap: 6,
              }}>
              {o.step < 4 ? (
                <Btn
                  alt
                  title="Cập nhật bước tiếp"
                  onPress={() => advanceOrder(o.id)}
                  style={{ flex: 1, minHeight: 38, paddingVertical: 7 }}
                />
              ) : (
                <Btn
                  alt
                  title="Xem Live Map"
                  onPress={() => go('map', 'map')}
                  style={{ flex: 1, minHeight: 38, paddingVertical: 7 }}
                />
              )}
              <Btn
                title="Chat"
                onPress={() => go('chat', 'chat')}
                style={{
                  minHeight: 38,
                  paddingVertical: 7,
                  paddingHorizontal: 14,
                }}
              />
            </View>
          </Card>
        ))}
      </View>
    );
  };

  const renderChat = () => {
    const th = threads.find((t) => t.id === threadId) || threads[0];
    return (
      <View>
        <Header
          title="Chat đối tác"
          sub={`${th.name} · ${th.online ? 'Đang hoạt động' : 'Ngoại tuyến'}`}
        />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ marginBottom: 10 }}>
          {threads.map((t) => (
            <Pressable
              key={t.id}
              onPress={() => setThreadId(t.id)}
              style={[
                st.smallChip,
                { marginRight: 8 },
                t.id === th.id && {
                  backgroundColor: C.forest,
                  borderColor: C.forest,
                },
              ]}>
              <T
                bold
                style={{
                  fontSize: 12,
                  color: t.id === th.id ? '#fff' : C.ink,
                }}>
                {t.online ? '🟢 ' : '⚪ '}
                {t.name}
              </T>
            </Pressable>
          ))}
        </ScrollView>
        <DemoBanner text="Demo data · Có nút gửi file kiểm định mẫu & trả lời tự động." />
        <Card style={{ backgroundColor: '#FAF9F2' }}>
          {th.messages.map((m) =>
            m.type === 'file' ? (
              <View key={m.id} style={st.fileCard}>
                <T style={{ fontSize: 24 }}>📄</T>
                <View style={{ flex: 1, marginLeft: 10 }}>
                  <T bold style={{ fontSize: 12.5, color: C.forest }}>
                    {m.fileName}
                  </T>
                  <T style={{ fontSize: 11.5, marginTop: 2 }}>{m.summary}</T>
                  <View style={{ marginTop: 4 }}>
                    <Badge label="Đạt tiêu chuẩn (Demo)" />
                  </View>
                </View>
              </View>
            ) : (
              <View
                key={m.id}
                style={[
                  st.bubble,
                  m.from === 'me' ? st.bubbleMe : st.bubbleThem,
                ]}>
                <T style={{ fontSize: 13 }}>{m.text}</T>
                <T
                  style={{
                    fontSize: 10,
                    color: C.mute,
                    alignSelf: 'flex-end',
                    marginTop: 3,
                  }}>
                  {m.time}
                </T>
              </View>
            )
          )}
        </Card>
        <Pressable onPress={sendCert} style={st.certBtn}>
          <T bold style={{ fontSize: 12.5, color: C.forest }}>
            📎 Gửi file kiểm định mẫu (COA_BaMiaKho_Demo.pdf)
          </T>
        </Pressable>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <TextInput
            value={draft}
            onChangeText={setDraft}
            onSubmitEditing={sendMsg}
            placeholder="Nhập tin nhắn…"
            placeholderTextColor={C.mute}
            style={st.chatInput}
          />
          <Pressable onPress={sendMsg} style={st.sendBtn}>
            <T bold style={{ fontSize: 17, color: '#fff' }}>
              ➤
            </T>
          </Pressable>
        </View>
      </View>
    );
  };

  const renderMap = () => {
    const MAP_H = 340;
    const MAP_W = mapWidth;
    const facMap = {};
    FACILITIES.forEach((f) => {
      facMap[f.id] = f;
    });

    const roleRoutes = MAP_ROUTES.filter(
      (r) => r.fromRole === mapScopeRole || r.toRole === mapScopeRole
    );
    const activeRoutes =
      mapRoute === 'ALL'
        ? roleRoutes
        : roleRoutes.filter((r) => r.id === mapRoute);

    const facIdSet = {};
    activeRoutes.forEach((r) => {
      facIdSet[r.from] = true;
      facIdSet[r.to] = true;
    });
    const visibleFacs = FACILITIES.filter((f) => facIdSet[f.id]);
    const activeRouteIds = {};
    activeRoutes.forEach((r) => {
      activeRouteIds[r.id] = true;
    });
    const visibleTrucks = INITIAL_TRUCKS.filter(
      (tr) => activeRouteIds[tr.routeId]
    );

    const focusedTruck =
      (selectedMapItem?.type === 'truck' &&
        visibleTrucks.find((t) => t.id === selectedMapItem.data?.id)) ||
      visibleTrucks[0];
    const focusedRoute = focusedTruck
      ? activeRoutes.find((r) => r.id === focusedTruck.routeId) ||
        activeRoutes[0]
      : activeRoutes[0];
    const focusedFrom = facMap[focusedRoute.from];
    const focusedTo = facMap[focusedRoute.to];
    const focusedProg = focusedTruck
      ? (focusedTruck.start + tick * focusedTruck.speed) % 1
      : 0.5;

    const avgLat =
      visibleFacs.reduce((s, f) => s + f.lat, 0) /
      Math.max(1, visibleFacs.length);
    const avgLng =
      visibleFacs.reduce((s, f) => s + f.lng, 0) /
      Math.max(1, visibleFacs.length);
    const centerW = toWorldPx(avgLat, avgLng, mapZoom);
    const originX = centerW.x - MAP_W / 2;
    const originY = centerW.y - MAP_H / 2;

    const project = (lat, lng) => {
      const w = toWorldPx(lat, lng, mapZoom);
      return { x: w.x - originX, y: w.y - originY };
    };

    const tiles = [];
    for (
      let tx = Math.floor(originX / TILE_SIZE);
      tx <= Math.floor((originX + MAP_W) / TILE_SIZE);
      tx++
    ) {
      for (
        let ty = Math.floor(originY / TILE_SIZE);
        ty <= Math.floor((originY + MAP_H) / TILE_SIZE);
        ty++
      ) {
        tiles.push({
          key: `${mapZoom}-${tx}-${ty}-${satellite ? 'y' : 'm'}`,
          left: tx * TILE_SIZE - originX,
          top: ty * TILE_SIZE - originY,
          uri: getTileUrl(tx, ty, mapZoom, satellite),
        });
      }
    }

    const openGMaps = () => Linking.openURL(getGMapDir(focusedFrom, focusedTo));

    return (
      <View>
        <Header
          title={`Bản đồ giao hàng · Bên ${mapScopeRole}`}
          sub={`${visibleFacs.length} cơ sở · ${visibleTrucks.length} xe đang giao`}
          onBack={() => go('home', 'home')}
        />

        <Card style={{ padding: 10 }}>
          <T bold style={{ fontSize: 12, color: C.mute, marginBottom: 6 }}>
            Map riêng từng bên (chỉ hiện tuyến liên quan):
          </T>
          <View style={{ flexDirection: 'row', gap: 6 }}>
            {['A', 'B', 'C', 'D'].map((r) => (
              <Pressable
                key={r}
                onPress={() => {
                  setMapScopeRole(r);
                  setMapRoute('ALL');
                  setSelectedMapItem(null);
                  setMapZoom(r === 'C' || r === 'D' ? 9 : 8);
                }}
                style={{
                  flex: 1,
                  alignItems: 'center',
                  paddingVertical: 8,
                  borderRadius: 10,
                  backgroundColor: mapScopeRole === r ? C.forest : C.bg,
                  borderWidth: 1,
                  borderColor: mapScopeRole === r ? C.forest : C.line,
                }}>
                <T
                  bold
                  style={{
                    fontSize: 12.5,
                    color: mapScopeRole === r ? '#fff' : C.ink,
                  }}>
                  Map {r}
                </T>
              </Pressable>
            ))}
          </View>
          <T style={{ fontSize: 11.5, color: C.forest, marginTop: 7 }}>
            {ROLE_MAP_DESC[mapScopeRole]}
          </T>
        </Card>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ marginBottom: 10 }}>
          <Pressable
            onPress={() => setMapRoute('ALL')}
            style={[
              st.chip,
              mapRoute === 'ALL' && {
                backgroundColor: C.forest,
                borderColor: C.forest,
              },
            ]}>
            <T
              bold
              style={{
                fontSize: 12,
                color: mapRoute === 'ALL' ? '#fff' : C.forest,
              }}>
              Tất cả tuyến ({roleRoutes.length})
            </T>
          </Pressable>
          {roleRoutes.map((r) => (
            <Pressable
              key={r.id}
              onPress={() => setMapRoute(r.id)}
              style={[
                st.chip,
                mapRoute === r.id && {
                  backgroundColor: C.forest,
                  borderColor: C.forest,
                },
              ]}>
              <T
                bold
                style={{
                  fontSize: 12,
                  color: mapRoute === r.id ? '#fff' : C.forest,
                }}>
                {r.from} → {r.to}
                {r.dashed ? ' (linh hoạt)' : ''}
              </T>
            </Pressable>
          ))}
        </ScrollView>

        <Card style={{ padding: 8 }}>
          <View
            onLayout={(e) => {
              const w = Math.round(e.nativeEvent.layout.width);
              if (w > 200 && w !== mapWidth) setMapWidth(w);
            }}
            style={{
              width: '100%',
              height: MAP_H,
              borderRadius: 14,
              overflow: 'hidden',
              backgroundColor: '#DCE8D6',
              position: 'relative',
            }}>
            {tiles.map((t) => (
              <Image
                key={t.key}
                source={{ uri: t.uri }}
                style={{
                  position: 'absolute',
                  left: t.left,
                  top: t.top,
                  width: TILE_SIZE,
                  height: TILE_SIZE,
                }}
                resizeMode="cover"
              />
            ))}

            {focusedTruck ? (
              <View style={st.tiktokTopBanner}>
                <View
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: 4,
                    backgroundColor: '#22C55E',
                    marginRight: 7,
                  }}
                />
                <View style={{ flex: 1 }}>
                  <T
                    bold
                    numberOfLines={1}
                    style={{ fontSize: 11.5, color: C.ink }}>
                    🚚 {focusedTruck.id}: {focusedFrom.name} → {focusedTo.name}
                  </T>
                  <T
                    numberOfLines={1}
                    style={{ fontSize: 10.5, color: C.forest }}>
                    Đang giao ({Math.round(focusedProg * 100)}%) · Dự kiến{' '}
                    {focusedTruck.eta} · {focusedRoute.distance}
                  </T>
                </View>
              </View>
            ) : null}

            {visibleTrucks.map((tr) => {
              const r = activeRoutes.find((x) => x.id === tr.routeId);
              if (!r) return null;
              const fa = facMap[r.from];
              const fb = facMap[r.to];
              const prog = (tr.start + tick * tr.speed) % 1;
              const pa = project(fa.lat, fa.lng);
              const pb = project(fb.lat, fb.lng);
              const pt = project(
                fa.lat + (fb.lat - fa.lat) * prog,
                fa.lng + (fb.lng - fa.lng) * prog
              );
              const isFocus = focusedTruck && focusedTruck.id === tr.id;
              return (
                <React.Fragment key={`line-${tr.id}`}>
                  <SegmentLine
                    x1={pt.x}
                    y1={pt.y}
                    x2={pb.x}
                    y2={pb.y}
                    color={r.color}
                    thickness={isFocus ? 3.5 : 2.2}
                    dashed
                    opacity={isFocus ? 0.7 : 0.4}
                  />
                  <SegmentLine
                    x1={pa.x}
                    y1={pa.y}
                    x2={pt.x}
                    y2={pt.y}
                    color={r.color}
                    thickness={isFocus ? 4.5 : 3}
                    opacity={isFocus ? 1 : 0.72}
                  />
                </React.Fragment>
              );
            })}

            {visibleFacs.map((f) => {
              const p = project(f.lat, f.lng);
              const isFrom = focusedRoute && focusedRoute.from === f.id;
              const isTo = focusedRoute && focusedRoute.to === f.id;
              return (
                <Pressable
                  key={f.id}
                  onPress={() => setSelectedMapItem({ type: 'fac', data: f })}
                  style={{
                    position: 'absolute',
                    left: p.x - 48,
                    top: p.y - 17,
                    width: 96,
                    alignItems: 'center',
                    zIndex: isFrom || isTo ? 20 : 10,
                  }}>
                  {isFrom || isTo ? (
                    <View
                      style={{
                        backgroundColor: isFrom ? C.forest : C.blue,
                        borderRadius: 6,
                        paddingHorizontal: 5,
                        paddingVertical: 1,
                        marginBottom: 2,
                      }}>
                      <T bold style={{ fontSize: 8.5, color: '#fff' }}>
                        {isFrom ? 'Lấy hàng' : 'Giao đến'}
                      </T>
                    </View>
                  ) : null}
                  <View
                    style={[
                      st.mapPin,
                      {
                        backgroundColor: f.color,
                        borderColor: '#fff',
                        borderWidth: 2.5,
                      },
                    ]}>
                    <T h style={{ fontSize: 11, color: '#fff' }}>
                      {f.id}
                    </T>
                  </View>
                  <View
                    style={{
                      backgroundColor: 'rgba(255,255,255,0.95)',
                      borderRadius: 6,
                      paddingHorizontal: 5,
                      paddingVertical: 1,
                      marginTop: 2,
                      borderWidth: 0.5,
                      borderColor: '#d0d0c2',
                    }}>
                    <T
                      bold
                      numberOfLines={1}
                      style={{ fontSize: 9, color: C.ink }}>
                      {f.name}
                    </T>
                  </View>
                </Pressable>
              );
            })}

            {visibleTrucks.map((tr) => {
              const r = activeRoutes.find((x) => x.id === tr.routeId);
              if (!r) return null;
              const fa = facMap[r.from];
              const fb = facMap[r.to];
              const prog = (tr.start + tick * tr.speed) % 1;
              const p = project(
                fa.lat + (fb.lat - fa.lat) * prog,
                fa.lng + (fb.lng - fa.lng) * prog
              );
              const isFocus = focusedTruck && focusedTruck.id === tr.id;
              return (
                <Pressable
                  key={tr.id}
                  onPress={() =>
                    setSelectedMapItem({ type: 'truck', data: tr })
                  }
                  style={{
                    position: 'absolute',
                    left: p.x - 60,
                    top: p.y - (isFocus ? 48 : 34),
                    width: 120,
                    alignItems: 'center',
                    zIndex: isFocus ? 35 : 22,
                  }}>
                  <View
                    style={[
                      st.truckBubble,
                      isFocus && {
                        backgroundColor: C.forest,
                        borderColor: '#fff',
                      },
                    ]}>
                    <T
                      bold
                      numberOfLines={1}
                      style={{
                        fontSize: 9.5,
                        color: isFocus ? '#fff' : C.ink,
                      }}>
                      {tr.id} · {r.from}→{r.to} ({Math.round(prog * 100)}%)
                    </T>
                  </View>
                  <View
                    style={[
                      st.truckDot,
                      isFocus && {
                        backgroundColor: C.gold,
                        borderColor: C.forest,
                        width: 32,
                        height: 32,
                        borderRadius: 16,
                      },
                    ]}>
                    <T style={{ fontSize: isFocus ? 15 : 13 }}>🚚</T>
                  </View>
                </Pressable>
              );
            })}

            <View
              style={{
                position: 'absolute',
                right: 8,
                bottom: 10,
                gap: 6,
                zIndex: 40,
              }}>
              <Pressable
                onPress={() => setMapZoom((z) => Math.min(11, z + 1))}
                style={st.mapCtrlBtn}>
                <T bold style={{ fontSize: 16, color: C.ink }}>
                  +
                </T>
              </Pressable>
              <Pressable
                onPress={() => setMapZoom((z) => Math.max(7, z - 1))}
                style={st.mapCtrlBtn}>
                <T bold style={{ fontSize: 16, color: C.ink }}>
                  −
                </T>
              </Pressable>
              <Pressable
                onPress={() => setSatellite((s) => !s)}
                style={[
                  st.mapCtrlBtn,
                  satellite && { backgroundColor: C.forest },
                ]}>
                <T style={{ fontSize: 12 }}>🛰️</T>
              </Pressable>
            </View>
          </View>

          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingTop: 9,
              paddingHorizontal: 2,
            }}>
            <T bold style={{ fontSize: 11.5, color: C.mute }}>
              {satellite ? 'Vệ tinh' : 'Đường phố'} · Zoom {mapZoom} · Demo data
            </T>
            <View style={{ flexDirection: 'row', gap: 6 }}>
              <Pressable
                onPress={() => setMoving((m) => !m)}
                style={st.rolePill}>
                <T bold style={{ fontSize: 11.5, color: C.forest }}>
                  {moving ? '⏸ Dừng xe' : '▶ Chạy xe'}
                </T>
              </Pressable>
              <Pressable
                onPress={openGMaps}
                style={[st.rolePill, { backgroundColor: C.bg }]}>
                <T bold style={{ fontSize: 11.5, color: C.ink }}>
                  Chỉ đường ↗
                </T>
              </Pressable>
            </View>
          </View>
        </Card>

        {focusedTruck ? (
          <Card style={{ borderColor: C.forest, borderWidth: 1.5 }}>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}>
              <T h style={{ fontSize: 15 }}>
                🚚 {focusedTruck.id} · {focusedTruck.plate}
              </T>
              <Badge label={focusedTruck.order} tone="gold" />
            </View>
            <T style={{ fontSize: 12.5, color: C.mute, marginTop: 3 }}>
              {focusedTruck.cargo} · {focusedTruck.driver}
            </T>
            <View style={st.progressTrack}>
              <View
                style={[
                  st.progressFill,
                  { width: `${Math.round(focusedProg * 100)}%` },
                ]}
              />
            </View>
            <View style={{ marginTop: 4, gap: 6 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <View
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: 5,
                    backgroundColor: C.forest,
                    marginRight: 8,
                  }}
                />
                <T style={{ fontSize: 12 }}>
                  <T bold style={{ fontSize: 12 }}>
                    Đã xuất phát:{' '}
                  </T>
                  {focusedFrom.name} ({focusedFrom.id})
                </T>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <View
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: 5,
                    backgroundColor: C.gold,
                    marginRight: 8,
                  }}
                />
                <T style={{ fontSize: 12, color: C.forest }}>
                  <T bold style={{ fontSize: 12, color: C.forest }}>
                    Đang di chuyển ({Math.round(focusedProg * 100)}%):{' '}
                  </T>
                  Tuyến {focusedRoute.from} → {focusedRoute.to}
                </T>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <View
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: 5,
                    backgroundColor: C.line,
                    marginRight: 8,
                  }}
                />
                <T style={{ fontSize: 12, color: C.mute }}>
                  <T bold style={{ fontSize: 12, color: C.ink }}>
                    Dự kiến đến ({focusedTruck.eta}):{' '}
                  </T>
                  {focusedTo.name} ({focusedTo.id})
                </T>
              </View>
            </View>
          </Card>
        ) : null}

        <Card>
          <T h style={{ fontSize: 14, marginBottom: 8 }}>
            Tất cả xe của bên {mapScopeRole} ({visibleTrucks.length} xe)
          </T>
          {visibleTrucks.map((tr) => {
            const r = MAP_ROUTES.find((x) => x.id === tr.routeId);
            const prog = Math.round(((tr.start + tick * tr.speed) % 1) * 100);
            const active = focusedTruck && focusedTruck.id === tr.id;
            return (
              <Pressable
                key={tr.id}
                onPress={() => setSelectedMapItem({ type: 'truck', data: tr })}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  paddingVertical: 8,
                  paddingHorizontal: 6,
                  borderRadius: 10,
                  borderTopWidth: 1,
                  borderTopColor: C.line,
                  backgroundColor: active ? '#F4FAF0' : 'transparent',
                }}>
                <T style={{ fontSize: 20, marginRight: 8 }}>🚚</T>
                <View style={{ flex: 1 }}>
                  <T bold style={{ fontSize: 13 }}>
                    {tr.id} ({tr.plate}) · {r?.from} → {r?.to}
                  </T>
                  <T style={{ fontSize: 11.5, color: C.mute }}>
                    {facMap[r?.from]?.name} → {facMap[r?.to]?.name}
                  </T>
                  <T style={{ fontSize: 11, color: C.forest }}>
                    {tr.cargo} · Dự kiến {tr.eta}
                  </T>
                </View>
                <Badge label={`${prog}%`} tone={active ? 'gold' : 'green'} />
              </Pressable>
            );
          })}
        </Card>

        <Card>
          <T h style={{ fontSize: 14, marginBottom: 8 }}>
            Các cơ sở trên Map {mapScopeRole} ({visibleFacs.length} cơ sở)
          </T>
          {visibleFacs.map((f) => (
            <View
              key={f.id}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                paddingVertical: 7,
                borderTopWidth: 1,
                borderTopColor: C.line,
              }}>
              <View
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 14,
                  backgroundColor: f.color,
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: 10,
                }}>
                <T bold style={{ fontSize: 10.5, color: '#fff' }}>
                  {f.id}
                </T>
              </View>
              <View style={{ flex: 1 }}>
                <T bold style={{ fontSize: 12.5 }}>
                  {f.name} ({f.area})
                </T>
                <T style={{ fontSize: 11.5, color: C.mute }}>{f.stats}</T>
              </View>
            </View>
          ))}
        </Card>
      </View>
    );
  };

  const renderEsg = () => (
    <View>
      <Header
        title="ESG Dashboard"
        sub="Tác động môi trường & xã hội"
        onBack={() => go('home', 'home')}
      />
      <DemoBanner text="Demo data · Chỉ số CO₂e, bã mía tái sử dụng và điểm E/S/G là số liệu giả định." />
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <Card style={{ flex: 1 }}>
          <T style={{ fontSize: 11.5, color: C.mute }}>Bã mía tái sử dụng</T>
          <T h style={{ fontSize: 20, color: C.forest, marginVertical: 4 }}>
            1.260 tấn
          </T>
          <Badge label="Demo data" />
        </Card>
        <Card style={{ flex: 1 }}>
          <T style={{ fontSize: 11.5, color: C.mute }}>CO₂e ước tính giảm</T>
          <T h style={{ fontSize: 20, color: C.blue, marginVertical: 4 }}>
            945 tấn
          </T>
          <Badge label="Ước tính demo" tone="blue" />
        </Card>
      </View>
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <Card style={{ flex: 1 }}>
          <T style={{ fontSize: 11.5, color: C.mute }}>Hộ nông dân</T>
          <T h style={{ fontSize: 20, color: '#9A7214', marginTop: 4 }}>
            142 hộ
          </T>
        </Card>
        <Card style={{ flex: 1 }}>
          <T style={{ fontSize: 11.5, color: C.mute }}>Nước tiết kiệm</T>
          <T h style={{ fontSize: 20, color: C.purple, marginTop: 4 }}>
            3.200 m³
          </T>
        </Card>
      </View>
      <Card>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginBottom: 12,
          }}>
          <T h style={{ fontSize: 15 }}>
            Điểm E / S / G (thang 100)
          </T>
          <Badge label="Demo data" tone="gold" />
        </View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-around' }}>
          {[
            ['E', 'Môi trường', 86, C.forest],
            ['S', 'Xã hội', 79, C.gold],
            ['G', 'Quản trị', 82, C.blue],
          ].map(([k, vi, sc, col]) => (
            <View key={k} style={{ alignItems: 'center', flex: 1 }}>
              <View
                style={{
                  width: 76,
                  height: 76,
                  borderRadius: 38,
                  borderWidth: 8,
                  borderColor: col,
                  backgroundColor: C.bg,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                <T h style={{ fontSize: 20, color: C.ink }}>
                  {sc}
                </T>
              </View>
              <T h style={{ fontSize: 13.5, color: col, marginTop: 5 }}>
                {k}
              </T>
              <T style={{ fontSize: 11, color: C.mute }}>{vi}</T>
            </View>
          ))}
        </View>
      </Card>
      <Card>
        <T h style={{ fontSize: 15, marginBottom: 6 }}>
          Chỉ tiêu tuần hoàn (Demo)
        </T>
        {[
          ['Bã mía không bị đốt bỏ', 91, C.forest],
          ['Lô hàng có phiếu kiểm định', 84, C.leaf],
          ['Chuyến xe ghép tải tối ưu', 68, C.gold],
        ].map(([l, p, col]) => (
          <View key={l} style={{ marginTop: 8 }}>
            <View
              style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <T style={{ fontSize: 12.5 }}>{l}</T>
              <T bold style={{ fontSize: 12.5, color: col }}>
                {p}%
              </T>
            </View>
            <View style={st.progressTrack}>
              <View
                style={[
                  st.progressFill,
                  { width: `${p}%`, backgroundColor: col },
                ]}
              />
            </View>
          </View>
        ))}
      </Card>
    </View>
  );

  const renderStats = () => {
    const active = MONTHLY_VOL[statMonth];
    return (
      <View>
        <Header title="Thống kê" sub="Sản lượng & cơ cấu đối tác" />
        <DemoBanner text="Demo data · Số liệu giao dịch 6 tháng gần nhất chỉ để minh hoạ." />
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <Card style={{ flex: 1 }}>
            <T style={{ fontSize: 12, color: C.mute }}>Tổng bã mía giao dịch</T>
            <T h style={{ fontSize: 20, color: C.forest, marginVertical: 4 }}>
              1.260 tấn
            </T>
            <Badge label="↑ +18%" />
          </Card>
          <Card style={{ flex: 1 }}>
            <T style={{ fontSize: 12, color: C.mute }}>Số giao dịch</T>
            <T h style={{ fontSize: 20, color: C.forest, marginVertical: 4 }}>
              48 đơn
            </T>
            <Badge label="↑ +25%" />
          </Card>
        </View>
        <Card>
          <T h style={{ fontSize: 15, marginBottom: 4 }}>
            Cơ cấu theo đối tác A–B–C–D
          </T>
          {[
            ['A – Nông dân', 28, C.leaf],
            ['B – Thương lái / Nhà máy', 32, C.gold],
            ['C – Nhà sản xuất', 20, C.purple],
            ['D – Người tiêu dùng', 20, C.blue],
          ].map(([l, v, col]) => (
            <View key={l} style={{ marginTop: 9 }}>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                }}>
                <T style={{ fontSize: 12.5 }}>{l}</T>
                <T bold style={{ fontSize: 12.5 }}>
                  {v}%
                </T>
              </View>
              <View style={st.progressTrack}>
                <View
                  style={[
                    st.progressFill,
                    { width: `${v}%`, backgroundColor: col },
                  ]}
                />
              </View>
            </View>
          ))}
        </Card>
        <Card>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}>
            <T h style={{ fontSize: 15 }}>
              Sản lượng giao dịch (tấn)
            </T>
            <Badge label={`${active.month}: ${active.tons} tấn`} tone="gold" />
          </View>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'flex-end',
              height: 145,
              marginTop: 12,
            }}>
            {MONTHLY_VOL.map((m, idx) => (
              <Pressable
                key={m.month}
                onPress={() => setStatMonth(idx)}
                style={{
                  flex: 1,
                  height: '100%',
                  alignItems: 'center',
                  justifyContent: 'flex-end',
                }}>
                <T
                  style={{
                    fontSize: 10,
                    color: idx === statMonth ? C.forest : C.mute,
                    marginBottom: 4,
                  }}>
                  {m.tons}
                </T>
                <View
                  style={{
                    flex: 1,
                    width: '100%',
                    paddingHorizontal: 5,
                    justifyContent: 'flex-end',
                  }}>
                  <View
                    style={{
                      height: `${Math.round((m.tons / 800) * 100)}%`,
                      backgroundColor: idx === statMonth ? C.forest : C.leaf,
                      borderTopLeftRadius: 6,
                      borderTopRightRadius: 6,
                    }}
                  />
                </View>
                <T
                  bold={idx === statMonth}
                  style={{
                    fontSize: 11.5,
                    color: idx === statMonth ? C.forest : C.mute,
                    marginTop: 4,
                  }}>
                  {m.month}
                </T>
              </Pressable>
            ))}
          </View>
        </Card>
        <Btn title="🌿 Mở ESG Dashboard" onPress={() => go('esg', 'home')} />
      </View>
    );
  };

  const screens = {
    role: renderRole,
    loop: renderLoop,
    home: renderHome,
    market: renderMarket,
    detail: renderDetail,
    orders: renderOrders,
    chat: renderChat,
    map: renderMap,
    esg: renderEsg,
    stats: renderStats,
  };
  const showNav = view !== 'role';

  return (
    <View style={st.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={C.bg} />
      <View style={st.frame}>
        <ScrollView
          contentContainerStyle={{
            padding: 16,
            paddingBottom: view === 'detail' ? 166 : showNav ? 94 : 30,
          }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          {(screens[view] || renderHome)()}
        </ScrollView>
        {toast ? (
          <View
            pointerEvents="none"
            style={[st.toastWrap, { bottom: view === 'detail' ? 146 : 78 }]}>
            <View style={st.toast}>
              <T style={{ color: '#fff', fontSize: 12.5 }}>{toast}</T>
            </View>
          </View>
        ) : null}
        {view === 'detail' ? (
          <View style={st.stickyBar}>
            <View style={{ flex: 1, marginRight: 8 }}>
              <T style={{ fontSize: 11, color: C.mute }}>
                Tạm tính ({fmtQty(qty)}) · Giá tham khảo
              </T>
              <T h numberOfLines={1} style={{ fontSize: 14, color: C.forest }}>
                {fmt(selectedItem.lo * qty)} – {fmt(selectedItem.hi * qty)}đ
              </T>
            </View>
            <Btn
              alt
              title="Chat"
              onPress={() => go('chat', 'chat')}
              style={{ minHeight: 42, paddingHorizontal: 14, marginRight: 8 }}
            />
            <Btn
              title="Đặt hàng"
              onPress={placeOrder}
              style={{ minHeight: 42, paddingHorizontal: 16 }}
            />
          </View>
        ) : null}
        {showNav ? (
          <View style={st.navBar}>
            {NAV_TABS.map((t) => {
              const active = tab === t.key;
              return (
                <Pressable
                  key={t.key}
                  onPress={() => go(t.key, t.key)}
                  style={st.navItem}>
                  <T style={{ fontSize: 19 }}>{t.emoji}</T>
                  <T
                    bold={active}
                    style={{
                      fontSize: 10.5,
                      color: active ? C.forest : C.mute,
                      marginTop: 2,
                    }}>
                    {t.label}
                  </T>
                </Pressable>
              );
            })}
          </View>
        ) : null}
      </View>
    </View>
  );
}

const st = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: C.bg,
    alignItems: 'center',
    paddingTop:
      Platform.OS === 'android'
        ? StatusBar.currentHeight || 0
        : Platform.OS === 'ios'
        ? 44
        : 0,
  },
  frame: { flex: 1, width: '100%', maxWidth: 480, backgroundColor: C.bg },
  card: {
    backgroundColor: C.card,
    borderColor: C.line,
    borderWidth: 1,
    borderRadius: 16,
    padding: 13,
    marginBottom: 10,
  },
  btn: {
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 46,
  },
  demo: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: C.goldTint,
    borderColor: '#E8CF8E',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginBottom: 10,
  },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  iconBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.line,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  rolePill: {
    backgroundColor: C.tint,
    borderColor: '#CCE4BF',
    borderWidth: 1,
    borderRadius: 99,
    paddingHorizontal: 11,
    paddingVertical: 6,
  },
  roleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: C.card,
    borderColor: C.line,
    borderWidth: 1,
    borderRadius: 16,
    padding: 12,
    marginBottom: 10,
  },
  radio: {
    width: 23,
    height: 23,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: C.line,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: C.card,
    borderColor: C.line,
    borderWidth: 1,
    borderRadius: 99,
    paddingVertical: 11,
    paddingHorizontal: 14,
    marginBottom: 12,
  },
  searchInputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: C.card,
    borderColor: C.line,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 9,
    marginBottom: 10,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 13.5,
    color: C.ink,
    padding: 0,
  },
  grid: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 8 },
  shortcut: { width: '25%', alignItems: 'center', marginBottom: 12 },
  shortcutBox: {
    width: 52,
    height: 52,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressTrack: {
    height: 7,
    borderRadius: 9,
    backgroundColor: C.line,
    marginVertical: 7,
    overflow: 'hidden',
  },
  progressFill: { height: 7, borderRadius: 9, backgroundColor: C.leaf },
  chip: {
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: 99,
    backgroundColor: C.tint,
    borderWidth: 1,
    borderColor: '#CCE4BF',
    marginRight: 8,
  },
  smallChip: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 99,
    backgroundColor: C.bg,
    borderWidth: 1,
    borderColor: C.line,
  },
  switchRow: { flexDirection: 'row', alignItems: 'center' },
  loopCanvas: { width: 320, height: 266, position: 'relative' },
  loopRing: {
    position: 'absolute',
    left: 52,
    top: 24,
    width: 216,
    height: 216,
    borderRadius: 108,
    borderWidth: 2,
    borderColor: '#D6E6CE',
    borderStyle: 'dashed',
    backgroundColor: '#F4F9F0',
  },
  loopCenter: {
    position: 'absolute',
    left: 100,
    top: 116,
    width: 120,
    alignItems: 'center',
  },
  loopNode: {
    position: 'absolute',
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mapPin: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  truckDot: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: C.forest,
    borderWidth: 2,
    borderColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  truckBubble: {
    backgroundColor: 'rgba(255,255,255,0.96)',
    borderColor: C.forest,
    borderWidth: 1,
    borderRadius: 99,
    paddingHorizontal: 7,
    paddingVertical: 2,
    marginBottom: 2,
  },
  tiktokTopBanner: {
    position: 'absolute',
    left: 8,
    right: 8,
    top: 8,
    zIndex: 45,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderWidth: 1,
    borderColor: C.line,
  },
  mapCtrlBtn: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderWidth: 1,
    borderColor: C.line,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bubble: {
    maxWidth: '84%',
    borderRadius: 14,
    padding: 10,
    marginBottom: 8,
    borderWidth: 1,
  },
  bubbleMe: {
    alignSelf: 'flex-end',
    backgroundColor: C.tint,
    borderColor: '#CCE4BF',
  },
  bubbleThem: {
    alignSelf: 'flex-start',
    backgroundColor: C.card,
    borderColor: C.line,
  },
  fileCard: {
    maxWidth: '94%',
    alignSelf: 'flex-end',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4FAF0',
    borderColor: C.forest,
    borderWidth: 1,
    borderRadius: 14,
    padding: 10,
    marginBottom: 8,
  },
  certBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: C.tint,
    borderColor: '#CCE4BF',
    borderWidth: 1,
    borderStyle: 'dashed',
    borderRadius: 12,
    paddingVertical: 10,
    marginBottom: 8,
  },
  chatInput: {
    flex: 1,
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.line,
    borderRadius: 99,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 13.5,
    color: C.ink,
  },
  sendBtn: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: C.forest,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalBg: {
    flex: 1,
    backgroundColor: 'rgba(28,42,33,0.45)',
    justifyContent: 'flex-end',
  },
  modalCard: {
    backgroundColor: C.bg,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 18,
    paddingBottom: 28,
  },
  modalInput: {
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.line,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: C.ink,
  },
  toastWrap: {
    position: 'absolute',
    left: 16,
    right: 16,
    alignItems: 'center',
  },
  toast: {
    backgroundColor: C.ink,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 99,
  },
  stickyBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 66,
    backgroundColor: C.card,
    borderTopWidth: 1,
    borderTopColor: C.line,
    paddingHorizontal: 14,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  navBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 66,
    backgroundColor: C.card,
    borderTopWidth: 1,
    borderTopColor: C.line,
    flexDirection: 'row',
  },
  navItem: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
