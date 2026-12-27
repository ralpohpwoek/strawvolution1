// Strawvolution — Bản 1 FILE cho Expo Snack (copy dán thẳng vào App.js)
// Chỉ dùng 'react' và 'react-native' — không cần cài thêm thư viện nào.
// Slogan: "From Waste to Worth" | Dữ liệu mẫu (Bước 1)

import React, { useEffect, useState } from 'react';
import {
  View, Text, Image, ScrollView, Pressable, TextInput, Switch, Modal,
  StyleSheet, Platform, StatusBar, Linking,
} from 'react-native';

// Logo thật của Strawvolution (đã tách nền đen sang trong suốt để đặt trên nền màu bã mía)
const LOGO_URI = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgBAMAAAAQtmoLAAABCGlDQ1BJQ0MgUHJvZmlsZQAAeJxjYGA8wQAELAYMDLl5JUVB7k4KEZFRCuwPGBiBEAwSk4sLGHADoKpv1yBqL+viUYcLcKakFicD6Q9ArFIEtBxopAiQLZIOYWuA2EkQtg2IXV5SUAJkB4DYRSFBzkB2CpCtkY7ETkJiJxcUgdT3ANk2uTmlyQh3M/Ck5oUGA2kOIJZhKGYIYnBncAL5H6IkfxEDg8VXBgbmCQixpJkMDNtbGRgkbiHEVBYwMPC3MDBsO48QQ4RJQWJRIliIBYiZ0tIYGD4tZ2DgjWRgEL7AwMAVDQsIHG5TALvNnSEfCNMZchhSgSKeDHkMyQx6QJYRgwGDIYMZAKbWPz9HbOBQAAAAJFBMVEUAAACw0QihrA+YsxiVsBpyeBT+/gB1nhilwxKp8wAUFWnE6QcQxURHAAAADHRSTlMA+hWcYAgBE6kEBv5N9ootAAAIhklEQVR42oWYf3AU5RnHP/vu3V4SDXcPAQkoZC+EENSaO1JoOooNNQ7UFjydVAaq4SZTZMZp6RUdZ9o/Kql2OlOVpgy1Wtt6prS0M9VJ2srU6XQapxppHfBEyg+tsASEBEJyCIGQ4277x+4ld8ld2H9u993n2ef5Ps/3fZ7nPSh0rTOBR90HZXKdy1sLT9zzDAAPNX45zqbp5Uuj1IRFZJsCzJVS2cTPp5PfjFopIiISi4HSRWTptN/H0+7Iy2wvqDYRkR8+Ov5eTVa40lLe4d5eWxMlUwIQjhdVMGL/mHg4FoI9JuSi1idut845Amv+4J1YudRlE5jbD/ZlGyM92cL2rrYX6Bq9Jza+km5xbzRgLDp+61zRUyc+pm2odLd6KguCesuKaXHQkhk+f2As36Vk6Ykb7v7TsQvrb9tRkl3rX52ofGsUPClbH1lGMt8lg8x/nnnMWhzffjG75OnEjAA3b/jmtzl4Jt8lU0sCvroes69V3DCq4YwZTEB9ICEW9ZY1NaxXP2g6vbbzJZdvmV3Ob++fT1lw+N48DNsG+gEYWPZWShvwOYsjjZaWRL/27OFRsHvtHAX1ZjKLPlq3b/sFRzsZqn4bSlqeTwP2nEByAkPsg8R4Mj+7b0+mHAC/svzg54E4QFUoPq7gS/kngCzZd7WjOwFQ33diBupypsxJ2sXUuEvzA6MTCoPNo93HfACj91dalDxlWI7bl+1slLyrkrmxerfvynyHIV1JeHhrjxs0zzho33u+XIX05v7lRgKfWVt3YL322rdiXc76psojLgYzmMhLhyeZVv76VodvkQN+xyX8WI4Fb6QnP3+Zx95pfff4nqphNi1M9Q6fddlV17TXUfDt903KeJrejZfODcP+Q0N4n9ccE5WVex2XIh/kYcb3ub/nP2duzNLdiVIikPf+8cZ8eebeHAIgZLmJi3bnvl7+pmF+lL/Tx16NAQxn6a1y0uyr69mxZVIpTClthsN2J3G+HJL7SnqenCRPyuN8WMvuuFTOy7rT5k+mFNvyBY5nmakbqL73MWuyvEozshGg1nQx+NLl2Xpyad4UeZQ2Qx8UB4Jj4WomC2B7AXlat+B5AFCbo1nybTzqvLrllfMF6nNyIJkmCY/s/G/GDavLPTW8tmuqvMIJujYyd84dLzugTzuJTAcPkV96AbZ8x/m1yy4MnMsmTpUD1B85m5lqoSxLzPhP30m5Yc08ZwK8/ZIHoMabK2+Of2Nnz1cn+k6JiFRExYyBGSrNTZrX7UeVTXTksKusXaRCk3kKECNHIRLsFhGpbI5Qm2v4UY9IhSaVkRd8SuI5L9pESp5urobSSe06GhTRRWayxCOxSE5QHbnS6smx8JWtlGoR+RELpSlGziSAsWPxokIN17cyEBaRVR4JXXdYAKCDZl1EpEECUSBWo66jYMS8sbCIiMz0goq2G9czYURR7SIisxSYv5WCjum5tag6tmhvP2Cn02bfP6kjWYiKORbUi684JXhe7dkvQbKpgAUt76mz89JRgJr3VibATl4PhAJ4cDHE6kREZjuovUuKj0veaocvHhEJy2wv0FZ7PTNfX7c4tlLkL2GZ48X7JOw2VVEMOf3OGMOTTLfGW04dZfnc+PT50EWkRCSwGd9qubnSLJaHid5Qgr0oifnGrttfI3Xj6eqLNeentaCJtIiIWSMiUtEcoYO26fjo88jMoMgswt3ZzbkKzOKg4c57fwZ+43/ZLrD87MmbDrX9Jg+Dd5FfZLbjqnFKndl6qG/w/oNuhflUY/jWPcrOGbbz0xMtCWCAigZlVnNYRGYFRZ6ZqBrKhN01zU83/tjdAqUt5g4TUN72SqhpF6kRkVm4e/1BnGFbuldFJoExS6S6A9Uu20REtjmg1+9W9U6R95wbt7nAWfF+4+OR5BdKd5V7bk8AG60uhXf3E+5k4Ht2PNgZt02kjF6r6Y+/e85ty7tno0Hdxcuu5+evTuVv+o5QnNKx8nACUBfHdOOBf2VDe0P51B2TsVf8HjIPeox+wF6Gnq47/OLRJIDeP1yIJx8CnoNeLQlQ0qiB4c53xtqXC2U9GncKo+P1aQ3jvmAclu6nKmkV52N6htOFLnsYC/QAx6ffhvM0F94GDcO+ERgOW8NmUQvZ8YeqpEKzAe5tIlTcwPqvuTcBFCkb4NzO71tNRRF0uh+zey0FXoBPn/2ep7OYgq65CuoaGsooBdRw62ezflmkWqXWfWRlRzgNZ3ai/szR4p0j5il3jxPoGLYPYHCgeqiIAe8b5g/040BmXQId5Zzt7GWJ+48UVFhwh3mg9HVzBNjr5N45SlaapQVKSS0+j4ipHqJOZGab07rds2qFyS8mibdFiZhBkcqYsYSF8je3yL46MRzQlttgI7C6aZOISEWM9exqd0a47DwEPP4rCzal4hHDnt91DJ7wbx9xaOcrv029TqwDDTBlgkS+WwbHH8yTjUfsobB72FjRpVrjTiG73D8+qpeNBg5vDS5cc37jDdWc5LMq/+AV94yU3mcn3FJpbOieGHPP3DXUF0pgWgv8evKY+X7Q4bU+mNPWxrLtUoX7T31xv4pnFrxaHuPDt1AnfI68uuuF3A7kTbV3AOHWzXcN9S14Xw9k7KCt94+a6YD0AKhHdmTyWlbkr+VAvXUxYx6/4A+qfvtKdQYF+8IWoMrPXM1v7HseDgEHT8ZBW6ofsG5a0kmfzgmlW4C+YuArkyaBsc5/hyC94hFAM/m1Go1mNDtTde5u4LuDe1ZNHWdN1S4yc6GEpaGxQRqkIYweWKpEKm7FFy0wa1hb2kPYawD0T8q0pXzoCelDW9Ty84eqr8YLddF9z3fe+emBQIlfjSVvyRyRRfecqTo4/71P2oaLVSCvScvT6xq0Cq0iFK4IKWJEaJv2X5laiGxY3dxQo2piRDAeosBM9n+P8pqioNOQQwAAAABJRU5ErkJggg==';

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

const fmt = (n) => { try { return Number(n).toLocaleString('vi-VN'); } catch { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); } };
const fmtQty = (kg) => (kg >= 1000 ? `${kg / 1000} tấn` : `${kg} kg`);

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
    <Image source={{ uri: LOGO_URI }} style={{ width: size * 0.86, height: size * 0.86 }} resizeMode="contain" />
  </View>
);

// ---------- DỮ LIỆU MẪU ----------
const ROLES = [
  { id: 'A', title: 'Nông dân', english: 'Farmers', color: '#5D9B45', icon: 'user', shortDesc: 'Cung cấp mía và bã mía sau thu hoạch.', provides: 'Mía cây, bã mía ẩm tại ruộng', receives: 'Thu nhập, sợi/phân hữu cơ hoàn trả từ B', connections: 'Giao cho B · Bán thẳng cho D', demoCount: '142 hộ' },
  { id: 'B', title: 'Thương lái / Thu mua', english: 'Vendors', color: '#C89435', icon: 'truck', shortDesc: 'Thu gom, phân loại, sơ chế và phân phối bã mía.', provides: 'Bã mía ẩm, khô, lên men có kiểm định', receives: 'Bã mía tươi từ hộ nông dân A', connections: 'Giao cho C · Trả sợi về A', demoCount: '38 đơn vị' },
  { id: 'C', title: 'Nhà sản xuất', english: 'Manufacturers', color: '#6B56A8', icon: 'factory', shortDesc: 'Ép bã mía thành hộp, ly, giấy và vật liệu sinh học.', provides: 'Bao bì, khay, viên nén, sản phẩm xanh', receives: 'Bã mía chuẩn hoá từ B', connections: 'Nhận từ B · Phân phối tới D', demoCount: '24 nhà máy' },
  { id: 'D', title: 'Người tiêu dùng', english: 'Consumers', color: '#2F6DA8', icon: 'bag', shortDesc: 'Mua sản phẩm sinh học từ bã mía thay thế nhựa.', provides: 'Đơn đặt hàng & phản hồi sử dụng', receives: 'Sản phẩm từ C hoặc mua thẳng từ A', connections: 'Mua từ C · Mua thẳng từ A', demoCount: '1.280+ KH' },
];

const CATEGORIES = [
  { id: 'all', label: 'Tất cả' }, { id: 'wet', label: 'Bã mía ẩm' },
  { id: 'dry', label: 'Bã mía khô' }, { id: 'fermented', label: 'Bã mía lên men' },
];

const INITIAL_ITEMS = [
  { id: 0, cat: 'wet', name: 'Bã mía ẩm', subtitle: 'Độ ẩm ~50% · Đóng kiện ép', stockTons: 80, lo: 3800, hi: 9000, seller: 'TTC Tây Ninh (B)', location: 'Tây Ninh', rating: 4.7, swatch: '#DCE3C7', icon: 'leaf', certCode: 'COA-TN-2026-014', quality: [{ key: 'Độ ẩm', value: 50.2, standard: '≤ 55%', pct: 50 }, { key: 'Tro', value: 2.4, standard: '≤ 4%', pct: 24 }, { key: 'Cellulose', value: 40.1, standard: '≥ 36%', pct: 76 }, { key: 'Lignin', value: 20.6, standard: '16–24%', pct: 58 }] },
  { id: 1, cat: 'dry', name: 'Bã mía khô', subtitle: 'Độ ẩm 8–12% · Sấy sạch', stockTons: 50, lo: 5800, hi: 18000, seller: 'Nhà máy Hậu Giang (B)', location: 'Hậu Giang', rating: 4.8, swatch: '#E7DCC0', icon: 'box', certCode: 'COA-HG-2026-032', quality: [{ key: 'Độ ẩm', value: 9.8, standard: '≤ 12%', pct: 20 }, { key: 'Tro', value: 2.1, standard: '≤ 4%', pct: 21 }, { key: 'Cellulose', value: 42.5, standard: '≥ 38%', pct: 85 }, { key: 'Lignin', value: 21.3, standard: '16–24%', pct: 62 }] },
  { id: 2, cat: 'fermented', name: 'Bã mía lên men', subtitle: 'Ủ vi sinh · Đóng bao 25 kg', stockTons: 20, lo: 7800, hi: 32000, seller: 'Nhà máy đường TTC (B)', location: 'Bình Dương', rating: 4.6, swatch: '#DFD2B8', icon: 'shield', certCode: 'COA-BD-2026-009', quality: [{ key: 'Độ ẩm', value: 18.5, standard: '≤ 22%', pct: 36 }, { key: 'Tro', value: 2.8, standard: '≤ 4%', pct: 28 }, { key: 'Cellulose', value: 38.2, standard: '≥ 35%', pct: 72 }, { key: 'Lignin', value: 19.4, standard: '16–24%', pct: 52 }] },
];

const QUANTITIES = [
  { kg: 1, label: '1 kg' }, { kg: 5, label: '5 kg' }, { kg: 10, label: '10 kg' },
  { kg: 50, label: '50 kg' }, { kg: 100, label: '100 kg' }, { kg: 500, label: '500 kg' }, { kg: 1000, label: '1 tấn' },
];

const INITIAL_ORDERS = [
  { id: '#SV10234', product: 'Bã mía khô', qtyLabel: '50 tấn', partner: 'Nông trại Hậu Giang (A)', route: 'Hậu Giang → Tây Ninh', status: 'Đang vận chuyển', step: 3, eta: 'Dự kiến giao 14:30 hôm nay' },
  { id: '#SV10218', product: 'Bã mía ẩm', qtyLabel: '20 tấn', partner: 'Nhà máy đường TTC (B)', route: 'Tây Ninh → Bình Dương', status: 'Hoàn thành', step: 4, eta: 'Đã giao thành công' },
  { id: '#SV10197', product: 'Bã mía lên men', qtyLabel: '30 tấn', partner: 'Nhà máy đường TTC (B)', route: 'Tây Ninh → TP.HCM', status: 'Đang xử lý', step: 1, eta: 'Đang chờ xác nhận lô hàng' },
];

const INITIAL_THREADS = [
  { id: 'ttc', name: 'Nhà máy TTC (B)', online: true, messages: [{ id: 'm1', from: 'them', type: 'text', text: 'Chào anh/chị, kho Tây Ninh đang sẵn khoảng 50 tấn bã mía khô, độ ẩm ~10%. Bên mình cần lấy lô nào?', time: '09:12' }, { id: 'm2', from: 'me', type: 'text', text: 'Bên em lấy thử 500 kg trước nhé, gửi giúp em phiếu kiểm định lô này.', time: '09:14' }] },
  { id: 'hg', name: 'Nông trại Hậu Giang (A)', online: true, messages: [{ id: 'm3', from: 'them', type: 'text', text: 'Vụ này dư tầm 80 tấn bã mía ẩm, xe vào lấy thẳng tại bãi ruộng được nhé.', time: '08:40' }] },
  { id: 'bd', name: 'Bao bì Xanh BD (C)', online: false, messages: [{ id: 'm4', from: 'them', type: 'text', text: 'Xưởng đang cần nguồn bã khô ổn định khoảng 100 tấn/tháng cho chuyền ép khay.', time: 'Hôm qua' }] },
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

const MAP_ROUTES = [
  { id: 'A1-B1', from: 'A1', to: 'B1', fromRole: 'A', toRole: 'B', distance: '~205 km', color: '#1E6B3B', dashed: false },
  { id: 'A2-B2', from: 'A2', to: 'B2', fromRole: 'A', toRole: 'B', distance: '~42 km', color: '#1E6B3B', dashed: false },
  { id: 'B1-C1', from: 'B1', to: 'C1', fromRole: 'B', toRole: 'C', distance: '~78 km', color: '#1E6B3B', dashed: false },
  { id: 'B2-C2', from: 'B2', to: 'C2', fromRole: 'B', toRole: 'C', distance: '~96 km', color: '#1E6B3B', dashed: false },
  { id: 'C1-D1', from: 'C1', to: 'D1', fromRole: 'C', toRole: 'D', distance: '~28 km', color: '#2F6DA8', dashed: false },
  { id: 'C2-D2', from: 'C2', to: 'D2', fromRole: 'C', toRole: 'D', distance: '~18 km', color: '#2F6DA8', dashed: false },
  { id: 'B1-A1', from: 'B1', to: 'A1', fromRole: 'B', toRole: 'A', distance: '~205 km', color: '#C89435', dashed: true },
  { id: 'A2-D1', from: 'A2', to: 'D1', fromRole: 'A', toRole: 'D', distance: '~34 km', color: '#5D9B45', dashed: true },
];

const INITIAL_TRUCKS = [
  { id: 'XE-01', plate: '65C-102.34', driver: 'Anh Minh', eta: '15:10 hôm nay', routeId: 'A1-B1', order: '#SV10234', cargo: 'Bã mía ẩm · 25 tấn', speed: 0.012, start: 0.30 },
  { id: 'XE-02', plate: '62C-088.19', driver: 'Anh Hùng', eta: '13:45 hôm nay', routeId: 'A2-B2', order: '#SV10239', cargo: 'Bã mía tươi · 18 tấn', speed: 0.018, start: 0.62 },
  { id: 'XE-03', plate: '70C-154.22', driver: 'Anh Tuấn', eta: '14:30 hôm nay', routeId: 'B1-C1', order: '#SV10241', cargo: 'Bã mía khô · 30 tấn', speed: 0.015, start: 0.42 },
  { id: 'XE-04', plate: '63C-209.45', driver: 'Anh Phát', eta: '16:00 hôm nay', routeId: 'B2-C2', order: '#SV10245', cargo: 'Bã mía khô · 22 tấn', speed: 0.013, start: 0.68 },
  { id: 'XE-05', plate: '61C-311.08', driver: 'Anh Khoa', eta: '11:50 hôm nay', routeId: 'C1-D1', order: '#SV10248', cargo: 'Hộp/ly bã mía · 12 tấn', speed: 0.022, start: 0.50 },
  { id: 'XE-06', plate: '60C-412.67', driver: 'Anh Nam', eta: '12:15 hôm nay', routeId: 'C2-D2', order: '#SV10250', cargo: 'Khay sinh học · 9 tấn', speed: 0.024, start: 0.28 },
  { id: 'XE-07', plate: '70C-199.11', driver: 'Anh Sơn', eta: '17:20 hôm nay', routeId: 'B1-A1', order: '#SV10252', cargo: 'Sợi trả về A · 10 tấn', speed: 0.011, start: 0.55 },
  { id: 'XE-08', plate: '62C-501.77', driver: 'Anh Long', eta: '13:20 hôm nay', routeId: 'A2-D1', order: '#SV10255', cargo: 'Bán thẳng A→D · 5 tấn', speed: 0.020, start: 0.45 },
];

const ROLE_MAP_DESC = {
  A: 'Tuyến của Nông dân A: thu gom A→B, nhận sợi B→A và bán thẳng A→D.',
  B: 'Tuyến của Thu mua B: thu gom A→B, giao nhà máy B→C và trả sợi B→A.',
  C: 'Tuyến của Nhà sản xuất C: chỉ gồm tuyến nhận từ B→C và giao tới C→D.',
  D: 'Tuyến của Người tiêu dùng D: nhận hàng từ C→D và mua thẳng A→D.',
};

const TILE_SIZE = 256;
const toWorldPx = (lat, lng, zoom) => {
  const s = Math.sin((lat * Math.PI) / 180);
  const scale = TILE_SIZE * Math.pow(2, zoom);
  return { x: ((lng + 180) / 360) * scale, y: (0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * scale };
};
const getTileUrl = (tx, ty, z, sat) => `https://mt1.google.com/vt/lyrs=${sat ? 'y' : 'm'}&hl=vi&x=${tx}&y=${ty}&z=${z}`;
const getGMapDir = (a, b) => `https://www.google.com/maps/dir/?api=1&origin=${a.lat},${a.lng}&destination=${b.lat},${b.lng}&travelmode=driving`;

const MONTHLY_VOL = [{ month: 'T6', tons: 300 }, { month: 'T7', tons: 380 }, { month: 'T8', tons: 470 }, { month: 'T9', tons: 560 }, { month: 'T10', tons: 690 }, { month: 'T11', tons: 800 }];
const NAV_TABS = [
  { key: 'home', label: 'Trang chủ', icon: 'home' },
  { key: 'orders', label: 'Giao dịch', icon: 'box' },
  { key: 'map', label: 'Bản đồ', icon: 'map' },
  { key: 'chat', label: 'Chat', icon: 'chat' },
  { key: 'stats', label: 'Thống kê', icon: 'chart' },
];

// ---------- COMPONENT CƠ BẢN ----------
const SegmentLine = ({ x1, y1, x2, y2, color, thickness = 3, dashed = false, opacity = 1 }) => {
  const dx = x2 - x1; const dy = y2 - y1;
  const len = Math.sqrt(dx * dx + dy * dy);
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

const T = ({ style, bold, h, children, ...p }) => (
  <Text style={[{ color: C.ink, fontSize: 14, fontFamily: h ? F.heading : F.body, fontWeight: h || bold ? '700' : '400' }, style]} {...p}>{children}</Text>
);

const Card = ({ children, style, onPress }) =>
  onPress ? <Pressable onPress={onPress} style={({ pressed }) => [st.card, pressed && { opacity: 0.92 }, style]}>{children}</Pressable>
    : <View style={[st.card, style]}>{children}</View>;

const Btn = ({ title, onPress, alt, style }) => (
  <Pressable onPress={onPress} style={({ pressed }) => [st.btn, alt ? { backgroundColor: C.bagasse, borderWidth: 1, borderColor: C.line } : { backgroundColor: C.forest }, pressed && { opacity: 0.85 }, style]}>
    <T bold style={{ color: alt ? C.ink : '#FAF9F4', fontSize: 13.5 }}>{title}</T>
  </Pressable>
);

const Tag = ({ label, tone = 'neutral' }) => {
  const m = { neutral: [C.bagasse, C.ink], green: [C.tint, C.forest], gold: [C.goldTint, '#7D5710'], blue: ['#E5EEF7', C.blue] };
  const [bg, fg] = m[tone] || m.neutral;
  return <View style={{ backgroundColor: bg, borderRadius: 6, paddingHorizontal: 7, paddingVertical: 3, alignSelf: 'flex-start' }}><T bold style={{ fontSize: 10.5, color: fg }}>{label}</T></View>;
};

const DemoFootnote = ({ text = 'Dữ liệu mẫu (Demo data) · Giá hiển thị là giá tham khảo bán lẻ.' }) => (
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

const MaterialThumb = ({ swatch, icon, w = 72, h = 72, label }) => (
  <View style={{ width: w, height: h, borderRadius: 10, backgroundColor: swatch, borderWidth: 1, borderColor: C.line, alignItems: 'center', justifyContent: 'center' }}>
    <SketchIcon name={icon} size={h >= 120 ? 38 : 26} color={C.ink} stroke={1.8} />
    {label ? <T bold style={{ fontSize: 11, color: C.ink, marginTop: 6 }}>{label}</T> : null}
  </View>
);

// ---------- APP CHÍNH ----------
export default function App() {
  useEffect(() => {
    if (Platform.OS === 'web' && typeof document !== 'undefined' && !document.getElementById('sv-gf')) {
      const link = document.createElement('link');
      link.id = 'sv-gf'; link.rel = 'stylesheet';
      link.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&family=Poppins:wght@600;700&display=swap';
      document.head.appendChild(link);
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
    setMapScopeRole(role); setMapRoute('ALL'); setSelectedMapItem(null);
    setMapZoom(role === 'C' || role === 'D' ? 9 : 8);
  }, [role]);

  useEffect(() => {
    if (view !== 'map' || !moving) return undefined;
    const t = setInterval(() => setTick((n) => n + 1), 160);
    return () => clearInterval(t);
  }, [view, moving]);

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast((c) => (c === msg ? '' : c)), 2200); };
  const go = (v, t) => { setView(v); if (t) setTab(t); };
  const openItem = (id) => { setSel(id); go('detail', 'home'); };
  const selectedItem = items.find((x) => x.id === sel) || items[0];
  const activeOrder = orders.find((o) => o.step < 4) || orders[0];
  const currentRoleObj = ROLES.find((r) => r.id === role) || ROLES[1];

  const placeOrder = () => {
    const o = { id: `#SV${10235 + orders.length}`, product: selectedItem.name, qtyLabel: fmtQty(qty), partner: selectedItem.seller, route: `${selectedItem.location} → Điểm nhận (${role})`, status: 'Đang xử lý', step: 1, eta: 'Chờ đối tác xác nhận' };
    setOrders((p) => [o, ...p]); go('orders', 'orders'); showToast(`Đã tạo đơn ${o.id} (Demo)`);
  };

  const advanceOrder = (id) => {
    setOrders((p) => p.map((o) => {
      if (o.id !== id || o.step >= 4) return o;
      const ns = o.step + 1;
      const m = { 2: ['Đang xử lý', 'Đối tác đã xác nhận'], 3: ['Đang vận chuyển', 'Xe đang giao hàng'], 4: ['Hoàn thành', 'Đã giao thành công'] };
      return { ...o, step: ns, status: m[ns][0], eta: m[ns][1] };
    }));
  };

  const publishListing = () => {
    const tons = Math.max(1, parseInt(newTons, 10) || 10);
    const ck = newName === 'Bã mía ẩm' ? 'wet' : newName === 'Bã mía lên men' ? 'fermented' : 'dry';
    const rg = ck === 'wet' ? [3800, 9000] : ck === 'fermented' ? [7800, 32000] : [5800, 18000];
    setItems((p) => [{
      id: p.length, cat: ck, name: newName, subtitle: 'Tin đăng thử · Demo data', stockTons: tons, lo: rg[0], hi: rg[1],
      seller: `Tin của bạn (${newLoc})`, location: newLoc, rating: 5.0,
      swatch: ck === 'wet' ? '#DCE3C7' : ck === 'fermented' ? '#DFD2B8' : '#E7DCC0',
      icon: ck === 'wet' ? 'leaf' : ck === 'fermented' ? 'shield' : 'box', certCode: 'DEMO-NEW-2026',
      quality: [{ key: 'Độ ẩm', value: ck === 'wet' ? 49.5 : ck === 'fermented' ? 18.0 : 10.2, standard: 'Mẫu demo', pct: 40 }, { key: 'Tro', value: 2.3, standard: '≤ 4%', pct: 23 }, { key: 'Cellulose', value: 41.0, standard: '≥ 36%', pct: 80 }, { key: 'Lignin', value: 20.5, standard: '16–24%', pct: 58 }],
    }, ...p]);
    setSellOpen(false); showToast('Đã đăng tin mẫu vào sàn');
  };

  const sendMsg = () => {
    if (!draft.trim()) return;
    const text = draft.trim(); setDraft('');
    setThreads((p) => p.map((t) => (t.id === threadId ? { ...t, messages: [...t.messages, { id: `m-${Date.now()}`, from: 'me', type: 'text', text, time: 'Vừa xong' }] } : t)));
    setTimeout(() => {
      setThreads((p) => p.map((t) => (t.id === threadId ? { ...t, messages: [...t.messages, { id: `r-${Date.now()}`, from: 'them', type: 'text', text: 'Ok bạn, bên mình kiểm tra kho rồi báo lại ngay nhé.', time: 'Vừa xong' }] } : t)));
    }, 800);
  };

  const sendCert = () => {
    const it = selectedItem;
    setThreads((p) => p.map((t) => (t.id === threadId ? {
      ...t, messages: [...t.messages, { id: `f-${Date.now()}`, from: 'me', type: 'file', fileName: `COA_${it.cat}_${it.certCode}.pdf`, summary: it.quality.map((x) => `${x.key} ${x.value}%`).join(' · '), time: 'Vừa xong' }],
    } : t)));
    showToast('Đã gửi phiếu kiểm định mẫu');
  };

  // ---------- 10 MÀN HÌNH ----------
  const renderRole = () => (
    <View>
      <View style={{ alignItems: 'center', paddingTop: 10, paddingBottom: 18 }}>
        <LogoMark size={78} />
        <T h style={{ fontSize: 24, color: C.forest, marginTop: 12, letterSpacing: -0.3 }}>Strawvolution</T>
        <T style={{ fontSize: 12.5, color: C.mute, marginTop: 2 }}>From Waste to Worth</T>
      </View>
      <T bold style={{ fontSize: 13, color: C.mute, marginBottom: 8, paddingHorizontal: 2 }}>Bạn tham gia với vai trò nào?</T>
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
                  <T h style={{ fontSize: 15 }}>{r.id}. {r.title}</T>
                  <T style={{ fontSize: 11.5, color: C.mute }}>{r.english}</T>
                </View>
                <T style={{ fontSize: 12.5, color: C.mute, marginTop: 2 }}>{r.shortDesc}</T>
                <T style={{ fontSize: 11.5, color: C.forest, marginTop: 3 }}>{r.connections}</T>
              </View>
              <View style={[st.radio, active && { borderColor: C.forest, backgroundColor: C.forest }]}>
                {active ? <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: '#fff' }} /> : null}
              </View>
            </Pressable>
          );
        })}
      </View>
      <Btn title={`Tiếp tục với vai trò ${role} (${currentRoleObj.title})`} onPress={() => go('home', 'home')} style={{ marginTop: 14 }} />
      <Btn title="Xem sơ đồ chuỗi tuần hoàn A–B–C–D" alt onPress={() => go('loop', 'home')} style={{ marginTop: 8 }} />
      <DemoFootnote text="Bản thử nghiệm (Demo data) · Có thể đổi vai trò bất cứ lúc nào." />
    </View>
  );

  const renderLoop = () => {
    const r = ROLES.find((x) => x.id === loopNode) || ROLES[0];
    const nodes = { A: { x: 64, y: 58 }, B: { x: 256, y: 58 }, C: { x: 256, y: 202 }, D: { x: 64, y: 202 } };
    return (
      <View>
        <Header title="Chuỗi tuần hoàn A–B–C–D" sub="Chạm từng điểm để xem vai trò" onBack={() => go('home', 'home')} />
        <Card style={{ alignItems: 'center', paddingVertical: 14 }}>
          <View style={st.loopCanvas}>
            <View style={st.loopRing} />
            <View style={st.loopCenter}>
              <Image source={{ uri: LOGO_URI }} style={{ width: 34, height: 34, marginBottom: 2 }} resizeMode="contain" />
              <T h style={{ fontSize: 11.5, color: C.forest }}>Strawvolution</T>
            </View>
            <SegmentLine x1={nodes.A.x} y1={nodes.A.y} x2={nodes.B.x} y2={nodes.B.y} color={C.ink} thickness={2.4} />
            <T bold style={{ position: 'absolute', left: 118, top: 32, fontSize: 10.5 }}>Thu gom bã mía ›</T>
            <SegmentLine x1={nodes.B.x} y1={nodes.B.y} x2={nodes.C.x} y2={nodes.C.y} color={C.ink} thickness={2.4} />
            <T bold style={{ position: 'absolute', left: 266, top: 120, fontSize: 10 }}>Giao C{'\n'}↓</T>
            <SegmentLine x1={nodes.C.x} y1={nodes.C.y} x2={nodes.D.x} y2={nodes.D.y} color={C.forest} thickness={2.4} />
            <T bold style={{ position: 'absolute', left: 112, top: 214, fontSize: 10.5, color: C.forest }}>‹ Sản phẩm xanh</T>
            {branchBA ? (<><SegmentLine x1={nodes.B.x - 18} y1={nodes.B.y + 24} x2={nodes.A.x + 18} y2={nodes.A.y + 24} color={C.gold} thickness={2} dashed /><T bold style={{ position: 'absolute', left: 114, top: 88, fontSize: 10, color: '#8A6315' }}>‹ Trả sợi về A</T></>) : null}
            {branchAD ? (<><SegmentLine x1={nodes.A.x} y1={nodes.A.y} x2={nodes.D.x} y2={nodes.D.y} color={C.forest} thickness={2} dashed /><T bold style={{ position: 'absolute', left: 6, top: 118, fontSize: 10, color: C.forest }}>A → D{'\n'}↓</T></>) : null}
            {ROLES.map((n) => {
              const p = nodes[n.id]; const active = loopNode === n.id;
              return (
                <Pressable key={n.id} onPress={() => setLoopNode(n.id)} style={[st.loopNode, { left: p.x - 29, top: p.y - 29, backgroundColor: active ? C.forest : C.surface, borderColor: active ? C.forest : C.ink, borderWidth: active ? 2.5 : 1.8 }]}>
                  <T h style={{ color: active ? '#fff' : C.ink, fontSize: 17, lineHeight: 19 }}>{n.id}</T>
                  <T style={{ color: active ? '#E5F2E1' : C.mute, fontSize: 8.5 }}>{n.english.slice(0, 7)}</T>
                </Pressable>
              );
            })}
          </View>
        </Card>
        <Card>
          <T h style={{ fontSize: 14.5, marginBottom: 8 }}>Nhánh linh hoạt</T>
          <View style={st.switchRow}>
            <View style={{ flex: 1, paddingRight: 8 }}><T bold style={{ fontSize: 13 }}>B → A · Trả sợi về nông dân</T><T style={{ fontSize: 12, color: C.mute }}>Hoàn trả sợi thừa để ủ phân, giữ ẩm gốc mía.</T></View>
            <Switch value={branchBA} onValueChange={setBranchBA} trackColor={{ false: C.line, true: '#DFC58B' }} thumbColor={branchBA ? C.gold : '#fff'} />
          </View>
          <View style={[st.switchRow, { borderTopWidth: 1, borderTopColor: C.line, paddingTop: 10, marginTop: 10 }]}>
            <View style={{ flex: 1, paddingRight: 8 }}><T bold style={{ fontSize: 13 }}>A → D · Mua thẳng từ nông dân</T><T style={{ fontSize: 12, color: C.mute }}>Người tiêu dùng đặt trực tiếp không qua trung gian.</T></View>
            <Switch value={branchAD} onValueChange={setBranchAD} trackColor={{ false: C.line, true: '#B8D4B0' }} thumbColor={branchAD ? C.forest : '#fff'} />
          </View>
        </Card>
        <Card>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
            <T h style={{ fontSize: 15 }}>{r.id} · {r.title}</T><Tag label={`${r.demoCount} (mẫu)`} />
          </View>
          <T style={{ fontSize: 12.5, color: C.mute }}>{r.shortDesc}</T>
          <T style={{ fontSize: 12.5, marginTop: 6 }}><T bold style={{ fontSize: 12.5 }}>Đầu ra: </T>{r.provides}</T>
          <T style={{ fontSize: 12.5, marginTop: 4 }}><T bold style={{ fontSize: 12.5 }}>Đầu vào: </T>{r.receives}</T>
        </Card>
        <DemoFootnote />
      </View>
    );
  };

  const renderHome = () => {
    const shortcuts = [
      ['cart', 'Mua bã mía', () => go('market', 'home')],
      ['plus', 'Đăng bán', () => { setSellOpen(true); go('market', 'home'); }],
      ['loop', 'Vòng A–D', () => go('loop', 'home')],
      ['map', 'Bản đồ xe', () => go('map', 'map')],
      ['box', 'Đơn hàng', () => go('orders', 'orders')],
      ['chat', 'Nhắn tin', () => go('chat', 'chat')],
      ['leaf', 'Chỉ số ESG', () => go('esg', 'home')],
      ['chart', 'Thống kê', () => go('stats', 'stats')],
    ];
    return (
      <View>
        <View style={st.brandRow}>
          <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
            <LogoMark size={42} />
            <View style={{ marginLeft: 10 }}>
              <T h style={{ fontSize: 17.5, color: C.forest }}>Strawvolution</T>
              <T style={{ fontSize: 11, color: C.mute }}>Vai trò {role} · {currentRoleObj.title}</T>
            </View>
          </View>
          <Pressable onPress={() => go('role')} style={st.roleSwitch}><T bold style={{ fontSize: 12 }}>Đổi bên {role}</T></Pressable>
          <Pressable onPress={() => showToast('Chưa có thông báo mới')} style={[st.iconBtn, { marginLeft: 6 }]}><SketchIcon name="bell" size={18} /></Pressable>
        </View>

        <Pressable onPress={() => go('market', 'home')} style={st.searchBar}>
          <SketchIcon name="search" size={18} color={C.mute} />
          <T style={{ color: C.mute, marginLeft: 9, flex: 1, fontSize: 13.5 }}>Tìm bã mía ẩm, khô, lên men, khu vực…</T>
        </Pressable>

        <View style={st.grid}>
          {shortcuts.map(([ic, l, fn]) => (
            <Pressable key={l} onPress={fn} style={st.shortcut}>
              <View style={st.shortcutBox}><SketchIcon name={ic} size={23} /></View>
              <T numberOfLines={1} style={{ fontSize: 11.5, marginTop: 6 }}>{l}</T>
            </Pressable>
          ))}
        </View>

        {activeOrder ? (
          <Card onPress={() => go('map', 'map')} style={{ paddingVertical: 12 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <View style={st.sketchWell}><SketchIcon name="truck" size={22} color={C.forest} /></View>
              <View style={{ flex: 1, marginLeft: 10 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                  <T h style={{ fontSize: 14 }}>Đơn {activeOrder.id}</T>
                  <Tag label={activeOrder.status} tone={activeOrder.step === 4 ? 'green' : 'gold'} />
                </View>
                <T style={{ fontSize: 12, color: C.mute, marginTop: 2 }}>{activeOrder.product} · {activeOrder.qtyLabel}</T>
              </View>
            </View>
            <View style={st.progressTrack}><View style={[st.progressFill, { width: `${(activeOrder.step / 4) * 100}%` }]} /></View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <T style={{ fontSize: 11.5, color: C.mute }}>{activeOrder.eta}</T>
              <T bold style={{ fontSize: 11.5, color: C.forest }}>Xem bản đồ xe ›</T>
            </View>
          </Card>
        ) : null}

        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 6, marginBottom: 4 }}>
          <T h style={{ fontSize: 15.5 }}>Mới đăng gần bạn</T>
          <Pressable onPress={() => go('market', 'home')}><T bold style={{ fontSize: 12.5, color: C.forest }}>Xem thêm ›</T></Pressable>
        </View>
        <T style={{ fontSize: 11.5, color: C.mute, marginBottom: 10 }}>Giá tham khảo bán lẻ (đ/kg) · Lấy số lượng lớn thường mềm hơn.</T>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 12 }}>
          {items.map((it) => (
            <Card key={it.id} onPress={() => openItem(it.id)} style={{ width: 196, marginRight: 10, padding: 11 }}>
              <MaterialThumb swatch={it.swatch} icon={it.icon} w="100%" h={82} label={`Sẵn ${it.stockTons} tấn`} />
              <T h style={{ fontSize: 14.5, marginTop: 9 }}>{it.name}</T>
              <T bold style={{ color: C.forest, fontSize: 13.5, marginTop: 2 }}>{fmt(it.lo)} – {fmt(it.hi)}đ/kg</T>
              <T numberOfLines={1} style={{ fontSize: 11.5, color: C.mute, marginTop: 3 }}>{it.seller}</T>
              <T style={{ fontSize: 11, color: C.mute, marginTop: 1 }}>{it.location} · ★ {it.rating}</T>
            </Card>
          ))}
        </ScrollView>

        <Card onPress={() => go('loop', 'home')} style={{ backgroundColor: C.bagasse, flexDirection: 'row', alignItems: 'center' }}>
          <View style={[st.sketchWell, { backgroundColor: C.surface }]}><SketchIcon name="loop" size={22} color={C.forest} /></View>
          <View style={{ flex: 1, marginLeft: 11 }}>
            <T h style={{ fontSize: 14 }}>Mô hình tuần hoàn A–B–C–D</T>
            <T style={{ fontSize: 12, color: C.mute, marginTop: 2 }}>Bật/tắt nhánh trả sợi B→A và mua thẳng A→D</T>
          </View>
          <T bold style={{ fontSize: 18, color: C.mute }}>›</T>
        </Card>
        <DemoFootnote />
      </View>
    );
  };

  const renderMarket = () => {
    const filtered = items.filter((it) => {
      const q = query.trim().toLowerCase();
      return (cat === 'all' || it.cat === cat) && (!q || it.name.toLowerCase().includes(q) || it.seller.toLowerCase().includes(q) || it.location.toLowerCase().includes(q));
    });
    return (
      <View>
        <Header title="Sàn bã mía" sub="Giá tham khảo bán lẻ (đ/kg)" onBack={() => go('home', 'home')}
          right={<Pressable onPress={() => setSellOpen(true)} style={[st.iconBtn, { backgroundColor: C.forest, borderColor: C.forest }]}><T bold style={{ fontSize: 20, color: '#fff', lineHeight: 22 }}>+</T></Pressable>} />
        <View style={st.searchInputBox}>
          <SketchIcon name="search" size={17} color={C.mute} />
          <TextInput value={query} onChangeText={setQuery} placeholder="Tìm loại bã mía, nhà máy, tỉnh..." placeholderTextColor={C.mute} style={st.searchInput} />
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 12 }}>
          {CATEGORIES.map((c) => (
            <Pressable key={c.id} onPress={() => setCat(c.id)} style={[st.chip, cat === c.id && st.chipActive]}>
              <T bold style={{ fontSize: 12.5, color: cat === c.id ? '#fff' : C.ink }}>{c.label}</T>
            </Pressable>
          ))}
        </ScrollView>
        {filtered.map((it) => (
          <Card key={it.id}>
            <Pressable onPress={() => openItem(it.id)} style={{ flexDirection: 'row' }}>
              <MaterialThumb swatch={it.swatch} icon={it.icon} />
              <View style={{ flex: 1, marginLeft: 12 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}><T h style={{ fontSize: 15 }}>{it.name}</T><Tag label={`${it.stockTons} tấn`} tone="green" /></View>
                <T style={{ fontSize: 12, color: C.mute, marginTop: 2 }}>{it.subtitle} · {it.location}</T>
                <T bold style={{ color: C.forest, fontSize: 14.5, marginTop: 5 }}>{fmt(it.lo)} – {fmt(it.hi)}đ/kg</T>
              </View>
            </Pressable>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 10, paddingTop: 9, borderTopWidth: 1, borderTopColor: C.line }}>
              <T style={{ flex: 1, fontSize: 12, color: C.mute }}>{it.seller} · ★ {it.rating}</T>
              <Btn alt title="Xem lô" onPress={() => openItem(it.id)} style={{ minHeight: 36, paddingVertical: 6, paddingHorizontal: 12, marginRight: 6 }} />
              <Btn title="Nhắn tin" onPress={() => go('chat', 'chat')} style={{ minHeight: 36, paddingVertical: 6, paddingHorizontal: 12 }} />
            </View>
          </Card>
        ))}
        <DemoFootnote text="Giá tham khảo bán lẻ (đồng/kg), mua số lượng lớn thường thấp hơn · Demo data." />
        <Modal visible={sellOpen} transparent animationType="slide" onRequestClose={() => setSellOpen(false)}>
          <View style={st.modalBg}>
            <View style={st.modalCard}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}><T h style={{ fontSize: 17 }}>Đăng bán bã mía</T><Pressable onPress={() => setSellOpen(false)}><T bold style={{ fontSize: 19 }}>✕</T></Pressable></View>
              <T style={{ fontSize: 12, color: C.mute, marginBottom: 10 }}>Lưu tạm để dùng thử giao diện (Bước 2 sẽ nối Supabase).</T>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 10 }}>
                {['Bã mía ẩm', 'Bã mía khô', 'Bã mía lên men'].map((n) => (
                  <Pressable key={n} onPress={() => setNewName(n)} style={[st.chip, { marginRight: 0 }, newName === n && st.chipActive]}>
                    <T bold style={{ fontSize: 12, color: newName === n ? '#fff' : C.ink }}>{n}</T>
                  </Pressable>
                ))}
              </View>
              <T bold style={{ fontSize: 12, marginBottom: 4 }}>Sản lượng (tấn)</T>
              <TextInput value={newTons} onChangeText={setNewTons} keyboardType="numeric" style={st.modalInput} />
              <T bold style={{ fontSize: 12, marginTop: 10, marginBottom: 4 }}>Tỉnh / Khu vực</T>
              <TextInput value={newLoc} onChangeText={setNewLoc} style={st.modalInput} />
              <Btn title="Đăng tin" onPress={publishListing} style={{ marginTop: 14 }} />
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
        <Header title={it.name} sub={it.seller} onBack={() => go('market', 'home')} />
        <MaterialThumb swatch={it.swatch} icon={it.icon} w="100%" h={138} label={`${it.name} · ${it.location}`} />
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginVertical: 12 }}>
          <View style={{ flex: 1, marginRight: 8 }}>
            <T h style={{ fontSize: 21, color: C.forest }}>{fmt(it.lo)} – {fmt(it.hi)}đ/kg</T>
            <T style={{ fontSize: 12, color: C.mute, marginTop: 2 }}>Giá tham khảo bán lẻ · Mua sỉ thường thấp hơn</T>
          </View>
          <Tag label={`Còn ${it.stockTons} tấn`} tone="green" />
        </View>
        <Card>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}><SketchIcon name="shield" size={18} color={C.forest} /><T h style={{ fontSize: 14.5 }}>Phiếu kiểm định chất lượng</T></View>
            <Tag label={it.certCode} />
          </View>
          {it.quality.map((q) => (
            <View key={q.key} style={{ paddingVertical: 8, borderTopWidth: 1, borderTopColor: C.line }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}><T style={{ fontSize: 13 }}>{q.key}</T><T style={{ fontSize: 12.5, color: C.mute }}>Chuẩn {q.standard} · <T bold>{q.value}%</T></T></View>
              <View style={st.progressTrack}><View style={[st.progressFill, { width: `${q.pct}%` }]} /></View>
            </View>
          ))}
        </Card>
        <Card style={{ marginBottom: 14 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}><T h style={{ fontSize: 14.5 }}>Chọn khối lượng</T><Tag label={fmtQty(qty)} tone="gold" /></View>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {QUANTITIES.map((opt) => (
              <Pressable key={opt.kg} onPress={() => setQty(opt.kg)} style={[st.chip, { marginRight: 0 }, qty === opt.kg && st.chipActive]}>
                <T bold style={{ fontSize: 12.5, color: qty === opt.kg ? '#fff' : C.ink }}>{opt.label}</T>
              </Pressable>
            ))}
          </View>
        </Card>
        <DemoFootnote text="Kết quả kiểm định & giá bán chỉ là dữ liệu mẫu (Demo data)." />
      </View>
    );
  };

  const renderOrders = () => {
    const steps = ['Đặt hàng', 'Xác nhận', 'Vận chuyển', 'Hoàn thành'];
    const filters = ['Tất cả', 'Đang xử lý', 'Đang vận chuyển', 'Hoàn thành'];
    const list = orders.filter((o) => orderFilter === 'Tất cả' || o.status === orderFilter);
    return (
      <View>
        <Header title="Giao dịch của tôi" sub={`${orders.length} đơn hàng`} />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 12 }}>
          {filters.map((f) => (
            <Pressable key={f} onPress={() => setOrderFilter(f)} style={[st.chip, orderFilter === f && st.chipActive]}>
              <T bold style={{ fontSize: 12, color: orderFilter === f ? '#fff' : C.ink }}>{f}</T>
            </Pressable>
          ))}
        </ScrollView>
        {list.map((o) => (
          <Card key={o.id}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}><T h style={{ fontSize: 15 }}>Đơn {o.id}</T><Tag label={o.status} tone={o.step === 4 ? 'green' : o.step === 3 ? 'gold' : 'blue'} /></View>
            <T style={{ fontSize: 13, marginTop: 4 }}>{o.product} · <T bold>{o.qtyLabel}</T></T>
            <T style={{ fontSize: 12, color: C.mute, marginTop: 2 }}>{o.route} · {o.eta}</T>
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
              {o.step < 4 ? <Btn alt title="Cập nhật bước tiếp" onPress={() => advanceOrder(o.id)} style={{ flex: 1, minHeight: 38, paddingVertical: 7 }} />
                : <Btn alt title="Xem bản đồ" onPress={() => go('map', 'map')} style={{ flex: 1, minHeight: 38, paddingVertical: 7 }} />}
              <Btn title="Nhắn tin" onPress={() => go('chat', 'chat')} style={{ minHeight: 38, paddingVertical: 7, paddingHorizontal: 14 }} />
            </View>
          </Card>
        ))}
        <DemoFootnote text="Dữ liệu đơn hàng mẫu (Demo data) · Nhấn 'Cập nhật bước tiếp' để thử." />
      </View>
    );
  };

  const renderChat = () => {
    const th = threads.find((t) => t.id === threadId) || threads[0];
    return (
      <View>
        <Header title="Trao đổi đối tác" sub={`${th.name} · ${th.online ? 'Đang hoạt động' : 'Ngoại tuyến'}`} />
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
                <T style={{ fontSize: 13.5, lineHeight: 19 }}>{m.text}</T>
                <T style={{ fontSize: 10, color: C.mute, alignSelf: 'flex-end', marginTop: 3 }}>{m.time}</T>
              </View>
            )
          )}
        </Card>
        <Pressable onPress={sendCert} style={st.certBtn}><SketchIcon name="doc" size={16} color={C.forest} /><T bold style={{ fontSize: 12.5, color: C.forest, marginLeft: 6 }}>Đính kèm phiếu kiểm định mẫu (PDF)</T></Pressable>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <TextInput value={draft} onChangeText={setDraft} onSubmitEditing={sendMsg} placeholder="Nhập tin nhắn…" placeholderTextColor={C.mute} style={st.chatInput} />
          <Pressable onPress={sendMsg} style={st.sendBtn}><SketchIcon name="send" size={18} color="#fff" /></Pressable>
        </View>
        <DemoFootnote text="Tin nhắn minh hoạ (Demo data) · Bước 2 sẽ nối chat realtime." />
      </View>
    );
  };

  const renderMap = () => {
    const MAP_H = 340; const MAP_W = mapWidth;
    const facMap = {}; FACILITIES.forEach((f) => { facMap[f.id] = f; });
    const roleRoutes = MAP_ROUTES.filter((r) => r.fromRole === mapScopeRole || r.toRole === mapScopeRole);
    const activeRoutes = mapRoute === 'ALL' ? roleRoutes : roleRoutes.filter((r) => r.id === mapRoute);
    const facIdSet = {}; activeRoutes.forEach((r) => { facIdSet[r.from] = true; facIdSet[r.to] = true; });
    const visibleFacs = FACILITIES.filter((f) => facIdSet[f.id]);
    const activeRouteIds = {}; activeRoutes.forEach((r) => { activeRouteIds[r.id] = true; });
    const visibleTrucks = INITIAL_TRUCKS.filter((tr) => activeRouteIds[tr.routeId]);

    const focusedTruck = (selectedMapItem?.type === 'truck' && visibleTrucks.find((t) => t.id === selectedMapItem.data?.id)) || visibleTrucks[0];
    const focusedRoute = focusedTruck ? activeRoutes.find((r) => r.id === focusedTruck.routeId) || activeRoutes[0] : activeRoutes[0];
    const focusedFrom = facMap[focusedRoute.from];
    const focusedTo = facMap[focusedRoute.to];
    const focusedProg = focusedTruck ? (focusedTruck.start + tick * focusedTruck.speed) % 1 : 0.5;

    const avgLat = visibleFacs.reduce((s, f) => s + f.lat, 0) / Math.max(1, visibleFacs.length);
    const avgLng = visibleFacs.reduce((s, f) => s + f.lng, 0) / Math.max(1, visibleFacs.length);
    const centerW = toWorldPx(avgLat, avgLng, mapZoom);
    const originX = centerW.x - MAP_W / 2; const originY = centerW.y - MAP_H / 2;
    const project = (lat, lng) => { const w = toWorldPx(lat, lng, mapZoom); return { x: w.x - originX, y: w.y - originY }; };

    const tiles = [];
    for (let tx = Math.floor(originX / TILE_SIZE); tx <= Math.floor((originX + MAP_W) / TILE_SIZE); tx++) {
      for (let ty = Math.floor(originY / TILE_SIZE); ty <= Math.floor((originY + MAP_H) / TILE_SIZE); ty++) {
        tiles.push({ key: `${mapZoom}-${tx}-${ty}-${satellite ? 'y' : 'm'}`, left: tx * TILE_SIZE - originX, top: ty * TILE_SIZE - originY, uri: getTileUrl(tx, ty, mapZoom, satellite) });
      }
    }

    return (
      <View>
        <Header title={`Bản đồ giao hàng · Bên ${mapScopeRole}`} sub={`${visibleFacs.length} cơ sở · ${visibleTrucks.length} xe đang chạy`} onBack={() => go('home', 'home')} />
        <View style={st.segWrap}>
          {['A', 'B', 'C', 'D'].map((r) => (
            <Pressable key={r} onPress={() => { setMapScopeRole(r); setMapRoute('ALL'); setSelectedMapItem(null); setMapZoom(r === 'C' || r === 'D' ? 9 : 8); }} style={[st.segItem, mapScopeRole === r && { backgroundColor: C.forest }]}>
              <T bold style={{ fontSize: 12.5, color: mapScopeRole === r ? '#fff' : C.ink }}>Map {r}</T>
            </Pressable>
          ))}
        </View>
        <T style={{ fontSize: 11.5, color: C.mute, marginBottom: 10 }}>{ROLE_MAP_DESC[mapScopeRole]}</T>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 10 }}>
          <Pressable onPress={() => setMapRoute('ALL')} style={[st.chip, mapRoute === 'ALL' && st.chipActive]}><T bold style={{ fontSize: 12, color: mapRoute === 'ALL' ? '#fff' : C.ink }}>Tất cả ({roleRoutes.length})</T></Pressable>
          {roleRoutes.map((r) => (
            <Pressable key={r.id} onPress={() => setMapRoute(r.id)} style={[st.chip, mapRoute === r.id && st.chipActive]}>
              <T bold style={{ fontSize: 12, color: mapRoute === r.id ? '#fff' : C.ink }}>{r.from} → {r.to}{r.dashed ? ' · linh hoạt' : ''}</T>
            </Pressable>
          ))}
        </ScrollView>

        <Card style={{ padding: 6 }}>
          <View onLayout={(e) => { const w = Math.round(e.nativeEvent.layout.width); if (w > 200 && w !== mapWidth) setMapWidth(w); }} style={{ width: '100%', height: MAP_H, borderRadius: 10, overflow: 'hidden', backgroundColor: '#DCE5D5', position: 'relative' }}>
            {tiles.map((t) => <Image key={t.key} source={{ uri: t.uri }} style={{ position: 'absolute', left: t.left, top: t.top, width: TILE_SIZE, height: TILE_SIZE }} resizeMode="cover" />)}

            {focusedTruck ? (
              <View style={st.tiktokTopBanner}>
                <SketchIcon name="truck" size={18} color={C.forest} />
                <View style={{ flex: 1, marginLeft: 8 }}>
                  <T bold numberOfLines={1} style={{ fontSize: 11.5 }}>{focusedTruck.id}: {focusedFrom.name} → {focusedTo.name}</T>
                  <T numberOfLines={1} style={{ fontSize: 10.5, color: C.forest }}>Đang giao ({Math.round(focusedProg * 100)}%) · Dự kiến {focusedTruck.eta} · {focusedRoute.distance}</T>
                </View>
              </View>
            ) : null}

            {visibleTrucks.map((tr) => {
              const r = activeRoutes.find((x) => x.id === tr.routeId); if (!r) return null;
              const fa = facMap[r.from]; const fb = facMap[r.to];
              const prog = (tr.start + tick * tr.speed) % 1;
              const pa = project(fa.lat, fa.lng); const pb = project(fb.lat, fb.lng);
              const pt = project(fa.lat + (fb.lat - fa.lat) * prog, fa.lng + (fb.lng - fa.lng) * prog);
              const isFocus = focusedTruck && focusedTruck.id === tr.id;
              return (
                <React.Fragment key={`l-${tr.id}`}>
                  <SegmentLine x1={pt.x} y1={pt.y} x2={pb.x} y2={pb.y} color={r.color} thickness={isFocus ? 3.2 : 2} dashed opacity={isFocus ? 0.72 : 0.42} />
                  <SegmentLine x1={pa.x} y1={pa.y} x2={pt.x} y2={pt.y} color={r.color} thickness={isFocus ? 4.2 : 2.8} opacity={isFocus ? 1 : 0.72} />
                </React.Fragment>
              );
            })}

            {visibleFacs.map((f) => {
              const p = project(f.lat, f.lng);
              const isFrom = focusedRoute && focusedRoute.from === f.id;
              const isTo = focusedRoute && focusedRoute.to === f.id;
              return (
                <Pressable key={f.id} onPress={() => setSelectedMapItem({ type: 'fac', data: f })} style={{ position: 'absolute', left: p.x - 48, top: p.y - 17, width: 96, alignItems: 'center', zIndex: isFrom || isTo ? 20 : 10 }}>
                  {isFrom || isTo ? <View style={{ backgroundColor: isFrom ? C.forest : C.blue, borderRadius: 5, paddingHorizontal: 5, paddingVertical: 1, marginBottom: 2 }}><T bold style={{ fontSize: 8.5, color: '#fff' }}>{isFrom ? 'Lấy hàng' : 'Giao đến'}</T></View> : null}
                  <View style={[st.mapPin, { backgroundColor: f.color, borderColor: '#fff', borderWidth: 2 }]}><T h style={{ fontSize: 10.5, color: '#fff' }}>{f.id}</T></View>
                  <View style={{ backgroundColor: 'rgba(252,251,246,0.95)', borderRadius: 5, paddingHorizontal: 5, paddingVertical: 1, marginTop: 2, borderWidth: 0.6, borderColor: C.line }}><T bold numberOfLines={1} style={{ fontSize: 9 }}>{f.name}</T></View>
                </Pressable>
              );
            })}

            {visibleTrucks.map((tr) => {
              const r = activeRoutes.find((x) => x.id === tr.routeId); if (!r) return null;
              const fa = facMap[r.from]; const fb = facMap[r.to];
              const prog = (tr.start + tick * tr.speed) % 1;
              const p = project(fa.lat + (fb.lat - fa.lat) * prog, fa.lng + (fb.lng - fa.lng) * prog);
              const isFocus = focusedTruck && focusedTruck.id === tr.id;
              return (
                <Pressable key={tr.id} onPress={() => setSelectedMapItem({ type: 'truck', data: tr })} style={{ position: 'absolute', left: p.x - 60, top: p.y - (isFocus ? 48 : 34), width: 120, alignItems: 'center', zIndex: isFocus ? 35 : 22 }}>
                  <View style={[st.truckBubble, isFocus && { backgroundColor: C.ink, borderColor: '#fff' }]}>
                    <T bold numberOfLines={1} style={{ fontSize: 9.5, color: isFocus ? '#fff' : C.ink }}>{tr.id} · {r.from}→{r.to} ({Math.round(prog * 100)}%)</T>
                  </View>
                  <View style={[st.truckDot, isFocus && { backgroundColor: C.surface, borderColor: C.forest, width: 32, height: 32, borderRadius: 16 }]}>
                    <SketchIcon name="truck" size={isFocus ? 17 : 14} color={isFocus ? C.forest : '#fff'} stroke={1.6} />
                  </View>
                </Pressable>
              );
            })}

            <View style={{ position: 'absolute', right: 8, bottom: 10, gap: 6, zIndex: 40 }}>
              <Pressable onPress={() => setMapZoom((z) => Math.min(11, z + 1))} style={st.mapCtrlBtn}><T bold style={{ fontSize: 16 }}>+</T></Pressable>
              <Pressable onPress={() => setMapZoom((z) => Math.max(7, z - 1))} style={st.mapCtrlBtn}><T bold style={{ fontSize: 16 }}>−</T></Pressable>
              <Pressable onPress={() => setSatellite((s) => !s)} style={[st.mapCtrlBtn, satellite && { backgroundColor: C.forest, borderColor: C.forest }]}><T bold style={{ fontSize: 9.5, color: satellite ? '#fff' : C.ink }}>{satellite ? 'BĐ' : 'VT'}</T></Pressable>
            </View>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 8, paddingHorizontal: 4 }}>
            <T style={{ fontSize: 11.5, color: C.mute }}>{satellite ? 'Ảnh vệ tinh' : 'Bản đồ đường'} · Zoom {mapZoom}</T>
            <View style={{ flexDirection: 'row', gap: 6 }}>
              <Pressable onPress={() => setMoving((m) => !m)} style={st.roleSwitch}><T bold style={{ fontSize: 11.5, color: C.forest }}>{moving ? 'Tạm dừng' : 'Tiếp tục'}</T></Pressable>
              <Pressable onPress={() => Linking.openURL(getGMapDir(focusedFrom, focusedTo))} style={st.roleSwitch}><T bold style={{ fontSize: 11.5 }}>Google Maps ↗</T></Pressable>
            </View>
          </View>
        </Card>

        {focusedTruck ? (
          <Card style={{ borderColor: C.forest }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}><SketchIcon name="truck" size={20} color={C.forest} /><T h style={{ fontSize: 15 }}>{focusedTruck.id} · {focusedTruck.plate}</T></View>
              <Tag label={focusedTruck.order} tone="gold" />
            </View>
            <T style={{ fontSize: 12.5, color: C.mute, marginTop: 4 }}>{focusedTruck.cargo} · Tài xế {focusedTruck.driver}</T>
            <View style={st.progressTrack}><View style={[st.progressFill, { width: `${Math.round(focusedProg * 100)}%` }]} /></View>
            <View style={{ marginTop: 4, gap: 6 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}><View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: C.forest, marginRight: 8 }} /><T style={{ fontSize: 12 }}><T bold style={{ fontSize: 12 }}>Đã lấy hàng: </T>{focusedFrom.name} ({focusedFrom.id})</T></View>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}><View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: C.gold, marginRight: 8 }} /><T style={{ fontSize: 12, color: C.forest }}><T bold style={{ fontSize: 12, color: C.forest }}>Đang đi ({Math.round(focusedProg * 100)}%): </T>Tuyến {focusedRoute.from} → {focusedRoute.to}</T></View>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}><View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: C.line, marginRight: 8 }} /><T style={{ fontSize: 12, color: C.mute }}><T bold style={{ fontSize: 12, color: C.ink }}>Dự kiến đến ({focusedTruck.eta}): </T>{focusedTo.name} ({focusedTo.id})</T></View>
            </View>
          </Card>
        ) : null}

        <Card>
          <T h style={{ fontSize: 14, marginBottom: 6 }}>Xe đang chạy của bên {mapScopeRole} ({visibleTrucks.length})</T>
          {visibleTrucks.map((tr) => {
            const r = MAP_ROUTES.find((x) => x.id === tr.routeId);
            const prog = Math.round(((tr.start + tick * tr.speed) % 1) * 100);
            const active = focusedTruck && focusedTruck.id === tr.id;
            return (
              <Pressable key={tr.id} onPress={() => setSelectedMapItem({ type: 'truck', data: tr })} style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 9, paddingHorizontal: 6, borderTopWidth: 1, borderTopColor: C.line, backgroundColor: active ? '#EDF3E4' : 'transparent', borderRadius: 6 }}>
                <SketchIcon name="truck" size={20} color={active ? C.forest : C.ink} />
                <View style={{ flex: 1, marginLeft: 10 }}>
                  <T bold style={{ fontSize: 13 }}>{tr.id} ({tr.plate}) · {r?.from} → {r?.to}</T>
                  <T style={{ fontSize: 11.5, color: C.mute }}>{facMap[r?.from]?.name} → {facMap[r?.to]?.name}</T>
                  <T style={{ fontSize: 11, color: C.forest }}>{tr.cargo} · Dự kiến {tr.eta}</T>
                </View>
                <Tag label={`${prog}%`} tone={active ? 'gold' : 'green'} />
              </Pressable>
            );
          })}
        </Card>

        <Card>
          <T h style={{ fontSize: 14, marginBottom: 6 }}>Cơ sở trên Map {mapScopeRole} ({visibleFacs.length})</T>
          {visibleFacs.map((f) => (
            <View key={f.id} style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 8, borderTopWidth: 1, borderTopColor: C.line }}>
              <View style={{ width: 28, height: 28, borderRadius: 14, backgroundColor: f.color, alignItems: 'center', justifyContent: 'center', marginRight: 10 }}><T bold style={{ fontSize: 10.5, color: '#fff' }}>{f.id}</T></View>
              <View style={{ flex: 1 }}><T bold style={{ fontSize: 12.5 }}>{f.name} · {f.area}</T><T style={{ fontSize: 11.5, color: C.mute }}>{f.stats}</T></View>
            </View>
          ))}
        </Card>
        <DemoFootnote text="Vị trí xe & cơ sở được mô phỏng trên nền Google Maps thật (Demo data)." />
      </View>
    );
  };

  const renderEsg = () => (
    <View>
      <Header title="Báo cáo ESG" sub="Tác động môi trường & cộng đồng" onBack={() => go('home', 'home')} />
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <Card style={{ flex: 1 }}><T style={{ fontSize: 11.5, color: C.mute }}>Bã mía tái sử dụng</T><T h style={{ fontSize: 20, color: C.forest, marginTop: 4 }}>1.260 tấn</T></Card>
        <Card style={{ flex: 1 }}><T style={{ fontSize: 11.5, color: C.mute }}>CO₂e ước tính giảm</T><T h style={{ fontSize: 20, color: C.blue, marginTop: 4 }}>945 tấn</T></Card>
      </View>
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <Card style={{ flex: 1 }}><T style={{ fontSize: 11.5, color: C.mute }}>Hộ nông dân tham gia</T><T h style={{ fontSize: 20, marginTop: 4 }}>142 hộ</T></Card>
        <Card style={{ flex: 1 }}><T style={{ fontSize: 11.5, color: C.mute }}>Nước tiết kiệm</T><T h style={{ fontSize: 20, marginTop: 4 }}>3.200 m³</T></Card>
      </View>
      <Card>
        <T h style={{ fontSize: 14.5, marginBottom: 14 }}>Điểm E / S / G (thang 100)</T>
        <View style={{ flexDirection: 'row', justifyContent: 'space-around' }}>
          {[['E', 'Môi trường', 86, C.forest], ['S', 'Xã hội', 79, C.gold], ['G', 'Quản trị', 82, C.blue]].map(([k, vi, sc, col]) => (
            <View key={k} style={{ alignItems: 'center', flex: 1 }}>
              <View style={{ width: 72, height: 72, borderRadius: 36, borderWidth: 6, borderColor: col, backgroundColor: C.bg, alignItems: 'center', justifyContent: 'center' }}><T h style={{ fontSize: 19 }}>{sc}</T></View>
              <T h style={{ fontSize: 13.5, color: col, marginTop: 6 }}>{k}</T><T style={{ fontSize: 11, color: C.mute }}>{vi}</T>
            </View>
          ))}
        </View>
      </Card>
      <Card>
        <T h style={{ fontSize: 14.5, marginBottom: 6 }}>Chỉ tiêu tuần hoàn</T>
        {[['Bã mía không bị đốt bỏ', 91, C.forest], ['Lô hàng có phiếu kiểm định', 84, C.leaf], ['Chuyến xe ghép tải tối ưu', 68, C.gold]].map(([l, p, col]) => (
          <View key={l} style={{ marginTop: 9 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}><T style={{ fontSize: 12.5 }}>{l}</T><T bold style={{ fontSize: 12.5, color: col }}>{p}%</T></View>
            <View style={st.progressTrack}><View style={[st.progressFill, { width: `${p}%`, backgroundColor: col }]} /></View>
          </View>
        ))}
      </Card>
      <DemoFootnote text="Số liệu ESG, CO₂e & điểm E/S/G là dữ liệu mẫu (Demo data)." />
    </View>
  );

  const renderStats = () => {
    const active = MONTHLY_VOL[statMonth];
    return (
      <View>
        <Header title="Thống kê" sub="Sản lượng & cơ cấu đối tác" />
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <Card style={{ flex: 1 }}><T style={{ fontSize: 12, color: C.mute }}>Tổng bã mía giao dịch</T><T h style={{ fontSize: 20, color: C.forest, marginVertical: 4 }}>1.260 tấn</T><T style={{ fontSize: 11.5, color: C.forest }}>+18% so với quý trước</T></Card>
          <Card style={{ flex: 1 }}><T style={{ fontSize: 12, color: C.mute }}>Số đơn hoàn tất</T><T h style={{ fontSize: 20, marginVertical: 4 }}>48 đơn</T><T style={{ fontSize: 11.5, color: C.forest }}>+25% so với quý trước</T></Card>
        </View>
        <Card>
          <T h style={{ fontSize: 14.5, marginBottom: 4 }}>Cơ cấu đối tác A–B–C–D</T>
          {[['A · Nông dân', 28, C.leaf], ['B · Thương lái / Nhà máy', 32, C.gold], ['C · Nhà sản xuất', 20, C.purple], ['D · Người tiêu dùng', 20, C.blue]].map(([l, v, col]) => (
            <View key={l} style={{ marginTop: 9 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}><T style={{ fontSize: 12.5 }}>{l}</T><T bold style={{ fontSize: 12.5 }}>{v}%</T></View>
              <View style={st.progressTrack}><View style={[st.progressFill, { width: `${v}%`, backgroundColor: col }]} /></View>
            </View>
          ))}
        </Card>
        <Card>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}><T h style={{ fontSize: 14.5 }}>Sản lượng theo tháng (tấn)</T><Tag label={`${active.month}: ${active.tons} tấn`} tone="gold" /></View>
          <View style={{ flexDirection: 'row', alignItems: 'flex-end', height: 145, marginTop: 12 }}>
            {MONTHLY_VOL.map((m, idx) => (
              <Pressable key={m.month} onPress={() => setStatMonth(idx)} style={{ flex: 1, height: '100%', alignItems: 'center', justifyContent: 'flex-end' }}>
                <T style={{ fontSize: 10.5, color: idx === statMonth ? C.forest : C.mute, marginBottom: 4 }}>{m.tons}</T>
                <View style={{ flex: 1, width: '100%', paddingHorizontal: 6, justifyContent: 'flex-end' }}>
                  <View style={{ height: `${Math.round((m.tons / 800) * 100)}%`, backgroundColor: idx === statMonth ? C.forest : '#B9CAAE', borderTopLeftRadius: 4, borderTopRightRadius: 4 }} />
                </View>
                <T bold={idx === statMonth} style={{ fontSize: 11.5, color: idx === statMonth ? C.forest : C.mute, marginTop: 4 }}>{m.month}</T>
              </Pressable>
            ))}
          </View>
        </Card>
        <Btn title="Xem chi tiết ESG Dashboard" onPress={() => go('esg', 'home')} />
        <DemoFootnote text="Số liệu thống kê 6 tháng gần nhất là dữ liệu mẫu (Demo data)." />
      </View>
    );
  };

  const screens = { role: renderRole, loop: renderLoop, home: renderHome, market: renderMarket, detail: renderDetail, orders: renderOrders, chat: renderChat, map: renderMap, esg: renderEsg, stats: renderStats };
  const showNav = view !== 'role';

  return (
    <View style={st.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={C.bg} />
      <View style={st.frame}>
        <ScrollView contentContainerStyle={{ padding: 15, paddingBottom: view === 'detail' ? 162 : showNav ? 88 : 28 }} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          {(screens[view] || renderHome)()}
        </ScrollView>
        {toast ? <View pointerEvents="none" style={[st.toastWrap, { bottom: view === 'detail' ? 144 : 78 }]}><View style={st.toast}><T style={{ color: '#FCFBF6', fontSize: 12.5 }}>{toast}</T></View></View> : null}
        {view === 'detail' ? (
          <View style={st.stickyBar}>
            <View style={{ flex: 1, marginRight: 8 }}>
              <T style={{ fontSize: 11, color: C.mute }}>Tạm tính ({fmtQty(qty)}) · Giá tham khảo</T>
              <T h numberOfLines={1} style={{ fontSize: 14, color: C.forest }}>{fmt(selectedItem.lo * qty)} – {fmt(selectedItem.hi * qty)}đ</T>
            </View>
            <Btn alt title="Chat" onPress={() => go('chat', 'chat')} style={{ minHeight: 42, paddingHorizontal: 14, marginRight: 8 }} />
            <Btn title="Đặt hàng" onPress={placeOrder} style={{ minHeight: 42, paddingHorizontal: 16 }} />
          </View>
        ) : null}
        {showNav ? (
          <View style={st.navBar}>
            {NAV_TABS.map((t) => {
              const active = tab === t.key;
              return (
                <Pressable key={t.key} onPress={() => go(t.key, t.key)} style={st.navItem}>
                  <SketchIcon name={t.icon} size={21} color={active ? C.forest : C.mute} stroke={active ? 2 : 1.6} />
                  <T bold={active} style={{ fontSize: 10.5, color: active ? C.forest : C.mute, marginTop: 3 }}>{t.label}</T>
                  {active ? <View style={{ width: 16, height: 2.5, borderRadius: 2, backgroundColor: C.forest, marginTop: 2 }} /> : <View style={{ height: 4.5 }} />}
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
  safe: { flex: 1, backgroundColor: C.bg, alignItems: 'center', paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight || 0 : Platform.OS === 'ios' ? 44 : 0 },
  frame: { flex: 1, width: '100%', maxWidth: 480, backgroundColor: C.bg },
  card: { backgroundColor: C.surface, borderColor: C.line, borderWidth: 1, borderRadius: 12, padding: 13, marginBottom: 10 },
  listGroup: { backgroundColor: C.surface, borderColor: C.line, borderWidth: 1, borderRadius: 12, overflow: 'hidden' },
  roleRow: { flexDirection: 'row', alignItems: 'center', padding: 13 },
  sketchWell: { width: 44, height: 44, borderRadius: 11, backgroundColor: C.bagasse, borderWidth: 1, borderColor: C.line, alignItems: 'center', justifyContent: 'center' },
  btn: { borderRadius: 10, paddingVertical: 12, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', minHeight: 45 },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  iconBtn: { width: 38, height: 38, borderRadius: 10, backgroundColor: C.surface, borderWidth: 1, borderColor: C.line, alignItems: 'center', justifyContent: 'center' },
  brandRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  roleSwitch: { backgroundColor: C.surface, borderColor: C.line, borderWidth: 1, borderRadius: 8, paddingHorizontal: 10, paddingVertical: 6 },
  radio: { width: 20, height: 20, borderRadius: 10, borderWidth: 1.8, borderColor: C.line, alignItems: 'center', justifyContent: 'center', marginLeft: 8 },
  searchBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: C.surface, borderColor: C.line, borderWidth: 1, borderRadius: 10, paddingVertical: 11, paddingHorizontal: 12, marginBottom: 14 },
  searchInputBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: C.surface, borderColor: C.line, borderWidth: 1, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 9, marginBottom: 10 },
  searchInput: { flex: 1, marginLeft: 8, fontSize: 13.5, color: C.ink, padding: 0 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 6 },
  shortcut: { width: '25%', alignItems: 'center', marginBottom: 13 },
  shortcutBox: { width: 50, height: 50, borderRadius: 13, backgroundColor: C.surface, borderWidth: 1, borderColor: C.line, alignItems: 'center', justifyContent: 'center' },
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
  modalCard: { backgroundColor: C.bg, borderTopLeftRadius: 18, borderTopRightRadius: 18, padding: 18, paddingBottom: 28 },
  modalInput: { backgroundColor: C.surface, borderWidth: 1, borderColor: C.line, borderRadius: 8, paddingHorizontal: 12, paddingVertical: 10, fontSize: 14, color: C.ink },
  toastWrap: { position: 'absolute', left: 16, right: 16, alignItems: 'center' },
  toast: { backgroundColor: C.ink, paddingHorizontal: 14, paddingVertical: 9, borderRadius: 8 },
  stickyBar: { position: 'absolute', left: 0, right: 0, bottom: 64, backgroundColor: C.surface, borderTopWidth: 1, borderTopColor: C.line, paddingHorizontal: 14, paddingVertical: 10, flexDirection: 'row', alignItems: 'center' },
  navBar: { position: 'absolute', left: 0, right: 0, bottom: 0, height: 64, backgroundColor: C.surface, borderTopWidth: 1, borderTopColor: C.line, flexDirection: 'row' },
  navItem: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});