// Strawvolution — Bản 1 FILE cho Expo Snack (copy dán thẳng vào App.js)
// Chỉ dùng 'react' và 'react-native' — không cần cài thêm thư viện nào.
// Slogan: "From Waste to Worth" | Dữ liệu mẫu (Bước 1)

import React, { useEffect, useRef, useState } from 'react';
import {
  View, Text, Image, ScrollView, Pressable, TextInput, Switch, Modal,
  StyleSheet, Platform, StatusBar, Linking, useWindowDimensions, Animated,
} from 'react-native';

// Logo Strawvolution 320x320 mượt anti-aliased trên nền bã mía (#E8E0CB)
const LOGO_URI = 'data:image/png;base64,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';

// Ảnh chụp thật (Creative Commons từ Wikimedia Commons — không dùng ảnh AI)
const PHOTOS = {
  hero: 'https://commons.wikimedia.org/wiki/Special:FilePath/Sugarcane_plantation_01.jpg?width=900',
  wet: 'https://commons.wikimedia.org/wiki/Special:FilePath/Bagasse_dsc08999.jpg?width=640',
  dry: 'https://commons.wikimedia.org/wiki/Special:FilePath/Sugarcane_bagasse.jpg?width=640',
  fermented: 'https://commons.wikimedia.org/wiki/Special:FilePath/Bagasse_in_Hainan_-_01.jpg?width=640',
  e1: 'https://commons.wikimedia.org/wiki/Special:FilePath/Drinking_straws_made_of_paper-02ASD.jpg?width=640',
  e2: 'https://commons.wikimedia.org/wiki/Special:FilePath/Food_packages_(1).jpg?width=640',
  e3: 'https://commons.wikimedia.org/wiki/Special:FilePath/McDonalds_Molded_Pulp_Drink_Tray_Top.jpg?width=640',
  e4: 'https://commons.wikimedia.org/wiki/Special:FilePath/Sugar_cane_jubair.jpg?width=640',
};

// Bảng màu lấy cảm hứng từ giấy & sợi bã mía tự nhiên
const C = {
  bg: '#F2EDE0',        // Nền màu bã mía ấm
  bagasse: '#E8E0CB',   // Nền phụ màu sợi bã mía
  surface: '#FCFBF6',   // Thẻ giấy kem tự nhiên
  ink: '#1E221B',       // Mực đen ấm cho nét vẽ icon & chữ chính
  mute: '#666B5F',      // Chữ phụ
  line: '#D8D0BC',      // Đường kẻ mảnh kiểu giấy kraft
  forest: '#1E6B3B',    // Xanh chủ đạo
  leaf: '#7FBF6A',      // Xanh phụ
  gold: '#C89435',      // Vàng rơm nhấn
  tint: '#E7F0DF',      // Xanh nhạt tự nhiên
  goldTint: '#F4EBD3',  // Vàng rơm nhạt
  blue: '#2F6DA8',
  purple: '#6B56A8',
};

const F = {
  heading: Platform.select({ ios: 'System', android: 'sans-serif-medium', web: '"Poppins", system-ui, sans-serif' }),
  body: Platform.select({ ios: 'System', android: 'sans-serif', web: '"Inter", system-ui, sans-serif' }),
};
const SAFE_TOP = Platform.OS === 'ios' ? 52 : Platform.OS === 'android' ? Math.max(StatusBar.currentHeight || 0, 38) : 0;
const SAFE_BOTTOM = Platform.OS === 'ios' ? 24 : Platform.OS === 'android' ? 48 : 8;

const fmt = (n) => { try { return Number(n).toLocaleString('vi-VN'); } catch { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); } };
const fmtQty = (kg, tonUnit = 'tấn') => (kg >= 1000 ? `${kg / 1000} ${tonUnit}` : `${kg} kg`);

// ---------- ĐA NGÔN NGỮ (ƯU TIÊN: TIẾNG VIỆT → ENGLISH → CÁC TIẾNG KHÁC, CÓ LÁ CỜ) ----------
const LANGS = [
  { code: 'vi', flag: '🇻🇳', label: 'Tiếng Việt', short: 'VI' },
  { code: 'en', flag: '🇬🇧', label: 'English', short: 'EN' },
  { code: 'ja', flag: '🇯🇵', label: '日本語', short: 'JA' },
  { code: 'ko', flag: '🇰🇷', label: '한국어', short: 'KO' },
  { code: 'zh', flag: '🇨🇳', label: '中文', short: 'ZH' },
  { code: 'th', flag: '🇹🇭', label: 'ไทย', short: 'TH' },
];
const FLAG_URLS = {
  vi: 'https://flagcdn.com/w80/vn.png',
  en: 'https://flagcdn.com/w80/gb.png',
  ja: 'https://flagcdn.com/w80/jp.png',
  ko: 'https://flagcdn.com/w80/kr.png',
  zh: 'https://flagcdn.com/w80/cn.png',
  th: 'https://flagcdn.com/w80/th.png',
};
const FlagIcon = ({ code, size = 24 }) => (
  <Image source={{ uri: FLAG_URLS[code] || FLAG_URLS.vi }} style={{ width: size, height: Math.round(size * 0.68), borderRadius: 3, borderWidth: 0.6, borderColor: 'rgba(0,0,0,0.16)' }} resizeMode="cover" />
);

const I18N = {
  vi: {
    langTitle: 'Chọn ngôn ngữ', defaultPriority: 'Ưu tiên mặc định',
    login: 'Đăng nhập', register: 'Đăng ký', logout: 'Đăng xuất',
    phoneOrEmail: 'Số điện thoại hoặc Email', password: 'Mật khẩu', fullName: 'Họ và tên',
    namePh: 'VD: Trần Minh Tâm', passPh: 'Tối thiểu 4 ký tự',
    pickRole: 'Chọn vai trò của bạn', loginBtn: 'Đăng nhập', registerBtn: 'Tạo tài khoản',
    quickDemo: 'Vào dùng thử nhanh (không cần mật khẩu)',
    authFoot: 'Tài khoản mẫu: demo@strawvolution.vn / 123456 · Bước 2 sẽ nối Supabase Auth.',
    errEmptyAuth: 'Vui lòng nhập đầy đủ tài khoản và mật khẩu.',
    errBadAuth: 'Sai thông tin (thử demo@strawvolution.vn / 123456 hoặc đăng ký mới).',
    errReg: 'Nhập tên, SĐT/Email và mật khẩu từ 4 ký tự.',
    welcome: 'Chào', regOk: 'Đăng ký thành công · Vai trò', guestName: 'Khách dùng thử', loggedOut: 'Đã đăng xuất',
    switchRole: 'Đổi bên', roleQuestion: 'Bạn tham gia với vai trò nào?',
    continueRole: 'Tiếp tục với vai trò', viewLoop: 'Xem sơ đồ tuần hoàn A–B–C–D',
    searchPh: 'Tìm bã mía ẩm, khô, lên men, khu vực…',
    scBuy: 'Mua bã mía', scSell: 'Đăng bán', scLoop: 'Vòng A–D', scMap: 'Bản đồ xe',
    scOrders: 'Đơn hàng', scChat: 'Nhắn tin', scEsg: 'Chỉ số ESG', scStats: 'Thống kê',
    tabHome: 'Trang chủ', tabOrders: 'Giao dịch', tabMap: 'Bản đồ', tabChat: 'Chat', tabStats: 'Thống kê',
    newNearYou: 'Mới đăng gần bạn', seeMore: 'Xem thêm ›',
    refPriceNote: 'Giá tham khảo bán lẻ (đ/kg) · Lấy số lượng lớn thường mềm hơn.',
    marketSub: 'Giá tham khảo bán lẻ (đ/kg)',
    viewMapTruck: 'Xem bản đồ xe ›', marketTitle: 'Sàn bã mía', ordersTitle: 'Giao dịch của tôi',
    chatTitle: 'Trao đổi đối tác', mapTitle: 'Bản đồ giao hàng', esgTitle: 'Báo cáo ESG', statsTitle: 'Thống kê',
    loopTitle: 'Chuỗi tuần hoàn A–B–C–D', loopSub: 'Chạm A, B, C, D để xem chi tiết',
    loopHomeSub: 'Nhánh linh hoạt B→A, A⇄D, B→D và C→A',
    loopToggleTitle: 'Bật / tắt các nhánh linh hoạt',
    bBA: 'B → A · Trả sợi/bã về nông dân', bBADesc: 'Hoàn trả bã mía ủ phân, giữ ẩm gốc mía.',
    bAD: 'A ⇄ D · Bán thẳng & hoàn trả hữu cơ', bADDesc: 'D mua trực tiếp từ A và trả vỏ bã mía về lại A.',
    bBD: 'B → D · Giao thẳng tới người tiêu dùng', bBDDesc: 'Điểm bán/thu mua cung cấp trực tiếp cho D.',
    bCA: 'C → A · Nhà sản xuất trả phụ phẩm về A', bCADesc: 'Phụ phẩm chế biến quay vòng về nông trại A.',
    outputLbl: 'Đầu ra: ', inputLbl: 'Đầu vào: ', sampleLbl: 'mẫu',
    placeOrder: 'Đặt hàng', chatNow: 'Chat', viewLot: 'Xem lô',
    readyStock: 'Sẵn', leftStock: 'Còn', tonUnit: 'tấn', curUnit: 'đ/kg', curShort: 'đ',
    sellNote: 'Lưu tạm để dùng thử (Bước 2 sẽ nối Supabase).',
    volTonsLbl: 'Sản lượng (tấn)', locLbl: 'Tỉnh / Khu vực',
    demoPostSub: 'Mới đăng', yourListing: 'Tin của bạn', postOk: 'Đã đăng tin lên sàn',
    coaTitle: 'Phiếu kiểm định chất lượng', stdLbl: 'Chuẩn', pickQty: 'Chọn khối lượng',
    estLbl: 'Tạm tính', refLbl: 'Giá tham khảo',
    orderPrefix: 'Đơn', ordersCount: 'đơn hàng',
    steps: ['Đặt hàng', 'Xác nhận', 'Vận chuyển', 'Hoàn thành'],
    orderFilters: { all: 'Tất cả', processing: 'Đang xử lý', shipping: 'Đang vận chuyển', done: 'Hoàn thành' },
    advanceStep: 'Cập nhật bước tiếp', orderCreated: 'Đã tạo đơn',
    etaWait: 'Chờ đối tác xác nhận', etaConfirmed: 'Đối tác đã xác nhận', etaShipping: 'Xe đang giao hàng', etaDone: 'Đã giao thành công',
    etaToday1430: 'Dự kiến giao 14:30 hôm nay', etaWaitLot: 'Đang chờ xác nhận lô hàng',
    online: 'Đang hoạt động', offline: 'Ngoại tuyến', justNow: 'Vừa xong', yesterday: 'Hôm qua',
    attachCoa: 'Đính kèm phiếu kiểm định (PDF)', msgPh: 'Nhập tin nhắn…',
    autoReply: 'Ok bạn, bên mình kiểm tra kho rồi báo lại ngay nhé.', coaSent: 'Đã gửi phiếu kiểm định',
    mapMyTab: 'Đơn của tôi', mapFindTab: 'Tìm đối tác kết nối',
    mapMySub: 'xe của bạn', mapFindSub: 'đối tác quanh khu vực',
    mapPrivNote: 'Bảo mật riêng tư · Chỉ hiện lộ trình của', mapPrivTail: 'ẩn tuyến của doanh nghiệp khác.',
    mapFindNote: 'Chạm vào từng cơ sở trên bản đồ để xem vị trí và kết nối (không lộ lộ trình xe của bên khác).',
    allMyOrders: 'Tất cả đơn của tôi', allPartners: 'Tất cả đối tác',
    yourFac: 'Cơ sở của bạn', pickup: 'Lấy hàng', dropoff: 'Giao đến',
    satView: 'Ảnh vệ tinh', roadView: 'Bản đồ đường', satShort: 'VT', roadShort: 'BĐ',
    pause: 'Tạm dừng', resume: 'Tiếp tục', dirBtn: 'Chỉ đường ↗', dirPartner: 'Chỉ đường tới đối tác ↗',
    driverLbl: 'Tài xế', routeLbl: 'Tuyến đường:', pickedUp: 'Đã lấy hàng: ', inTransit: 'Đang chạy',
    etaArrive: 'Dự kiến đến', myTrucksTitle: 'Các chuyến xe của', etaShort: 'Dự kiến', today: 'hôm nay',
    partnersTitle: 'Địa điểm đối tác có thể kết nối', connectChat: 'Nhắn tin kết nối',
    esgSub: 'Tác động môi trường & cộng đồng',
    esgReused: 'Bã mía tái sử dụng', esgCo2: 'CO₂e ước tính giảm', esgFarmers: 'Hộ nông dân tham gia', esgWater: 'Nước tiết kiệm',
    esgScoreTitle: 'Điểm E / S / G (thang 100)', esgE: 'Môi trường', esgS: 'Xã hội', esgG: 'Quản trị',
    esgTargetsTitle: 'Chỉ tiêu tuần hoàn',
    esgT1: 'Bã mía không bị đốt bỏ', esgT2: 'Lô hàng có phiếu kiểm định', esgT3: 'Chuyến xe ghép tải tối ưu',
    farmersUnit: 'hộ',
    statsSub: 'Sản lượng & cơ cấu đối tác', statsTotal: 'Tổng bã mía giao dịch', statsOrders: 'Số đơn hoàn tất',
    statsOrdersUnit: 'đơn', statsQoq: 'so với quý trước', statsMixTitle: 'Cơ cấu đối tác A–B–C–D',
    statsMonthTitle: 'Sản lượng theo tháng (tấn)', monthPrefix: 'T',
    demoFoot: 'Dữ liệu mẫu (Demo data) · Giá hiển thị là giá tham khảo bán lẻ.',
    vnOnlyNote: 'Lộ trình mô phỏng theo quốc lộ & cao tốc (Demo data).',
    mapHl: 'vi',
    tabEcoShop: 'Sản phẩm', tabMyBuys: 'Đơn mua', tabMyEsg: 'ESG cá nhân',
    scReportStock: 'Báo tồn kho', scPostEco: 'Đăng SP xanh', scPostAgri: 'Nông sản',
    scBulkSource: 'Nguồn bã mía', scPickupMap: 'Lịch thu gom', scEcoRec: 'Gợi ý SP xanh',
    ecoRecTitle: 'Gợi ý sản phẩm tái chế & xanh', ecoRecSub: 'Thân thiện môi trường từ C & nông sản A',
    ecoShopTitle: 'Sản phẩm xanh & tái chế', ecoMyTitle: 'Sản phẩm của tôi',
    rawMarketTab: 'Bã mía thô (sỉ)', ecoMarketTab: 'SP tái chế / Xanh',
    addToCart: 'Thêm vào giỏ', cartTitle: 'Giỏ hàng của bạn', checkoutBtn: 'Thanh toán & đặt đơn',
    cartAdded: 'Đã thêm vào giỏ hàng', cartEmpty: 'Giỏ hàng đang trống',
    postEcoBtn: 'Đăng SP mới', postTypeRaw: 'Bã mía thô / Tồn kho', postTypeEco: 'SP tái chế / Nông sản',
    ecoNameLbl: 'Tên sản phẩm', ecoPriceLbl: 'Giá bán lẻ (đ/đơn vị)', ecoUnitLbl: 'Đơn vị (hộp, lốc, túi…)',
    ecoPostOk: 'Đã đăng sản phẩm mới',
    buySellBadge: 'Mua & Bán', buyOnlyBadge: 'Đơn mua', orderTypeBuy: 'Đơn mua', orderTypeSell: 'Đơn bán',
    schedulePickup: 'Đặt lịch thu gom', pickupTitle: 'Đặt lịch thu gom bã mía',
    pickupDateLbl: 'Ngày & khung giờ thu gom', pickupAddrLbl: 'Điểm thu gom',
    pickupOk: 'Đã đặt lịch thu gom',
    esgBasicTag: 'ESG Cơ bản', esgProTag: 'ESG Chuyên sâu', esgPersonalTag: 'ESG Cá nhân',
    esgBasicNote: 'Báo cáo cơ bản cho Nông dân (A) & Đơn vị thu mua (B). Nâng vai trò C để xem báo cáo chuyên sâu.',
    esgProBadge: 'Đầy đủ chỉ số E/S/G & đối chiếu kiểm toán cho Nhà sản xuất (C)',
    esgPersonalSub: 'Tác động xanh cá nhân của bạn',
    esgPItems: 'SP tái chế đã dùng', esgPPlastic: 'Nhựa 1 lần thay thế', esgPCo2: 'CO₂e cá nhân giảm', esgPScore: 'Điểm sống xanh',
    esgPNote: 'Mỗi đơn ống hút/hộp bã mía bạn mua giúp giảm rác thải nhựa và hỗ trợ nông dân A.',
    statsRevSub: 'Doanh thu, quản lý lô hàng & đối soát',
    statsRevCard: 'Doanh thu ước tính', statsLotsTitle: 'Quản lý lô hàng & đối soát',
    lotReconciled: 'Đã đối soát', lotPending: 'Chờ đối soát',
    ecoNames: {
      e1: 'Ống hút bã mía (hộp 100 cái)', e2: 'Hộp cơm bã mía 3 ngăn (lốc 50)',
      e3: 'Khay & ly sinh học bã mía (lốc 50)', e4: 'Mía hữu cơ & phân ủ bã mía (túi 5 kg)',
    },
    ecoSubs: {
      e1: 'Phân huỷ sinh học · Không mềm trong nước', e2: 'Chịu nhiệt 120°C · Dùng lò vi sóng',
      e3: '100% sợi bã mía ép tự nhiên', e4: 'Trồng hữu cơ trực tiếp từ nông trại A',
    },
    notifTitle: 'Hoạt động trực tiếp', notifClear: 'Đánh dấu đã đọc',
    notif1: 'XE-03 đang trên ĐT744 giao 30 tấn bã mía khô tới Bình Dương.',
    notif2: 'Lô bã mía khô #COA-HG-2026-032 đã đạt chuẩn độ ẩm 9.8%.',
    notif3: 'Đơn #SV10234 dự kiến giao lúc 14:30 hôm nay.',
    liveFeedPill: '11 xe đang hoạt động · 142 nông trại kết nối',
    ecoCalcTitle: 'Tác động xanh ước tính cho lô này',
    ecoCalcCo2: 'CO₂e giảm', ecoCalcPlastic: 'Sản phẩm xanh', ecoCalcTrees: 'Cây tương đương',
    ecoUnits: 'SP', treesUnit: 'cây',
    loopPlay: 'Chạy mô phỏng dòng chảy ▶', loopStop: 'Dừng mô phỏng ❚❚',
    savedFav: 'Đã lưu vào yêu thích', removedFav: 'Đã bỏ yêu thích', verifiedCoa: 'Chuẩn COA',
    stHarvest: 'Mía tươi', stBagasse: 'Sợi bã mía', stEco: 'Ống hút xanh', stTruck: 'Xe đang chạy', stLoop: 'Vòng A–D',
    roles: { A: 'Nông dân', B: 'Thương lái / Thu mua', C: 'Nhà sản xuất', D: 'Người tiêu dùng' },
    roleInfo: {
      A: { desc: 'Cung cấp mía và bã mía sau thu hoạch.', provides: 'Mía cây, bã mía ẩm cho B & bán thẳng cho D', receives: 'Sợi/phân hữu cơ hoàn trả từ B, C và D', conn: 'A ⇄ B · A ⇄ D · Nhận hoàn trả C → A', count: '142 hộ' },
      B: { desc: 'Thu gom, phân loại, sơ chế và phân phối bã mía.', provides: 'Bã mía cho C · Giao thẳng cho D · Trả sợi về A', receives: 'Mía & bã mía tươi từ nông dân A', conn: 'A ⇄ B · Giao B → C & B → D', count: '38 đơn vị' },
      C: { desc: 'Ép bã mía thành hộp, ly, giấy và vật liệu sinh học.', provides: 'Sản phẩm xanh cho D · Phụ phẩm hữu cơ trả về A', receives: 'Bã mía chuẩn hoá từ B', conn: 'Nhận B → C · Giao C → D · Hoàn trả C → A', count: '24 nhà máy' },
      D: { desc: 'Mua sản phẩm xanh từ C, B, A và hoàn trả rác hữu cơ về A.', provides: 'Đơn đặt hàng & hoàn trả vỏ bã mía về A', receives: 'Sản phẩm từ C, B hoặc mua thẳng từ A', conn: 'Mua từ C, B, A · Hoàn trả D → A', count: '1.280+ KH' },
    },
    cats: { all: 'Tất cả', wet: 'Bã mía ẩm', dry: 'Bã mía khô', fermented: 'Bã mía lên men' },
    itemSubs: { wet: 'Độ ẩm ~50% · Đóng kiện ép', dry: 'Độ ẩm 8–12% · Sấy sạch', fermented: 'Ủ vi sinh · Đóng bao 25 kg' },
    qual: { moisture: 'Độ ẩm', ash: 'Tro', cellulose: 'Cellulose', lignin: 'Lignin' },
    chatDemo: {
      m1: 'Chào anh/chị, kho Tây Ninh đang sẵn khoảng 50 tấn bã mía khô, độ ẩm ~10%. Bên mình cần lấy lô nào?',
      m2: 'Bên em lấy thử 500 kg trước nhé, gửi giúp em phiếu kiểm định lô này.',
      m3: 'Vụ này dư tầm 80 tấn bã mía ẩm, xe vào lấy thẳng tại bãi ruộng được nhé.',
      m4: 'Xưởng đang cần nguồn bã khô ổn định khoảng 100 tấn/tháng cho chuyền ép khay.',
    },
    facStats: {
      A1: '80 tấn bã mía ẩm sẵn sàng', A2: '45 tấn bã mía tươi sẵn sàng',
      B1: '150 tấn tồn kho · 3 xe trực', B2: '90 tấn bã mía khô · 2 xe trực',
      C1: 'Công suất 45 tấn/tuần', C2: 'Công suất 30 tấn/tuần',
      D1: '28 cửa hàng xanh nhận giao', D2: '15 điểm bán lẻ xanh',
    },
    cargo: {
      wet25: 'Bã mía ẩm · 25 tấn', fresh18: 'Bã mía tươi · 18 tấn', dry30: 'Bã mía khô · 30 tấn',
      dry22: 'Bã mía khô · 22 tấn', cups12: 'Hộp/ly bã mía · 12 tấn', trays9: 'Khay sinh học · 9 tấn',
      retBA: 'Trả sợi B→A · 10 tấn', dirAD: 'Bán thẳng A→D · 5 tấn', retDA: 'Hoàn trả D→A · 4 tấn',
      dirBD: 'Giao thẳng B→D · 8 tấn', retCA: 'Trả phụ phẩm C→A · 11 tấn',
    },
  },
  en: {
    langTitle: 'Select Language', defaultPriority: 'Default priority',
    login: 'Sign In', register: 'Sign Up', logout: 'Sign Out',
    phoneOrEmail: 'Phone number or Email', password: 'Password', fullName: 'Full name',
    namePh: 'e.g. Alex Tran', passPh: 'At least 4 characters',
    pickRole: 'Choose your role', loginBtn: 'Sign In', registerBtn: 'Create Account',
    quickDemo: 'Quick Demo Access (no password)',
    authFoot: 'Demo account: demo@strawvolution.vn / 123456 · Step 2 connects Supabase Auth.',
    errEmptyAuth: 'Please enter both account and password.',
    errBadAuth: 'Invalid credentials (try demo@strawvolution.vn / 123456 or sign up).',
    errReg: 'Enter name, phone/email, and password (min 4 chars).',
    welcome: 'Welcome', regOk: 'Registered · Role', guestName: 'Demo Guest', loggedOut: 'Signed out',
    switchRole: 'Role', roleQuestion: 'Which role describes you?',
    continueRole: 'Continue as Role', viewLoop: 'View Circular Loop A–B–C–D',
    searchPh: 'Search wet, dry, fermented bagasse, province…',
    scBuy: 'Buy Bagasse', scSell: 'Post Listing', scLoop: 'Loop A–D', scMap: 'Live Map',
    scOrders: 'Orders', scChat: 'Chat', scEsg: 'ESG Score', scStats: 'Analytics',
    tabHome: 'Home', tabOrders: 'Orders', tabMap: 'Map', tabChat: 'Chat', tabStats: 'Stats',
    newNearYou: 'Recent Listings', seeMore: 'See all ›',
    refPriceNote: 'Retail reference price (VND/kg) · Bulk orders are usually lower.',
    marketSub: 'Retail reference price (VND/kg)',
    viewMapTruck: 'Track truck ›', marketTitle: 'Marketplace', ordersTitle: 'My Orders',
    chatTitle: 'Partner Chat', mapTitle: 'Delivery Map', esgTitle: 'ESG Report', statsTitle: 'Statistics',
    loopTitle: 'Circular Loop A–B–C–D', loopSub: 'Tap A, B, C, or D for details',
    loopHomeSub: 'Flexible branches B→A, A⇄D, B→D & C→A',
    loopToggleTitle: 'Toggle flexible branches',
    bBA: 'B → A · Return fiber to farmers', bBADesc: 'Return bagasse compost & mulch to sugarcane fields.',
    bAD: 'A ⇄ D · Direct sales & organic return', bADDesc: 'Consumers buy directly from A and return organic waste.',
    bBD: 'B → D · Direct delivery to consumers', bBDDesc: 'Vendors & stations supply directly to consumers.',
    bCA: 'C → A · Return byproducts to farmers', bCADesc: 'Manufacturing byproducts loop back to farms.',
    outputLbl: 'Outputs: ', inputLbl: 'Inputs: ', sampleLbl: 'demo',
    placeOrder: 'Place Order', chatNow: 'Chat', viewLot: 'View Lot',
    readyStock: 'Stock', leftStock: 'Left', tonUnit: 'tons', curUnit: 'VND/kg', curShort: 'VND',
    sellNote: 'Saved locally for demo (Step 2 connects Supabase).',
    volTonsLbl: 'Quantity (tons)', locLbl: 'Province / Area',
    demoPostSub: 'New listing', yourListing: 'Your listing', postOk: 'Listing published',
    coaTitle: 'Quality Inspection (COA)', stdLbl: 'Spec', pickQty: 'Select Quantity',
    estLbl: 'Estimate', refLbl: 'Reference price',
    orderPrefix: 'Order', ordersCount: 'orders',
    steps: ['Ordered', 'Confirmed', 'Shipping', 'Completed'],
    orderFilters: { all: 'All', processing: 'Processing', shipping: 'Shipping', done: 'Completed' },
    advanceStep: 'Advance next step', orderCreated: 'Order created',
    etaWait: 'Awaiting partner confirmation', etaConfirmed: 'Confirmed by partner', etaShipping: 'Truck in transit', etaDone: 'Delivered successfully',
    etaToday1430: 'ETA 14:30 today', etaWaitLot: 'Awaiting lot confirmation',
    online: 'Online', offline: 'Offline', justNow: 'Just now', yesterday: 'Yesterday',
    attachCoa: 'Attach COA certificate (PDF)', msgPh: 'Type a message…',
    autoReply: 'Got it! Checking our warehouse stock and will reply shortly.', coaSent: 'COA certificate sent',
    mapMyTab: 'My Orders', mapFindTab: 'Find Partners',
    mapMySub: 'your trucks', mapFindSub: 'partners nearby',
    mapPrivNote: 'Private view · Showing only routes of', mapPrivTail: 'other companies hidden.',
    mapFindNote: 'Tap any facility on the map to view location and connect (other routes stay private).',
    allMyOrders: 'All my orders', allPartners: 'All partners',
    yourFac: 'Your facility', pickup: 'Pickup', dropoff: 'Drop-off',
    satView: 'Satellite', roadView: 'Road Map', satShort: 'SAT', roadShort: 'MAP',
    pause: 'Pause', resume: 'Resume', dirBtn: 'Directions ↗', dirPartner: 'Directions to partner ↗',
    driverLbl: 'Driver', routeLbl: 'Route:', pickedUp: 'Picked up: ', inTransit: 'In transit',
    etaArrive: 'Est. arrival', myTrucksTitle: 'Active trucks of', etaShort: 'ETA', today: 'today',
    partnersTitle: 'Partners available to connect', connectChat: 'Connect & Chat',
    esgSub: 'Environmental & community impact',
    esgReused: 'Bagasse Reused', esgCo2: 'Est. CO₂e Reduced', esgFarmers: 'Participating Farms', esgWater: 'Water Saved',
    esgScoreTitle: 'E / S / G Score (out of 100)', esgE: 'Environment', esgS: 'Social', esgG: 'Governance',
    esgTargetsTitle: 'Circularity Metrics',
    esgT1: 'Bagasse diverted from burning', esgT2: 'Lots with COA inspection', esgT3: 'Optimized consolidated loads',
    farmersUnit: 'farms',
    statsSub: 'Volume & partner breakdown', statsTotal: 'Total Bagasse Traded', statsOrders: 'Completed Orders',
    statsOrdersUnit: 'orders', statsQoq: 'vs last quarter', statsMixTitle: 'A–B–C–D Partner Mix',
    statsMonthTitle: 'Monthly Volume (tons)', monthPrefix: 'M',
    demoFoot: 'Demo data · Prices shown are retail reference ranges.',
    vnOnlyNote: 'Simulated road delivery routes along main highways (Demo data).',
    mapHl: 'en',
    tabEcoShop: 'Eco Shop', tabMyBuys: 'My Orders', tabMyEsg: 'My ESG',
    scReportStock: 'Report Stock', scPostEco: 'Post Eco Item', scPostAgri: 'Agri Goods',
    scBulkSource: 'Bulk Bagasse', scPickupMap: 'Pickup Map', scEcoRec: 'Eco Picks',
    ecoRecTitle: 'Recommended Eco & Recycled Products', ecoRecSub: 'Eco goods from C & organic produce from A',
    ecoShopTitle: 'Recycled & Eco Products', ecoMyTitle: 'My Eco Listings',
    rawMarketTab: 'Raw Bagasse (Bulk)', ecoMarketTab: 'Eco / Recycled',
    addToCart: 'Add to Cart', cartTitle: 'Your Cart', checkoutBtn: 'Checkout & Order',
    cartAdded: 'Added to cart', cartEmpty: 'Your cart is empty',
    postEcoBtn: 'Post Product', postTypeRaw: 'Raw Bagasse / Stock', postTypeEco: 'Recycled / Organic Item',
    ecoNameLbl: 'Product name', ecoPriceLbl: 'Retail price (VND/unit)', ecoUnitLbl: 'Unit (box, pack, bag…)',
    ecoPostOk: 'Product published',
    buySellBadge: 'Buy & Sell', buyOnlyBadge: 'Buy Orders', orderTypeBuy: 'Buy', orderTypeSell: 'Sell',
    schedulePickup: 'Schedule Pickup', pickupTitle: 'Schedule Bagasse Pickup',
    pickupDateLbl: 'Pickup date & time window', pickupAddrLbl: 'Pickup location',
    pickupOk: 'Pickup scheduled',
    esgBasicTag: 'Basic ESG', esgProTag: 'Advanced ESG', esgPersonalTag: 'Personal ESG',
    esgBasicNote: 'Basic ESG summary for Farmers (A) & Vendors (B). Switch to C for full audit-grade ESG.',
    esgProBadge: 'Full E/S/G breakdown & circular audit metrics for Manufacturers (C)',
    esgPersonalSub: 'Your personal green impact',
    esgPItems: 'Eco items used', esgPPlastic: 'Single-use plastic avoided', esgPCo2: 'Personal CO₂e saved', esgPScore: 'Green Living Score',
    esgPNote: 'Every bagasse straw or meal box you choose reduces plastic waste and supports farmers.',
    statsRevSub: 'Revenue, lot management & reconciliation',
    statsRevCard: 'Est. Revenue', statsLotsTitle: 'Lot Management & Reconciliation',
    lotReconciled: 'Reconciled', lotPending: 'Pending',
    ecoNames: {
      e1: 'Bagasse Straws (Box of 100)', e2: '3-Compartment Bagasse Box (50 pcs)',
      e3: 'Bio Bagasse Trays & Cups (50 pcs)', e4: 'Organic Cane & Bagasse Compost (5 kg)',
    },
    ecoSubs: {
      e1: 'Biodegradable · Stays firm in drinks', e2: 'Heat-resistant 120°C · Microwave safe',
      e3: '100% natural molded bagasse fiber', e4: 'Organic produce directly from Farm A',
    },
    notifTitle: 'Live Activity', notifClear: 'Mark all read',
    notif1: 'XE-03 is on DT744 delivering 30 tons of dry bagasse to Binh Duong.',
    notif2: 'Dry bagasse lot #COA-HG-2026-032 passed 9.8% moisture spec.',
    notif3: 'Order #SV10234 estimated arrival at 14:30 today.',
    liveFeedPill: '11 active trucks · 142 connected farms',
    ecoCalcTitle: 'Estimated Green Impact for This Order',
    ecoCalcCo2: 'CO₂e saved', ecoCalcPlastic: 'Eco units', ecoCalcTrees: 'Trees equiv.',
    ecoUnits: 'pcs', treesUnit: 'trees',
    loopPlay: 'Simulate Circular Flow ▶', loopStop: 'Pause Simulation ❚❚',
    savedFav: 'Saved to favorites', removedFav: 'Removed from favorites', verifiedCoa: 'COA Verified',
    stHarvest: 'Fresh Cane', stBagasse: 'Bagasse Fiber', stEco: 'Eco Straws', stTruck: 'Live Trucks', stLoop: 'Loop A–D',
    roles: { A: 'Farmers', B: 'Vendors / Collectors', C: 'Manufacturers', D: 'Consumers' },
    roleInfo: {
      A: { desc: 'Supply sugarcane and post-harvest bagasse.', provides: 'Sugarcane & wet bagasse to B; direct sales to D', receives: 'Returned fiber & compost from B, C, and D', conn: 'A ⇄ B · A ⇄ D · Receive C → A returns', count: '142 farms' },
      B: { desc: 'Collect, sort, pre-process, and distribute bagasse.', provides: 'Bagasse to C · Direct to D · Return fiber to A', receives: 'Fresh cane & bagasse from farmers A', conn: 'A ⇄ B · Deliver B → C & B → D', count: '38 units' },
      C: { desc: 'Mold bagasse into boxes, cups, paper & bio-materials.', provides: 'Green products to D · Organic byproducts to A', receives: 'Standardized bagasse from B', conn: 'Receive B → C · Ship C → D · Return C → A', count: '24 plants' },
      D: { desc: 'Buy eco-products from C, B, A & return organic waste to A.', provides: 'Orders & organic shell returns to A', receives: 'Eco-products from C, B or direct from A', conn: 'Buy from C, B, A · Return D → A', count: '1,280+ users' },
    },
    cats: { all: 'All', wet: 'Wet Bagasse', dry: 'Dry Bagasse', fermented: 'Fermented Bagasse' },
    itemSubs: { wet: 'Moisture ~50% · Pressed bales', dry: 'Moisture 8–12% · Kiln dried', fermented: 'Microbial cured · 25 kg bags' },
    qual: { moisture: 'Moisture', ash: 'Ash', cellulose: 'Cellulose', lignin: 'Lignin' },
    chatDemo: {
      m1: 'Hi! Our Tay Ninh depot has ~50 tons of dry bagasse ready (~10% moisture). Which lot do you need?',
      m2: 'We would like a 500 kg trial first. Could you share the COA inspection report?',
      m3: 'We have ~80 tons of wet bagasse this harvest; trucks can pick up directly at the field.',
      m4: 'Our plant needs a steady 100 tons/month of dry bagasse for our tray molding line.',
    },
    facStats: {
      A1: '80 tons wet bagasse ready', A2: '45 tons fresh bagasse ready',
      B1: '150 tons in stock · 3 trucks', B2: '90 tons dry bagasse · 2 trucks',
      C1: 'Capacity 45 tons/week', C2: 'Capacity 30 tons/week',
      D1: '28 green stores receiving', D2: '15 eco-retail outlets',
    },
    cargo: {
      wet25: 'Wet bagasse · 25 tons', fresh18: 'Fresh bagasse · 18 tons', dry30: 'Dry bagasse · 30 tons',
      dry22: 'Dry bagasse · 22 tons', cups12: 'Bagasse cups/boxes · 12 tons', trays9: 'Bio trays · 9 tons',
      retBA: 'Fiber return B→A · 10 tons', dirAD: 'Direct sale A→D · 5 tons', retDA: 'Organic return D→A · 4 tons',
      dirBD: 'Direct ship B→D · 8 tons', retCA: 'Byproduct return C→A · 11 tons',
    },
  },
  ja: {
    langTitle: '言語を選択', defaultPriority: 'デフォルト優先',
    login: 'ログイン', register: '新規登録', logout: 'ログアウト',
    phoneOrEmail: '電話番号またはメール', password: 'パスワード', fullName: '氏名',
    namePh: '例：山田 太郎', passPh: '4文字以上',
    pickRole: '役割を選択', loginBtn: 'ログイン', registerBtn: 'アカウント作成',
    quickDemo: 'デモをすぐに試す',
    authFoot: 'デモアカウント: demo@strawvolution.vn / 123456 · ステップ2でSupabase接続',
    errEmptyAuth: 'アカウントとパスワードを入力してください。',
    errBadAuth: '認証エラー（demo@strawvolution.vn / 123456 をお試しください）。',
    errReg: '氏名、連絡先、4文字以上のパスワードを入力してください。',
    welcome: 'ようこそ', regOk: '登録完了 · 役割', guestName: 'デモゲスト', loggedOut: 'ログアウトしました',
    switchRole: '役割', roleQuestion: 'あなたの役割を選んでください',
    continueRole: 'この役割で続ける', viewLoop: '循環モデル A–B–C–D を見る',
    searchPh: 'バガス（湿・乾・発酵）、地域を検索…',
    scBuy: 'バガス購入', scSell: '出品する', scLoop: '循環A–D', scMap: '配送マップ',
    scOrders: '注文一覧', scChat: 'チャット', scEsg: 'ESG指標', scStats: '統計',
    tabHome: 'ホーム', tabOrders: '取引', tabMap: 'マップ', tabChat: 'チャット', tabStats: '統計',
    newNearYou: '新着出品', seeMore: 'すべて見る ›',
    refPriceNote: '参考小売価格（VND/kg）・大量購入は割安になります。',
    marketSub: '参考小売価格（VND/kg）',
    viewMapTruck: 'トラックを見る ›', marketTitle: 'マーケット', ordersTitle: '注文履歴',
    chatTitle: 'パートナーチャット', mapTitle: '配送マップ', esgTitle: 'ESGレポート', statsTitle: '統計',
    loopTitle: '循環モデル A–B–C–D', loopSub: 'A・B・C・Dをタップして詳細を見る',
    loopHomeSub: '柔軟ルート B→A, A⇄D, B→D, C→A',
    loopToggleTitle: '柔軟ルートのオン／オフ',
    bBA: 'B → A · 農家へ繊維を返還', bBADesc: '堆肥・マルチ用にバガスを農地へ戻します。',
    bAD: 'A ⇄ D · 直接販売と有機返還', bADDesc: '消費者がAから直接購入し、有機残渣を返還。',
    bBD: 'B → D · 消費者へ直接配送', bBDDesc: '集荷拠点から消費者へ直接供給します。',
    bCA: 'C → A · 副産物を農家へ還元', bCADesc: '製造工程の副産物を農園へ循環させます。',
    outputLbl: '供給: ', inputLbl: '受入: ', sampleLbl: 'デモ',
    placeOrder: '注文する', chatNow: 'チャット', viewLot: '詳細を見る',
    readyStock: '在庫', leftStock: '残り', tonUnit: 'トン', curUnit: 'VND/kg', curShort: 'VND',
    sellNote: 'デモ用に一時保存されます（ステップ2でSupabase連携）。',
    volTonsLbl: '数量（トン）', locLbl: '地域／省',
    demoPostSub: 'デモ出品 · サンプルデータ', yourListing: 'あなたの出品', postOk: 'デモ出品を公開しました',
    coaTitle: '品質検査証明書 (COA)', stdLbl: '基準', pickQty: '数量を選択',
    estLbl: '概算', refLbl: '参考価格',
    orderPrefix: '注文', ordersCount: '件の注文',
    steps: ['注文済', '確認済', '配送中', '完了'],
    orderFilters: { all: 'すべて', processing: '処理中', shipping: '配送中', done: '完了' },
    advanceStep: '次のステップへ進める', orderCreated: '注文を作成しました',
    etaWait: 'パートナー確認待ち', etaConfirmed: 'パートナー確認済み', etaShipping: 'トラック配送中', etaDone: '配送完了',
    etaToday1430: '本日14:30到着予定', etaWaitLot: 'ロット確認待ち',
    online: 'オンライン', offline: 'オフライン', justNow: 'たった今', yesterday: '昨日',
    attachCoa: 'サンプルCOA証明書を添付 (PDF)', msgPh: 'メッセージを入力…',
    autoReply: '承知しました。倉庫在庫を確認してすぐにご連絡します。', coaSent: 'サンプルCOAを送信しました',
    mapMyTab: '自分の注文', mapFindTab: 'パートナー検索',
    mapMySub: '台の配送車', mapFindSub: '件の周辺パートナー',
    mapPrivNote: 'プライバシー保護 · 表示中:', mapPrivTail: '他社のルートは非表示です。',
    mapFindNote: '施設をタップして位置確認・連絡できます（他社の配送ルートは非公開）。',
    allMyOrders: 'すべての注文', allPartners: '全パートナー',
    yourFac: '自社拠点', pickup: '集荷', dropoff: '配送先',
    satView: '衛星写真', roadView: '道路地図', satShort: '衛星', roadShort: '地図',
    pause: '一時停止', resume: '再開', dirBtn: 'ルート案内 ↗', dirPartner: 'パートナーへの経路 ↗',
    driverLbl: '運転手', routeLbl: 'ルート:', pickedUp: '集荷済: ', inTransit: '走行中',
    etaArrive: '到着予定', myTrucksTitle: '稼働中のトラック:', etaShort: '予定', today: '本日',
    partnersTitle: '接続可能なパートナー拠点', connectChat: 'チャットで連絡',
    esgSub: '環境・地域社会へのインパクト',
    esgReused: 'バガス再利用量', esgCo2: 'CO₂e削減推計', esgFarmers: '参加農家数', esgWater: '節水量',
    esgScoreTitle: 'E / S / G スコア（100点満点）', esgE: '環境', esgS: '社会', esgG: 'ガバナンス',
    esgTargetsTitle: '循環指標',
    esgT1: '焼却回避されたバガス', esgT2: 'COA検査済みロット', esgT3: '最適積載の配送便',
    farmersUnit: '軒',
    statsSub: '取引量・パートナー構成', statsTotal: '総バガス取引量', statsOrders: '完了注文数',
    statsOrdersUnit: '件', statsQoq: '前四半期比', statsMixTitle: 'A–B–C–D パートナー構成',
    statsMonthTitle: '月別取引量（トン）', monthPrefix: '月',
    demoFoot: 'デモデータ · 表示価格は参考小売価格です。',
    vnOnlyNote: '主要道路沿いの配送ルート（デモデータ）。',
    mapHl: 'ja',
    tabEcoShop: 'エコ商品', tabMyBuys: '購入履歴', tabMyEsg: '個人ESG',
    scReportStock: '在庫登録', scPostEco: '再生品出品', scPostAgri: '農産物',
    scBulkSource: '原料調達', scPickupMap: '集荷マップ', scEcoRec: 'おすすめエコ',
    ecoRecTitle: 'おすすめ再生・エコ商品', ecoRecSub: '工場Cの再生品・農家Aの有機品',
    ecoShopTitle: '再生・エコ商品', ecoMyTitle: '自分の商品管理',
    rawMarketTab: '原料バガス（大量）', ecoMarketTab: '再生・エコ商品',
    addToCart: 'カートに入れる', cartTitle: 'ショッピングカート', checkoutBtn: '決済して注文',
    cartAdded: 'カートに追加しました', cartEmpty: 'カートは空です',
    postEcoBtn: '商品を出品', postTypeRaw: '原料バガス／在庫', postTypeEco: '再生品／農産物',
    ecoNameLbl: '商品名', ecoPriceLbl: '小売価格 (VND/単位)', ecoUnitLbl: '単位（箱・袋など）',
    ecoPostOk: 'デモ商品を公開しました',
    buySellBadge: '売買管理', buyOnlyBadge: '購入のみ', orderTypeBuy: '購入', orderTypeSell: '販売',
    schedulePickup: '集荷予約', pickupTitle: 'バガス集荷を予約',
    pickupDateLbl: '集荷日時', pickupAddrLbl: '集荷場所',
    pickupOk: '集荷を予約しました',
    esgBasicTag: '基本ESG', esgProTag: '詳細ESG', esgPersonalTag: '個人ESG',
    esgBasicNote: '農家(A)・業者(B)向けの基本ESGレポートです。製造工場(C)では詳細版が表示されます。',
    esgProBadge: '製造工場(C)向けのE/S/G詳細スコア・循環監査レポート',
    esgPersonalSub: 'あなたのエコ貢献度',
    esgPItems: '利用した再生品', esgPPlastic: '削減プラスチック', esgPCo2: '個人CO₂e削減', esgPScore: 'エコスコア',
    esgPNote: 'バガスストローや容器を選ぶことでプラスチック削減と農家支援につながります。',
    statsRevSub: '売上・ロット管理・照合',
    statsRevCard: '推定売上', statsLotsTitle: 'ロット管理・照合状況',
    lotReconciled: '照合済み', lotPending: '確認待ち',
    ecoNames: {
      e1: 'バガスストロー（100本入）', e2: 'バガス弁当容器 3仕切（50個）',
      e3: 'バガストレイ＆カップ（50個）', e4: '有機サトウキビ＆堆肥（5kg袋）',
    },
    ecoSubs: {
      e1: '生分解性・飲み物でふやけにくい', e2: '耐熱120℃・電子レンジ対応',
      e3: '天然バガス繊維100%成形', e4: '農家Aから直送の有機農産物',
    },
    notifTitle: 'ライブ通知', notifClear: 'すべて既読',
    notif1: 'XE-03が乾燥バガス30トンをビンズオンへ配送中。',
    notif2: 'ロット #COA-HG-2026-032 が水分9.8%基準に合格。',
    notif3: '注文 #SV10234 は本日14:30到着予定です。',
    liveFeedPill: '稼働トラック11台 · 142農家接続中',
    ecoCalcTitle: 'この注文の推定エコ効果',
    ecoCalcCo2: 'CO₂e削減', ecoCalcPlastic: 'エコ製品換算', ecoCalcTrees: '植樹換算',
    ecoUnits: '個', treesUnit: '本',
    loopPlay: '循環フロー再生 ▶', loopStop: 'シミュレーション停止 ❚❚',
    savedFav: 'お気に入りに保存しました', removedFav: 'お気に入りを解除しました', verifiedCoa: 'COA認証済',
    stHarvest: '新鮮なキビ', stBagasse: 'バガス繊維', stEco: 'エコストロー', stTruck: '配送中', stLoop: '循環A–D',
    roles: { A: '農家', B: '集荷・業者', C: '製造工場', D: '消費者' },
    roleInfo: {
      A: { desc: '収穫後のサトウキビとバガスを供給。', provides: 'Bへ湿潤バガス供給・Dへ直販', receives: 'B・C・Dからの繊維・堆肥返還', conn: 'A ⇄ B · A ⇄ D · C → A 還元', count: '142 軒' },
      B: { desc: 'バガスの集荷・選別・前処理・配送。', provides: 'Cへ供給・Dへ直送・Aへ繊維返還', receives: '農家Aからの新鮮なバガス', conn: 'A ⇄ B · B → C & B → D', count: '38 拠点' },
      C: { desc: 'バガスから容器・カップ・バイオ素材を製造。', provides: 'Dへエコ製品・Aへ有機副産物', receives: 'Bからの規格化バガス', conn: 'B → C 受入 · C → D 出荷 · C → A 還元', count: '24 工場' },
      D: { desc: 'エコ製品を購入し有機ごみをAへ返還。', provides: '注文および有機残渣の返還', receives: 'C・B・Aからのエコ製品', conn: 'C・B・Aから購入 · D → A 返還', count: '1,280+ 名' },
    },
    cats: { all: 'すべて', wet: '湿潤バガス', dry: '乾燥バガス', fermented: '発酵バガス' },
    itemSubs: { wet: '水分約50% · 圧縮ベール', dry: '水分8–12% · 乾燥済み', fermented: '微生物発酵 · 25kg袋' },
    qual: { moisture: '水分', ash: '灰分', cellulose: 'セルロース', lignin: 'リグニン' },
    chatDemo: {
      m1: 'こんにちは。タイニン倉庫に乾燥バガス約50トン（水分約10%）の在庫があります。どのロットをご希望ですか？',
      m2: 'まず500kgを試購入したいです。品質検査証明書(COA)を送っていただけますか？',
      m3: '今期は湿潤バガス約80トンの余剰があります。農場で直接積み込み可能です。',
      m4: 'トレイ成形ライン用に月100トンの乾燥バガスを安定調達したいです。',
    },
    facStats: {
      A1: '湿潤バガス80トン出荷可能', A2: '新鮮バガス45トン出荷可能',
      B1: '在庫150トン · 待機トラック3台', B2: '乾燥バガス90トン · 待機2台',
      C1: '生産能力 45トン/週', C2: '生産能力 30トン/週',
      D1: 'エコ店舗28店へ納品', D2: 'エコ小売15拠点',
    },
    cargo: {
      wet25: '湿潤バガス · 25トン', fresh18: '新鮮バガス · 18トン', dry30: '乾燥バガス · 30トン',
      dry22: '乾燥バガス · 22トン', cups12: 'バガス容器 · 12トン', trays9: 'バイオトレイ · 9トン',
      retBA: '繊維返還 B→A · 10トン', dirAD: '直販 A→D · 5トン', retDA: '有機返還 D→A · 4トン',
      dirBD: '直送 B→D · 8トン', retCA: '副産物還元 C→A · 11トン',
    },
  },
  ko: {
    langTitle: '언어 선택', defaultPriority: '기본 우선',
    login: '로그인', register: '회원가입', logout: '로그아웃',
    phoneOrEmail: '전화번호 또는 이메일', password: '비밀번호', fullName: '이름',
    namePh: '예: 김민수', passPh: '최소 4자 이상',
    pickRole: '역할 선택', loginBtn: '로그인', registerBtn: '계정 만들기',
    quickDemo: '빠른 데모 체험',
    authFoot: '데모 계정: demo@strawvolution.vn / 123456 · 2단계에서 Supabase 연동',
    errEmptyAuth: '계정과 비밀번호를 모두 입력해 주세요.',
    errBadAuth: '정보가 일치하지 않습니다 (demo@strawvolution.vn / 123456 사용 가능).',
    errReg: '이름, 연락처 및 4자 이상 비밀번호를 입력하세요.',
    welcome: '환영합니다', regOk: '가입 완료 · 역할', guestName: '데모 게스트', loggedOut: '로그아웃되었습니다',
    switchRole: '역할', roleQuestion: '어떤 역할로 참여하시나요?',
    continueRole: '역할로 계속하기', viewLoop: '순환 모델 A–B–C–D 보기',
    searchPh: '사탕수수 찌꺼기(습식/건식/발효), 지역 검색…',
    scBuy: '구매하기', scSell: '판매등록', scLoop: '순환A–D', scMap: '배송지도',
    scOrders: '주문내역', scChat: '채팅', scEsg: 'ESG 지표', scStats: '통계',
    tabHome: '홈', tabOrders: '거래', tabMap: '지도', tabChat: '채팅', tabStats: '통계',
    newNearYou: '최근 등록 매물', seeMore: '더보기 ›',
    refPriceNote: '참고 소매가(VND/kg) · 대량 구매 시 더 저렴합니다.',
    marketSub: '참고 소매가 (VND/kg)',
    viewMapTruck: '배송 차량 보기 ›', marketTitle: '마켓플레이스', ordersTitle: '내 거래',
    chatTitle: '파트너 채팅', mapTitle: '배송 지도', esgTitle: 'ESG 리포트', statsTitle: '통계',
    loopTitle: '순환 모델 A–B–C–D', loopSub: 'A, B, C, D를 눌러 세부 정보 보기',
    loopHomeSub: '유연 경로 B→A, A⇄D, B→D, C→A',
    loopToggleTitle: '유연 경로 켜기 / 끄기',
    bBA: 'B → A · 농가로 섬유 반환', bBADesc: '퇴비 및 보습용 바가스를 농장에 반환합니다.',
    bAD: 'A ⇄ D · 직거래 및 유기물 반환', bADDesc: '소비자가 A에서 직접 구매하고 유기 폐기물을 반환.',
    bBD: 'B → D · 소비자에게 직접 배송', bBDDesc: '수집·유통사가 소비자에게 직접 공급합니다.',
    bCA: 'C → A · 제조 부산물 농가 반환', bCADesc: '가공 부산물을 농장 A로 순환시킵니다.',
    outputLbl: '공급: ', inputLbl: '수취: ', sampleLbl: '데모',
    placeOrder: '주문하기', chatNow: '채팅', viewLot: '상세보기',
    readyStock: '재고', leftStock: '잔여', tonUnit: '톤', curUnit: 'VND/kg', curShort: 'VND',
    sellNote: '데모용 임시 저장 (2단계에서 Supabase 연결).',
    volTonsLbl: '물량 (톤)', locLbl: '지역 / 성',
    demoPostSub: '데모 매물 · 샘플 데이터', yourListing: '내 매물', postOk: '데모 매물이 등록되었습니다',
    coaTitle: '품질 검사 성적서 (COA)', stdLbl: '기준', pickQty: '수량 선택',
    estLbl: '예상 금액', refLbl: '참고가',
    orderPrefix: '주문', ordersCount: '건의 주문',
    steps: ['주문접수', '확인완료', '배송중', '완료'],
    orderFilters: { all: '전체', processing: '처리중', shipping: '배송중', done: '완료' },
    advanceStep: '다음 단계로 업데이트', orderCreated: '주문 생성됨',
    etaWait: '파트너 확인 대기중', etaConfirmed: '파트너 확인 완료', etaShipping: '차량 배송 중', etaDone: '배송 완료',
    etaToday1430: '오늘 14:30 도착 예정', etaWaitLot: '물량 확인 대기 중',
    online: '온라인', offline: '오프라인', justNow: '방금 전', yesterday: '어제',
    attachCoa: '샘플 COA 성적서 첨부 (PDF)', msgPh: '메시지 입력…',
    autoReply: '확인했습니다. 창고 재고 확인 후 바로 회신드리겠습니다.', coaSent: '샘플 성적서를 전송했습니다',
    mapMyTab: '내 주문', mapFindTab: '파트너 찾기',
    mapMySub: '대 운행 중', mapFindSub: '개 주변 파트너',
    mapPrivNote: '프라이버시 보호 · 표시 대상:', mapPrivTail: '타사 경로는 숨겨집니다.',
    mapFindNote: '지도의 시설을 눌러 위치를 확인하고 연결하세요 (타사 차량 경로 비공개).',
    allMyOrders: '내 모든 주문', allPartners: '전체 파트너',
    yourFac: '내 시설', pickup: '상차지', dropoff: '하차지',
    satView: '위성 지도', roadView: '도로 지도', satShort: '위성', roadShort: '지도',
    pause: '일시정지', resume: '재개', dirBtn: '길찾기 ↗', dirPartner: '파트너 길찾기 ↗',
    driverLbl: '기사', routeLbl: '경로:', pickedUp: '상차 완료: ', inTransit: '이동 중',
    etaArrive: '도착 예정', myTrucksTitle: '운행 중인 차량:', etaShort: '예정', today: '오늘',
    partnersTitle: '연결 가능한 파트너 시설', connectChat: '채팅 연결',
    esgSub: '환경 및 지역사회 영향',
    esgReused: '재사용 바가스', esgCo2: '예상 CO₂e 감축', esgFarmers: '참여 농가', esgWater: '절약된 물',
    esgScoreTitle: 'E / S / G 점수 (100점 만점)', esgE: '환경', esgS: '사회', esgG: '지배구조',
    esgTargetsTitle: '순환 목표 지표',
    esgT1: '소각 방지 바가스 비율', esgT2: 'COA 검사 완료 로트', esgT3: '최적 합적 배송 비율',
    farmersUnit: '농가',
    statsSub: '거래량 및 파트너 구성', statsTotal: '총 거래 바가스', statsOrders: '완료된 주문',
    statsOrdersUnit: '건', statsQoq: '전분기 대비', statsMixTitle: 'A–B–C–D 파트너 구성',
    statsMonthTitle: '월별 거래량 (톤)', monthPrefix: '월',
    demoFoot: '데모 데이터 · 표시 가격은 참고용입니다.',
    vnOnlyNote: '주요 도로 기준 배송 경로 시뮬레이션 (데모 데이터).',
    mapHl: 'ko',
    tabEcoShop: '친환경샵', tabMyBuys: '구매내역', tabMyEsg: '개인ESG',
    scReportStock: '재고등록', scPostEco: '재생품등록', scPostAgri: '농산물',
    scBulkSource: '대량원료', scPickupMap: '수거지도', scEcoRec: '친환경추천',
    ecoRecTitle: '추천 재활용 · 친환경 제품', ecoRecSub: '제조사 C 재생품 및 농가 A 유기농품',
    ecoShopTitle: '친환경 · 재활용 제품', ecoMyTitle: '내 상품 관리',
    rawMarketTab: '원료 바가스 (대량)', ecoMarketTab: '재활용 / 친환경',
    addToCart: '장바구니 담기', cartTitle: '장바구니', checkoutBtn: '결제 및 주문',
    cartAdded: '장바구니에 담았습니다', cartEmpty: '장바구니가 비어 있습니다',
    postEcoBtn: '상품 등록', postTypeRaw: '원료 바가스 / 재고', postTypeEco: '재활용품 / 농산물',
    ecoNameLbl: '상품명', ecoPriceLbl: '소매가 (VND/단위)', ecoUnitLbl: '단위 (박스, 팩, 포대…)',
    ecoPostOk: '데모 상품이 등록되었습니다',
    buySellBadge: '구매 & 판매', buyOnlyBadge: '구매 전용', orderTypeBuy: '구매', orderTypeSell: '판매',
    schedulePickup: '수거 예약', pickupTitle: '바가스 수거 일정 예약',
    pickupDateLbl: '수거 날짜 및 시간', pickupAddrLbl: '수거 위치',
    pickupOk: '수거 일정이 예약되었습니다',
    esgBasicTag: '기본 ESG', esgProTag: '심화 ESG', esgPersonalTag: '개인 ESG',
    esgBasicNote: '농부(A) 및 유통사(B)용 기본 ESG 요약입니다. 제조사(C)에서 심화 리포트를 확인할 수 있습니다.',
    esgProBadge: '제조사(C)용 전체 E/S/G 분석 및 순환 감사 지표',
    esgPersonalSub: '나의 친환경 기여도',
    esgPItems: '사용한 친환경품', esgPPlastic: '줄인 일회용 플라스틱', esgPCo2: '개인 CO₂e 감축', esgPScore: '그린 라이프 점수',
    esgPNote: '바가스 빨대와 용기를 선택할 때마다 플라스틱을 줄이고 농가를 돕습니다.',
    statsRevSub: '매출, 로트 관리 및 정산',
    statsRevCard: '예상 매출', statsLotsTitle: '로트 관리 및 정산 현황',
    lotReconciled: '정산 완료', lotPending: '대기 중',
    ecoNames: {
      e1: '바가스 빨대 (100개입)', e2: '3칸 바가스 도시락 용기 (50개)',
      e3: '바이오 바가스 트레이 & 컵 (50개)', e4: '유기농 사탕수수 & 퇴비 (5kg)',
    },
    ecoSubs: {
      e1: '생분해성 · 음료에 잘 눅눅해지지 않음', e2: '내열 120°C · 전자레인지 사용 가능',
      e3: '100% 천연 바가스 섬유 성형', e4: '농장 A 직송 유기농 농산물',
    },
    notifTitle: '실시간 활동', notifClear: '모두 읽음',
    notif1: 'XE-03 차량이 건식 바가스 30톤을 빈즈엉으로 운송 중입니다.',
    notif2: '건식 바가스 로트 #COA-HG-2026-032 수분 9.8% 기준 통과.',
    notif3: '주문 #SV10234 오늘 14:30 도착 예정.',
    liveFeedPill: '운행 차량 11대 · 142 농가 연결됨',
    ecoCalcTitle: '이 주문의 예상 친환경 효과',
    ecoCalcCo2: 'CO₂e 감축', ecoCalcPlastic: '친환경 제품', ecoCalcTrees: '나무 환산',
    ecoUnits: '개', treesUnit: '그루',
    loopPlay: '순환 흐름 시뮬레이션 ▶', loopStop: '시뮬레이션 정지 ❚❚',
    savedFav: '즐겨찾기에 저장됨', removedFav: '즐겨찾기에서 해제됨', verifiedCoa: 'COA 인증',
    stHarvest: '신선 사탕수수', stBagasse: '바가스 섬유', stEco: '친환경 빨대', stTruck: '실시간 차량', stLoop: '순환 A–D',
    roles: { A: '농부', B: '수집·유통사', C: '제조사', D: '소비자' },
    roleInfo: {
      A: { desc: '수확 후 사탕수수 및 바가스 공급.', provides: 'B에 습식 바가스 공급 · D에 직판', receives: 'B·C·D에서 반환된 섬유·퇴비', conn: 'A ⇄ B · A ⇄ D · C → A 반환', count: '142 농가' },
      B: { desc: '바가스 수집, 선별, 전처리 및 유통.', provides: 'C에 공급 · D에 직배송 · A에 섬유 반환', receives: '농가 A의 신선한 바가스', conn: 'A ⇄ B · B → C & B → D', count: '38 업체' },
      C: { desc: '바가스로 용기, 컵, 종이 등 바이오 제품 제조.', provides: 'D에 친환경 제품 · A에 유기 부산물', receives: 'B의 표준화 바가스', conn: 'B → C 입고 · C → D 출고 · C → A 반환', count: '24 공장' },
      D: { desc: '친환경 제품 구매 및 유기 폐기물 A 반환.', provides: '주문 및 유기물 A 반환', receives: 'C·B·A의 친환경 제품', conn: 'C·B·A에서 구매 · D → A 반환', count: '1,280+ 고객' },
    },
    cats: { all: '전체', wet: '습식 바가스', dry: '건식 바가스', fermented: '발효 바가스' },
    itemSubs: { wet: '수분 ~50% · 압축 베일', dry: '수분 8–12% · 열풍 건조', fermented: '미생물 발효 · 25kg 포대' },
    qual: { moisture: '수분', ash: '회분', cellulose: '셀룰로오스', lignin: '리그닌' },
    chatDemo: {
      m1: '안녕하세요. 떠이닌 창고에 건식 바가스 약 50톤(수분 ~10%) 준비되어 있습니다. 어떤 로트가 필요하신가요?',
      m2: '먼저 500kg 샘플로 주문하고 싶습니다. 품질 성적서(COA) 공유 부탁드립니다.',
      m3: '이번 수확에 습식 바가스 80톤 여유 있습니다. 농장에서 바로 상차 가능합니다.',
      m4: '트레이 성형 라인용으로 월 100톤 건식 바가스 안정 공급이 필요합니다.',
    },
    facStats: {
      A1: '습식 바가스 80톤 대기', A2: '신선 바가스 45톤 대기',
      B1: '재고 150톤 · 대기 차량 3대', B2: '건식 바가스 90톤 · 대기 2대',
      C1: '생산능력 45톤/주', C2: '생산능력 30톤/주',
      D1: '친환경 매장 28곳 배송', D2: '친환경 소매점 15곳',
    },
    cargo: {
      wet25: '습식 바가스 · 25톤', fresh18: '신선 바가스 · 18톤', dry30: '건식 바가스 · 30톤',
      dry22: '건식 바가스 · 22톤', cups12: '바가스 컵/용기 · 12톤', trays9: '바이오 트레이 · 9톤',
      retBA: '섬유 반환 B→A · 10톤', dirAD: '직판 A→D · 5톤', retDA: '유기물 반환 D→A · 4톤',
      dirBD: '직배송 B→D · 8톤', retCA: '부산물 반환 C→A · 11톤',
    },
  },
  zh: {
    langTitle: '选择语言', defaultPriority: '默认优先',
    login: '登录', register: '注册', logout: '退出登录',
    phoneOrEmail: '手机号或邮箱', password: '密码', fullName: '姓名',
    namePh: '例如：陈明心', passPh: '至少 4 位字符',
    pickRole: '选择您的角色', loginBtn: '登录', registerBtn: '创建账号',
    quickDemo: '快速体验演示',
    authFoot: '演示账号: demo@strawvolution.vn / 123456 · 第2步将接入 Supabase Auth',
    errEmptyAuth: '请输入账号和密码。',
    errBadAuth: '账号或密码错误（可试用 demo@strawvolution.vn / 123456 或注册新账号）。',
    errReg: '请输入姓名、手机/邮箱及至少4位密码。',
    welcome: '欢迎', regOk: '注册成功 · 角色', guestName: '演示访客', loggedOut: '已退出登录',
    switchRole: '角色', roleQuestion: '请选择您的参与角色',
    continueRole: '以该角色继续', viewLoop: '查看 A–B–C–D 循环图',
    searchPh: '搜索湿/干/发酵蔗渣、地区…',
    scBuy: '购买蔗渣', scSell: '发布出售', scLoop: '循环A–D', scMap: '物流地图',
    scOrders: '订单', scChat: '聊天', scEsg: 'ESG指标', scStats: '统计',
    tabHome: '首页', tabOrders: '交易', tabMap: '地图', tabChat: '聊天', tabStats: '统计',
    newNearYou: '最新发布', seeMore: '查看全部 ›',
    refPriceNote: '参考零售价（越南盾/公斤）· 批量采购通常更优惠。',
    marketSub: '参考零售价（VND/kg）',
    viewMapTruck: '查看运输车辆 ›', marketTitle: '蔗渣交易市场', ordersTitle: '我的交易',
    chatTitle: '合作伙伴聊天', mapTitle: '配送地图', esgTitle: 'ESG 报告', statsTitle: '数据统计',
    loopTitle: 'A–B–C–D 循环模型', loopSub: '点击 A、B、C、D 查看详情',
    loopHomeSub: '灵活分支 B→A、A⇄D、B→D 与 C→A',
    loopToggleTitle: '开启 / 关闭灵活分支',
    bBA: 'B → A · 纤维返还农户', bBADesc: '返还蔗渣用于堆肥和甘蔗地保湿。',
    bAD: 'A ⇄ D · 直销与有机返还', bADDesc: '消费者直接向A采购并返还有机残渣。',
    bBD: 'B → D · 直供消费者', bBDDesc: '收购站直接向消费者配送。',
    bCA: 'C → A · 副产物返还农户', bCADesc: '生产副产物循环回流至农场A。',
    outputLbl: '输出: ', inputLbl: '输入: ', sampleLbl: '演示',
    placeOrder: '立即下单', chatNow: '聊天', viewLot: '查看批次',
    readyStock: '现货', leftStock: '剩余', tonUnit: '吨', curUnit: 'VND/kg', curShort: 'VND',
    sellNote: '仅本地演示保存（第2步接入 Supabase）。',
    volTonsLbl: '产量（吨）', locLbl: '省份 / 地区',
    demoPostSub: '演示发布 · 示例数据', yourListing: '您的发布', postOk: '已发布演示货源',
    coaTitle: '质量检验报告 (COA)', stdLbl: '标准', pickQty: '选择数量',
    estLbl: '预估', refLbl: '参考价',
    orderPrefix: '订单', ordersCount: '笔订单',
    steps: ['已下单', '已确认', '运输中', '已完成'],
    orderFilters: { all: '全部', processing: '处理中', shipping: '运输中', done: '已完成' },
    advanceStep: '推进至下一步', orderCreated: '已创建订单',
    etaWait: '等待对方确认', etaConfirmed: '对方已确认', etaShipping: '车辆配送中', etaDone: '已送达完成',
    etaToday1430: '预计今日 14:30 送达', etaWaitLot: '等待批次确认',
    online: '在线', offline: '离线', justNow: '刚刚', yesterday: '昨天',
    attachCoa: '发送示例质检报告 (PDF)', msgPh: '输入消息…',
    autoReply: '好的，我们核实仓库库存后马上回复您。', coaSent: '已发送示例质检报告',
    mapMyTab: '我的订单', mapFindTab: '寻找合作伙伴',
    mapMySub: '辆您的车辆', mapFindSub: '家附近伙伴',
    mapPrivNote: '隐私保护 · 仅显示此机构的路线:', mapPrivTail: '其他企业路线已隐藏。',
    mapFindNote: '点击地图上的站点查看位置并联系（不公开其他企业的运输路线）。',
    allMyOrders: '我的全部订单', allPartners: '全部伙伴',
    yourFac: '您的站点', pickup: '取货点', dropoff: '送达点',
    satView: '卫星图', roadView: '道路图', satShort: '卫星', roadShort: '地图',
    pause: '暂停', resume: '继续', dirBtn: '导航 ↗', dirPartner: '导航至伙伴 ↗',
    driverLbl: '司机', routeLbl: '路线:', pickedUp: '已取货: ', inTransit: '行驶中',
    etaArrive: '预计到达', myTrucksTitle: '运输车辆:', etaShort: '预计', today: '今日',
    partnersTitle: '可对接的合作伙伴站点', connectChat: '发消息对接',
    esgSub: '环境与社区影响',
    esgReused: '蔗渣再利用量', esgCo2: '预计减排 CO₂e', esgFarmers: '参与农户', esgWater: '节约用水',
    esgScoreTitle: 'E / S / G 评分（满分100）', esgE: '环境', esgS: '社会', esgG: '治理',
    esgTargetsTitle: '循环指标',
    esgT1: '免于焚烧的蔗渣比例', esgT2: '附带质检报告批次', esgT3: '拼车优化运输率',
    farmersUnit: '户',
    statsSub: '产量与伙伴结构', statsTotal: '蔗渣总交易量', statsOrders: '已完成订单',
    statsOrdersUnit: '单', statsQoq: '环比上季度', statsMixTitle: 'A–B–C–D 伙伴结构',
    statsMonthTitle: '月度交易量（吨）', monthPrefix: '月',
    demoFoot: '演示数据 · 价格为参考零售区间。',
    vnOnlyNote: '按公路主干道模拟的配送路线（演示数据）。',
    mapHl: 'zh-CN',
    tabEcoShop: '环保商城', tabMyBuys: '我的买单', tabMyEsg: '个人ESG',
    scReportStock: '上报库存', scPostEco: '发布再生品', scPostAgri: '有机农产',
    scBulkSource: '大宗蔗渣', scPickupMap: '预约回收', scEcoRec: '环保推荐',
    ecoRecTitle: '推荐再生与环保产品', ecoRecSub: '来自厂家C的环保制品与农户A的有机农产',
    ecoShopTitle: '再生与环保产品', ecoMyTitle: '我的商品管理',
    rawMarketTab: '原料蔗渣（大宗）', ecoMarketTab: '再生 / 环保品',
    addToCart: '加入购物车', cartTitle: '我的购物车', checkoutBtn: '结算并下单',
    cartAdded: '已加入购物车', cartEmpty: '购物车为空',
    postEcoBtn: '发布新品', postTypeRaw: '原料蔗渣 / 库存', postTypeEco: '再生品 / 农产品',
    ecoNameLbl: '产品名称', ecoPriceLbl: '零售价 (VND/件)', ecoUnitLbl: '单位（盒、提、袋…）',
    ecoPostOk: '已发布示例产品',
    buySellBadge: '买与卖', buyOnlyBadge: '仅买单', orderTypeBuy: '买入', orderTypeSell: '卖出',
    schedulePickup: '预约上门回收', pickupTitle: '预约蔗渣回收',
    pickupDateLbl: '回收日期与时段', pickupAddrLbl: '回收地点',
    pickupOk: '已预约回收',
    esgBasicTag: '基础 ESG', esgProTag: '深度 ESG', esgPersonalTag: '个人 ESG',
    esgBasicNote: '面向农户(A)与收购商(B)的基础ESG摘要；切换至厂家(C)可查看深度审计报告。',
    esgProBadge: '面向生产厂家(C)的完整 E/S/G 评分与循环审计指标',
    esgPersonalSub: '您的个人绿色贡献',
    esgPItems: '已用环保制品', esgPPlastic: '替代一次性塑料', esgPCo2: '个人减排 CO₂e', esgPScore: '绿色生活分',
    esgPNote: '每一次选择蔗渣吸管或餐盒，都在减少塑料污染并支持本地农户。',
    statsRevSub: '营收统计、批次管理与对账',
    statsRevCard: '预估营收', statsLotsTitle: '批次管理与对账',
    lotReconciled: '已对账', lotPending: '待对账',
    ecoNames: {
      e1: '蔗渣环保吸管（100支装）', e2: '三格蔗渣餐盒（50只装）',
      e3: '蔗渣生物托盘与纸杯（50套）', e4: '有机甘蔗与蔗渣堆肥（5公斤袋）',
    },
    ecoSubs: {
      e1: '可生物降解 · 泡水不易软化', e2: '耐热120°C · 可微波加热',
      e3: '100%天然蔗渣纤维压制', e4: '农场A直供有机农产品',
    },
    notifTitle: '实时动态', notifClear: '全部已读',
    notif1: 'XE-03 正在 DT744 公路运送 30 吨干蔗渣前往平阳。',
    notif2: '干蔗渣批次 #COA-HG-2026-032 已通过 9.8% 含水率检验。',
    notif3: '订单 #SV10234 预计今日 14:30 送达。',
    liveFeedPill: '11 辆车运行中 · 142 家农场已连接',
    ecoCalcTitle: '本批次预计绿色减排效益',
    ecoCalcCo2: '减排 CO₂e', ecoCalcPlastic: '环保制品', ecoCalcTrees: '等效植树',
    ecoUnits: '件', treesUnit: '棵',
    loopPlay: '播放循环流程演示 ▶', loopStop: '暂停演示 ❚❚',
    savedFav: '已加入收藏', removedFav: '已取消收藏', verifiedCoa: 'COA 认证',
    stHarvest: '新鲜甘蔗', stBagasse: '蔗渣纤维', stEco: '环保吸管', stTruck: '实时车队', stLoop: '循环 A–D',
    roles: { A: '农户', B: '收购商', C: '生产厂家', D: '消费者' },
    roleInfo: {
      A: { desc: '提供收获后的甘蔗与蔗渣。', provides: '向B供应湿蔗渣并向D直销', receives: '接收B、C、D返还的纤维与堆肥', conn: 'A ⇄ B · A ⇄ D · 接收 C → A 返还', count: '142 户' },
      B: { desc: '收集、分拣、预处理并分销蔗渣。', provides: '向C供货 · 直供D · 纤维返还A', receives: '来自农户A的新鲜蔗渣', conn: 'A ⇄ B · 供应 B → C 与 B → D', count: '38 家' },
      C: { desc: '将蔗渣压制成餐盒、杯具、纸张和生物材料。', provides: '向D供应环保产品 · 向A返还有机副产物', receives: '来自B的标准化蔗渣', conn: '接收 B → C · 发往 C → D · 返还 C → A', count: '24 家工厂' },
      D: { desc: '购买环保产品并将有机残渣返还至A。', provides: '下单并返还有机蔗渣外壳至A', receives: '来自C、B或直接来自A的产品', conn: '向C、B、A采购 · 返还 D → A', count: '1,280+ 客户' },
    },
    cats: { all: '全部', wet: '湿蔗渣', dry: '干蔗渣', fermented: '发酵蔗渣' },
    itemSubs: { wet: '含水约50% · 压缩打包', dry: '含水8–12% · 烘干清洁', fermented: '微生物发酵 · 25公斤袋装' },
    qual: { moisture: '水分', ash: '灰分', cellulose: '纤维素', lignin: '木质素' },
    chatDemo: {
      m1: '您好，西宁仓库现有约50吨干蔗渣（含水率约10%），请问您需要哪一批次？',
      m2: '我们先试采500公斤，麻烦发一下这批货的质检报告(COA)。',
      m3: '本季富余约80吨湿蔗渣，货车可直接到田间装车。',
      m4: '工厂托盘压制产线需要每月约100吨稳定的干蔗渣货源。',
    },
    facStats: {
      A1: '80吨湿蔗渣现货', A2: '45吨新鲜蔗渣现货',
      B1: '库存150吨 · 3辆车待命', B2: '90吨干蔗渣 · 2辆车待命',
      C1: '产能 45吨/周', C2: '产能 30吨/周',
      D1: '28家环保门店收货', D2: '15个绿色零售点',
    },
    cargo: {
      wet25: '湿蔗渣 · 25吨', fresh18: '新鲜蔗渣 · 18吨', dry30: '干蔗渣 · 30吨',
      dry22: '干蔗渣 · 22吨', cups12: '蔗渣餐盒/杯 · 12吨', trays9: '生物托盘 · 9吨',
      retBA: '返还纤维 B→A · 10吨', dirAD: '直销 A→D · 5吨', retDA: '有机返还 D→A · 4吨',
      dirBD: '直供 B→D · 8吨', retCA: '副产物返还 C→A · 11吨',
    },
  },
  th: {
    langTitle: 'เลือกภาษา', defaultPriority: 'ค่าเริ่มต้นหลัก',
    login: 'เข้าสู่ระบบ', register: 'สมัครสมาชิก', logout: 'ออกจากระบบ',
    phoneOrEmail: 'เบอร์โทรหรืออีเมล', password: 'รหัสผ่าน', fullName: 'ชื่อ-นามสกุล',
    namePh: 'เช่น สมชาย ใจดี', passPh: 'อย่างน้อย 4 ตัวอักษร',
    pickRole: 'เลือกบทบาทของคุณ', loginBtn: 'เข้าสู่ระบบ', registerBtn: 'สร้างบัญชี',
    quickDemo: 'ทดลองใช้งานทันที',
    authFoot: 'บัญชีตัวอย่าง: demo@strawvolution.vn / 123456 · ขั้นที่ 2 เชื่อม Supabase Auth',
    errEmptyAuth: 'กรุณากรอกบัญชีและรหัสผ่านให้ครบถ้วน',
    errBadAuth: 'ข้อมูลไม่ถูกต้อง (ลอง demo@strawvolution.vn / 123456 หรือสมัครใหม่)',
    errReg: 'กรอกชื่อ เบอร์/อีเมล และรหัสผ่านอย่างน้อย 4 ตัวอักษร',
    welcome: 'ยินดีต้อนรับ', regOk: 'สมัครสำเร็จ · บทบาท', guestName: 'ผู้ใช้ทดลอง', loggedOut: 'ออกจากระบบแล้ว',
    switchRole: 'บทบาท', roleQuestion: 'คุณเข้าร่วมในบทบาทใด?',
    continueRole: 'ดำเนินการต่อด้วยบทบาท', viewLoop: 'ดูแผนภาพวงจร A–B–C–D',
    searchPh: 'ค้นหากากอ้อยเปียก แห้ง หมัก พื้นที่…',
    scBuy: 'ซื้อกากอ้อย', scSell: 'ลงขาย', scLoop: 'วงจร A–D', scMap: 'แผนที่รถ',
    scOrders: 'คำสั่งซื้อ', scChat: 'แชท', scEsg: 'ค่า ESG', scStats: 'สถิติ',
    tabHome: 'หน้าหลัก', tabOrders: 'รายการ', tabMap: 'แผนที่', tabChat: 'แชท', tabStats: 'สถิติ',
    newNearYou: 'ลงขายล่าสุด', seeMore: 'ดูทั้งหมด ›',
    refPriceNote: 'ราคาอ้างอิงปลีก (VND/กก.) · ซื้อจำนวนมากมักถูกกว่า',
    marketSub: 'ราคาอ้างอิงปลีก (VND/กก.)',
    viewMapTruck: 'ดูตำแหน่งรถ ›', marketTitle: 'ตลาดกากอ้อย', ordersTitle: 'รายการของฉัน',
    chatTitle: 'แชทคู่ค้า', mapTitle: 'แผนที่จัดส่ง', esgTitle: 'รายงาน ESG', statsTitle: 'สถิติ',
    loopTitle: 'วงจรหมุนเวียน A–B–C–D', loopSub: 'แตะ A, B, C, D เพื่อดูรายละเอียด',
    loopHomeSub: 'เส้นทางยืดหยุ่น B→A, A⇄D, B→D และ C→A',
    loopToggleTitle: 'เปิด / ปิดเส้นทางยืดหยุ่น',
    bBA: 'B → A · คืนใยกากอ้อยให้เกษตรกร', bBADesc: 'คืนกากอ้อยทำปุ๋ยหมักและคลุมดินรักษาความชื้น',
    bAD: 'A ⇄ D · ขายตรงและคืนอินทรีย์วัตถุ', bADDesc: 'ผู้บริโภคซื้อตรงจาก A และคืนเศษอินทรีย์กลับ A',
    bBD: 'B → D · ส่งตรงถึงผู้บริโภค', bBDDesc: 'ผู้รวบรวมส่งสินค้าให้ผู้บริโภคโดยตรง',
    bCA: 'C → A · คืนผลพลอยได้กลับฟาร์ม A', bCADesc: 'ผลพลอยได้จากการผลิตหมุนเวียนกลับสู่ฟาร์ม A',
    outputLbl: 'ส่งออก: ', inputLbl: 'รับเข้า: ', sampleLbl: 'ตัวอย่าง',
    placeOrder: 'สั่งซื้อ', chatNow: 'แชท', viewLot: 'ดูล็อต',
    readyStock: 'พร้อมส่ง', leftStock: 'เหลือ', tonUnit: 'ตัน', curUnit: 'VND/กก.', curShort: 'VND',
    sellNote: 'บันทึกชั่วคราวเพื่อทดลอง (ขั้นที่ 2 เชื่อม Supabase)',
    volTonsLbl: 'ปริมาณ (ตัน)', locLbl: 'จังหวัด / พื้นที่',
    demoPostSub: 'ประกาศทดลอง · Demo data', yourListing: 'ประกาศของคุณ', postOk: 'ลงประกาศตัวอย่างแล้ว',
    coaTitle: 'ใบตรวจคุณภาพ (COA)', stdLbl: 'เกณฑ์', pickQty: 'เลือกปริมาณ',
    estLbl: 'ประมาณการ', refLbl: 'ราคาอ้างอิง',
    orderPrefix: 'คำสั่งซื้อ', ordersCount: 'รายการ',
    steps: ['สั่งซื้อ', 'ยืนยัน', 'จัดส่ง', 'สำเร็จ'],
    orderFilters: { all: 'ทั้งหมด', processing: 'กำลังดำเนินการ', shipping: 'กำลังจัดส่ง', done: 'สำเร็จ' },
    advanceStep: 'อัปเดตขั้นถัดไป', orderCreated: 'สร้างคำสั่งซื้อแล้ว',
    etaWait: 'รอคู่ค้ายืนยัน', etaConfirmed: 'คู่ค้ายืนยันแล้ว', etaShipping: 'รถกำลังจัดส่ง', etaDone: 'จัดส่งสำเร็จแล้ว',
    etaToday1430: 'คาดว่าถึงวันนี้ 14:30', etaWaitLot: 'รอยืนยันล็อตสินค้า',
    online: 'ออนไลน์', offline: 'ออฟไลน์', justNow: 'เมื่อสักครู่', yesterday: 'เมื่อวาน',
    attachCoa: 'แนบใบตรวจคุณภาพตัวอย่าง (PDF)', msgPh: 'พิมพ์ข้อความ…',
    autoReply: 'รับทราบครับ ขอเช็คสต็อกคลังแล้วจะรีบแจ้งกลับทันที', coaSent: 'ส่งใบตรวจคุณภาพตัวอย่างแล้ว',
    mapMyTab: 'รายการของฉัน', mapFindTab: 'ค้นหาคู่ค้า',
    mapMySub: 'คันของคุณ', mapFindSub: 'คู่ค้าในพื้นที่',
    mapPrivNote: 'ความเป็นส่วนตัว · แสดงเฉพาะเส้นทางของ', mapPrivTail: 'ซ่อนเส้นทางบริษัทอื่น',
    mapFindNote: 'แตะจุดบนแผนที่เพื่อดูตำแหน่งและติดต่อ (ไม่เปิดเผยเส้นทางรถของบริษัทอื่น)',
    allMyOrders: 'ทุกรายการของฉัน', allPartners: 'คู่ค้าทั้งหมด',
    yourFac: 'สถานที่ของคุณ', pickup: 'จุดรับของ', dropoff: 'จุดส่งของ',
    satView: 'ดาวเทียม', roadView: 'แผนที่ถนน', satShort: 'ดาว', roadShort: 'แผน',
    pause: 'หยุดชั่วคราว', resume: 'เล่นต่อ', dirBtn: 'นำทาง ↗', dirPartner: 'นำทางไปคู่ค้า ↗',
    driverLbl: 'คนขับ', routeLbl: 'เส้นทาง:', pickedUp: 'รับสินค้าแล้ว: ', inTransit: 'กำลังวิ่ง',
    etaArrive: 'คาดว่าถึง', myTrucksTitle: 'รถขนส่งของ', etaShort: 'คาดว่าถึง', today: 'วันนี้',
    partnersTitle: 'คู่ค้าที่พร้อมเชื่อมต่อ', connectChat: 'ทักแชทเชื่อมต่อ',
    esgSub: 'ผลกระทบต่อสิ่งแวดล้อมและชุมชน',
    esgReused: 'กากอ้อยที่ใช้ซ้ำ', esgCo2: 'ลด CO₂e โดยประมาณ', esgFarmers: 'เกษตรกรที่เข้าร่วม', esgWater: 'ประหยัดน้ำ',
    esgScoreTitle: 'คะแนน E / S / G (เต็ม 100)', esgE: 'สิ่งแวดล้อม', esgS: 'สังคม', esgG: 'ธรรมาภิบาล',
    esgTargetsTitle: 'ตัวชี้วัดหมุนเวียน',
    esgT1: 'กากอ้อยที่ไม่ถูกเผาทิ้ง', esgT2: 'ล็อตที่มีใบตรวจ COA', esgT3: 'เที่ยวรถรวมโหลดอย่างคุ้มค่า',
    farmersUnit: 'ฟาร์ม',
    statsSub: 'ปริมาณและสัดส่วนคู่ค้า', statsTotal: 'กากอ้อยซื้อขายรวม', statsOrders: 'คำสั่งซื้อสำเร็จ',
    statsOrdersUnit: 'รายการ', statsQoq: 'เทียบไตรมาสก่อน', statsMixTitle: 'สัดส่วนคู่ค้า A–B–C–D',
    statsMonthTitle: 'ปริมาณรายเดือน (ตัน)', monthPrefix: 'ด.',
    demoFoot: 'ข้อมูลตัวอย่าง (Demo data) · ราคาเป็นราคาอ้างอิง',
    vnOnlyNote: 'เส้นทางจำลองตามถนนสายหลัก (ข้อมูลตัวอย่าง)',
    mapHl: 'th',
    tabEcoShop: 'สินค้ารักษ์โลก', tabMyBuys: 'คำสั่งซื้อ', tabMyEsg: 'ESG ส่วนตัว',
    scReportStock: 'แจ้งสต็อก', scPostEco: 'ลงสินค้ารักษ์โลก', scPostAgri: 'เกษตรอินทรีย์',
    scBulkSource: 'แหล่งกากอ้อย', scPickupMap: 'นัดรับของ', scEcoRec: 'แนะนำสินค้า',
    ecoRecTitle: 'แนะนำสินค้ารีไซเคิลและรักษ์โลก', ecoRecSub: 'สินค้าจากโรงงาน C และเกษตรอินทรีย์ A',
    ecoShopTitle: 'สินค้ารีไซเคิลและรักษ์โลก', ecoMyTitle: 'จัดการสินค้าของฉัน',
    rawMarketTab: 'กากอ้อยดิบ (ส่ง)', ecoMarketTab: 'สินค้ารีไซเคิล/อินทรีย์',
    addToCart: 'ใส่ตะกร้า', cartTitle: 'ตะกร้าสินค้า', checkoutBtn: 'ชำระเงินและสั่งซื้อ',
    cartAdded: 'เพิ่มลงตะกร้าแล้ว', cartEmpty: 'ตะกร้าว่างอยู่',
    postEcoBtn: 'ลงขายสินค้า', postTypeRaw: 'กากอ้อยดิบ / สต็อก', postTypeEco: 'สินค้ารีไซเคิล / เกษตร',
    ecoNameLbl: 'ชื่อสินค้า', ecoPriceLbl: 'ราคาปลีก (VND/หน่วย)', ecoUnitLbl: 'หน่วย (กล่อง, แพ็ค, ถุง…)',
    ecoPostOk: 'ลงขายสินค้าตัวอย่างแล้ว',
    buySellBadge: 'ซื้อ & ขาย', buyOnlyBadge: 'คำสั่งซื้อเท่านั้น', orderTypeBuy: 'ซื้อ', orderTypeSell: 'ขาย',
    schedulePickup: 'นัดหมายรถรับ', pickupTitle: 'นัดหมายรถรับกากอ้อย',
    pickupDateLbl: 'วันและเวลานัดรับ', pickupAddrLbl: 'จุดรับสินค้า',
    pickupOk: 'นัดหมายรถรับเรียบร้อย',
    esgBasicTag: 'ESG พื้นฐาน', esgProTag: 'ESG เชิงลึก', esgPersonalTag: 'ESG ส่วนบุคคล',
    esgBasicNote: 'รายงาน ESG พื้นฐานสำหรับเกษตรกร (A) และผู้รวบรวม (B) · บทบาท C ดูเชิงลึกได้',
    esgProBadge: 'คะแนน E/S/G ครบถ้วนและตัวชี้วัดตรวจสอบสำหรับโรงงาน (C)',
    esgPersonalSub: 'ผลกระทบสีเขียวส่วนตัวของคุณ',
    esgPItems: 'สินค้ารีไซเคิลที่ใช้', esgPPlastic: 'ลดพลาสติกใช้ครั้งเดียว', esgPCo2: 'ลด CO₂e ส่วนตัว', esgPScore: 'คะแนนรักษ์โลก',
    esgPNote: 'ทุกหลอดหรือกล่องกากอ้อยที่คุณเลือกช่วยลดขยะพลาสติกและสนับสนุนเกษตรกร',
    statsRevSub: 'รายได้ จัดการล็อต และการกระทบยอด',
    statsRevCard: 'รายได้โดยประมาณ', statsLotsTitle: 'จัดการล็อตและการกระทบยอด',
    lotReconciled: 'กระทบยอดแล้ว', lotPending: 'รอกระทบยอด',
    ecoNames: {
      e1: 'หลอดกากอ้อย (กล่อง 100 ชิ้น)', e2: 'กล่องข้าวกากอ้อย 3 ช่อง (แพ็ค 50)',
      e3: 'ถาดและแก้วชีวภาพกากอ้อย (แพ็ค 50)', e4: 'อ้อยอินทรีย์และปุ๋ยหมักกากอ้อย (5 กก.)',
    },
    ecoSubs: {
      e1: 'ย่อยสลายได้ · ไม่เปื่อยยุ่ยในน้ำ', e2: 'ทนความร้อน 120°C · เข้าไมโครเวฟได้',
      e3: 'เส้นใยกากอ้อยธรรมชาติ 100%', e4: 'ผลผลิตอินทรีย์ตรงจากฟาร์ม A',
    },
    notifTitle: 'กิจกรรมล่าสุด', notifClear: 'อ่านทั้งหมดแล้ว',
    notif1: 'รถ XE-03 กำลังขนส่งกากอ้อยแห้ง 30 ตัน ไปยังบิ่ญเซือง',
    notif2: 'ล็อต #COA-HG-2026-032 ผ่านมาตรฐานความชื้น 9.8% แล้ว',
    notif3: 'คำสั่งซื้อ #SV10234 คาดว่าจะถึงวันนี้เวลา 14:30',
    liveFeedPill: 'รถวิ่ง 11 คัน · เชื่อมต่อ 142 ฟาร์ม',
    ecoCalcTitle: 'ผลกระทบสีเขียวโดยประมาณสำหรับล็อตนี้',
    ecoCalcCo2: 'ลด CO₂e', ecoCalcPlastic: 'สินค้ารักษ์โลก', ecoCalcTrees: 'เทียบเท่าต้นไม้',
    ecoUnits: 'ชิ้น', treesUnit: 'ต้น',
    loopPlay: 'จำลองการไหลเวียน ▶', loopStop: 'หยุดจำลอง ❚❚',
    savedFav: 'บันทึกในรายการโปรดแล้ว', removedFav: 'นำออกจากรายการโปรดแล้ว', verifiedCoa: 'ผ่าน COA',
    stHarvest: 'อ้อยสด', stBagasse: 'ใยกากอ้อย', stEco: 'หลอดรักษ์โลก', stTruck: 'รถกำลังวิ่ง', stLoop: 'วงจร A–D',
    roles: { A: 'เกษตรกร', B: 'ผู้รวบรวม', C: 'โรงงานผลิต', D: 'ผู้บริโภค' },
    roleInfo: {
      A: { desc: 'จัดหาอ้อยและกากอ้อยหลังการเก็บเกี่ยว', provides: 'ส่งกากอ้อยเปียกให้ B และขายตรงให้ D', receives: 'รับใย/ปุ๋ยอินทรีย์คืนจาก B, C, D', conn: 'A ⇄ B · A ⇄ D · รับคืน C → A', count: '142 ฟาร์ม' },
      B: { desc: 'รวบรวม คัดแยก แปรรูปเบื้องต้น และกระจายกากอ้อย', provides: 'ส่งให้ C · ส่งตรง D · คืนใยให้ A', receives: 'อ้อยและกากอ้อยสดจากเกษตรกร A', conn: 'A ⇄ B · ส่ง B → C และ B → D', count: '38 แห่ง' },
      C: { desc: 'ขึ้นรูปกากอ้อยเป็นกล่อง แก้ว กระดาษ และวัสดุชีวภาพ', provides: 'สินค้าสีเขียวให้ D · ผลพลอยได้คืน A', receives: 'กากอ้อยมาตรฐานจาก B', conn: 'รับ B → C · ส่ง C → D · คืน C → A', count: '24 โรงงาน' },
      D: { desc: 'ซื้อสินค้าสีเขียวจาก C, B, A และคืนขยะอินทรีย์กลับ A', provides: 'คำสั่งซื้อและคืนเศษกากอ้อยกลับ A', receives: 'สินค้าจาก C, B หรือตรงจาก A', conn: 'ซื้อจาก C, B, A · คืน D → A', count: '1,280+ คน' },
    },
    cats: { all: 'ทั้งหมด', wet: 'กากอ้อยเปียก', dry: 'กากอ้อยแห้ง', fermented: 'กากอ้อยหมัก' },
    itemSubs: { wet: 'ความชื้น ~50% · อัดก้อน', dry: 'ความชื้น 8–12% · อบแห้งสะอาด', fermented: 'หมักจุลินทรีย์ · ถุง 25 กก.' },
    qual: { moisture: 'ความชื้น', ash: 'เถ้า', cellulose: 'เซลลูโลส', lignin: 'ลิกนิน' },
    chatDemo: {
      m1: 'สวัสดีครับ คลังเตยนิญมีกากอ้อยแห้งพร้อมส่งประมาณ 50 ตัน (ความชื้น ~10%) สนใจล็อตไหนครับ?',
      m2: 'ขอทดลองสั่ง 500 กก. ก่อนครับ รบกวนส่งใบตรวจคุณภาพ COA ให้ด้วยนะครับ',
      m3: 'ฤดูนี้มีกากอ้อยเปียกเหลือประมาณ 80 ตัน รถสามารถเข้ารับถึงไร่ได้เลยครับ',
      m4: 'โรงงานต้องการกากอ้อยแห้งสม่ำเสมอประมาณ 100 ตัน/เดือน สำหรับสายการผลิตถาด',
    },
    facStats: {
      A1: 'กากอ้อยเปียก 80 ตันพร้อมส่ง', A2: 'กากอ้อยสด 45 ตันพร้อมส่ง',
      B1: 'สต็อก 150 ตัน · รถพร้อม 3 คัน', B2: 'กากอ้อยแห้ง 90 ตัน · รถ 2 คัน',
      C1: 'กำลังผลิต 45 ตัน/สัปดาห์', C2: 'กำลังผลิต 30 ตัน/สัปดาห์',
      D1: '28 ร้านค้าสีเขียวรับส่ง', D2: '15 จุดขายปลีกสีเขียว',
    },
    cargo: {
      wet25: 'กากอ้อยเปียก · 25 ตัน', fresh18: 'กากอ้อยสด · 18 ตัน', dry30: 'กากอ้อยแห้ง · 30 ตัน',
      dry22: 'กากอ้อยแห้ง · 22 ตัน', cups12: 'กล่อง/แก้วกากอ้อย · 12 ตัน', trays9: 'ถาดชีวภาพ · 9 ตัน',
      retBA: 'คืนใย B→A · 10 ตัน', dirAD: 'ขายตรง A→D · 5 ตัน', retDA: 'คืนอินทรีย์ D→A · 4 ตัน',
      dirBD: 'ส่งตรง B→D · 8 ตัน', retCA: 'คืนผลพลอยได้ C→A · 11 ตัน',
    },
  },
};

// ---------- ICON NÉT VẼ TAY MỰC ĐEN (100% PURE REACT NATIVE) ----------
const SketchIcon = ({ name, size = 22, color = C.ink, stroke = 1.8 }) => {
  const s = size;
  const k = Math.max(1.5, stroke);
  const bx = { width: s, height: s, position: 'relative', alignItems: 'center', justifyContent: 'center' };
  const ab = (extra) => ({ position: 'absolute', ...extra });

  if (name === 'home') return (
    <View style={bx}>
      <View style={ab({ top: s * 0.16, width: s * 0.56, height: s * 0.56, borderTopWidth: k, borderLeftWidth: k, borderColor: color, transform: [{ rotate: '45deg' }], borderTopLeftRadius: 2 })} />
      <View style={ab({ bottom: s * 0.12, width: s * 0.62, height: s * 0.44, borderLeftWidth: k, borderRightWidth: k, borderBottomWidth: k, borderColor: color, borderBottomLeftRadius: 2, borderBottomRightRadius: 2 })} />
      <View style={ab({ bottom: s * 0.12, width: s * 0.2, height: s * 0.24, borderTopWidth: k, borderLeftWidth: k, borderRightWidth: k, borderColor: color, borderTopLeftRadius: 2, borderTopRightRadius: 2 })} />
    </View>
  );
  if (name === 'box') return (
    <View style={bx}>
      <View style={{ width: s * 0.72, height: s * 0.68, borderWidth: k, borderColor: color, borderRadius: 3, overflow: 'hidden' }}>
        <View style={{ height: s * 0.2, borderBottomWidth: k, borderColor: color, alignItems: 'center' }}>
          <View style={{ width: s * 0.18, height: s * 0.34, backgroundColor: color, borderBottomLeftRadius: 2, borderBottomRightRadius: 2 }} />
        </View>
      </View>
    </View>
  );
  if (name === 'truck') return (
    <View style={bx}>
      <View style={ab({ left: s * 0.08, top: s * 0.2, width: s * 0.54, height: s * 0.46, borderWidth: k, borderColor: color, borderRadius: 2.5, overflow: 'hidden' })}>
        <View style={{ width: '100%', height: s * 0.14, backgroundColor: color, opacity: 0.85 }} />
      </View>
      <View style={ab({ right: s * 0.08, top: s * 0.32, width: s * 0.32, height: s * 0.34, borderWidth: k, borderColor: color, borderTopRightRadius: 5, borderBottomRightRadius: 2 })}>
        <View style={ab({ right: 2, top: 3, width: s * 0.13, height: s * 0.12, borderWidth: 1.2, borderColor: color, borderRadius: 1 })} />
      </View>
      <View style={ab({ left: s * 0.18, bottom: s * 0.14, width: s * 0.2, height: s * 0.2, borderRadius: s * 0.1, borderWidth: k, borderColor: color, backgroundColor: C.surface })} />
      <View style={ab({ right: s * 0.16, bottom: s * 0.14, width: s * 0.2, height: s * 0.2, borderRadius: s * 0.1, borderWidth: k, borderColor: color, backgroundColor: C.surface })} />
    </View>
  );
  if (name === 'map') return (
    <View style={bx}>
      <View style={ab({ top: s * 0.12, width: s * 0.54, height: s * 0.54, borderRadius: s * 0.27, borderWidth: k, borderColor: color, alignItems: 'center', justifyContent: 'center' })}>
        <View style={{ width: s * 0.18, height: s * 0.18, borderRadius: s * 0.09, backgroundColor: color }} />
      </View>
      <View style={ab({ bottom: s * 0.12, width: s * 0.3, height: s * 0.3, borderRightWidth: k, borderBottomWidth: k, borderColor: color, transform: [{ rotate: '45deg' }] })} />
    </View>
  );
  if (name === 'chat') return (
    <View style={bx}>
      <View style={ab({ top: s * 0.14, width: s * 0.76, height: s * 0.54, borderWidth: k, borderColor: color, borderRadius: 6, justifyContent: 'center', paddingHorizontal: s * 0.14, gap: 3 })}>
        <View style={{ width: '85%', height: k, backgroundColor: color, borderRadius: 1 }} />
        <View style={{ width: '58%', height: k, backgroundColor: color, borderRadius: 1 }} />
      </View>
      <View style={ab({ left: s * 0.24, bottom: s * 0.18, width: s * 0.18, height: s * 0.18, borderLeftWidth: k, borderBottomWidth: k, borderColor: color, backgroundColor: C.surface, transform: [{ rotate: '-22deg' }] })} />
    </View>
  );
  if (name === 'chart') return (
    <View style={bx}>
      <View style={ab({ bottom: s * 0.16, left: s * 0.12, right: s * 0.12, height: k, backgroundColor: color })} />
      <View style={ab({ bottom: s * 0.18, left: s * 0.18, width: s * 0.15, height: s * 0.24, backgroundColor: color, borderTopLeftRadius: 1.5, borderTopRightRadius: 1.5 })} />
      <View style={ab({ bottom: s * 0.18, left: s * 0.42, width: s * 0.15, height: s * 0.38, backgroundColor: color, borderTopLeftRadius: 1.5, borderTopRightRadius: 1.5 })} />
      <View style={ab({ bottom: s * 0.18, right: s * 0.18, width: s * 0.15, height: s * 0.52, backgroundColor: color, borderTopLeftRadius: 1.5, borderTopRightRadius: 1.5 })} />
      <View style={ab({ top: s * 0.18, left: s * 0.16, width: s * 0.58, height: k, backgroundColor: color, transform: [{ rotate: '-28deg' }] })} />
    </View>
  );
  if (name === 'cart') return (
    <View style={bx}>
      <View style={ab({ top: s * 0.22, left: s * 0.12, width: s * 0.14, height: k, backgroundColor: color })} />
      <View style={ab({ top: s * 0.22, left: s * 0.24, width: s * 0.58, height: s * 0.38, borderWidth: k, borderColor: color, borderRadius: 2.5 })} />
      <View style={ab({ top: s * 0.38, left: s * 0.26, width: s * 0.54, height: 1.2, backgroundColor: color })} />
      <View style={ab({ left: s * 0.3, bottom: s * 0.14, width: s * 0.16, height: s * 0.16, borderRadius: s * 0.08, backgroundColor: color })} />
      <View style={ab({ right: s * 0.22, bottom: s * 0.14, width: s * 0.16, height: s * 0.16, borderRadius: s * 0.08, backgroundColor: color })} />
    </View>
  );
  if (name === 'bag') return (
    <View style={bx}>
      <View style={ab({ top: s * 0.12, width: s * 0.34, height: s * 0.26, borderTopWidth: k, borderLeftWidth: k, borderRightWidth: k, borderColor: color, borderTopLeftRadius: s * 0.17, borderTopRightRadius: s * 0.17 })} />
      <View style={ab({ bottom: s * 0.12, width: s * 0.66, height: s * 0.56, borderWidth: k, borderColor: color, borderRadius: 3 })} />
      <View style={ab({ top: s * 0.44, left: s * 0.34, width: 3, height: 3, borderRadius: 1.5, backgroundColor: color })} />
      <View style={ab({ top: s * 0.44, right: s * 0.34, width: 3, height: 3, borderRadius: 1.5, backgroundColor: color })} />
    </View>
  );
  if (name === 'factory') return (
    <View style={bx}>
      <View style={ab({ bottom: s * 0.12, left: s * 0.12, width: s * 0.44, height: s * 0.72, borderWidth: k, borderColor: color, borderRadius: 2, padding: 3, justifyContent: 'space-around' })}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-around' }}><View style={{ width: s * 0.1, height: s * 0.1, borderWidth: 1.2, borderColor: color }} /><View style={{ width: s * 0.1, height: s * 0.1, borderWidth: 1.2, borderColor: color }} /></View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-around' }}><View style={{ width: s * 0.1, height: s * 0.1, borderWidth: 1.2, borderColor: color }} /><View style={{ width: s * 0.1, height: s * 0.1, borderWidth: 1.2, borderColor: color }} /></View>
      </View>
      <View style={ab({ bottom: s * 0.12, right: s * 0.12, width: s * 0.32, height: s * 0.44, borderWidth: k, borderColor: color, borderRadius: 2, alignItems: 'center', justifyContent: 'center' })}>
        <View style={{ width: s * 0.1, height: s * 0.1, borderWidth: 1.2, borderColor: color }} />
      </View>
    </View>
  );
  if (name === 'user') return (
    <View style={bx}>
      <View style={ab({ top: s * 0.12, width: s * 0.34, height: s * 0.34, borderRadius: s * 0.17, borderWidth: k, borderColor: color })} />
      <View style={ab({ bottom: s * 0.12, width: s * 0.68, height: s * 0.34, borderWidth: k, borderColor: color, borderTopLeftRadius: s * 0.24, borderTopRightRadius: s * 0.24, borderBottomLeftRadius: 3, borderBottomRightRadius: 3 })} />
    </View>
  );
  if (name === 'leaf') return (
    <View style={bx}>
      <View style={{ width: s * 0.56, height: s * 0.56, borderWidth: k, borderColor: color, borderTopLeftRadius: s * 0.45, borderBottomRightRadius: s * 0.45, borderTopRightRadius: 2, borderBottomLeftRadius: 2, transform: [{ rotate: '10deg' }], alignItems: 'center', justifyContent: 'center' }}>
        <View style={{ width: s * 0.42, height: k, backgroundColor: color, transform: [{ rotate: '-45deg' }] }} />
      </View>
    </View>
  );
  if (name === 'loop') return (
    <View style={bx}>
      <View style={{ width: s * 0.68, height: s * 0.68, borderRadius: s * 0.34, borderWidth: k, borderColor: color, borderRightColor: 'transparent' }} />
      <View style={ab({ right: s * 0.14, top: s * 0.2, width: s * 0.2, height: s * 0.2, borderTopWidth: k, borderRightWidth: k, borderColor: color, transform: [{ rotate: '75deg' }] })} />
    </View>
  );
  if (name === 'shield') return (
    <View style={bx}>
      <View style={{ width: s * 0.64, height: s * 0.72, borderWidth: k, borderColor: color, borderTopLeftRadius: 4, borderTopRightRadius: 4, borderBottomLeftRadius: s * 0.32, borderBottomRightRadius: s * 0.32, alignItems: 'center', justifyContent: 'center' }}>
        <View style={{ width: s * 0.28, height: s * 0.16, borderLeftWidth: k, borderBottomWidth: k, borderColor: color, transform: [{ rotate: '-45deg' }], marginTop: -2 }} />
      </View>
    </View>
  );
  if (name === 'search') return (
    <View style={bx}>
      <View style={ab({ top: s * 0.14, left: s * 0.14, width: s * 0.52, height: s * 0.52, borderRadius: s * 0.26, borderWidth: k, borderColor: color })} />
      <View style={ab({ right: s * 0.14, bottom: s * 0.22, width: s * 0.28, height: k, backgroundColor: color, borderRadius: 1, transform: [{ rotate: '45deg' }] })} />
    </View>
  );
  if (name === 'plus') return (
    <View style={bx}>
      <View style={{ width: s * 0.72, height: s * 0.72, borderRadius: s * 0.2, borderWidth: k, borderColor: color, alignItems: 'center', justifyContent: 'center' }}>
        <View style={{ width: s * 0.36, height: k, backgroundColor: color, borderRadius: 1 }} />
        <View style={ab({ width: k, height: s * 0.36, backgroundColor: color, borderRadius: 1 })} />
      </View>
    </View>
  );
  if (name === 'doc') return (
    <View style={bx}>
      <View style={{ width: s * 0.6, height: s * 0.74, borderWidth: k, borderColor: color, borderRadius: 3, paddingHorizontal: 3, justifyContent: 'center', gap: 3 }}>
        <View style={{ width: '90%', height: 1.5, backgroundColor: color }} />
        <View style={{ width: '90%', height: 1.5, backgroundColor: color }} />
        <View style={{ width: '60%', height: 1.5, backgroundColor: color }} />
      </View>
    </View>
  );
  if (name === 'send') return (
    <View style={bx}>
      <View style={{ width: s * 0.56, height: k, backgroundColor: color, borderRadius: 1 }} />
      <View style={ab({ right: s * 0.2, width: s * 0.26, height: s * 0.26, borderTopWidth: k, borderRightWidth: k, borderColor: color, transform: [{ rotate: '45deg' }] })} />
    </View>
  );
  return (
    <View style={bx}>
      <View style={ab({ top: s * 0.14, width: s * 0.52, height: s * 0.52, borderWidth: k, borderColor: color, borderTopLeftRadius: s * 0.26, borderTopRightRadius: s * 0.26, borderBottomLeftRadius: 3, borderBottomRightRadius: 3 })} />
      <View style={ab({ bottom: s * 0.12, width: s * 0.2, height: s * 0.14, borderBottomWidth: k, borderLeftWidth: k, borderRightWidth: k, borderColor: color, borderBottomLeftRadius: 6, borderBottomRightRadius: 6 })} />
    </View>
  );
};

const LogoMark = ({ size = 44 }) => (
  <View style={{ width: size, height: size, borderRadius: Math.round(size * 0.24), backgroundColor: C.bagasse, borderWidth: 1, borderColor: C.line, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
    <Image source={{ uri: LOGO_URI }} style={{ width: size * 0.92, height: size * 0.92 }} resizeMode="contain" />
  </View>
);

// ---------- DỮ LIỆU MẪU ----------
const ROLES = [
  { id: 'A', english: 'Farmers', color: '#5D9B45', icon: 'user', shortDesc: 'Cung cấp mía và bã mía sau thu hoạch.', provides: 'Mía cây, bã mía ẩm cho B & bán thẳng cho D', receives: 'Sợi/phân hữu cơ hoàn trả từ B, C và D', connections: 'A ⇄ B · A ⇄ D · Nhận hoàn trả C → A', demoCount: '142 hộ' },
  { id: 'B', english: 'Vendors', color: '#C89435', icon: 'truck', shortDesc: 'Thu gom, phân loại, sơ chế và phân phối bã mía.', provides: 'Bã mía cho C · Giao thẳng cho D · Trả sợi về A', receives: 'Mía & bã mía tươi từ nông dân A', connections: 'A ⇄ B · Giao B → C & B → D', demoCount: '38 đơn vị' },
  { id: 'C', english: 'Manufacturers', color: '#6B56A8', icon: 'factory', shortDesc: 'Ép bã mía thành hộp, ly, giấy và vật liệu sinh học.', provides: 'Sản phẩm xanh cho D · Phụ phẩm hữu cơ trả về A', receives: 'Bã mía chuẩn hoá từ B', connections: 'Nhận B → C · Giao C → D · Hoàn trả C → A', demoCount: '24 nhà máy' },
  { id: 'D', english: 'Consumers', color: '#2F6DA8', icon: 'bag', shortDesc: 'Mua sản phẩm xanh từ C, B, A và hoàn trả rác hữu cơ về A.', provides: 'Đơn đặt hàng & hoàn trả vỏ bã mía về A', receives: 'Sản phẩm từ C, B hoặc mua thẳng từ A', connections: 'Mua từ C, B, A · Hoàn trả D → A', demoCount: '1.280+ KH' },
];


// Phân quyền tính năng theo đúng bảng A–B–C–D
const ROLE_CAPS = {
  A: { postRaw: true, liveMap: true, buyBulkRaw: true, postEco: 'agri', ecoRecommend: false, orderMode: 'both', chat: true, stats: true, esgLevel: 'basic' },
  B: { postRaw: true, liveMap: true, buyBulkRaw: false, postEco: false, ecoRecommend: false, orderMode: 'both', chat: true, stats: true, esgLevel: 'basic' },
  C: { postRaw: false, liveMap: true, buyBulkRaw: true, postEco: 'recycled', ecoRecommend: false, orderMode: 'both', chat: true, stats: true, esgLevel: 'pro' },
  D: { postRaw: false, liveMap: false, buyBulkRaw: false, postEco: false, ecoRecommend: true, orderMode: 'buy', chat: true, stats: false, esgLevel: 'personal' },
};

const INITIAL_ECO_ITEMS = [
  { id: 'e1', ownerRole: 'C', price: 42000, unit: 'hộp', seller: 'Bao bì Xanh BD (C)', location: 'Bình Dương', rating: 4.9, swatch: '#DDE7CE', icon: 'leaf' },
  { id: 'e2', ownerRole: 'C', price: 98000, unit: 'lốc', seller: 'Bao bì Xanh BD (C)', location: 'Bình Dương', rating: 4.8, swatch: '#E7DFC5', icon: 'box' },
  { id: 'e3', ownerRole: 'C', price: 78000, unit: 'lốc', seller: 'Xưởng Sinh học Đồng Nai (C)', location: 'Đồng Nai', rating: 4.7, swatch: '#E1D9C0', icon: 'bag' },
  { id: 'e4', ownerRole: 'A', price: 55000, unit: 'túi', seller: 'HTX Mía Long An (A)', location: 'Long An', rating: 4.9, swatch: '#D7E4C4', icon: 'leaf' },
];

const DEMO_LOTS = [
  { code: 'LOT-2601', cat: 'dry', tons: 50, value: '580M', status: 'reconciled' },
  { code: 'LOT-2602', cat: 'wet', tons: 35, value: '210M', status: 'reconciled' },
  { code: 'LOT-2603', cat: 'fermented', tons: 20, value: '340M', status: 'pending' },
];

const CATEGORIES = [
  { id: 'all', label: 'Tất cả' }, { id: 'wet', label: 'Bã mía ẩm' },
  { id: 'dry', label: 'Bã mía khô' }, { id: 'fermented', label: 'Bã mía lên men' },
];

const INITIAL_ITEMS = [
  { id: 0, cat: 'wet', name: 'Bã mía ẩm', subtitle: 'Độ ẩm ~50% · Đóng kiện ép', stockTons: 80, lo: 3800, hi: 9000, seller: 'TTC Tây Ninh (B)', location: 'Tây Ninh', rating: 4.7, swatch: '#DCE3C7', icon: 'leaf', certCode: 'COA-TN-2026-014', quality: [{ k: 'moisture', value: 50.2, standard: '≤ 55%', pct: 50 }, { k: 'ash', value: 2.4, standard: '≤ 4%', pct: 24 }, { k: 'cellulose', value: 40.1, standard: '≥ 36%', pct: 76 }, { k: 'lignin', value: 20.6, standard: '16–24%', pct: 58 }] },
  { id: 1, cat: 'dry', name: 'Bã mía khô', subtitle: 'Độ ẩm 8–12% · Sấy sạch', stockTons: 50, lo: 5800, hi: 18000, seller: 'Nhà máy Hậu Giang (B)', location: 'Hậu Giang', rating: 4.8, swatch: '#E7DCC0', icon: 'box', certCode: 'COA-HG-2026-032', quality: [{ k: 'moisture', value: 9.8, standard: '≤ 12%', pct: 20 }, { k: 'ash', value: 2.1, standard: '≤ 4%', pct: 21 }, { k: 'cellulose', value: 42.5, standard: '≥ 38%', pct: 85 }, { k: 'lignin', value: 21.3, standard: '16–24%', pct: 62 }] },
  { id: 2, cat: 'fermented', name: 'Bã mía lên men', subtitle: 'Ủ vi sinh · Đóng bao 25 kg', stockTons: 20, lo: 7800, hi: 32000, seller: 'Nhà máy đường TTC (B)', location: 'Bình Dương', rating: 4.6, swatch: '#DFD2B8', icon: 'shield', certCode: 'COA-BD-2026-009', quality: [{ k: 'moisture', value: 18.5, standard: '≤ 22%', pct: 36 }, { k: 'ash', value: 2.8, standard: '≤ 4%', pct: 28 }, { k: 'cellulose', value: 38.2, standard: '≥ 35%', pct: 72 }, { k: 'lignin', value: 19.4, standard: '16–24%', pct: 52 }] },
];

const QUANTITIES = [
  { kg: 1, label: '1 kg' }, { kg: 5, label: '5 kg' }, { kg: 10, label: '10 kg' },
  { kg: 50, label: '50 kg' }, { kg: 100, label: '100 kg' }, { kg: 500, label: '500 kg' }, { kg: 1000, label: '1 tấn' },
];

const INITIAL_ORDERS = [
  { id: '#SV10234', cat: 'dry', qtyTons: 50, partner: 'Nông trại Hậu Giang (A)', route: 'Hậu Giang → Tây Ninh', statusKey: 'shipping', step: 3, etaKey: 'etaToday1430' },
  { id: '#SV10218', cat: 'wet', qtyTons: 20, partner: 'TTC Sugar Mill (B)', route: 'Tây Ninh → Bình Dương', statusKey: 'done', step: 4, etaKey: 'etaDone' },
  { id: '#SV10197', cat: 'fermented', qtyTons: 30, partner: 'TTC Sugar Mill (B)', route: 'Tây Ninh → TP.HCM', statusKey: 'processing', step: 1, etaKey: 'etaWaitLot' },
];

const INITIAL_THREADS = [
  { id: 'ttc', name: 'TTC Mill (B)', online: true, messages: [{ id: 'm1', from: 'them', type: 'text', msgKey: 'm1', time: '09:12' }, { id: 'm2', from: 'me', type: 'text', msgKey: 'm2', time: '09:14' }] },
  { id: 'hg', name: 'Hau Giang Farm (A)', online: true, messages: [{ id: 'm3', from: 'them', type: 'text', msgKey: 'm3', time: '08:40' }] },
  { id: 'bd', name: 'GreenPack BD (C)', online: false, messages: [{ id: 'm4', from: 'them', type: 'text', msgKey: 'm4', timeKey: 'yesterday' }] },
];

const FACILITIES = [
  { id: 'A1', role: 'A', name: 'Nông trại Hậu Giang', area: 'Phụng Hiệp, Hậu Giang', lat: 9.7845, lng: 105.4701, color: '#5D9B45', stats: '80 tấn bã mía ẩm sẵn sàng' },
  { id: 'A2', role: 'A', name: 'HTX Mía Long An', area: 'Bến Lức, Long An', lat: 10.6375, lng: 106.4892, color: '#4B8236', stats: '45 tấn bã mía tươi sẵn sàng' },
  { id: 'B1', role: 'B', name: 'Trạm TTC Tây Ninh', area: 'TP. Tây Ninh', lat: 11.3100, lng: 106.0983, color: '#C89435', stats: '150 tấn tồn kho · 3 xe trực' },
  { id: 'B2', role: 'B', name: 'Kho Bã mía Tiền Giang', area: 'Mỹ Tho, Tiền Giang', lat: 10.3600, lng: 106.3600, color: '#AF7D24', stats: '90 tấn bã mía khô · 2 xe trực' },
  { id: 'C1', role: 'C', name: 'NM Bao bì Xanh BD', area: 'Thủ Dầu Một, Bình Dương', lat: 10.9804, lng: 106.6519, color: '#6B56A8', stats: 'Công suất 45 tấn/tuần' },
  { id: 'C2', role: 'C', name: 'Xưởng Sinh học Đồng Nai', area: 'Biên Hoà, Đồng Nai', lat: 10.9465, lng: 106.8235, color: '#584492', stats: 'Công suất 30 tấn/tuần' },
  { id: 'D1', role: 'D', name: 'Trung tâm Xanh TP.HCM', area: 'Quận 1, TP.HCM', lat: 10.7769, lng: 106.7009, color: '#2F6DA8', stats: '28 cửa hàng xanh nhận giao' },
  { id: 'D2', role: 'D', name: 'Cửa hàng Xanh Thủ Đức', area: 'TP. Thủ Đức', lat: 10.8494, lng: 106.7537, color: '#23598C', stats: '15 điểm bán lẻ xanh' },
];

// Lộ trình bám theo đường bộ thực tế (QL1A, CT01, QL22, ĐT744, QL13)
const PATH_A1_B1 = [
  [9.7845, 105.4701], [10.0342, 105.7876], [10.2735, 105.9012], [10.3600, 106.3600],
  [10.5359, 106.4136], [10.6375, 106.4892], [10.8231, 106.6297], [10.9733, 106.4932],
  [11.0355, 106.3567], [11.1780, 106.2150], [11.3100, 106.0983],
];
const PATH_A2_D1 = [[10.6375, 106.4892], [10.6920, 106.5650], [10.7350, 106.6280], [10.7580, 106.6720], [10.7769, 106.7009]];

const MAP_ROUTES = [
  { id: 'A1-B1', from: 'A1', to: 'B1', fromRole: 'A', toRole: 'B', distance: '~255 km', via: 'QL1A → CT01 → Củ Chi → QL22', color: '#1E6B3B', dashed: false, waypoints: PATH_A1_B1 },
  { id: 'A2-B2', from: 'A2', to: 'B2', fromRole: 'A', toRole: 'B', distance: '~42 km', via: 'QL1A · Cao tốc Trung Lương', color: '#1E6B3B', dashed: false, waypoints: [[10.6375, 106.4892], [10.5359, 106.4136], [10.4450, 106.3820], [10.3600, 106.3600]] },
  { id: 'B1-C1', from: 'B1', to: 'C1', fromRole: 'B', toRole: 'C', distance: '~82 km', via: 'ĐT744 · Dầu Tiếng → Thủ Dầu Một', color: '#1E6B3B', dashed: false, waypoints: [[11.3100, 106.0983], [11.2450, 106.2350], [11.2750, 106.3620], [11.1580, 106.4850], [11.0550, 106.5920], [10.9804, 106.6519]] },
  { id: 'B2-C2', from: 'B2', to: 'C2', fromRole: 'B', toRole: 'C', distance: '~98 km', via: 'CT01 → Võ Văn Kiệt → Xa lộ Hà Nội', color: '#1E6B3B', dashed: false, waypoints: [[10.3600, 106.3600], [10.5359, 106.4136], [10.6375, 106.4892], [10.7180, 106.6150], [10.8020, 106.7520], [10.8850, 106.8050], [10.9465, 106.8235]] },
  { id: 'C1-D1', from: 'C1', to: 'D1', fromRole: 'C', toRole: 'D', distance: '~28 km', via: 'QL13 · Thuận An → Bình Thạnh → Q.1', color: '#2F6DA8', dashed: false, waypoints: [[10.9804, 106.6519], [10.9150, 106.6950], [10.8550, 106.7180], [10.8120, 106.7110], [10.7769, 106.7009]] },
  { id: 'C2-D2', from: 'C2', to: 'D2', fromRole: 'C', toRole: 'D', distance: '~18 km', via: 'QL1A · Cầu Đồng Nai → Thủ Đức', color: '#2F6DA8', dashed: false, waypoints: [[10.9465, 106.8235], [10.9100, 106.8150], [10.8780, 106.7920], [10.8494, 106.7537]] },
  { id: 'B1-A1', from: 'B1', to: 'A1', fromRole: 'B', toRole: 'A', distance: '~255 km', via: 'QL22 → Củ Chi → CT01 → QL1A', color: '#C89435', dashed: true, waypoints: [...PATH_A1_B1].reverse() },
  { id: 'A2-D1', from: 'A2', to: 'D1', fromRole: 'A', toRole: 'D', distance: '~34 km', via: 'QL1A · Bình Chánh → Võ Văn Kiệt', color: '#5D9B45', dashed: true, waypoints: PATH_A2_D1 },
  { id: 'D1-A2', from: 'D1', to: 'A2', fromRole: 'D', toRole: 'A', distance: '~34 km', via: 'Võ Văn Kiệt → QL1A (hoàn trả hữu cơ)', color: '#5D9B45', dashed: true, waypoints: [...PATH_A2_D1].reverse() },
  { id: 'B2-D1', from: 'B2', to: 'D1', fromRole: 'B', toRole: 'D', distance: '~70 km', via: 'CT01 · Trung Lương → Võ Văn Kiệt → Q.1', color: '#C89435', dashed: true, waypoints: [[10.3600, 106.3600], [10.5359, 106.4136], [10.6375, 106.4892], [10.7350, 106.6280], [10.7769, 106.7009]] },
  { id: 'C1-A2', from: 'C1', to: 'A2', fromRole: 'C', toRole: 'A', distance: '~58 km', via: 'QL13 → An Sương → QL1A (trả phụ phẩm)', color: '#6B56A8', dashed: true, waypoints: [[10.9804, 106.6519], [10.9150, 106.6950], [10.8231, 106.6297], [10.7350, 106.5650], [10.6375, 106.4892]] },
];

// Tính vị trí xe & tách đoạn đường đã đi / chưa đi dọc theo lộ trình đường bộ thực tế
const splitPathAt = (pts, prog) => {
  if (!pts || pts.length < 2) return { pos: pts?.[0] || [10.77, 106.7], traveled: pts || [], remaining: [] };
  const segs = [];
  let total = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const d = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
    segs.push(d);
    total += d;
  }
  const target = Math.max(0, Math.min(1, prog)) * total;
  let acc = 0;
  for (let i = 0; i < segs.length; i++) {
    if (acc + segs[i] >= target || i === segs.length - 1) {
      const localT = segs[i] > 0 ? (target - acc) / segs[i] : 0;
      const cur = [
        pts[i][0] + (pts[i + 1][0] - pts[i][0]) * localT,
        pts[i][1] + (pts[i + 1][1] - pts[i][1]) * localT,
      ];
      return {
        pos: cur,
        traveled: [...pts.slice(0, i + 1), cur],
        remaining: [cur, ...pts.slice(i + 1)],
      };
    }
    acc += segs[i];
  }
  return { pos: pts[pts.length - 1], traveled: pts, remaining: [pts[pts.length - 1]] };
};

const INITIAL_TRUCKS = [
  { id: 'XE-01', plate: '65C-102.34', driver: 'Minh', etaTime: '15:10', routeId: 'A1-B1', order: '#SV10234', cargoKey: 'wet25', speed: 0.010, start: 0.34 },
  { id: 'XE-02', plate: '62C-088.19', driver: 'Hùng', etaTime: '13:45', routeId: 'A2-B2', order: '#SV10239', cargoKey: 'fresh18', speed: 0.018, start: 0.62 },
  { id: 'XE-03', plate: '70C-154.22', driver: 'Tuấn', etaTime: '14:30', routeId: 'B1-C1', order: '#SV10241', cargoKey: 'dry30', speed: 0.015, start: 0.42 },
  { id: 'XE-04', plate: '63C-209.45', driver: 'Phát', etaTime: '16:00', routeId: 'B2-C2', order: '#SV10245', cargoKey: 'dry22', speed: 0.013, start: 0.68 },
  { id: 'XE-05', plate: '61C-311.08', driver: 'Khoa', etaTime: '11:50', routeId: 'C1-D1', order: '#SV10248', cargoKey: 'cups12', speed: 0.022, start: 0.50 },
  { id: 'XE-06', plate: '60C-412.67', driver: 'Nam', etaTime: '12:15', routeId: 'C2-D2', order: '#SV10250', cargoKey: 'trays9', speed: 0.024, start: 0.28 },
  { id: 'XE-07', plate: '70C-199.11', driver: 'Sơn', etaTime: '17:20', routeId: 'B1-A1', order: '#SV10252', cargoKey: 'retBA', speed: 0.010, start: 0.55 },
  { id: 'XE-08', plate: '62C-501.77', driver: 'Long', etaTime: '13:20', routeId: 'A2-D1', order: '#SV10255', cargoKey: 'dirAD', speed: 0.020, start: 0.45 },
  { id: 'XE-09', plate: '51C-712.40', driver: 'Hải', etaTime: '15:40', routeId: 'D1-A2', order: '#SV10258', cargoKey: 'retDA', speed: 0.019, start: 0.30 },
  { id: 'XE-10', plate: '63C-441.09', driver: 'Đạt', etaTime: '14:15', routeId: 'B2-D1', order: '#SV10261', cargoKey: 'dirBD', speed: 0.016, start: 0.52 },
  { id: 'XE-11', plate: '61C-809.21', driver: 'Vũ', etaTime: '16:30', routeId: 'C1-A2', order: '#SV10264', cargoKey: 'retCA', speed: 0.015, start: 0.38 },
];

const TILE_SIZE = 256;
const toWorldPx = (lat, lng, zoom) => {
  const s = Math.sin((lat * Math.PI) / 180);
  const scale = TILE_SIZE * Math.pow(2, zoom);
  return { x: ((lng + 180) / 360) * scale, y: (0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * scale };
};
const getTileUrl = (tx, ty, z, sat, hl = 'vi') => `https://mt1.google.com/vt/lyrs=${sat ? 'y' : 'm'}&hl=${hl}&x=${tx}&y=${ty}&z=${z}`;
const getGMapDir = (r) => {
  const w = r.waypoints;
  const o = `${w[0][0]},${w[0][1]}`;
  const d = `${w[w.length - 1][0]},${w[w.length - 1][1]}`;
  const mid = w.slice(1, -1).filter((_, i) => i % 2 === 0).map((p) => `${p[0]},${p[1]}`).join('|');
  return `https://www.google.com/maps/dir/?api=1&origin=${o}&destination=${d}${mid ? `&waypoints=${encodeURIComponent(mid)}` : ''}&travelmode=driving`;
};

const MONTHLY_VOL = [{ m: 6, tons: 300 }, { m: 7, tons: 380 }, { m: 8, tons: 470 }, { m: 9, tons: 560 }, { m: 10, tons: 690 }, { m: 11, tons: 800 }];

// ---------- COMPONENT CƠ BẢN ----------
const SegmentLine = ({ x1, y1, x2, y2, color, thickness = 3, dashed = false, opacity = 1 }) => {
  const dx = x2 - x1; const dy = y2 - y1;
  const len = Math.sqrt(dx * dx + dy * dy);
  if (len < 0.5) return null;
  const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
  return (
    <View
      pointerEvents="none"
      style={{
        position: 'absolute', left: (x1 + x2) / 2 - len / 2, top: (y1 + y2) / 2 - thickness / 2,
        width: len, height: dashed ? 0 : thickness, borderTopWidth: dashed ? thickness : 0,
        borderStyle: dashed ? 'dashed' : 'solid', borderColor: color,
        backgroundColor: dashed ? 'transparent' : color, borderRadius: thickness, opacity,
        transform: [{ rotate: `${angle}deg` }],
      }}
    />
  );
};

// Mũi tên có đầu nhọn đúng hướng (vẽ sơ đồ quy trình A–B–C–D)
const ArrowLine = ({ x1, y1, x2, y2, color = C.ink, thickness = 2.6, dashed = false }) => {
  const dx = x2 - x1; const dy = y2 - y1;
  const len = Math.sqrt(dx * dx + dy * dy);
  if (len < 2) return null;
  const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
  const head = 8;
  return (
    <React.Fragment>
      <SegmentLine x1={x1} y1={y1} x2={x2} y2={y2} color={color} thickness={thickness} dashed={dashed} />
      <View
        pointerEvents="none"
        style={{
          position: 'absolute',
          left: x2 - head / 2,
          top: y2 - head / 2,
          width: head,
          height: head,
          borderTopWidth: thickness,
          borderRightWidth: thickness,
          borderColor: color,
          transform: [{ rotate: `${angle + 45}deg` }],
        }}
      />
    </React.Fragment>
  );
};

const T = ({ style, bold, h, children, ...p }) => (
  <Text style={[{ color: C.ink, fontSize: 14, fontFamily: h ? F.heading : F.body, fontWeight: h || bold ? '700' : '400', includeFontPadding: false }, style]} {...p}>{children}</Text>
);

const LiveDot = ({ color = '#4ADE80', size = 8 }) => {
  const pulse = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const anim = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1, duration: 950, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 0, duration: 950, useNativeDriver: true }),
      ])
    );
    anim.start();
    return () => anim.stop();
  }, [pulse]);
  return (
    <View style={{ width: size + 6, height: size + 6, alignItems: 'center', justifyContent: 'center' }}>
      <Animated.View style={{ position: 'absolute', width: size + 6, height: size + 6, borderRadius: (size + 6) / 2, backgroundColor: color, opacity: pulse.interpolate({ inputRange: [0, 1], outputRange: [0.45, 0.08] }), transform: [{ scale: pulse.interpolate({ inputRange: [0, 1], outputRange: [0.85, 1.55] }) }] }} />
      <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: color }} />
    </View>
  );
};

const Card = ({ children, style, onPress }) =>
  onPress ? <Pressable onPress={onPress} style={({ pressed }) => [st.card, pressed && { opacity: 0.94, transform: [{ scale: 0.985 }] }, style]}>{children}</Pressable>
    : <View style={[st.card, style]}>{children}</View>;

const Btn = ({ title, onPress, alt, style }) => (
  <Pressable onPress={onPress} style={({ pressed }) => [st.btn, alt ? { backgroundColor: C.bagasse, borderWidth: 1, borderColor: C.line } : st.btnPrimary, pressed && { opacity: 0.88, transform: [{ scale: 0.975 }] }, style]}>
    <T bold style={{ color: alt ? C.ink : '#FAF9F4', fontSize: 13.5 }}>{title}</T>
  </Pressable>
);

const Tag = ({ label, tone = 'neutral', live }) => {
  const m = { neutral: [C.bagasse, C.ink], green: ['#DDF0D6', C.forest], gold: ['#F6E6BE', '#7A510A'], blue: ['#DFECF9', C.blue] };
  const [bg, fg] = m[tone] || m.neutral;
  return (
    <View style={{ backgroundColor: bg, borderRadius: 99, paddingHorizontal: 9, paddingVertical: 3.5, alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: 4 }}>
      {live ? <LiveDot color={fg} size={6} /> : null}
      <T bold style={{ fontSize: 10.5, color: fg }}>{label}</T>
    </View>
  );
};

const DemoFootnote = ({ text }) => (
  <View style={{ paddingVertical: 10, paddingHorizontal: 8, alignItems: 'center' }}><T style={{ fontSize: 11, color: C.mute, textAlign: 'center' }}>{text}</T></View>
);

const Header = ({ title, sub, onBack, right }) => (
  <View style={st.header}>
    {onBack ? <Pressable onPress={onBack} style={st.iconBtn}><T bold style={{ fontSize: 22, lineHeight: 24 }}>‹</T></Pressable> : <View style={{ width: 38 }} />}
    <View style={{ flex: 1, alignItems: 'center', paddingHorizontal: 6 }}>
      <T h numberOfLines={1} style={{ fontSize: 16.5 }}>{title}</T>
      {sub ? <T numberOfLines={1} style={{ fontSize: 11.5, color: C.mute }}>{sub}</T> : null}
    </View>
    {right || <View style={{ width: 38 }} />}
  </View>
);

const MaterialThumb = ({ swatch, icon, photo, w = 78, h = 78, label }) => (
  <View style={{ width: w, height: h, borderRadius: 13, backgroundColor: swatch, borderWidth: 1, borderColor: 'rgba(30,107,59,0.16)', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', position: 'relative' }}>
    {photo ? (
      <>
        <Image source={{ uri: photo }} style={{ position: 'absolute', left: 0, top: 0, width: '100%', height: '100%' }} resizeMode="cover" />
        <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '42%', backgroundColor: 'rgba(20,38,24,0.28)' }} />
      </>
    ) : (
      <>
        <View style={{ position: 'absolute', right: -16, top: -18, width: 58, height: 58, borderRadius: 29, backgroundColor: 'rgba(255,255,255,0.34)' }} />
        <View style={{ width: h >= 120 ? 58 : 42, height: h >= 120 ? 58 : 42, borderRadius: 99, backgroundColor: 'rgba(252,251,246,0.9)', alignItems: 'center', justifyContent: 'center' }}>
          <SketchIcon name={icon} size={h >= 120 ? 30 : 21} color={C.forest} stroke={1.9} />
        </View>
      </>
    )}
    {label ? (
      <View style={{ position: 'absolute', bottom: 7, left: 8, backgroundColor: 'rgba(252,251,246,0.94)', borderRadius: 99, paddingHorizontal: 8, paddingVertical: 2.5 }}>
        <T bold style={{ fontSize: 10.5, color: C.forest }}>{label}</T>
      </View>
    ) : null}
  </View>
);

// ---------- APP CHÍNH ----------
export default function App() {
  const { width: winW } = useWindowDimensions();
  const isDesktop = Platform.OS === 'web' && winW >= 820;
  useEffect(() => {
    if (Platform.OS === 'web' && typeof document !== 'undefined' && !document.getElementById('sv-gf')) {
      const link = document.createElement('link');
      link.id = 'sv-gf'; link.rel = 'stylesheet';
      link.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&family=Poppins:wght@600;700&display=swap';
      document.head.appendChild(link);
    }
  }, []);

  // Đa ngôn ngữ (mặc định Tiếng Việt)
  const [lang, setLang] = useState('vi');
  const [langOpen, setLangOpen] = useState(false);
  const tr = I18N[lang] || I18N.vi;
  const curLang = LANGS.find((l) => l.code === lang) || LANGS[0];

  // Đăng nhập / Đăng ký (Demo local — Bước 2 sẽ nối Supabase Auth)
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'register'
  const [accounts, setAccounts] = useState([
    { id: 'demo@strawvolution.vn', pass: '123456', name: 'Nguyễn Văn An', role: 'B' },
  ]);
  const [user, setUser] = useState(null);
  const [loginId, setLoginId] = useState('demo@strawvolution.vn');
  const [loginPass, setLoginPass] = useState('123456');
  const [regName, setRegName] = useState('');
  const [regId, setRegId] = useState('');
  const [regPass, setRegPass] = useState('');
  const [regRole, setRegRole] = useState('B');
  const [authErr, setAuthErr] = useState('');

  const [role, setRole] = useState('B');
  const [view, setView] = useState('auth'); // Bắt đầu ở màn Đăng nhập / Đăng ký
  const [tab, setTab] = useState('home');
  const [items, setItems] = useState(INITIAL_ITEMS);
  const [sel, setSel] = useState(0);
  const [qty, setQty] = useState(100);
  const [cat, setCat] = useState('all');
  const [query, setQuery] = useState('');
  const [sellOpen, setSellOpen] = useState(false);
  const [ecoItems, setEcoItems] = useState(INITIAL_ECO_ITEMS);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [marketTab, setMarketTab] = useState('raw');
  const [postType, setPostType] = useState('raw');
  const [ecoName, setEcoName] = useState('');
  const [ecoPrice, setEcoPrice] = useState('45000');
  const [ecoUnit, setEcoUnit] = useState('hộp');
  const [pickupOpen, setPickupOpen] = useState(false);
  const [pickupDate, setPickupDate] = useState('Ngày mai · 08:30');
  const [pickupAddr, setPickupAddr] = useState('Bến Lức, Long An');
  const [favs, setFavs] = useState({ 1: true, e1: true });
  const [notifOpen, setNotifOpen] = useState(false);
  const [unreadNotif, setUnreadNotif] = useState(3);
  const [loopAuto, setLoopAuto] = useState(false);
  const screenAnim = useRef(new Animated.Value(1)).current;
  const heroFloat = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(heroFloat, { toValue: 1, duration: 2800, useNativeDriver: true }),
        Animated.timing(heroFloat, { toValue: 0, duration: 2800, useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [heroFloat]);
  const [newCat, setNewCat] = useState('dry');
  const [newTons, setNewTons] = useState('25');
  const [newLoc, setNewLoc] = useState('Long An');
  const [loopNode, setLoopNode] = useState('B');
  const [branchBA, setBranchBA] = useState(true);
  const [branchAD, setBranchAD] = useState(true);
  const [branchBD, setBranchBD] = useState(true);
  const [branchCA, setBranchCA] = useState(true);
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [orderFilter, setOrderFilter] = useState('all');
  const [threads, setThreads] = useState(INITIAL_THREADS);
  const [threadId, setThreadId] = useState('ttc');
  const [draft, setDraft] = useState('');
  const [mapMode, setMapMode] = useState('my'); // 'my' (lộ trình riêng tư) | 'find' (tìm đối tác kết nối)
  const [partnerFilter, setPartnerFilter] = useState('ALL');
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
    setMapRoute('ALL'); setSelectedMapItem(null); setPartnerFilter('ALL');
    setMapZoom(role === 'C' || role === 'D' ? 9 : 8);
  }, [role]);

  useEffect(() => {
    if (view !== 'map' || !moving) return undefined;
    const t = setInterval(() => setTick((n) => n + 1), 160);
    return () => clearInterval(t);
  }, [view, moving]);

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast((c) => (c === msg ? '' : c)), 2200); };
  const go = (v, t) => {
    setView(v);
    if (t) setTab(t);
    screenAnim.setValue(0);
    Animated.timing(screenAnim, { toValue: 1, duration: 220, useNativeDriver: true }).start();
  };
  const toggleFav = (id) => {
    setFavs((p) => {
      const next = !p[id];
      showToast(next ? tr.savedFav : tr.removedFav);
      return { ...p, [id]: next };
    });
  };
  useEffect(() => {
    if (!loopAuto || view !== 'loop') return;
    const seq = ['A', 'B', 'C', 'D'];
    const id = setInterval(() => {
      setLoopNode((cur) => seq[(seq.indexOf(cur) + 1) % seq.length]);
    }, 1350);
    return () => clearInterval(id);
  }, [loopAuto, view]);
  const openItem = (id) => { setSel(id); go('detail', 'home'); };
  const selectedItem = items.find((x) => x.id === sel) || items[0];
  const activeOrder = orders.find((o) => o.step < 4) || orders[0];
  const caps = ROLE_CAPS[role] || ROLE_CAPS.B;

  const addToCart = (eco) => {
    setCart((prev) => {
      const idx = prev.findIndex((x) => x.id === eco.id);
      if (idx >= 0) return prev.map((x, i) => (i === idx ? { ...x, qty: x.qty + 1 } : x));
      return [...prev, { ...eco, qty: 1 }];
    });
    showToast(tr.cartAdded);
  };

  const checkoutCart = () => {
    if (!cart.length) return;
    const first = cart[0];
    const totalCount = cart.reduce((s, x) => s + x.qty, 0);
    const o = {
      id: `#SV${10235 + orders.length}`, cat: 'dry', customProduct: `${first.customName || tr.ecoNames[first.id]} (×${totalCount})`,
      qtyKg: totalCount, customQty: `${totalCount}`, partner: first.seller,
      route: `${first.location} → (${role})`, statusKey: 'processing', step: 1, etaKey: 'etaWait', side: 'buy',
    };
    setOrders((p) => [o, ...p]);
    setCart([]); setCartOpen(false); go('orders', 'orders');
    showToast(`${tr.orderCreated} ${o.id}`);
  };

  const publishEco = () => {
    const nm = ecoName.trim() || (role === 'A' ? tr.ecoNames.e4 : tr.ecoNames.e1);
    const pr = Math.max(1000, parseInt(ecoPrice, 10) || 45000);
    setEcoItems((p) => [{
      id: `ec-${Date.now()}`, ownerRole: role, customName: nm, customSub: tr.demoPostSub,
      price: pr, unit: ecoUnit.trim() || 'hộp', seller: `${user?.name || tr.yourListing} (${role})`,
      location: newLoc, rating: 5.0, swatch: '#DDE7CE', icon: role === 'A' ? 'leaf' : 'bag',
    }, ...p]);
    setEcoName(''); setSellOpen(false); showToast(tr.ecoPostOk);
  };

  const submitPickup = () => {
    const o = {
      id: `#SV${10235 + orders.length}`, cat: 'wet', qtyTons: 15,
      partner: tr.roles[role], route: `${pickupAddr} (${pickupDate})`,
      statusKey: 'processing', step: 1, etaKey: 'etaWait', side: 'sell',
    };
    setOrders((p) => [o, ...p]); setPickupOpen(false);
    showToast(tr.pickupOk);
  };

  const handleLogin = () => {
    setAuthErr('');
    const id = loginId.trim().toLowerCase();
    if (!id || !loginPass.trim()) { setAuthErr(tr.errEmptyAuth); return; }
    const found = accounts.find((a) => a.id.toLowerCase() === id && a.pass === loginPass);
    if (!found) { setAuthErr(tr.errBadAuth); return; }
    setUser(found); setRole(found.role); go('home', 'home');
    showToast(`${tr.welcome} ${found.name}!`);
  };

  const handleRegister = () => {
    setAuthErr('');
    if (!regName.trim() || !regId.trim() || regPass.length < 4) {
      setAuthErr(tr.errReg);
      return;
    }
    const newAcc = { id: regId.trim(), pass: regPass, name: regName.trim(), role: regRole };
    setAccounts((p) => [newAcc, ...p]);
    setUser(newAcc); setRole(regRole); go('home', 'home');
    showToast(`${tr.regOk} ${regRole}`);
  };

  const handleQuickDemo = () => {
    const guest = { id: 'guest', name: tr.guestName, role };
    setUser(guest); go('role');
  };

  const handleLogout = () => {
    setUser(null); setAuthErr(''); go('auth');
    showToast(tr.loggedOut);
  };

  const placeOrder = () => {
    const o = { id: `#SV${10235 + orders.length}`, cat: selectedItem.cat, qtyKg: qty, partner: selectedItem.seller, route: `${selectedItem.location} → (${role})`, statusKey: 'processing', step: 1, etaKey: 'etaWait' };
    setOrders((p) => [o, ...p]); go('orders', 'orders'); showToast(`${tr.orderCreated} ${o.id}`);
  };

  const advanceOrder = (id) => {
    setOrders((p) => p.map((o) => {
      if (o.id !== id || o.step >= 4) return o;
      const ns = o.step + 1;
      const m = { 2: ['processing', 'etaConfirmed'], 3: ['shipping', 'etaShipping'], 4: ['done', 'etaDone'] };
      return { ...o, step: ns, statusKey: m[ns][0], etaKey: m[ns][1] };
    }));
  };

  const publishListing = () => {
    const tons = Math.max(1, parseInt(newTons, 10) || 10);
    const ck = newCat;
    const rg = ck === 'wet' ? [3800, 9000] : ck === 'fermented' ? [7800, 32000] : [5800, 18000];
    setItems((p) => [{
      id: p.length, cat: ck, customPost: true, stockTons: tons, lo: rg[0], hi: rg[1],
      seller: `${user?.name || tr.yourListing} (${newLoc})`, location: newLoc, rating: 5.0,
      swatch: ck === 'wet' ? '#DCE3C7' : ck === 'fermented' ? '#DFD2B8' : '#E7DCC0',
      icon: ck === 'wet' ? 'leaf' : ck === 'fermented' ? 'shield' : 'box', certCode: 'DEMO-NEW-2026',
      quality: [{ k: 'moisture', value: ck === 'wet' ? 49.5 : ck === 'fermented' ? 18.0 : 10.2, standard: 'Demo', pct: 40 }, { k: 'ash', value: 2.3, standard: '≤ 4%', pct: 23 }, { k: 'cellulose', value: 41.0, standard: '≥ 36%', pct: 80 }, { k: 'lignin', value: 20.5, standard: '16–24%', pct: 58 }],
    }, ...p]);
    setSellOpen(false); showToast(tr.postOk);
  };

  const sendMsg = () => {
    if (!draft.trim()) return;
    const text = draft.trim(); setDraft('');
    setThreads((p) => p.map((t) => (t.id === threadId ? { ...t, messages: [...t.messages, { id: `m-${Date.now()}`, from: 'me', type: 'text', text, timeKey: 'justNow' }] } : t)));
    setTimeout(() => {
      setThreads((p) => p.map((t) => (t.id === threadId ? { ...t, messages: [...t.messages, { id: `r-${Date.now()}`, from: 'them', type: 'text', msgKey: 'autoReply', timeKey: 'justNow' }] } : t)));
    }, 800);
  };

  const sendCert = () => {
    const it = selectedItem;
    setThreads((p) => p.map((t) => (t.id === threadId ? {
      ...t, messages: [...t.messages, { id: `f-${Date.now()}`, from: 'me', type: 'file', fileName: `COA_${it.cat}_${it.certCode}.pdf`, summary: it.quality.map((x) => `${tr.qual[x.k] || x.k} ${x.value}%`).join(' · '), timeKey: 'justNow' }],
    } : t)));
    showToast(tr.coaSent);
  };

  const LangPill = () => (
    <Pressable onPress={() => setLangOpen(true)} style={[st.langPill, { flexDirection: 'row', alignItems: 'center', gap: 6 }]}>
      <FlagIcon code={curLang.code} size={18} />
      <T bold style={{ fontSize: 12.5 }}>{curLang.short} ▾</T>
    </Pressable>
  );

  const NotifBell = () => (
    <Pressable onPress={() => { setNotifOpen(true); setUnreadNotif(0); }} style={[st.iconBtn, { width: 36, height: 36, position: 'relative' }]}>
      <SketchIcon name="bell" size={18} color={C.ink} stroke={1.8} />
      {unreadNotif > 0 ? (
        <View style={{ position: 'absolute', top: -3, right: -3, minWidth: 16, height: 16, borderRadius: 8, backgroundColor: '#D94336', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3, borderWidth: 1.5, borderColor: C.bg }}>
          <T bold style={{ fontSize: 9.5, color: '#fff' }}>{unreadNotif}</T>
        </View>
      ) : null}
    </Pressable>
  );

  // ---------- MÀN ĐĂNG NHẬP / ĐĂNG KÝ ----------
  const renderAuth = () => (
    <View style={isDesktop ? { maxWidth: 860, width: '100%', alignSelf: 'center', paddingTop: 28 } : null}>
      <View style={{ flexDirection: 'row', justifyContent: 'flex-end', marginBottom: isDesktop ? 16 : 4 }}>
        <LangPill />
      </View>
      <View style={isDesktop ? { flexDirection: 'row', gap: 28, alignItems: 'stretch' } : null}>
        <View style={isDesktop ? { flex: 1, backgroundColor: '#1A5B32', borderRadius: 20, padding: 28, justifyContent: 'center', alignItems: 'center', overflow: 'hidden' } : { alignItems: 'center', paddingTop: 6, paddingBottom: 18 }}>
          {isDesktop ? <Image source={{ uri: PHOTOS.hero }} style={{ position: 'absolute', left: 0, top: 0, right: 0, bottom: 0, width: '100%', height: '100%' }} resizeMode="cover" /> : null}
          {isDesktop ? <View style={{ position: 'absolute', left: 0, top: 0, right: 0, bottom: 0, backgroundColor: 'rgba(18, 66, 36, 0.76)' }} /> : null}
          <LogoMark size={isDesktop ? 96 : 80} />
          <T h style={{ fontSize: isDesktop ? 28 : 24, color: isDesktop ? '#FCFBF6' : C.forest, marginTop: 14, letterSpacing: -0.3 }}>Strawvolution</T>
          <T style={{ fontSize: isDesktop ? 14 : 12.5, color: isDesktop ? '#BFE6B2' : C.mute, marginTop: 3 }}>From Waste to Worth</T>
          {isDesktop ? (
            <View style={{ width: '100%', marginTop: 22, gap: 8 }}>
              {ROLES.map((r) => (
                <View key={r.id} style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: C.surface, borderRadius: 10, padding: 10, borderWidth: 1, borderColor: C.line }}>
                  <View style={[st.sketchWell, { width: 34, height: 34, borderRadius: 8 }]}><SketchIcon name={r.icon} size={18} color={C.forest} /></View>
                  <View style={{ flex: 1, marginLeft: 10 }}>
                    <T bold style={{ fontSize: 12.5 }}>{r.id}. {tr.roles[r.id]}</T>
                    <T numberOfLines={1} style={{ fontSize: 11, color: C.mute }}>{tr.roleInfo[r.id].desc}</T>
                  </View>
                </View>
              ))}
            </View>
          ) : null}
        </View>
        <View style={isDesktop ? { flex: 1, justifyContent: 'center' } : null}>

      <View style={st.segWrap}>
        <Pressable onPress={() => { setAuthMode('login'); setAuthErr(''); }} style={[st.segItem, authMode === 'login' && { backgroundColor: C.forest }]}>
          <T bold style={{ fontSize: 13, color: authMode === 'login' ? '#fff' : C.ink }}>{tr.login}</T>
        </Pressable>
        <Pressable onPress={() => { setAuthMode('register'); setAuthErr(''); }} style={[st.segItem, authMode === 'register' && { backgroundColor: C.forest }]}>
          <T bold style={{ fontSize: 13, color: authMode === 'register' ? '#fff' : C.ink }}>{tr.register}</T>
        </Pressable>
      </View>

      <Card style={{ marginTop: 6 }}>
        {authMode === 'login' ? (
          <View>
            <T bold style={{ fontSize: 12, color: C.mute, marginBottom: 5 }}>{tr.phoneOrEmail}</T>
            <TextInput value={loginId} onChangeText={setLoginId} autoCapitalize="none" placeholder="demo@strawvolution.vn" placeholderTextColor={C.mute} style={st.modalInput} />
            <T bold style={{ fontSize: 12, color: C.mute, marginTop: 11, marginBottom: 5 }}>{tr.password}</T>
            <TextInput value={loginPass} onChangeText={setLoginPass} secureTextEntry placeholder="••••••" placeholderTextColor={C.mute} style={st.modalInput} />
            {authErr ? <T style={{ fontSize: 12, color: '#B4322A', marginTop: 8 }}>{authErr}</T> : null}
            <Btn title={tr.loginBtn} onPress={handleLogin} style={{ marginTop: 14 }} />
          </View>
        ) : (
          <View>
            <T bold style={{ fontSize: 12, color: C.mute, marginBottom: 5 }}>{tr.fullName}</T>
            <TextInput value={regName} onChangeText={setRegName} placeholder={tr.namePh} placeholderTextColor={C.mute} style={st.modalInput} />
            <T bold style={{ fontSize: 12, color: C.mute, marginTop: 10, marginBottom: 5 }}>{tr.phoneOrEmail}</T>
            <TextInput value={regId} onChangeText={setRegId} autoCapitalize="none" placeholder="0901 234 567" placeholderTextColor={C.mute} style={st.modalInput} />
            <T bold style={{ fontSize: 12, color: C.mute, marginTop: 10, marginBottom: 5 }}>{tr.password}</T>
            <TextInput value={regPass} onChangeText={setRegPass} secureTextEntry placeholder={tr.passPh} placeholderTextColor={C.mute} style={st.modalInput} />
            <T bold style={{ fontSize: 12, color: C.mute, marginTop: 11, marginBottom: 6 }}>{tr.pickRole}</T>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
              {ROLES.map((r) => (
                <Pressable key={r.id} onPress={() => setRegRole(r.id)} style={[st.chip, { marginRight: 0 }, regRole === r.id && st.chipActive]}>
                  <T bold style={{ fontSize: 12, color: regRole === r.id ? '#fff' : C.ink }}>{r.id} · {tr.roles[r.id]}</T>
                </Pressable>
              ))}
            </View>
            {authErr ? <T style={{ fontSize: 12, color: '#B4322A', marginTop: 8 }}>{authErr}</T> : null}
            <Btn title={tr.registerBtn} onPress={handleRegister} style={{ marginTop: 14 }} />
          </View>
        )}
      </Card>

      <Btn title={tr.quickDemo} alt onPress={handleQuickDemo} style={{ marginTop: 4 }} />
        </View>
      </View>
    </View>
  );

  // ---------- 10 MÀN HÌNH CHÍNH ----------
  const renderRole = () => (
    <View style={isDesktop ? { maxWidth: 780, width: '100%', alignSelf: 'center', paddingTop: 18 } : null}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
        {user ? <Pressable onPress={handleLogout} style={st.roleSwitch}><T bold style={{ fontSize: 12, color: '#8C2F27' }}>{tr.logout}</T></Pressable> : <View />}
        <LangPill />
      </View>
      <View style={{ alignItems: 'center', paddingTop: 4, paddingBottom: 16 }}>
        <LogoMark size={74} />
        <T h style={{ fontSize: 23, color: C.forest, marginTop: 10 }}>Strawvolution</T>
        <T style={{ fontSize: 12.5, color: C.mute, marginTop: 2 }}>From Waste to Worth</T>
      </View>
      <T bold style={{ fontSize: 13, color: C.mute, marginBottom: 8, paddingHorizontal: 2 }}>{tr.roleQuestion}</T>
      <View style={st.listGroup}>
        {ROLES.map((r, idx) => {
          const active = role === r.id;
          return (
            <Pressable key={r.id} onPress={() => setRole(r.id)} style={[st.roleRow, idx > 0 && { borderTopWidth: 1, borderTopColor: C.line }, active && { backgroundColor: '#EDF3E4' }]}>
              <View style={[st.sketchWell, active && { borderColor: C.forest, backgroundColor: C.surface }]}>
                <SketchIcon name={r.icon} size={23} color={active ? C.forest : C.ink} />
              </View>
              <View style={{ flex: 1, marginLeft: 12 }}>
                <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 6 }}>
                  <T h style={{ fontSize: 15 }}>{r.id}. {tr.roles[r.id]}</T>
                  <T style={{ fontSize: 11.5, color: C.mute }}>{r.english}</T>
                </View>
                <T style={{ fontSize: 12.5, color: C.mute, marginTop: 2 }}>{tr.roleInfo[r.id].desc}</T>
                <T style={{ fontSize: 11.5, color: C.forest, marginTop: 3 }}>{tr.roleInfo[r.id].conn}</T>
              </View>
              <View style={[st.radio, active && { borderColor: C.forest, backgroundColor: C.forest }]}>
                {active ? <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: '#fff' }} /> : null}
              </View>
            </Pressable>
          );
        })}
      </View>
      <Btn title={`${tr.continueRole} ${role} (${tr.roles[role]})`} onPress={() => go('home', 'home')} style={{ marginTop: 14 }} />
      <Btn title={tr.viewLoop} alt onPress={() => go('loop', 'home')} style={{ marginTop: 8 }} />
    </View>
  );

  const renderLoop = () => {
    const r = ROLES.find((x) => x.id === loopNode) || ROLES[0];
    const nodes = { A: { x: 56, y: 54 }, B: { x: 264, y: 54 }, C: { x: 264, y: 214 }, D: { x: 56, y: 214 } };
    return (
      <View>
        <Header title={tr.loopTitle} sub={tr.loopSub} onBack={() => go('home', 'home')} />
        <Card style={{ alignItems: 'center', paddingVertical: 14 }}>
          <View style={[st.loopCanvas, { height: 270 }]}>
            {/* Trên: A → B và B → A */}
            <ArrowLine x1={96} y1={44} x2={220} y2={44} color={C.ink} thickness={2.6} />
            <T bold style={{ position: 'absolute', left: 134, top: 24, fontSize: 10 }}>A → B</T>
            {branchBA ? (
              <>
                <ArrowLine x1={220} y1={64} x2={96} y2={64} color={C.gold} thickness={2.4} />
                <T bold style={{ position: 'absolute', left: 134, top: 69, fontSize: 10, color: '#8A6315' }}>B → A</T>
              </>
            ) : null}

            {/* Phải: B → C */}
            <ArrowLine x1={264} y1={94} x2={264} y2={172} color={C.ink} thickness={2.6} />
            <T bold style={{ position: 'absolute', left: 273, top: 126, fontSize: 10 }}>B→C</T>

            {/* Dưới: C → D */}
            <ArrowLine x1={220} y1={214} x2={96} y2={214} color={C.forest} thickness={2.6} />
            <T bold style={{ position: 'absolute', left: 134, top: 222, fontSize: 10, color: C.forest }}>C → D</T>

            {/* Trái: A → D và D → A */}
            {branchAD ? (
              <>
                <ArrowLine x1={44} y1={94} x2={44} y2={172} color={C.forest} thickness={2.4} />
                <ArrowLine x1={66} y1={172} x2={66} y2={94} color={C.ink} thickness={2.4} />
                <T bold style={{ position: 'absolute', left: 4, top: 126, fontSize: 9.5, color: C.forest }}>A⇄D</T>
              </>
            ) : null}

            {/* Đường chéo giữa tạo hình chữ X đúng sơ đồ: B → D và C → A */}
            {branchBD ? (
              <ArrowLine x1={224} y1={86} x2={96} y2={182} color={C.gold} thickness={2.4} />
            ) : null}
            {branchCA ? (
              <ArrowLine x1={224} y1={182} x2={96} y2={86} color={C.purple} thickness={2.4} />
            ) : null}

            {branchBD ? <T bold style={{ position: 'absolute', left: 178, top: 104, fontSize: 9.5, color: '#8A6315' }}>B→D</T> : null}
            {branchCA ? <T bold style={{ position: 'absolute', left: 178, top: 154, fontSize: 9.5, color: C.purple }}>C→A</T> : null}

            {/* 4 nút góc A (Nông dân), B (Thu mua/Xe mía), C (Nhà máy), D (Người tiêu dùng) */}
            {ROLES.map((n) => {
              const p = nodes[n.id]; const active = loopNode === n.id;
              return (
                <Pressable key={n.id} onPress={() => setLoopNode(n.id)} style={[st.loopNode, { left: p.x - 31, top: p.y - 31, width: 62, height: 62, borderRadius: 16, backgroundColor: active ? C.forest : C.surface, borderColor: active ? C.forest : C.ink, borderWidth: active ? 2.5 : 1.8 }]}>
                  <SketchIcon name={n.icon} size={22} color={active ? '#fff' : C.ink} stroke={1.8} />
                  <T h style={{ color: active ? '#fff' : C.ink, fontSize: 12, marginTop: 2 }}>{n.id}</T>
                </Pressable>
              );
            })}
          </View>
          <Pressable
            onPress={() => setLoopAuto((a) => !a)}
            style={({ pressed }) => [st.btn, loopAuto ? { backgroundColor: '#D9A94A', marginTop: 8, minHeight: 38, paddingVertical: 7, paddingHorizontal: 18 } : { backgroundColor: C.forest, marginTop: 8, minHeight: 38, paddingVertical: 7, paddingHorizontal: 18 }, pressed && { opacity: 0.88 }]}
          >
            <T bold style={{ fontSize: 12.5, color: loopAuto ? C.ink : '#fff' }}>{loopAuto ? tr.loopStop : tr.loopPlay}</T>
          </Pressable>
        </Card>

        <Card>
          <T h style={{ fontSize: 14.5, marginBottom: 8 }}>{tr.loopToggleTitle}</T>
          <View style={st.switchRow}>
            <View style={{ flex: 1, paddingRight: 8 }}><T bold style={{ fontSize: 13 }}>{tr.bBA}</T><T style={{ fontSize: 11.5, color: C.mute }}>{tr.bBADesc}</T></View>
            <Switch value={branchBA} onValueChange={setBranchBA} trackColor={{ false: C.line, true: '#DFC58B' }} thumbColor={branchBA ? C.gold : '#fff'} />
          </View>
          <View style={[st.switchRow, { borderTopWidth: 1, borderTopColor: C.line, paddingTop: 9, marginTop: 9 }]}>
            <View style={{ flex: 1, paddingRight: 8 }}><T bold style={{ fontSize: 13 }}>{tr.bAD}</T><T style={{ fontSize: 11.5, color: C.mute }}>{tr.bADDesc}</T></View>
            <Switch value={branchAD} onValueChange={setBranchAD} trackColor={{ false: C.line, true: '#B8D4B0' }} thumbColor={branchAD ? C.forest : '#fff'} />
          </View>
          <View style={[st.switchRow, { borderTopWidth: 1, borderTopColor: C.line, paddingTop: 9, marginTop: 9 }]}>
            <View style={{ flex: 1, paddingRight: 8 }}><T bold style={{ fontSize: 13 }}>{tr.bBD}</T><T style={{ fontSize: 11.5, color: C.mute }}>{tr.bBDDesc}</T></View>
            <Switch value={branchBD} onValueChange={setBranchBD} trackColor={{ false: C.line, true: '#DFC58B' }} thumbColor={branchBD ? C.gold : '#fff'} />
          </View>
          <View style={[st.switchRow, { borderTopWidth: 1, borderTopColor: C.line, paddingTop: 9, marginTop: 9 }]}>
            <View style={{ flex: 1, paddingRight: 8 }}><T bold style={{ fontSize: 13 }}>{tr.bCA}</T><T style={{ fontSize: 11.5, color: C.mute }}>{tr.bCADesc}</T></View>
            <Switch value={branchCA} onValueChange={setBranchCA} trackColor={{ false: C.line, true: '#C8BFE6' }} thumbColor={branchCA ? C.purple : '#fff'} />
          </View>
        </Card>

        <Card>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
            <T h style={{ fontSize: 15 }}>{r.id} · {tr.roles[r.id]}</T><Tag label={tr.roleInfo[r.id].count} />
          </View>
          <T style={{ fontSize: 12.5, color: C.mute }}>{tr.roleInfo[r.id].desc}</T>
          <T style={{ fontSize: 12.5, marginTop: 6 }}><T bold style={{ fontSize: 12.5 }}>{tr.outputLbl}</T>{tr.roleInfo[r.id].provides}</T>
          <T style={{ fontSize: 12.5, marginTop: 4 }}><T bold style={{ fontSize: 12.5 }}>{tr.inputLbl}</T>{tr.roleInfo[r.id].receives}</T>
        </Card>
      </View>
    );
  };

  const renderHome = () => {
    const openPostModal = (type) => {
      setPostType(type);
      setMarketTab(type === 'eco' ? 'eco' : 'raw');
      setSellOpen(true);
      go('market', role === 'D' ? 'market' : 'home');
    };
    const shortcuts = [];
    if (caps.buyBulkRaw) shortcuts.push(['cart', tr.scBulkSource, () => { setMarketTab('raw'); go('market', 'home'); }]);
    if (caps.postRaw) shortcuts.push(['plus', tr.scReportStock, () => openPostModal('raw')]);
    if (caps.postEco) shortcuts.push(['bag', caps.postEco === 'agri' ? tr.scPostAgri : tr.scPostEco, () => openPostModal('eco')]);
    if (caps.ecoRecommend) shortcuts.push(['bag', tr.scEcoRec, () => { setMarketTab('eco'); go('market', 'market'); }]);
    if (caps.liveMap) shortcuts.push(['map', tr.scPickupMap, () => go('map', 'map')]);
    shortcuts.push(['box', caps.orderMode === 'buy' ? tr.tabMyBuys : tr.scOrders, () => go('orders', 'orders')]);
    shortcuts.push(['chat', tr.scChat, () => go('chat', 'chat')]);
    shortcuts.push(['leaf', caps.esgLevel === 'personal' ? tr.tabMyEsg : tr.scEsg, () => go('esg', role === 'D' ? 'esg' : 'home')]);
    if (caps.stats) shortcuts.push(['chart', tr.scStats, () => go('stats', 'stats')]);
    shortcuts.push(['loop', tr.scLoop, () => go('loop', 'home')]);
    return (
      <View>
        {!isDesktop ? (
          <>
            <View style={st.brandRow}>
              <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                <LogoMark size={42} />
                <View style={{ marginLeft: 9, flex: 1 }}>
                  <T h numberOfLines={1} style={{ fontSize: 17, color: C.forest }}>Strawvolution</T>
                  <T numberOfLines={1} style={{ fontSize: 11, color: C.mute }}>{user?.name ? `${user.name} · ` : ''}{role} ({tr.roles[role]})</T>
                </View>
              </View>
              <NotifBell />
              <View style={{ width: 6 }} /><LangPill />
              <Pressable onPress={() => go('role')} style={[st.roleSwitch, { marginLeft: 6 }]}><T bold style={{ fontSize: 11.5 }}>{tr.switchRole} {role}</T></Pressable>
            </View>

            <Pressable onPress={() => go('market', 'home')} style={st.searchBar}>
              <SketchIcon name="search" size={18} color={C.mute} />
              <T numberOfLines={1} style={{ color: C.mute, marginLeft: 9, flex: 1, fontSize: 13.5 }}>{tr.searchPh}</T>
            </Pressable>
          </>
        ) : null}

        {/* HERO BANNER ĐỒNG MÍA XANH RỪNG SINH ĐỘNG */}
        <View style={st.heroCard}>
          <Image source={{ uri: PHOTOS.hero }} style={{ position: 'absolute', left: 0, top: 0, right: 0, bottom: 0, width: '100%', height: '100%' }} resizeMode="cover" />
          <View style={{ position: 'absolute', left: 0, top: 0, right: 0, bottom: 0, backgroundColor: 'rgba(18, 66, 36, 0.72)' }} />
          <Animated.View pointerEvents="none" style={{ position: 'absolute', right: -22, top: -24, width: 130, height: 130, borderRadius: 65, backgroundColor: 'rgba(217,169,74,0.22)', transform: [{ translateY: heroFloat.interpolate({ inputRange: [0, 1], outputRange: [0, 10] }) }, { scale: heroFloat.interpolate({ inputRange: [0, 1], outputRange: [1, 1.08] }) }] }} />
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.13)', borderRadius: 99, paddingHorizontal: 10, paddingVertical: 4, gap: 6 }}>
              <LiveDot color="#86EFAC" size={6} />
              <T bold style={{ fontSize: 11, color: '#ECF7E8' }}>From Waste to Worth</T>
            </View>
            <View style={{ backgroundColor: '#D9A94A', borderRadius: 99, paddingHorizontal: 9, paddingVertical: 3.5 }}>
              <T bold style={{ fontSize: 10.5, color: '#1E221B' }}>{role} · {tr.roles[role]}</T>
            </View>
          </View>
          <T h style={{ fontSize: isDesktop ? 22 : 18.5, color: '#FCFBF6', marginTop: 11 }}>
            {tr.welcome}, {user?.name || tr.guestName}!
          </T>
          <T style={{ fontSize: 12, color: 'rgba(242,237,224,0.88)', marginTop: 3 }}>
            {tr.roleInfo[role].desc}
          </T>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 8, backgroundColor: 'rgba(0,0,0,0.22)', alignSelf: 'flex-start', borderRadius: 8, paddingHorizontal: 9, paddingVertical: 4 }}>
            <LiveDot color="#FCD34D" size={6} />
            <T style={{ fontSize: 11, color: '#FDE68A' }}>{tr.liveFeedPill}</T>
          </View>
          <View style={{ flexDirection: 'row', gap: 8, marginTop: 13 }}>
            <View style={st.heroStat}>
              <T h style={{ fontSize: 14.5, color: '#FCFBF6' }}>{role === 'D' ? '36' : '1,260'}</T>
              <T numberOfLines={1} style={{ fontSize: 10, color: 'rgba(242,237,224,0.78)', marginTop: 1 }}>{role === 'D' ? tr.esgPItems : tr.tonUnit}</T>
            </View>
            <View style={st.heroStat}>
              <T h style={{ fontSize: 14.5, color: '#A7F3A0' }}>{role === 'D' ? '1.4 kg' : '945 ' + tr.tonUnit}</T>
              <T numberOfLines={1} style={{ fontSize: 10, color: 'rgba(242,237,224,0.78)', marginTop: 1 }}>{role === 'D' ? tr.esgPPlastic : 'CO₂e'}</T>
            </View>
            <Pressable
              onPress={() => go(caps.ecoRecommend ? 'market' : caps.liveMap ? 'map' : 'market', caps.ecoRecommend ? 'market' : caps.liveMap ? 'map' : 'home')}
              style={({ pressed }) => [st.heroCta, pressed && { opacity: 0.88 }]}
            >
              <T bold numberOfLines={1} style={{ fontSize: 12, color: '#1A4B2B' }}>
                {caps.ecoRecommend ? tr.scEcoRec : caps.liveMap ? tr.scPickupMap : tr.scBuy} →
              </T>
            </Pressable>
          </View>
        </View>

        <View style={st.grid}>
          {shortcuts.map(([ic, l, fn]) => {
            const palette = {
              cart: ['#D5ECC8', '#1E6B3B', '#7FBF6A'], bag: ['#D5ECC8', '#1E6B3B', '#7FBF6A'],
              plus: ['#F9E6B4', '#8A5A0A', '#D9A94A'], map: ['#CBE7D3', '#155730', '#4EA568'],
              box: ['#F6E1B0', '#7D5108', '#D9A94A'], chat: ['#DCF0D0', '#1E6B3B', '#7FBF6A'],
              leaf: ['#C7E8BA', '#175B30', '#7FBF6A'], chart: ['#F4E4BC', '#8A5A0A', '#D9A94A'],
              loop: ['#D9EED1', '#1E6B3B', '#7FBF6A'],
            }[ic] || ['#E3F0D9', C.forest, C.leaf];
            return (
              <Pressable key={l} onPress={fn} style={({ pressed }) => [st.shortcut, isDesktop && { width: '16.6%', marginBottom: 14 }, pressed && { transform: [{ scale: 0.94 }] }]}>
                <View style={[st.shortcutBox, { backgroundColor: palette[0], borderColor: palette[2], borderWidth: 1.4 }]}>
                  <SketchIcon name={ic} size={23} color={palette[1]} stroke={2} />
                </View>
                <T bold numberOfLines={1} style={{ fontSize: 11.5, marginTop: 6, color: C.ink }}>{l}</T>
              </Pressable>
            );
          })}
        </View>

        {activeOrder ? (
          <Card onPress={() => go(caps.liveMap ? 'map' : 'orders', caps.liveMap ? 'map' : 'orders')} style={{ paddingVertical: 13, backgroundColor: '#FBF7EA', borderColor: '#DFC78B', borderLeftWidth: 5, borderLeftColor: C.forest }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <View style={[st.sketchWell, { backgroundColor: '#DFF0D8', borderColor: '#C2DFB7' }]}><SketchIcon name="truck" size={22} color={C.forest} /></View>
              <View style={{ flex: 1, marginLeft: 10 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                  <T h style={{ fontSize: 14 }}>{tr.orderPrefix} {activeOrder.id}</T>
                  <Tag label={tr.orderFilters[activeOrder.statusKey]} tone={activeOrder.step === 4 ? 'green' : 'gold'} live={activeOrder.step < 4} />
                </View>
                <T style={{ fontSize: 12, color: C.mute, marginTop: 2 }}>{tr.cats[activeOrder.cat]} · {activeOrder.qtyTons ? `${activeOrder.qtyTons} ${tr.tonUnit}` : fmtQty(activeOrder.qtyKg, tr.tonUnit)}</T>
              </View>
            </View>
            <View style={st.progressTrack}><View style={[st.progressFill, { width: `${(activeOrder.step / 4) * 100}%` }]} /></View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <T style={{ fontSize: 11.5, color: C.mute }}>{tr[activeOrder.etaKey]}</T>
              <T bold style={{ fontSize: 11.5, color: C.forest }}>{caps.liveMap ? tr.viewMapTruck : tr.seeMore}</T>
            </View>
          </Card>
        ) : null}

        {caps.ecoRecommend ? (
          <>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 6, marginBottom: 4 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 7 }}><View style={{ width: 4, height: 18, borderRadius: 2, backgroundColor: C.leaf }} /><T h style={{ fontSize: 16 }}>{tr.ecoRecTitle}</T></View>
              <Pressable onPress={() => { setMarketTab('eco'); go('market', 'market'); }}><T bold style={{ fontSize: 12.5, color: C.forest }}>{tr.seeMore}</T></Pressable>
            </View>
            <T style={{ fontSize: 11.5, color: C.mute, marginBottom: 10 }}>{tr.ecoRecSub}</T>
            <View style={isDesktop ? { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 12 } : null}>
            <ScrollView horizontal={!isDesktop} showsHorizontalScrollIndicator={false} style={!isDesktop ? { marginBottom: 12 } : { width: '100%' }} contentContainerStyle={isDesktop ? { flexDirection: 'row', flexWrap: 'wrap', gap: 12 } : null}>
              {ecoItems.map((ec) => (
                <Card key={ec.id} style={isDesktop ? { width: '31.8%', padding: 12, marginBottom: 0 } : { width: 204, marginRight: 10, padding: 11 }}>
                  <View style={{ position: 'relative' }}>
                    <MaterialThumb swatch={ec.swatch} icon={ec.icon} photo={PHOTOS[ec.id] || PHOTOS.e1} w="100%" h={118} label={`★ ${ec.rating}`} />
                    <Pressable onPress={() => toggleFav(ec.id)} style={st.favBtn}>
                      <T bold style={{ fontSize: 14, color: favs[ec.id] ? '#D94336' : C.ink }}>{favs[ec.id] ? '♥' : '♡'}</T>
                    </Pressable>
                  </View>
                  <T h numberOfLines={1} style={{ fontSize: 13.5, marginTop: 9 }}>{ec.customName || tr.ecoNames[ec.id]}</T>
                  <View style={{ backgroundColor: '#E2F3DA', alignSelf: 'flex-start', borderRadius: 7, paddingHorizontal: 7, paddingVertical: 3, marginTop: 4 }}><T bold style={{ color: C.forest, fontSize: 12.5 }}>{fmt(ec.price)} {tr.curShort}/{ec.unit}</T></View>
                  <T numberOfLines={1} style={{ fontSize: 11, color: C.mute, marginTop: 3 }}>{ec.seller}</T>
                  <Btn title={tr.addToCart} onPress={() => addToCart(ec)} style={{ marginTop: 8, minHeight: 34, paddingVertical: 5 }} />
                </Card>
              ))}
            </ScrollView></View>
          </>
        ) : (
          <>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 6, marginBottom: 4 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 7 }}><View style={{ width: 4, height: 18, borderRadius: 2, backgroundColor: C.leaf }} /><T h style={{ fontSize: 16 }}>{tr.newNearYou}</T></View>
              <Pressable onPress={() => { setMarketTab('raw'); go('market', 'home'); }}><T bold style={{ fontSize: 12.5, color: C.forest }}>{tr.seeMore}</T></Pressable>
            </View>
            <T style={{ fontSize: 11.5, color: C.mute, marginBottom: 10 }}>{tr.refPriceNote}</T>
            <View style={isDesktop ? { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 12 } : null}>
            <ScrollView horizontal={!isDesktop} showsHorizontalScrollIndicator={false} style={!isDesktop ? { marginBottom: 12 } : { width: '100%' }} contentContainerStyle={isDesktop ? { flexDirection: 'row', flexWrap: 'wrap', gap: 12 } : null}>
              {items.map((it) => (
                <Card key={it.id} onPress={() => openItem(it.id)} style={isDesktop ? { width: '31.8%', padding: 12, marginBottom: 0 } : { width: 196, marginRight: 10, padding: 11 }}>
                  <View style={{ position: 'relative' }}>
                    <MaterialThumb swatch={it.swatch} icon={it.icon} photo={PHOTOS[it.cat] || PHOTOS.dry} w="100%" h={118} label={tr.verifiedCoa} />
                    <Pressable onPress={() => toggleFav(it.id)} style={st.favBtn}>
                      <T bold style={{ fontSize: 14, color: favs[it.id] ? '#D94336' : C.ink }}>{favs[it.id] ? '♥' : '♡'}</T>
                    </Pressable>
                  </View>
                  <T h style={{ fontSize: 14.5, marginTop: 9 }}>{tr.cats[it.cat]}</T>
                  <View style={{ backgroundColor: '#E2F3DA', alignSelf: 'flex-start', borderRadius: 7, paddingHorizontal: 7, paddingVertical: 3, marginTop: 4 }}><T bold style={{ color: C.forest, fontSize: 12.5 }}>{fmt(it.lo)} – {fmt(it.hi)} {tr.curUnit}</T></View>
                  <T numberOfLines={1} style={{ fontSize: 11.5, color: C.mute, marginTop: 3 }}>{it.seller}</T>
                  <T style={{ fontSize: 11, color: C.mute, marginTop: 1 }}>{it.location} · ★ {it.rating}</T>
                </Card>
              ))}
            </ScrollView></View>
          </>
        )}

        <Card onPress={() => go('loop', 'home')} style={{ backgroundColor: '#F5E6BE', borderColor: '#D9A94A', borderWidth: 1.3, flexDirection: 'row', alignItems: 'center', overflow: 'hidden' }}>
          <View style={[st.sketchWell, { backgroundColor: C.forest, borderColor: C.forest }]}><SketchIcon name="loop" size={22} color="#FCFBF6" /></View>
          <View style={{ flex: 1, marginLeft: 11 }}>
            <T h style={{ fontSize: 14.5, color: '#1A4B2B' }}>{tr.loopTitle}</T>
            <T style={{ fontSize: 12, color: '#5A4A24', marginTop: 2 }}>{tr.loopHomeSub}</T>
          </View>
          <View style={{ width: 28, height: 28, borderRadius: 14, backgroundColor: 'rgba(30,107,59,0.14)', alignItems: 'center', justifyContent: 'center' }}>
            <T bold style={{ fontSize: 17, color: C.forest }}>›</T>
          </View>
        </Card>
      </View>
    );
  };

  const renderMarket = () => {
    const showBothTabs = (caps.buyBulkRaw || caps.postRaw) && !!caps.postEco;
    const activeMTab = caps.ecoRecommend ? 'eco' : (!showBothTabs ? (caps.postEco && !caps.buyBulkRaw && !caps.postRaw ? 'eco' : 'raw') : marketTab);
    const canPost = caps.postRaw || !!caps.postEco;
    const filtered = items.filter((it) => {
      const q = query.trim().toLowerCase();
      return (cat === 'all' || it.cat === cat) && (!q || (tr.cats[it.cat] || '').toLowerCase().includes(q) || it.seller.toLowerCase().includes(q) || it.location.toLowerCase().includes(q));
    });
    const filteredEco = ecoItems.filter((ec) => {
      const q = query.trim().toLowerCase();
      const nm = (ec.customName || tr.ecoNames[ec.id] || '').toLowerCase();
      return !q || nm.includes(q) || ec.seller.toLowerCase().includes(q) || ec.location.toLowerCase().includes(q);
    });
    const cartCount = cart.reduce((s, x) => s + x.qty, 0);
    const cartTotal = cart.reduce((s, x) => s + x.price * x.qty, 0);

    return (
      <View>
        <Header
          title={activeMTab === 'eco' ? tr.ecoShopTitle : tr.marketTitle}
          sub={activeMTab === 'eco' ? tr.ecoRecSub : tr.marketSub}
          onBack={role === 'D' ? null : () => go('home', 'home')}
          right={
            caps.ecoRecommend ? (
              <Pressable onPress={() => setCartOpen(true)} style={[st.iconBtn, { backgroundColor: C.forest, borderColor: C.forest, width: 'auto', paddingHorizontal: 10, flexDirection: 'row', gap: 5 }]}>
                <SketchIcon name="cart" size={16} color="#fff" />
                <T bold style={{ fontSize: 12, color: '#fff' }}>{cartCount}</T>
              </Pressable>
            ) : canPost ? (
              <Pressable onPress={() => { setPostType(activeMTab === 'eco' ? 'eco' : (caps.postRaw ? 'raw' : 'eco')); setSellOpen(true); }} style={[st.iconBtn, { backgroundColor: C.forest, borderColor: C.forest }]}>
                <T bold style={{ fontSize: 20, color: '#fff', lineHeight: 22 }}>+</T>
              </Pressable>
            ) : null
          }
        />

        {showBothTabs ? (
          <View style={st.segWrap}>
            <Pressable onPress={() => setMarketTab('raw')} style={[st.segItem, activeMTab === 'raw' && { backgroundColor: C.forest }]}>
              <T bold style={{ fontSize: 12, color: activeMTab === 'raw' ? '#fff' : C.ink }}>{tr.rawMarketTab}</T>
            </Pressable>
            <Pressable onPress={() => setMarketTab('eco')} style={[st.segItem, activeMTab === 'eco' && { backgroundColor: C.forest }]}>
              <T bold style={{ fontSize: 12, color: activeMTab === 'eco' ? '#fff' : C.ink }}>{tr.ecoMarketTab}</T>
            </Pressable>
          </View>
        ) : null}

        <View style={st.searchInputBox}>
          <SketchIcon name="search" size={17} color={C.mute} />
          <TextInput value={query} onChangeText={setQuery} placeholder={tr.searchPh} placeholderTextColor={C.mute} style={st.searchInput} />
        </View>

        {activeMTab === 'raw' ? (
          <>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 12 }}>
              {CATEGORIES.map((c) => (
                <Pressable key={c.id} onPress={() => setCat(c.id)} style={[st.chip, cat === c.id && st.chipActive]}>
                  <T bold style={{ fontSize: 12.5, color: cat === c.id ? '#fff' : C.ink }}>{tr.cats[c.id]}</T>
                </Pressable>
              ))}
            </ScrollView>
            {filtered.map((it) => (
              <Card key={it.id}>
                <Pressable onPress={() => openItem(it.id)} style={{ flexDirection: 'row' }}>
                  <MaterialThumb swatch={it.swatch} icon={it.icon} photo={PHOTOS[it.cat] || PHOTOS.dry} w={92} h={84} />
                  <View style={{ flex: 1, marginLeft: 12 }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}><T h style={{ fontSize: 15 }}>{tr.cats[it.cat]}</T><Tag label={`${it.stockTons} ${tr.tonUnit}`} tone="green" /></View>
                    <T style={{ fontSize: 12, color: C.mute, marginTop: 2 }}>{it.customPost ? tr.demoPostSub : tr.itemSubs[it.cat]} · {it.location}</T>
                    <T bold style={{ color: C.forest, fontSize: 14.5, marginTop: 5 }}>{fmt(it.lo)} – {fmt(it.hi)} {tr.curUnit}</T>
                  </View>
                </Pressable>
                <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 10, paddingTop: 9, borderTopWidth: 1, borderTopColor: C.line }}>
                  <T style={{ flex: 1, fontSize: 12, color: C.mute }}>{it.seller} · ★ {it.rating}</T>
                  <Btn alt title={tr.viewLot} onPress={() => openItem(it.id)} style={{ minHeight: 36, paddingVertical: 6, paddingHorizontal: 12, marginRight: 6 }} />
                  <Btn title={tr.chatNow} onPress={() => go('chat', 'chat')} style={{ minHeight: 36, paddingVertical: 6, paddingHorizontal: 12 }} />
                </View>
              </Card>
            ))}
          </>
        ) : (
          <>
            {filteredEco.map((ec) => (
              <Card key={ec.id}>
                <View style={{ flexDirection: 'row' }}>
                  <MaterialThumb swatch={ec.swatch} icon={ec.icon} photo={PHOTOS[ec.id] || PHOTOS.e1} w={92} h={84} />
                  <View style={{ flex: 1, marginLeft: 12 }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                      <T h style={{ fontSize: 14.5, flex: 1, marginRight: 6 }}>{ec.customName || tr.ecoNames[ec.id]}</T>
                      <Tag label={ec.ownerRole} tone="green" />
                    </View>
                    <T style={{ fontSize: 12, color: C.mute, marginTop: 2 }}>{ec.customSub || tr.ecoSubs[ec.id]}</T>
                    <T bold style={{ color: C.forest, fontSize: 14.5, marginTop: 5 }}>{fmt(ec.price)} {tr.curShort}/{ec.unit}</T>
                  </View>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 10, paddingTop: 9, borderTopWidth: 1, borderTopColor: C.line }}>
                  <T style={{ flex: 1, fontSize: 12, color: C.mute }}>{ec.seller} · ★ {ec.rating}</T>
                  <Btn alt title={tr.chatNow} onPress={() => go('chat', 'chat')} style={{ minHeight: 36, paddingVertical: 6, paddingHorizontal: 12, marginRight: 6 }} />
                  {caps.ecoRecommend ? <Btn title={tr.addToCart} onPress={() => addToCart(ec)} style={{ minHeight: 36, paddingVertical: 6, paddingHorizontal: 12 }} /> : null}
                </View>
              </Card>
            ))}
          </>
        )}


        {/* Modal giỏ hàng & thanh toán (D) */}
        <Modal visible={cartOpen} transparent animationType="slide" onRequestClose={() => setCartOpen(false)}>
          <View style={[st.modalBg, isDesktop && { justifyContent: 'center', alignItems: 'center' }]}>
            <View style={[st.modalCard, isDesktop && { width: '92%', maxWidth: 460, borderRadius: 16, paddingBottom: 20 }]}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 }}>
                <T h style={{ fontSize: 17 }}>{tr.cartTitle} ({cartCount})</T>
                <Pressable onPress={() => setCartOpen(false)}><T bold style={{ fontSize: 19 }}>✕</T></Pressable>
              </View>
              {cart.length === 0 ? (
                <T style={{ fontSize: 13, color: C.mute, paddingVertical: 14 }}>{tr.cartEmpty}</T>
              ) : (
                <>
                  {cart.map((c) => (
                    <View key={c.id} style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 7, borderBottomWidth: 1, borderBottomColor: C.line }}>
                      <T style={{ fontSize: 13, flex: 1 }}>{c.customName || tr.ecoNames[c.id]} ×{c.qty}</T>
                      <T bold style={{ fontSize: 13, color: C.forest }}>{fmt(c.price * c.qty)} {tr.curShort}</T>
                    </View>
                  ))}
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 10, marginBottom: 12 }}>
                    <T bold style={{ fontSize: 14 }}>{tr.estLbl}</T>
                    <T h style={{ fontSize: 15, color: C.forest }}>{fmt(cartTotal)} {tr.curShort}</T>
                  </View>
                  <Btn title={tr.checkoutBtn} onPress={checkoutCart} />
                </>
              )}
            </View>
          </View>
        </Modal>

        {/* Modal đăng bán bã mía thô (A, B) hoặc SP tái chế/nông sản (C, A) */}
        <Modal visible={sellOpen} transparent animationType="slide" onRequestClose={() => setSellOpen(false)}>
          <View style={[st.modalBg, isDesktop && { justifyContent: 'center', alignItems: 'center' }]}>
            <View style={[st.modalCard, isDesktop && { width: '92%', maxWidth: 460, borderRadius: 16, paddingBottom: 20 }]}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
                <T h style={{ fontSize: 17 }}>{postType === 'eco' ? tr.postEcoBtn : tr.scReportStock}</T>
                <Pressable onPress={() => setSellOpen(false)}><T bold style={{ fontSize: 19 }}>✕</T></Pressable>
              </View>
              {caps.postRaw && caps.postEco ? (
                <View style={st.segWrap}>
                  <Pressable onPress={() => setPostType('raw')} style={[st.segItem, postType === 'raw' && { backgroundColor: C.forest }]}>
                    <T bold style={{ fontSize: 11.5, color: postType === 'raw' ? '#fff' : C.ink }}>{tr.postTypeRaw}</T>
                  </Pressable>
                  <Pressable onPress={() => setPostType('eco')} style={[st.segItem, postType === 'eco' && { backgroundColor: C.forest }]}>
                    <T bold style={{ fontSize: 11.5, color: postType === 'eco' ? '#fff' : C.ink }}>{tr.postTypeEco}</T>
                  </Pressable>
                </View>
              ) : null}
              {postType === 'raw' ? (
                <>
                  <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 10 }}>
                    {['wet', 'dry', 'fermented'].map((ck) => (
                      <Pressable key={ck} onPress={() => setNewCat(ck)} style={[st.chip, { marginRight: 0 }, newCat === ck && st.chipActive]}>
                        <T bold style={{ fontSize: 12, color: newCat === ck ? '#fff' : C.ink }}>{tr.cats[ck]}</T>
                      </Pressable>
                    ))}
                  </View>
                  <T bold style={{ fontSize: 12, marginBottom: 4 }}>{tr.volTonsLbl}</T>
                  <TextInput value={newTons} onChangeText={setNewTons} keyboardType="numeric" style={st.modalInput} />
                  <T bold style={{ fontSize: 12, marginTop: 10, marginBottom: 4 }}>{tr.locLbl}</T>
                  <TextInput value={newLoc} onChangeText={setNewLoc} style={st.modalInput} />
                  <Btn title={tr.scSell} onPress={publishListing} style={{ marginTop: 14 }} />
                </>
              ) : (
                <>
                  <T bold style={{ fontSize: 12, marginBottom: 4 }}>{tr.ecoNameLbl}</T>
                  <TextInput value={ecoName} onChangeText={setEcoName} placeholder={role === 'A' ? tr.ecoNames.e4 : tr.ecoNames.e1} placeholderTextColor={C.mute} style={st.modalInput} />
                  <T bold style={{ fontSize: 12, marginTop: 10, marginBottom: 4 }}>{tr.ecoPriceLbl}</T>
                  <TextInput value={ecoPrice} onChangeText={setEcoPrice} keyboardType="numeric" style={st.modalInput} />
                  <T bold style={{ fontSize: 12, marginTop: 10, marginBottom: 4 }}>{tr.ecoUnitLbl}</T>
                  <TextInput value={ecoUnit} onChangeText={setEcoUnit} style={st.modalInput} />
                  <Btn title={tr.postEcoBtn} onPress={publishEco} style={{ marginTop: 14 }} />
                </>
              )}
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
        <Header title={tr.cats[it.cat]} sub={it.seller} onBack={() => go('market', 'home')} />
        <MaterialThumb swatch={it.swatch} icon={it.icon} photo={PHOTOS[it.cat] || PHOTOS.dry} w="100%" h={190} label={`${tr.cats[it.cat]} · ${it.location}`} />
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginVertical: 12 }}>
          <View style={{ flex: 1, marginRight: 8 }}>
            <T h style={{ fontSize: 21, color: C.forest }}>{fmt(it.lo)} – {fmt(it.hi)} {tr.curUnit}</T>
            <T style={{ fontSize: 12, color: C.mute, marginTop: 2 }}>{tr.refPriceNote}</T>
          </View>
          <Tag label={`${tr.leftStock} ${it.stockTons} ${tr.tonUnit}`} tone="green" />
        </View>
        <Card>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}><SketchIcon name="shield" size={18} color={C.forest} /><T h style={{ fontSize: 14.5 }}>{tr.coaTitle}</T></View>
            <Tag label={it.certCode} />
          </View>
          {it.quality.map((q) => (
            <View key={q.k} style={{ paddingVertical: 8, borderTopWidth: 1, borderTopColor: C.line }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}><T style={{ fontSize: 13 }}>{tr.qual[q.k]}</T><T style={{ fontSize: 12.5, color: C.mute }}>{tr.stdLbl} {q.standard} · <T bold>{q.value}%</T></T></View>
              <View style={st.progressTrack}><View style={[st.progressFill, { width: `${q.pct}%` }]} /></View>
            </View>
          ))}
        </Card>
        <Card style={{ marginBottom: 14 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}><T h style={{ fontSize: 14.5 }}>{tr.pickQty}</T><Tag label={fmtQty(qty, tr.tonUnit)} tone="gold" /></View>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {QUANTITIES.map((opt) => (
              <Pressable key={opt.kg} onPress={() => setQty(opt.kg)} style={[st.chip, { marginRight: 0 }, qty === opt.kg && st.chipActive]}>
                <T bold style={{ fontSize: 12.5, color: qty === opt.kg ? '#fff' : C.ink }}>{fmtQty(opt.kg, tr.tonUnit)}</T>
              </Pressable>
            ))}
          </View>
        </Card>
        {/* BỘ TÍNH TÁC ĐỘNG XANH TRỰC TIẾP THEO KHỐI LƯỢNG */}
        <Card style={{ backgroundColor: '#1A5B32', borderColor: '#1A5B32', marginBottom: 14 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 10 }}>
            <LiveDot color="#86EFAC" size={7} />
            <T h style={{ fontSize: 13.5, color: '#FCFBF6' }}>{tr.ecoCalcTitle}</T>
          </View>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <View style={st.heroStat}>
              <T h style={{ fontSize: 15, color: '#A7F3A0' }}>{(qty * 0.75).toFixed(1)} kg</T>
              <T style={{ fontSize: 10.5, color: 'rgba(242,237,224,0.82)', marginTop: 2 }}>{tr.ecoCalcCo2}</T>
            </View>
            <View style={st.heroStat}>
              <T h style={{ fontSize: 15, color: '#FDE68A' }}>{fmt(Math.round(qty * 42))} {tr.ecoUnits}</T>
              <T style={{ fontSize: 10.5, color: 'rgba(242,237,224,0.82)', marginTop: 2 }}>{tr.ecoCalcPlastic}</T>
            </View>
            <View style={st.heroStat}>
              <T h style={{ fontSize: 15, color: '#FCFBF6' }}>{Math.max(0.1, qty * 0.035).toFixed(1)} {tr.treesUnit}</T>
              <T style={{ fontSize: 10.5, color: 'rgba(242,237,224,0.82)', marginTop: 2 }}>{tr.ecoCalcTrees}</T>
            </View>
          </View>
        </Card>
      </View>
    );
  };

  const renderOrders = () => {
    const steps = tr.steps;
    const filters = ['all', 'processing', 'shipping', 'done'];
    const list = orders.filter((o) => orderFilter === 'all' || o.statusKey === orderFilter);
    return (
      <View>
        <Header title={caps.orderMode === 'buy' ? tr.tabMyBuys : tr.ordersTitle} sub={`${orders.length} ${tr.ordersCount} · ${caps.orderMode === 'buy' ? tr.buyOnlyBadge : tr.buySellBadge}`} />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 12 }}>
          {filters.map((f) => (
            <Pressable key={f} onPress={() => setOrderFilter(f)} style={[st.chip, orderFilter === f && st.chipActive]}>
              <T bold style={{ fontSize: 12, color: orderFilter === f ? '#fff' : C.ink }}>{tr.orderFilters[f]}</T>
            </Pressable>
          ))}
        </ScrollView>
        {list.map((o) => (
          <Card key={o.id}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}><T h style={{ fontSize: 15 }}>{tr.orderPrefix} {o.id}</T><Tag label={tr.orderFilters[o.statusKey]} tone={o.step === 4 ? 'green' : o.step === 3 ? 'gold' : 'blue'} /></View>
            <T style={{ fontSize: 13, marginTop: 4 }}>{o.customProduct || tr.cats[o.cat]} · <T bold>{o.customQty || (o.qtyTons ? `${o.qtyTons} ${tr.tonUnit}` : fmtQty(o.qtyKg, tr.tonUnit))}</T></T>
            <T style={{ fontSize: 12, color: C.mute, marginTop: 2 }}>{o.route} · {tr[o.etaKey]}</T>
            <View style={{ flexDirection: 'row', marginTop: 14 }}>
              {steps.map((s, k) => (
                <View key={s} style={{ flex: 1, alignItems: 'center' }}>
                  <View style={{ width: 18, height: 18, borderRadius: 9, borderWidth: 1.5, borderColor: k < o.step ? (k === o.step - 1 && o.step < 4 ? C.gold : C.forest) : C.line, backgroundColor: k < o.step ? (k === o.step - 1 && o.step < 4 ? C.gold : C.forest) : C.surface, alignItems: 'center', justifyContent: 'center', marginBottom: 4 }}>
                    {k < o.step ? <T bold style={{ fontSize: 10, color: '#fff' }}>✓</T> : null}
                  </View>
                  <T style={{ fontSize: 10.5, color: k < o.step ? C.ink : C.mute, textAlign: 'center' }}>{s}</T>
                </View>
              ))}
            </View>
            <View style={{ flexDirection: 'row', marginTop: 12, paddingTop: 10, borderTopWidth: 1, borderTopColor: C.line, gap: 8 }}>
              {o.step < 4 ? <Btn alt title={tr.advanceStep} onPress={() => advanceOrder(o.id)} style={{ flex: 1, minHeight: 38, paddingVertical: 7 }} />
                : caps.liveMap ? <Btn alt title={tr.tabMap} onPress={() => go('map', 'map')} style={{ flex: 1, minHeight: 38, paddingVertical: 7 }} /> : null}
              <Btn title={tr.chatNow} onPress={() => go('chat', 'chat')} style={{ minHeight: 38, paddingVertical: 7, paddingHorizontal: 14 }} />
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
        <Header title={tr.chatTitle} sub={`${th.name} · ${th.online ? tr.online : tr.offline}`} />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 10 }}>
          {threads.map((t) => (
            <Pressable key={t.id} onPress={() => setThreadId(t.id)} style={[st.chip, t.id === th.id && st.chipActive]}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <View style={{ width: 7, height: 7, borderRadius: 3.5, backgroundColor: t.online ? (t.id === th.id ? '#B7F09C' : C.forest) : C.line }} />
                <T bold style={{ fontSize: 12, color: t.id === th.id ? '#fff' : C.ink }}>{t.name}</T>
              </View>
            </Pressable>
          ))}
        </ScrollView>
        <Card style={{ backgroundColor: '#F7F3E7' }}>
          {th.messages.map((m) =>
            m.type === 'file' ? (
              <View key={m.id} style={st.fileCard}>
                <SketchIcon name="doc" size={22} color={C.forest} />
                <View style={{ flex: 1, marginLeft: 10 }}><T bold style={{ fontSize: 12.5, color: C.forest }}>{m.fileName}</T><T style={{ fontSize: 11.5, color: C.mute, marginTop: 2 }}>{m.summary}</T></View>
              </View>
            ) : (
              <View key={m.id} style={[st.bubble, m.from === 'me' ? st.bubbleMe : st.bubbleThem]}>
                <T style={{ fontSize: 13.5, lineHeight: 19 }}>{m.msgKey ? (m.msgKey === 'autoReply' ? tr.autoReply : tr.chatDemo[m.msgKey]) : m.text}</T>
                <T style={{ fontSize: 10, color: C.mute, alignSelf: 'flex-end', marginTop: 3 }}>{m.timeKey ? tr[m.timeKey] : m.time}</T>
              </View>
            )
          )}
        </Card>
        <Pressable onPress={sendCert} style={st.certBtn}><SketchIcon name="doc" size={16} color={C.forest} /><T bold style={{ fontSize: 12.5, color: C.forest, marginLeft: 6 }}>{tr.attachCoa}</T></Pressable>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <TextInput value={draft} onChangeText={setDraft} onSubmitEditing={sendMsg} placeholder={tr.msgPh} placeholderTextColor={C.mute} style={st.chatInput} />
          <Pressable onPress={sendMsg} style={st.sendBtn}><SketchIcon name="send" size={18} color="#fff" /></Pressable>
        </View>
      </View>
    );
  };

  const renderMap = () => {
    const MAP_H = isDesktop ? 440 : 345; const MAP_W = mapWidth;
    const myOrgId = role === 'A' ? 'A2' : role === 'B' ? 'B1' : role === 'C' ? 'C1' : 'D1';
    const facMap = {};
    FACILITIES.forEach((f) => {
      facMap[f.id] = f.id === myOrgId && user?.name && user.id !== 'guest'
        ? { ...f, name: user.name }
        : f;
    });
    const myOrg = facMap[myOrgId];

    // Chế độ 1 ('my'): BẢO MẬT — chỉ hiện các tuyến & xe thuộc đúng cơ sở/tài khoản đang đăng nhập
    const myRoutes = MAP_ROUTES.filter((r) => r.from === myOrgId || r.to === myOrgId);
    const activeRoutes = mapMode === 'my'
      ? (mapRoute === 'ALL' ? myRoutes : myRoutes.filter((r) => r.id === mapRoute))
      : [];

    const activeRouteIds = {}; activeRoutes.forEach((r) => { activeRouteIds[r.id] = true; });
    const visibleTrucks = mapMode === 'my' ? INITIAL_TRUCKS.filter((trK) => activeRouteIds[trK.routeId]) : [];

    // Cơ sở hiển thị trên map:
    // - 'my': chỉ hiện cơ sở của mình + đối tác đang có đơn giao dịch với mình
    // - 'find': hiện điểm vị trí công khai của các đối tác muốn tìm kết nối (không lộ tuyến đường riêng của bên khác)
    let visibleFacs = [];
    if (mapMode === 'my') {
      const idSet = { [myOrgId]: true };
      activeRoutes.forEach((r) => { idSet[r.from] = true; idSet[r.to] = true; });
      visibleFacs = FACILITIES.filter((f) => idSet[f.id]).map((f) => facMap[f.id]);
    } else {
      visibleFacs = FACILITIES
        .filter((f) => f.id === myOrgId || partnerFilter === 'ALL' || f.role === partnerFilter)
        .map((f) => facMap[f.id]);
    }

    const focusedTruck = mapMode === 'my'
      ? ((selectedMapItem?.type === 'truck' && visibleTrucks.find((t) => t.id === selectedMapItem.data?.id)) || visibleTrucks[0])
      : null;
    const focusedRoute = focusedTruck ? activeRoutes.find((r) => r.id === focusedTruck.routeId) || activeRoutes[0] : activeRoutes[0];
    const focusedFrom = focusedRoute ? facMap[focusedRoute.from] : null;
    const focusedTo = focusedRoute ? facMap[focusedRoute.to] : null;
    const focusedProg = focusedTruck ? (focusedTruck.start + tick * focusedTruck.speed) % 1 : 0.5;
    const selectedPartner = mapMode === 'find'
      ? ((selectedMapItem?.type === 'fac' && visibleFacs.find((f) => f.id === selectedMapItem.data?.id)) || visibleFacs.find((f) => f.id !== myOrgId) || myOrg)
      : null;

    const rawLat = visibleFacs.reduce((s, f) => s + f.lat, 0) / Math.max(1, visibleFacs.length);
    const rawLng = visibleFacs.reduce((s, f) => s + f.lng, 0) / Math.max(1, visibleFacs.length);
    const centerLat = Math.max(10.25, Math.min(11.15, rawLat));
    const centerLng = Math.max(106.18, Math.min(106.95, rawLng));
    const centerW = toWorldPx(centerLat, centerLng, mapZoom);
    const originX = centerW.x - MAP_W / 2; const originY = centerW.y - MAP_H / 2;
    const project = (lat, lng) => { const w = toWorldPx(lat, lng, mapZoom); return { x: w.x - originX, y: w.y - originY }; };

    const tiles = [];
    for (let tx = Math.floor(originX / TILE_SIZE); tx <= Math.floor((originX + MAP_W) / TILE_SIZE); tx++) {
      for (let ty = Math.floor(originY / TILE_SIZE); ty <= Math.floor((originY + MAP_H) / TILE_SIZE); ty++) {
        tiles.push({ key: `${mapZoom}-${tx}-${ty}-${satellite ? 'y' : 'm'}-${tr.mapHl}`, left: tx * TILE_SIZE - originX, top: ty * TILE_SIZE - originY, uri: getTileUrl(tx, ty, mapZoom, satellite, tr.mapHl) });
      }
    }

    const openPartnerDir = (partner) => {
      const url = `https://www.google.com/maps/dir/?api=1&origin=${myOrg.lat},${myOrg.lng}&destination=${partner.lat},${partner.lng}&travelmode=driving`;
      Linking.openURL(url);
    };

    return (
      <View>
        <Header
          title={tr.mapTitle}
          sub={mapMode === 'my' ? `${myOrg.name} · ${visibleTrucks.length} ${tr.mapMySub}` : `${visibleFacs.length - 1} ${tr.mapFindSub}`}
          onBack={() => go('home', 'home')}
          right={<Pressable onPress={() => setPickupOpen(true)} style={[st.roleSwitch, { backgroundColor: C.forest, borderColor: C.forest }]}><T bold style={{ fontSize: 11, color: '#fff' }}>+ {tr.schedulePickup}</T></Pressable>}
        />

        {/* 2 chế độ: Đơn của tôi (bảo mật riêng tư) | {tr.mapFindTab} */}
        <View style={st.segWrap}>
          <Pressable onPress={() => { setMapMode('my'); setSelectedMapItem(null); }} style={[st.segItem, mapMode === 'my' && { backgroundColor: C.forest }]}>
            <T bold style={{ fontSize: 12.5, color: mapMode === 'my' ? '#fff' : C.ink }}>{tr.mapMyTab} ({myRoutes.length})</T>
          </Pressable>
          <Pressable onPress={() => { setMapMode('find'); setSelectedMapItem(null); }} style={[st.segItem, mapMode === 'find' && { backgroundColor: C.forest }]}>
            <T bold style={{ fontSize: 12.5, color: mapMode === 'find' ? '#fff' : C.ink }}>{tr.mapFindTab}</T>
          </Pressable>
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 10, paddingHorizontal: 2 }}>
          <SketchIcon name="shield" size={14} color={C.forest} stroke={1.8} />
          <T style={{ fontSize: 11.5, color: C.mute, marginLeft: 6, flex: 1 }}>
            {mapMode === 'my'
              ? `${tr.mapPrivNote} ${myOrg.name} (${role}), ${tr.mapPrivTail}`
              : tr.mapFindNote}
          </T>
        </View>

        {/* Thanh lọc tuyến của mình (chế độ 'my') hoặc lọc vai trò đối tác (chế độ 'find') */}
        {mapMode === 'my' ? (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 10 }}>
            <Pressable onPress={() => setMapRoute('ALL')} style={[st.chip, mapRoute === 'ALL' && st.chipActive]}>
              <T bold style={{ fontSize: 12, color: mapRoute === 'ALL' ? '#fff' : C.ink }}>{tr.allMyOrders} ({myRoutes.length})</T>
            </Pressable>
            {myRoutes.map((r) => (
              <Pressable key={r.id} onPress={() => setMapRoute(r.id)} style={[st.chip, mapRoute === r.id && st.chipActive]}>
                <T bold style={{ fontSize: 12, color: mapRoute === r.id ? '#fff' : C.ink }}>{r.from} → {r.to}</T>
              </Pressable>
            ))}
          </ScrollView>
        ) : (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 10 }}>
            {[['ALL', tr.allPartners], ['A', `${tr.roles.A} (A)`], ['B', `${tr.roles.B} (B)`], ['C', `${tr.roles.C} (C)`], ['D', `${tr.roles.D} (D)`]].map(([k, lb]) => (
              <Pressable key={k} onPress={() => setPartnerFilter(k)} style={[st.chip, partnerFilter === k && st.chipActive]}>
                <T bold style={{ fontSize: 12, color: partnerFilter === k ? '#fff' : C.ink }}>{lb}</T>
              </Pressable>
            ))}
          </ScrollView>
        )}

        <Card style={{ padding: 6 }}>
          <View onLayout={(e) => { const w = Math.round(e.nativeEvent.layout.width); if (w > 200 && w !== mapWidth) setMapWidth(w); }} style={{ width: '100%', height: MAP_H, borderRadius: 10, overflow: 'hidden', backgroundColor: '#DCE5D5', position: 'relative' }}>
            {tiles.map((t) => <Image key={t.key} source={{ uri: t.uri }} style={{ position: 'absolute', left: t.left, top: t.top, width: TILE_SIZE, height: TILE_SIZE }} resizeMode="cover" />)}

            {/* Banner đầu map */}
            {mapMode === 'my' && focusedTruck && focusedFrom && focusedTo ? (
              <View style={st.tiktokTopBanner}>
                <SketchIcon name="truck" size={18} color={C.forest} />
                <View style={{ flex: 1, marginLeft: 8 }}>
                  <T bold numberOfLines={1} style={{ fontSize: 11.5 }}>{focusedTruck.id}: {focusedFrom.name} → {focusedTo.name}</T>
                  <T numberOfLines={1} style={{ fontSize: 10.5, color: C.forest }}>{focusedRoute.via} · {Math.round(focusedProg * 100)}%</T>
                </View>
              </View>
            ) : selectedPartner ? (
              <View style={st.tiktokTopBanner}>
                <SketchIcon name="map" size={18} color={C.forest} />
                <View style={{ flex: 1, marginLeft: 8 }}>
                  <T bold numberOfLines={1} style={{ fontSize: 11.5 }}>{selectedPartner.name} ({selectedPartner.role})</T>
                  <T numberOfLines={1} style={{ fontSize: 10.5, color: C.mute }}>{selectedPartner.area} · {tr.facStats[selectedPartner.id]}</T>
                </View>
              </View>
            ) : null}

            {/* Lộ trình riêng của tài khoản đang đăng nhập (chỉ vẽ ở chế độ 'my') */}
            {visibleTrucks.map((trK) => {
              const r = activeRoutes.find((x) => x.id === trK.routeId); if (!r) return null;
              const prog = (trK.start + tick * trK.speed) % 1;
              const { traveled, remaining } = splitPathAt(r.waypoints, prog);
              const isFocus = focusedTruck && focusedTruck.id === trK.id;
              return (
                <React.Fragment key={`path-${trK.id}`}>
                  {remaining.slice(0, -1).map((pt, i) => {
                    const a = project(pt[0], pt[1]); const b = project(remaining[i + 1][0], remaining[i + 1][1]);
                    return <SegmentLine key={`rem-${i}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} color={r.color} thickness={isFocus ? 3 : 2} dashed opacity={isFocus ? 0.72 : 0.4} />;
                  })}
                  {traveled.slice(0, -1).map((pt, i) => {
                    const a = project(pt[0], pt[1]); const b = project(traveled[i + 1][0], traveled[i + 1][1]);
                    return <SegmentLine key={`trv-${i}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} color={r.color} thickness={isFocus ? 4.2 : 2.6} opacity={isFocus ? 1 : 0.72} />;
                  })}
                </React.Fragment>
              );
            })}

            {/* Pin cơ sở */}
            {visibleFacs.map((f) => {
              const p = project(f.lat, f.lng);
              const isMine = f.id === myOrgId;
              const isFrom = mapMode === 'my' && focusedRoute && focusedRoute.from === f.id;
              const isTo = mapMode === 'my' && focusedRoute && focusedRoute.to === f.id;
              const isPick = mapMode === 'find' && selectedPartner && selectedPartner.id === f.id;
              return (
                <Pressable key={f.id} onPress={() => setSelectedMapItem({ type: 'fac', data: f })} style={{ position: 'absolute', left: p.x - 50, top: p.y - 17, width: 100, alignItems: 'center', zIndex: isMine || isPick || isFrom || isTo ? 25 : 10 }}>
                  {isMine ? (
                    <View style={{ backgroundColor: C.ink, borderRadius: 5, paddingHorizontal: 5, paddingVertical: 1, marginBottom: 2 }}>
                      <T bold style={{ fontSize: 8.5, color: '#fff' }}>{tr.yourFac}</T>
                    </View>
                  ) : isFrom || isTo ? (
                    <View style={{ backgroundColor: isFrom ? C.forest : C.blue, borderRadius: 5, paddingHorizontal: 5, paddingVertical: 1, marginBottom: 2 }}>
                      <T bold style={{ fontSize: 8.5, color: '#fff' }}>{isFrom ? tr.pickup : tr.dropoff}</T>
                    </View>
                  ) : null}
                  <View style={[st.mapPin, { backgroundColor: f.color, borderColor: isPick ? C.ink : '#fff', borderWidth: isPick ? 3 : 2 }]}>
                    <T h style={{ fontSize: 10.5, color: '#fff' }}>{f.id}</T>
                  </View>
                  <View style={{ backgroundColor: 'rgba(252,251,246,0.95)', borderRadius: 5, paddingHorizontal: 5, paddingVertical: 1, marginTop: 2, borderWidth: 0.6, borderColor: C.line }}>
                    <T bold numberOfLines={1} style={{ fontSize: 9 }}>{f.name}</T>
                  </View>
                </Pressable>
              );
            })}

            {/* Xe đang chạy (chỉ hiện xe của đúng cơ sở đang đăng nhập) */}
            {visibleTrucks.map((trK) => {
              const r = activeRoutes.find((x) => x.id === trK.routeId); if (!r) return null;
              const prog = (trK.start + tick * trK.speed) % 1;
              const { pos } = splitPathAt(r.waypoints, prog);
              const p = project(pos[0], pos[1]);
              const isFocus = focusedTruck && focusedTruck.id === trK.id;
              return (
                <Pressable key={trK.id} onPress={() => setSelectedMapItem({ type: 'truck', data: trK })} style={{ position: 'absolute', left: p.x - 60, top: p.y - (isFocus ? 48 : 34), width: 120, alignItems: 'center', zIndex: isFocus ? 35 : 22 }}>
                  <View style={[st.truckBubble, isFocus && { backgroundColor: C.ink, borderColor: '#fff' }]}>
                    <T bold numberOfLines={1} style={{ fontSize: 9.5, color: isFocus ? '#fff' : C.ink }}>{trK.id} · {r.from}→{r.to} ({Math.round(prog * 100)}%)</T>
                  </View>
                  <View style={[st.truckDot, isFocus && { backgroundColor: C.surface, borderColor: C.forest, width: 32, height: 32, borderRadius: 16 }]}>
                    <SketchIcon name="truck" size={isFocus ? 17 : 14} color={isFocus ? C.forest : '#fff'} stroke={1.6} />
                  </View>
                </Pressable>
              );
            })}

            <View style={{ position: 'absolute', right: 8, bottom: 10, gap: 6, zIndex: 40 }}>
              <Pressable onPress={() => setMapZoom((z) => Math.min(11, z + 1))} style={st.mapCtrlBtn}><T bold style={{ fontSize: 16 }}>+</T></Pressable>
              <Pressable onPress={() => setMapZoom((z) => Math.max(8, z - 1))} style={st.mapCtrlBtn}><T bold style={{ fontSize: 16 }}>−</T></Pressable>
              <Pressable onPress={() => setSatellite((s) => !s)} style={[st.mapCtrlBtn, satellite && { backgroundColor: C.forest, borderColor: C.forest }]}><T bold style={{ fontSize: 9.5, color: satellite ? '#fff' : C.ink }}>{satellite ? tr.roadShort : tr.satShort}</T></Pressable>
            </View>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 8, paddingHorizontal: 4 }}>
            <T style={{ fontSize: 11.5, color: C.mute }}>{satellite ? tr.satView : tr.roadView} · Zoom {mapZoom}</T>
            <View style={{ flexDirection: 'row', gap: 6 }}>
              {mapMode === 'my' ? (
                <>
                  <Pressable onPress={() => setMoving((m) => !m)} style={st.roleSwitch}><T bold style={{ fontSize: 11.5, color: C.forest }}>{moving ? tr.pause : tr.resume}</T></Pressable>
                  {focusedRoute ? <Pressable onPress={() => Linking.openURL(getGMapDir(focusedRoute))} style={st.roleSwitch}><T bold style={{ fontSize: 11.5 }}>{tr.dirBtn}</T></Pressable> : null}
                </>
              ) : selectedPartner && selectedPartner.id !== myOrgId ? (
                <Pressable onPress={() => openPartnerDir(selectedPartner)} style={st.roleSwitch}><T bold style={{ fontSize: 11.5 }}>{tr.dirPartner}</T></Pressable>
              ) : null}
            </View>
          </View>
        </Card>

        {/* Nội dung bên dưới map tuỳ theo chế độ */}
        {mapMode === 'my' ? (
          <>
            {focusedTruck && focusedFrom && focusedTo ? (
              <Card style={{ borderColor: C.forest }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}><SketchIcon name="truck" size={20} color={C.forest} /><T h style={{ fontSize: 15 }}>{focusedTruck.id} · {focusedTruck.plate}</T></View>
                  <Tag label={focusedTruck.order} tone="gold" />
                </View>
                <T style={{ fontSize: 12.5, color: C.mute, marginTop: 4 }}>{tr.cargo[focusedTruck.cargoKey]} · {tr.driverLbl} {focusedTruck.driver}</T>
                <T style={{ fontSize: 11.5, color: C.forest, marginTop: 2 }}>{tr.routeLbl} {focusedRoute.via} ({focusedRoute.distance})</T>
                <View style={st.progressTrack}><View style={[st.progressFill, { width: `${Math.round(focusedProg * 100)}%` }]} /></View>
                <View style={{ marginTop: 4, gap: 6 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}><View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: C.forest, marginRight: 8 }} /><T style={{ fontSize: 12 }}><T bold style={{ fontSize: 12 }}>{tr.pickedUp}</T>{focusedFrom.name} ({focusedFrom.id})</T></View>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}><View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: C.gold, marginRight: 8 }} /><T style={{ fontSize: 12, color: C.forest }}><T bold style={{ fontSize: 12, color: C.forest }}>{tr.inTransit} ({Math.round(focusedProg * 100)}%): </T>{focusedRoute.via}</T></View>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}><View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: C.line, marginRight: 8 }} /><T style={{ fontSize: 12, color: C.mute }}><T bold style={{ fontSize: 12, color: C.ink }}>{tr.etaArrive} ({focusedTruck.etaTime} {tr.today}): </T>{focusedTo.name} ({focusedTo.id})</T></View>
                </View>
              </Card>
            ) : null}

            <Card>
              <T h style={{ fontSize: 14, marginBottom: 6 }}>{tr.myTrucksTitle} {myOrg.name} ({visibleTrucks.length})</T>
              {visibleTrucks.map((trK) => {
                const r = MAP_ROUTES.find((x) => x.id === trK.routeId);
                const prog = Math.round(((trK.start + tick * trK.speed) % 1) * 100);
                const active = focusedTruck && focusedTruck.id === trK.id;
                return (
                  <Pressable key={trK.id} onPress={() => setSelectedMapItem({ type: 'truck', data: trK })} style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 9, paddingHorizontal: 6, borderTopWidth: 1, borderTopColor: C.line, backgroundColor: active ? '#EDF3E4' : 'transparent', borderRadius: 6 }}>
                    <SketchIcon name="truck" size={20} color={active ? C.forest : C.ink} />
                    <View style={{ flex: 1, marginLeft: 10 }}>
                      <T bold style={{ fontSize: 13 }}>{trK.id} ({trK.plate}) · {r?.from} → {r?.to}</T>
                      <T style={{ fontSize: 11.5, color: C.mute }}>{r?.via}</T>
                      <T style={{ fontSize: 11, color: C.forest }}>{tr.cargo[trK.cargoKey]} · {tr.etaShort} {trK.etaTime} {tr.today}</T>
                    </View>
                    <Tag label={`${prog}%`} tone={active ? 'gold' : 'green'} />
                  </Pressable>
                );
              })}
            </Card>
          </>
        ) : (
          <Card>
            <T h style={{ fontSize: 14, marginBottom: 6 }}>{tr.partnersTitle} ({visibleFacs.filter((f) => f.id !== myOrgId).length})</T>
            {visibleFacs.filter((f) => f.id !== myOrgId).map((f) => {
              const active = selectedPartner && selectedPartner.id === f.id;
              return (
                <Pressable key={f.id} onPress={() => setSelectedMapItem({ type: 'fac', data: f })} style={{ paddingVertical: 9, paddingHorizontal: 6, borderTopWidth: 1, borderTopColor: C.line, backgroundColor: active ? '#EDF3E4' : 'transparent', borderRadius: 6 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <View style={{ width: 28, height: 28, borderRadius: 14, backgroundColor: f.color, alignItems: 'center', justifyContent: 'center', marginRight: 10 }}><T bold style={{ fontSize: 10.5, color: '#fff' }}>{f.id}</T></View>
                    <View style={{ flex: 1 }}>
                      <T bold style={{ fontSize: 13 }}>{f.name} · {tr.roles[f.role]}</T>
                      <T style={{ fontSize: 11.5, color: C.mute }}>{f.area} · {tr.facStats[f.id]}</T>
                    </View>
                  </View>
                  <View style={{ flexDirection: 'row', gap: 6, marginTop: 8, paddingLeft: 38 }}>
                    <Btn alt title={tr.dirBtn} onPress={() => openPartnerDir(f)} style={{ minHeight: 34, paddingVertical: 5, paddingHorizontal: 11 }} />
                    <Btn title={tr.connectChat} onPress={() => go('chat', 'chat')} style={{ minHeight: 34, paddingVertical: 5, paddingHorizontal: 12 }} />
                  </View>
                </Pressable>
              );
            })}
          </Card>
        )}
        <Modal visible={pickupOpen} transparent animationType="slide" onRequestClose={() => setPickupOpen(false)}>
          <View style={[st.modalBg, isDesktop && { justifyContent: 'center', alignItems: 'center' }]}>
            <View style={[st.modalCard, isDesktop && { width: '92%', maxWidth: 460, borderRadius: 16, paddingBottom: 20 }]}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
                <T h style={{ fontSize: 16.5 }}>{tr.pickupTitle}</T>
                <Pressable onPress={() => setPickupOpen(false)}><T bold style={{ fontSize: 19 }}>✕</T></Pressable>
              </View>
              <T bold style={{ fontSize: 12, marginBottom: 4 }}>{tr.pickupDateLbl}</T>
              <TextInput value={pickupDate} onChangeText={setPickupDate} style={st.modalInput} />
              <T bold style={{ fontSize: 12, marginTop: 10, marginBottom: 4 }}>{tr.pickupAddrLbl}</T>
              <TextInput value={pickupAddr} onChangeText={setPickupAddr} style={st.modalInput} />
              <Btn title={tr.schedulePickup} onPress={submitPickup} style={{ marginTop: 14 }} />
            </View>
          </View>
        </Modal>
      </View>
    );
  };

  const renderEsg = () => {
    const lvl = caps.esgLevel;
    const tagLbl = lvl === 'pro' ? tr.esgProTag : lvl === 'personal' ? tr.esgPersonalTag : tr.esgBasicTag;
    return (
      <View>
        <Header
          title={lvl === 'personal' ? tr.tabMyEsg : tr.esgTitle}
          sub={lvl === 'personal' ? tr.esgPersonalSub : tr.esgSub}
          onBack={role === 'D' ? null : () => go('home', 'home')}
          right={<Tag label={tagLbl} tone={lvl === 'pro' ? 'green' : lvl === 'personal' ? 'blue' : 'gold'} />}
        />

        {lvl === 'personal' ? (
          <>
            <View style={{ flexDirection: 'row', gap: 10 }}>
              <Card style={{ flex: 1 }}><T style={{ fontSize: 11.5, color: C.mute }}>{tr.esgPItems}</T><T h style={{ fontSize: 20, color: C.forest, marginTop: 4 }}>36</T></Card>
              <Card style={{ flex: 1 }}><T style={{ fontSize: 11.5, color: C.mute }}>{tr.esgPPlastic}</T><T h style={{ fontSize: 20, color: C.blue, marginTop: 4 }}>1.4 kg</T></Card>
            </View>
            <View style={{ flexDirection: 'row', gap: 10 }}>
              <Card style={{ flex: 1 }}><T style={{ fontSize: 11.5, color: C.mute }}>{tr.esgPCo2}</T><T h style={{ fontSize: 20, color: C.forest, marginTop: 4 }}>4.2 kg</T></Card>
              <Card style={{ flex: 1 }}><T style={{ fontSize: 11.5, color: C.mute }}>{tr.esgPScore}</T><T h style={{ fontSize: 20, color: C.gold, marginTop: 4 }}>88 / 100</T></Card>
            </View>
            <Card style={{ backgroundColor: C.tint }}>
              <T style={{ fontSize: 12.5, lineHeight: 19, color: C.ink }}>{tr.esgPNote}</T>
            </Card>
          </>
        ) : (
          <>
            <View style={{ flexDirection: 'row', gap: 10 }}>
              <Card style={{ flex: 1, borderTopWidth: 3.5, borderTopColor: C.forest }}><T style={{ fontSize: 11.5, color: C.mute }}>{tr.esgReused}</T><T h style={{ fontSize: 20, color: C.forest, marginTop: 4 }}>1,260 {tr.tonUnit}</T></Card>
              <Card style={{ flex: 1, borderTopWidth: 3.5, borderTopColor: C.leaf }}><T style={{ fontSize: 11.5, color: C.mute }}>{tr.esgCo2}</T><T h style={{ fontSize: 20, color: C.blue, marginTop: 4 }}>945 {tr.tonUnit}</T></Card>
            </View>
            <View style={{ flexDirection: 'row', gap: 10 }}>
              <Card style={{ flex: 1, borderTopWidth: 3.5, borderTopColor: C.gold }}><T style={{ fontSize: 11.5, color: C.mute }}>{tr.esgFarmers}</T><T h style={{ fontSize: 20, marginTop: 4 }}>142 {tr.farmersUnit}</T></Card>
              <Card style={{ flex: 1, borderTopWidth: 3.5, borderTopColor: C.forest }}><T style={{ fontSize: 11.5, color: C.mute }}>{tr.esgWater}</T><T h style={{ fontSize: 20, marginTop: 4 }}>3,200 m³</T></Card>
            </View>
            {lvl === 'pro' ? (
              <>
                <Card style={{ backgroundColor: C.tint, paddingVertical: 10 }}>
                  <T bold style={{ fontSize: 12, color: C.forest }}>{tr.esgProBadge}</T>
                </Card>
                <Card>
                  <T h style={{ fontSize: 14.5, marginBottom: 14 }}>{tr.esgScoreTitle}</T>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-around' }}>
                    {[['E', tr.esgE, 86, C.forest], ['S', tr.esgS, 79, C.gold], ['G', tr.esgG, 82, C.blue]].map(([k, vi, sc, col]) => (
                      <View key={k} style={{ alignItems: 'center', flex: 1 }}>
                        <View style={{ width: 72, height: 72, borderRadius: 36, borderWidth: 6, borderColor: col, backgroundColor: C.bg, alignItems: 'center', justifyContent: 'center' }}><T h style={{ fontSize: 19 }}>{sc}</T></View>
                        <T h style={{ fontSize: 13.5, color: col, marginTop: 6 }}>{k}</T><T style={{ fontSize: 11, color: C.mute }}>{vi}</T>
                      </View>
                    ))}
                  </View>
                </Card>
                <Card>
                  <T h style={{ fontSize: 14.5, marginBottom: 6 }}>{tr.esgTargetsTitle}</T>
                  {[[tr.esgT1, 91, C.forest], [tr.esgT2, 84, C.leaf], [tr.esgT3, 68, C.gold]].map(([l, p, col]) => (
                    <View key={l} style={{ marginTop: 9 }}>
                      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}><T style={{ fontSize: 12.5 }}>{l}</T><T bold style={{ fontSize: 12.5, color: col }}>{p}%</T></View>
                      <View style={st.progressTrack}><View style={[st.progressFill, { width: `${p}%`, backgroundColor: col }]} /></View>
                    </View>
                  ))}
                </Card>
              </>
            ) : (
              <Card style={{ backgroundColor: C.goldTint }}>
                <T style={{ fontSize: 12.5, lineHeight: 18, color: C.ink }}>{tr.esgBasicNote}</T>
              </Card>
            )}
          </>
        )}
      </View>
    );
  };

  const renderStats = () => {
    const active = MONTHLY_VOL[statMonth];
    return (
      <View>
        <Header title={tr.statsTitle} sub={tr.statsRevSub} />
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <Card style={{ flex: 1, borderTopWidth: 3.5, borderTopColor: C.forest }}><T style={{ fontSize: 12, color: C.mute }}>{tr.statsTotal}</T><T h style={{ fontSize: 20, color: C.forest, marginVertical: 4 }}>1,260 {tr.tonUnit}</T><T style={{ fontSize: 11.5, color: C.forest }}>+18% {tr.statsQoq}</T></Card>
          <Card style={{ flex: 1, borderTopWidth: 3.5, borderTopColor: C.gold }}><T style={{ fontSize: 12, color: C.mute }}>{tr.statsOrders}</T><T h style={{ fontSize: 20, marginVertical: 4 }}>48 {tr.statsOrdersUnit}</T><T style={{ fontSize: 11.5, color: C.forest }}>+25% {tr.statsQoq}</T></Card>
        </View>
        <Card>
          <T h style={{ fontSize: 14.5, marginBottom: 4 }}>{tr.statsMixTitle}</T>
          {[[`A · ${tr.roles.A}`, 28, C.leaf], [`B · ${tr.roles.B}`, 32, C.gold], [`C · ${tr.roles.C}`, 20, C.purple], [`D · ${tr.roles.D}`, 20, C.blue]].map(([l, v, col]) => (
            <View key={l} style={{ marginTop: 9 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}><T style={{ fontSize: 12.5 }}>{l}</T><T bold style={{ fontSize: 12.5 }}>{v}%</T></View>
              <View style={st.progressTrack}><View style={[st.progressFill, { width: `${v}%`, backgroundColor: col }]} /></View>
            </View>
          ))}
        </Card>
        <Card>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}><T h style={{ fontSize: 14.5 }}>{tr.statsMonthTitle}</T><Tag label={`${tr.monthPrefix}${active.m}: ${active.tons} ${tr.tonUnit}`} tone="gold" /></View>
          <View style={{ flexDirection: 'row', alignItems: 'flex-end', height: 145, marginTop: 12 }}>
            {MONTHLY_VOL.map((m, idx) => (
              <Pressable key={m.m} onPress={() => setStatMonth(idx)} style={{ flex: 1, height: '100%', alignItems: 'center', justifyContent: 'flex-end' }}>
                <T style={{ fontSize: 10.5, color: idx === statMonth ? C.forest : C.mute, marginBottom: 4 }}>{m.tons}</T>
                <View style={{ flex: 1, width: '100%', paddingHorizontal: 6, justifyContent: 'flex-end' }}>
                  <View style={{ height: `${Math.round((m.tons / 800) * 100)}%`, backgroundColor: idx === statMonth ? C.forest : '#B9CAAE', borderTopLeftRadius: 4, borderTopRightRadius: 4 }} />
                </View>
                <T bold={idx === statMonth} style={{ fontSize: 11.5, color: idx === statMonth ? C.forest : C.mute, marginTop: 4 }}>{tr.monthPrefix}{m.m}</T>
              </Pressable>
            ))}
          </View>
        </Card>
        <Card>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
            <T h style={{ fontSize: 14.5 }}>{tr.statsLotsTitle}</T>
            <Tag label={`${tr.statsRevCard}: 1.13B ${tr.curShort}`} tone="green" />
          </View>
          {DEMO_LOTS.map((lt) => (
            <View key={lt.code} style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 8, borderTopWidth: 1, borderTopColor: C.line }}>
              <View>
                <T bold style={{ fontSize: 13 }}>{lt.code} · {tr.cats[lt.cat]}</T>
                <T style={{ fontSize: 11.5, color: C.mute }}>{lt.tons} {tr.tonUnit} · {lt.value} {tr.curShort}</T>
              </View>
              <Tag label={lt.status === 'reconciled' ? tr.lotReconciled : tr.lotPending} tone={lt.status === 'reconciled' ? 'green' : 'gold'} />
            </View>
          ))}
        </Card>
        <Btn title={tr.esgTitle} onPress={() => go('esg', 'home')} />
      </View>
    );
  };

  const NAV_TABS = role === 'D' ? [
    { key: 'home', label: tr.tabHome, icon: 'home' },
    { key: 'market', label: tr.tabEcoShop, icon: 'bag' },
    { key: 'orders', label: tr.tabMyBuys, icon: 'box' },
    { key: 'chat', label: tr.tabChat, icon: 'chat' },
    { key: 'esg', label: tr.tabMyEsg, icon: 'leaf' },
  ] : [
    { key: 'home', label: tr.tabHome, icon: 'home' },
    { key: 'orders', label: tr.tabOrders, icon: 'box' },
    { key: 'map', label: tr.tabMap, icon: 'map' },
    { key: 'chat', label: tr.tabChat, icon: 'chat' },
    { key: 'stats', label: tr.tabStats, icon: 'chart' },
  ];

  const SIDEBAR_ITEMS = [
    { key: 'home', tabKey: 'home', label: tr.tabHome, icon: 'home' },
    { key: 'market', tabKey: role === 'D' ? 'market' : 'home', label: role === 'D' ? tr.tabEcoShop : tr.marketTitle, icon: role === 'D' ? 'bag' : 'cart' },
    { key: 'orders', tabKey: 'orders', label: role === 'D' ? tr.tabMyBuys : tr.tabOrders, icon: 'box' },
    ...(caps.liveMap ? [{ key: 'map', tabKey: 'map', label: tr.mapTitle, icon: 'map' }] : []),
    { key: 'chat', tabKey: 'chat', label: tr.chatTitle, icon: 'chat' },
    { key: 'loop', tabKey: 'home', label: tr.scLoop, icon: 'loop' },
    { key: 'esg', tabKey: role === 'D' ? 'esg' : 'home', label: role === 'D' ? tr.tabMyEsg : tr.esgTitle, icon: 'leaf' },
    ...(caps.stats ? [{ key: 'stats', tabKey: 'stats', label: tr.statsTitle, icon: 'chart' }] : []),
  ];

  const screens = { auth: renderAuth, role: renderRole, loop: renderLoop, home: renderHome, market: renderMarket, detail: renderDetail, orders: renderOrders, chat: renderChat, map: renderMap, esg: renderEsg, stats: renderStats };
  const showNav = view !== 'role' && view !== 'auth';
  const showBottomNav = showNav && !isDesktop;

  return (
    <View style={[st.safe, isDesktop && { alignItems: 'stretch', paddingTop: 0 }]}>
      <StatusBar barStyle="dark-content" backgroundColor={C.bg} />
      <View style={isDesktop ? st.webShell : st.frame}>
        {/* DESKTOP WEB SIDEBAR */}
        {isDesktop && showNav ? (
          <View style={st.sidebar}>
            <Pressable onPress={() => go('home', 'home')} style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 16 }}>
              <LogoMark size={40} />
              <View style={{ marginLeft: 10, flex: 1 }}>
                <T h style={{ fontSize: 17, color: C.forest }}>Strawvolution</T>
                <T style={{ fontSize: 11, color: C.mute }}>From Waste to Worth</T>
              </View>
            </Pressable>

            <View style={{ backgroundColor: C.bagasse, borderRadius: 11, padding: 10, borderWidth: 1, borderColor: C.line, marginBottom: 14 }}>
              <T bold numberOfLines={1} style={{ fontSize: 12.5 }}>{user?.name || tr.guestName}</T>
              <T numberOfLines={1} style={{ fontSize: 11, color: C.mute, marginTop: 2 }}>{role} · {tr.roles[role]}</T>
              <Pressable onPress={() => go('role')} style={{ marginTop: 8, backgroundColor: C.surface, borderRadius: 7, paddingVertical: 5, alignItems: 'center', borderWidth: 1, borderColor: C.line }}>
                <T bold style={{ fontSize: 11.5, color: C.forest }}>{tr.switchRole} ({role})</T>
              </Pressable>
            </View>

            <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
              {SIDEBAR_ITEMS.map((item) => {
                const active = view === item.key || (item.key === 'market' && view === 'detail');
                return (
                  <Pressable key={item.key} onPress={() => go(item.key, item.tabKey)} style={[st.sideItem, active && st.sideItemActive]}>
                    <SketchIcon name={item.icon} size={19} color={active ? '#fff' : C.ink} stroke={active ? 2 : 1.7} />
                    <T bold={active} style={{ fontSize: 13, color: active ? '#fff' : C.ink, marginLeft: 10 }}>{item.label}</T>
                  </Pressable>
                );
              })}
            </ScrollView>

            <View style={{ borderTopWidth: 1, borderTopColor: C.line, paddingTop: 12, gap: 8 }}>
              <Pressable onPress={() => setLangOpen(true)} style={[st.langPill, { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 }]}>
                <FlagIcon code={curLang.code} size={20} />
                <T bold style={{ fontSize: 12.5 }}>{curLang.label} ▾</T>
              </Pressable>
              {user ? (
                <Pressable onPress={handleLogout} style={[st.roleSwitch, { alignItems: 'center' }]}>
                  <T bold style={{ fontSize: 12, color: '#8C2F27' }}>{tr.logout}</T>
                </Pressable>
              ) : null}
            </View>
          </View>
        ) : null}

        <View style={{ flex: 1, backgroundColor: C.bg }}>
          {/* DESKTOP WEB TOP BAR */}
          {isDesktop && showNav ? (
            <View style={st.webTopBar}>
              <Pressable onPress={() => go('market', role === 'D' ? 'market' : 'home')} style={[st.searchBar, { flex: 1, maxWidth: 460, marginBottom: 0, paddingVertical: 8 }]}>
                <SketchIcon name="search" size={16} color={C.mute} />
                <T numberOfLines={1} style={{ color: C.mute, marginLeft: 8, fontSize: 13 }}>{tr.searchPh}</T>
              </Pressable>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                {caps.ecoRecommend ? (
                  <Pressable onPress={() => { go('market', 'market'); setCartOpen(true); }} style={[st.btn, { backgroundColor: C.forest, minHeight: 38, paddingVertical: 7, paddingHorizontal: 14, gap: 6 }]}>
                    <SketchIcon name="cart" size={16} color="#fff" />
                    <T bold style={{ fontSize: 12.5, color: '#fff' }}>{tr.cartTitle} ({cart.reduce((s, x) => s + x.qty, 0)})</T>
                  </Pressable>
                ) : (caps.postRaw || caps.postEco) ? (
                  <Pressable onPress={() => { setPostType(caps.postRaw ? 'raw' : 'eco'); setSellOpen(true); go('market', 'home'); }} style={[st.btn, { backgroundColor: C.forest, minHeight: 38, paddingVertical: 7, paddingHorizontal: 14 }]}>
                    <T bold style={{ fontSize: 12.5, color: '#fff' }}>+ {caps.postRaw ? tr.scReportStock : tr.postEcoBtn}</T>
                  </Pressable>
                ) : null}
                <NotifBell />
                <LangPill />
              </View>
            </View>
          ) : null}

          <ScrollView
            style={{ flex: 1 }}
            contentContainerStyle={isDesktop ? { padding: 24, maxWidth: 1060, width: '100%', alignSelf: 'center', paddingBottom: 36 } : { padding: 15, paddingBottom: 24 }}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <Animated.View style={{ opacity: screenAnim, transform: [{ translateY: screenAnim.interpolate({ inputRange: [0, 1], outputRange: [10, 0] }) }] }}>
              {(screens[view] || renderAuth)()}
            </Animated.View>
          </ScrollView>

        {/* Modal Hoạt động trực tiếp (Thông báo) */}
        <Modal visible={notifOpen} transparent animationType="fade" onRequestClose={() => setNotifOpen(false)}>
          <Pressable onPress={() => setNotifOpen(false)} style={[st.modalBg, isDesktop && { justifyContent: 'center', alignItems: 'center' }]}>
            <Pressable onPress={(e) => e.stopPropagation()} style={[st.modalCard, isDesktop && { width: '92%', maxWidth: 460, borderRadius: 16, paddingBottom: 20 }]}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 7 }}>
                  <LiveDot color={C.forest} size={7} />
                  <T h style={{ fontSize: 16.5 }}>{tr.notifTitle}</T>
                </View>
                <Pressable onPress={() => setNotifOpen(false)}><T bold style={{ fontSize: 18 }}>✕</T></Pressable>
              </View>
              {[
                ['truck', tr.notif1, '2m', C.forest],
                ['shield', tr.notif2, '18m', C.gold],
                ['box', tr.notif3, '1h', C.blue],
              ].map(([ic, txt, tm, col], idx) => (
                <View key={idx} style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 10, borderTopWidth: idx > 0 ? 1 : 0, borderTopColor: C.line }}>
                  <View style={[st.sketchWell, { width: 38, height: 38, borderRadius: 10 }]}><SketchIcon name={ic} size={18} color={col} /></View>
                  <View style={{ flex: 1, marginLeft: 10 }}>
                    <T style={{ fontSize: 12.5, lineHeight: 18 }}>{txt}</T>
                    <T style={{ fontSize: 10.5, color: C.mute, marginTop: 2 }}>{tm}</T>
                  </View>
                </View>
              ))}
              <Btn title={tr.notifClear} onPress={() => setNotifOpen(false)} style={{ marginTop: 12 }} />
            </Pressable>
          </Pressable>
        </Modal>

        {/* Modal chọn ngôn ngữ (ưu tiên Tiếng Việt → English → các tiếng khác, có lá cờ) */}
        <Modal visible={langOpen} transparent animationType="fade" onRequestClose={() => setLangOpen(false)}>
          <Pressable onPress={() => setLangOpen(false)} style={[st.modalBg, isDesktop && { justifyContent: 'center', alignItems: 'center' }]}>
            <Pressable onPress={(e) => e.stopPropagation()} style={[st.modalCard, isDesktop && { width: '92%', maxWidth: 460, borderRadius: 16, paddingBottom: 20 }]}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <T h style={{ fontSize: 16.5 }}>{tr.langTitle}</T>
                <Pressable onPress={() => setLangOpen(false)}><T bold style={{ fontSize: 18 }}>✕</T></Pressable>
              </View>
              <View style={st.listGroup}>
                {LANGS.map((l, i) => {
                  const active = l.code === lang;
                  return (
                    <Pressable key={l.code} onPress={() => { setLang(l.code); setLangOpen(false); showToast(l.label); }} style={[st.roleRow, i > 0 && { borderTopWidth: 1, borderTopColor: C.line }, active && { backgroundColor: '#EDF3E4' }]}>
                      <View style={{ marginRight: 12 }}><FlagIcon code={l.code} size={28} /></View>
                      <View style={{ flex: 1 }}>
                        <T bold={active} style={{ fontSize: 14.5, color: active ? C.forest : C.ink }}>{l.label}</T>
                        {i === 0 ? <T style={{ fontSize: 11, color: C.mute }}>{tr.defaultPriority}</T> : null}
                      </View>
                      <View style={[st.radio, active && { borderColor: C.forest, backgroundColor: C.forest }]}>
                        {active ? <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: '#fff' }} /> : null}
                      </View>
                    </Pressable>
                  );
                })}
              </View>
            </Pressable>
          </Pressable>
        </Modal>

        {toast ? <View pointerEvents="none" style={[st.toastWrap, { bottom: (view === 'detail' ? 142 : showNav ? 74 : 24) + SAFE_BOTTOM }]}><View style={st.toast}><T style={{ color: '#FCFBF6', fontSize: 12.5 }}>{toast}</T></View></View> : null}
        {view === 'detail' ? (
          <View style={st.stickyBar}>
            <View style={{ flex: 1, marginRight: 8 }}>
              <T style={{ fontSize: 11, color: C.mute }}>{tr.estLbl} ({fmtQty(qty, tr.tonUnit)}) · {tr.refLbl}</T>
              <T h numberOfLines={1} style={{ fontSize: 14, color: C.forest }}>{fmt(selectedItem.lo * qty)} – {fmt(selectedItem.hi * qty)} {tr.curShort}</T>
            </View>
            <Btn alt title={tr.chatNow} onPress={() => go('chat', 'chat')} style={{ minHeight: 42, paddingHorizontal: 14, marginRight: 8 }} />
            <Btn title={tr.placeOrder} onPress={placeOrder} style={{ minHeight: 42, paddingHorizontal: 16 }} />
          </View>
        ) : null}
        {showBottomNav ? (
          <View style={st.navBar}>
            {NAV_TABS.map((t) => {
              const active = tab === t.key;
              return (
                <Pressable key={t.key} onPress={() => go(t.key, t.key)} style={st.navItem}>
                  <View style={[{ paddingHorizontal: 12, paddingVertical: 4, borderRadius: 99, alignItems: 'center', justifyContent: 'center' }, active && { backgroundColor: '#DCF0D2' }]}>
                    <SketchIcon name={t.icon} size={20} color={active ? C.forest : C.mute} stroke={active ? 2.1 : 1.6} />
                  </View>
                  <T bold={active} style={{ fontSize: 10.5, color: active ? C.forest : C.mute, marginTop: 2 }}>{t.label}</T>
                </Pressable>
              );
            })}
          </View>
        ) : null}
        </View>
      </View>
    </View>
  );
}

const st = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg, alignItems: 'center', paddingTop: SAFE_TOP },
  frame: { flex: 1, width: '100%', maxWidth: 480, backgroundColor: C.bg },
  webShell: { flex: 1, width: '100%', flexDirection: 'row', backgroundColor: C.bg },
  sidebar: { width: 244, backgroundColor: C.surface, borderRightWidth: 1, borderRightColor: C.line, padding: 16 },
  sideItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, paddingHorizontal: 12, borderRadius: 10, marginBottom: 4 },
  sideItemActive: { backgroundColor: C.forest },
  webTopBar: { height: 60, backgroundColor: C.surface, borderBottomWidth: 1, borderBottomColor: C.line, paddingHorizontal: 24, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 16 },
  card: { backgroundColor: C.surface, borderColor: '#E1DAC8', borderWidth: 1, borderRadius: 15, padding: 14, marginBottom: 11, shadowColor: '#243521', shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 2 },
  btnPrimary: { backgroundColor: C.forest, shadowColor: C.forest, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.22, shadowRadius: 8, elevation: 3 },
  heroCard: { backgroundColor: '#1A5B32', borderRadius: 18, padding: 16, marginBottom: 15, overflow: 'hidden', position: 'relative', shadowColor: '#123D22', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.2, shadowRadius: 12, elevation: 4 },
  heroStat: { flex: 1, backgroundColor: 'rgba(255,255,255,0.11)', borderRadius: 11, paddingVertical: 8, paddingHorizontal: 10 },
  heroCta: { flex: 1.25, backgroundColor: '#F5E7C3', borderRadius: 11, paddingVertical: 8, paddingHorizontal: 10, alignItems: 'center', justifyContent: 'center' },
  listGroup: { backgroundColor: C.surface, borderColor: C.line, borderWidth: 1, borderRadius: 12, overflow: 'hidden' },
  roleRow: { flexDirection: 'row', alignItems: 'center', padding: 13 },
  sketchWell: { width: 44, height: 44, borderRadius: 11, backgroundColor: C.bagasse, borderWidth: 1, borderColor: C.line, alignItems: 'center', justifyContent: 'center' },
  btn: { borderRadius: 10, paddingVertical: 12, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', minHeight: 45 },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  iconBtn: { width: 38, height: 38, borderRadius: 10, backgroundColor: C.surface, borderWidth: 1, borderColor: C.line, alignItems: 'center', justifyContent: 'center' },
  brandRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  langPill: { backgroundColor: C.surface, borderColor: C.line, borderWidth: 1, borderRadius: 8, paddingHorizontal: 9, paddingVertical: 6 },
  roleSwitch: { backgroundColor: C.surface, borderColor: C.line, borderWidth: 1, borderRadius: 8, paddingHorizontal: 9, paddingVertical: 6 },
  radio: { width: 20, height: 20, borderRadius: 10, borderWidth: 1.8, borderColor: C.line, alignItems: 'center', justifyContent: 'center', marginLeft: 8 },
  searchBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: C.surface, borderColor: C.line, borderWidth: 1, borderRadius: 10, paddingVertical: 11, paddingHorizontal: 12, marginBottom: 14 },
  searchInputBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: C.surface, borderColor: C.line, borderWidth: 1, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 9, marginBottom: 10 },
  searchInput: { flex: 1, marginLeft: 8, fontSize: 13.5, color: C.ink, padding: 0 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 6 },
  shortcut: { width: '25%', alignItems: 'center', marginBottom: 13 },
  shortcutBox: { width: 54, height: 54, borderRadius: 16, backgroundColor: C.surface, borderWidth: 1, borderColor: C.line, alignItems: 'center', justifyContent: 'center', shadowColor: '#243521', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 5, elevation: 1 },
  progressTrack: { height: 6, borderRadius: 4, backgroundColor: C.bagasse, marginVertical: 8, overflow: 'hidden' },
  progressFill: { height: 6, borderRadius: 4, backgroundColor: C.forest },
  chip: { paddingHorizontal: 12, paddingVertical: 7, borderRadius: 8, backgroundColor: C.surface, borderWidth: 1, borderColor: C.line, marginRight: 8 },
  chipActive: { backgroundColor: C.forest, borderColor: C.forest },
  segWrap: { flexDirection: 'row', backgroundColor: C.bagasse, borderRadius: 10, padding: 3, marginBottom: 6, borderWidth: 1, borderColor: C.line },
  segItem: { flex: 1, alignItems: 'center', paddingVertical: 7, borderRadius: 7 },
  switchRow: { flexDirection: 'row', alignItems: 'center' },
  loopCanvas: { width: 320, height: 260, position: 'relative' },
  loopRing: { position: 'absolute', left: 52, top: 22, width: 216, height: 216, borderRadius: 108, borderWidth: 1.5, borderColor: C.line, borderStyle: 'dashed', backgroundColor: C.bg },
  loopCenter: { position: 'absolute', left: 108, top: 104, width: 104, alignItems: 'center' },
  loopNode: { position: 'absolute', width: 58, height: 58, borderRadius: 29, alignItems: 'center', justifyContent: 'center' },
  mapPin: { width: 30, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  truckDot: { width: 28, height: 28, borderRadius: 14, backgroundColor: C.forest, borderWidth: 2, borderColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  truckBubble: { backgroundColor: 'rgba(252,251,246,0.96)', borderColor: C.ink, borderWidth: 1, borderRadius: 6, paddingHorizontal: 7, paddingVertical: 2, marginBottom: 2 },
  tiktokTopBanner: { position: 'absolute', left: 8, right: 8, top: 8, zIndex: 45, flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(252,251,246,0.96)', borderRadius: 10, paddingHorizontal: 10, paddingVertical: 7, borderWidth: 1, borderColor: C.line },
  mapCtrlBtn: { width: 34, height: 34, borderRadius: 8, backgroundColor: 'rgba(252,251,246,0.96)', borderWidth: 1, borderColor: C.line, alignItems: 'center', justifyContent: 'center' },
  bubble: { maxWidth: '84%', borderRadius: 11, padding: 10, marginBottom: 8, borderWidth: 1 },
  bubbleMe: { alignSelf: 'flex-end', backgroundColor: C.tint, borderColor: '#C5D8BC' },
  bubbleThem: { alignSelf: 'flex-start', backgroundColor: C.surface, borderColor: C.line },
  fileCard: { maxWidth: '94%', alignSelf: 'flex-end', flexDirection: 'row', alignItems: 'center', backgroundColor: C.surface, borderColor: C.forest, borderWidth: 1, borderRadius: 10, padding: 10, marginBottom: 8 },
  certBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: C.bagasse, borderColor: C.line, borderWidth: 1, borderStyle: 'dashed', borderRadius: 10, paddingVertical: 10, marginBottom: 8 },
  chatInput: { flex: 1, backgroundColor: C.surface, borderWidth: 1, borderColor: C.line, borderRadius: 10, paddingHorizontal: 13, paddingVertical: 10, fontSize: 13.5, color: C.ink },
  sendBtn: { width: 44, height: 44, borderRadius: 10, backgroundColor: C.forest, alignItems: 'center', justifyContent: 'center' },
  modalBg: { flex: 1, backgroundColor: 'rgba(30,34,27,0.45)', justifyContent: 'flex-end' },
  modalCard: { backgroundColor: C.bg, borderTopLeftRadius: 18, borderTopRightRadius: 18, padding: 18, paddingBottom: 24 + SAFE_BOTTOM },
  modalInput: { backgroundColor: C.surface, borderWidth: 1, borderColor: C.line, borderRadius: 8, paddingHorizontal: 12, paddingVertical: 10, fontSize: 14, color: C.ink },
  toastWrap: { position: 'absolute', left: 16, right: 16, alignItems: 'center' },
  toast: { backgroundColor: C.ink, paddingHorizontal: 14, paddingVertical: 9, borderRadius: 8 },
  stickyBar: { backgroundColor: C.surface, borderTopWidth: 1, borderTopColor: C.line, paddingHorizontal: 14, paddingVertical: 10, flexDirection: 'row', alignItems: 'center' },
  navBar: { backgroundColor: C.surface, borderTopWidth: 1, borderTopColor: C.line, flexDirection: 'row', paddingTop: 9, paddingBottom: Math.max(9, SAFE_BOTTOM) },
  navItem: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  favBtn: { position: 'absolute', top: 7, right: 7, width: 28, height: 28, borderRadius: 14, backgroundColor: 'rgba(252,251,246,0.92)', alignItems: 'center', justifyContent: 'center', borderWidth: 0.8, borderColor: 'rgba(30,34,27,0.12)' },
});