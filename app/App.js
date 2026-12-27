// Strawvolution — Bản 1 FILE cho Expo Snack (copy dán thẳng vào App.js)
// Chỉ dùng 'react' và 'react-native' — không cần cài thêm thư viện nào.
// Slogan: "From Waste to Worth" | Dữ liệu mẫu (Bước 1)

import React, { useEffect, useState } from 'react';
import {
  View, Text, Image, ScrollView, Pressable, TextInput, Switch, Modal,
  StyleSheet, Platform, StatusBar, Linking,
} from 'react-native';

// Logo Strawvolution 320x320 mượt anti-aliased trên nền bã mía (#E8E0CB)
const LOGO_URI = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAUAAAAFACAMAAAD6TlWYAAAAYFBMVEXo4MvO4Vvn38rm38nl3snk3cjM2na02xG03Ay03Qqt1gqs1gqr1gqy2wit1wi21Tiq1Qqp1Aq/x5Oq1AijzROPuyGLqWJtpBhhkzZQgzc3exYpbxkdZRUOYAoJWQkEUgZ2BI8dAAAy00lEQVR42u1diZaiyBL1sBxA0ZdsImQC//+XL25E4goKFlpa05z3Zrp7quzyGvtyY7X69/x7/j3/nn/Pv+ff8+958DiTv9D5B9YVIq7n+67jTQPGXa1833P/ociy5PnnsHmTvsv37Vf7nvPfFjv7/l0/3e8PVbX3V77zWP72uq72+1S+1PtviiIJnrxtQFfppm0aXdetTllB7wPoVk1dm6Y1+kAoygfg/gcFzyPsDtq0janrsszzIAhK0+6dR2rsrtK2DvKiLBnFSkB0vP+GNjuuSJ5PckfYaUAXBCHwqE0R5XVbkRrffw1vte/KaBtFQUDfVTcdQOQX/ety6PoQLidND6SzxmIXMnZd15m62O2CsiE1vi9MpP7a5LtEsdQy9k2rRRD/MIakY2LyKgavyIMoSIBd23UNgUl/sN2oLChMs3+AoMdKHJZN0xiynGVRAMOOMKRv89y/jN5BA6wCkkeCowm7VuP3YRRtd5nabOKM1LjbO84DBKumiOpO11obfhH6AIAh/PjK8f8mejB6JHpQOyXgCZbATmWJIvjwJNug7g7+XWfsOmlTB0Wj8VrWBODFCENzIDF0/pJDYXnwU1JckrU8JJsFUTmBt1FH7ORRu6CCK3HviuCBRLDs6jDbbbdRuOYXbek1CcsK1tD7I/DBIpHmiuxFUUhvtOU3SuCR0hJ28eb6IUNYPkCQRJCsIIlqESaxSpLdNgr4pQ2JoSZrSBD6f0F3Ad+e7R7MXI8eJG+XXQne2RNnISPo3AsGqyaP8oa8MX8CSqkdMNR4/bJmCJ2/oLvpgVSXEAujvBAlg+jFyYDgXcggI3gnR/NJBMsoLCkg7D+GWGUkh0XddXXBEHpfDaHjseVrm7ogeYsgGx3LIURv8/BRpMWHe4mx61c62OX6BCC+K4m3AQXjgFC3hy9OkiF90F3D6kpiwdYpjLZqCnqsxUHV7e/YMUpH2mK7Wa9vhBcQ0odF//haLbbwQXfPhQ+au5n6xDtyEek4gsiIyzAZ1P9tmNdNXrbplwLoCXx1mbDwNV1TkhpznDzjUaSfTTruih2n0uvd4GuqJAwSsqLfKYFkeBg+wgxBS9exHGZJvJn5ZCFFyuOOxF/tm2KrxryQir4TQPiOlAKxMoiydWkogCnW0S5RmyeeJCraajQiZh2OktFv/loJTCvyF0EUJ9uc8g361W6+8B1l8ECOZDSn8E0dqj8GoOPvm4ZUNmbJQMJLsrhVTwKodkqb1HFHY2kKZEYBDErzfQBSbNFoMn7bDStttEb8ovPnEYyKZlSJ8ZeNv7QKav2FDmSVGlSZC8o8yPAluyikzOAi1p2pxEE5qsSoChbRHQCrr2wfp1yqZwwpak6S7TpXu2fxIyVO9JgnHo8E+VnX1UAM5H56vdWxVWfBkMQw2WzXm+cf+IIREXRXvh51wxRFmoFExln9YqHL890JyaV8xJ7FMA+2SbL5yZMF9YgfcRy3GnXDaps3twCS0O4pNnd/yb5JDu95D3F0fVFmmwtn2U9EcFs0h+F8xFtVdbCJR2JIZHJXwua4vm4I19XvIJimaT9SARzv/hCOK6XACpF0EGbqRyLYDmd0/upAcUw8pvrmpiSLAkTJ/QLvF+QvNa0xpuKZCt9q693WAzohTnpouKD1PIQIZQ6D75iSOZMPZ8McxVx3phzH1zqQavfbEUTMUJZljZmKrtXVPk09axjvgAiALYTbH+Qj9XBR4V4gSD6kujaBLIBRZlvPb/eulDhFocwQEI6YKrBDFQDxblGfIczD3ZPeRIVFM+iI7wAIsb3+HhJAUwdxnKGd934EKXEyeZao3W4bhTIOoGWowmd1dcfdMiCEO3lWj2NyxP5AUHwHQEQ/11IrnTz6FDNC17wdQa4eIe5HE0yhCxauGcRWH2S6Z7T+DqecVpwVJ8/GgkOl1XsSGNb6CnMZZ8jkBRlB/91e5Lx6pFSS7bYhg2haO93jjjkVkkInRY3wKX+MoLgaCAXHARyKAl0eqFF9oeztMshG8CpxUolab9kq6rblqYrR4R4us7bNc0JIkUwzUFnxRwEciAJ99iDJqdTYaP+98aCDsPUmJI4hiZHMahgeCRgRQ660Vs8JIbmEoXyOMNHDYYyC1bxAXIYK4/i83H23b/oSL0Jx/+D7U8kOU2q1wYDUamwyxfFXXC18Qgh3ia6GAKSfaCiQhgZfho6Ug1TNRekm477pO2doyOKYZLSugtIVT720LIbDDoWSUAghueN4fkJ8q8OuQ7lwPEmDfZ7JTK4qZe3+nWbQ47h//J0rBV0WMfRHxvRYCFszW43xZm+8JllVXYcDebbaBPrSB/snD3zeeb7bN307gOJUtphPac1+TAoRV+t2rhqTTpobaXHJrQ3WAxM2mf655MMDX7sbvOg7q/73VfhClct6HEIIYdVRYjLPEK5v68veWFvuRuH91WHoKykcbCvXe6sTmWC7VLLmWQ6GcLgG4Ow7U8zKS4ZaRDzcMVDSV9urNI4N4JCuZ2HZvc8MOmRxgmmVvSRmCGELh4qX9KGnhrzxDFcykpoNFmO4/uV4VynIULgT7wJt0jdFg65zt499/YYzgTBdDUUK9O7SmgzhTk03gkPFAVKJYQE8r8Ci8m/GUubofdHgMRee+pYJwhLjtoN6LIYwmFygGWhxDKVGIqwXBViJAMcsLkl2956UzkPMMENk8MPtorxsmmE99mAIyZVkUwEM6qtQ2htuykEAz77SEQeSjc6A5Vr7b2h/En7VDA0+Qhj2ejzQEiLTrvOp4QwqzJdvdCQTRt58JoBwIPdMdxa+JZz2OXgLZzeH4mQbFLrDwLgzEM/s28kISo/DuTCkSC3VQAx4lsUJfvcUR2Ie9/X4kR15prlGpjA/oHQ08CkLgtPEmrKzS39JvqG5VQkFv+ofTQYyEJ3fNTzJcKFiafzMk/ixHlsh9Adf2EyTQRWVl40RiQKTu314ev3m4WQO67zjvha/xhTB0/1xCGEFS3jrS/ilJyUlqGhduEtuMexus7Om8tyLV3/0+Qy1T5bHLw9/1BwnITTtUEPbykgyG0C0WW+DGMU9ZO9MvovHFiIbabksKn/Rz+YzFK8QDqmxWKnH82/XAPpDeRzKWPu5+Fm1919o/0wR/gw/WSEsocY39QUgUQe7eCaAjlfr9e5WgY+jXOL4pnzwSOheFgt6z/vfm3JhUGAuxRlAsHuM4BWApMFdeTVYFMdnCjwdPxbc7jx5XrQC4+tmAfnr1Vh3e/fG4QHBw6MyxTWATnUTRSdnw5gSOEw0PPFNB2C5AgLlH0WUbZZ5km1etwObwB6yrQef0iWAsi+c3RYGLBeIDbymfvCvciOOh/wtXAo/9saHgcke2/FJHsSBZwB6t5UNW192Z8vfnc79AgWYh5Ixt0VOrqT2h4rz5r4rpvd4CqRlyiW78gS9AXQQY88KHKRj4L8Av+68lbrEg03ggckeW/OM741oneXCNgtR6rhxfLabOLNK0U/faPcFDripNzu1Wfaxcyne7YdV3nMkGaoxFkCuBAY7eVSWZYlKpMvLE3VcJ5vXtJI+qLO0A9Em3yabpZ/huRR/VbUjWkdyliQZthbcMwu4zvM8SfI4BPVMRJmyVJbJGhxIb2ZupqjlKwqO71VLBTC3CJqb2Sj5vK6UWPEg2G4b0RPoY6TB6zxGHl3XII4q7aSLg859GczVm3iXm8OyRvChTv0cQe865TmvfGL6a4PxryDIZaTzNG6FOaXDXp5DVVXGNK3YVQpvdFNG2ezPnQV8yUBmvJO1lBbrgSabrXmT3G12UXgchm3azuhqPzp/6PvpXjw7qtR1sQm3c9dDE8wTLlhW5X2A51fcpiF4Fc04MsAHChM7ASsUd5hqP60H9BHq6bFFMvvm/YNhkovtvOGRobbpD6cQ5ndA5iJYX33kkPoqiMDMg6HNlqHzT/ORowrmOOf/Md1XnanzYNZI9k25cQkFzjabVyJ4y2vigxGr6EevLXZ2s8eZnD1ZspAyD2c07mWk1VtOgatXKvDZfN5lp9dJe0ZFx6aST8zv8ZqUbH3PadwvCaB3O0z3IgRveuXpYW85PX/CjMqLAbqdEU5L434hAF3XNzqIX4xfz2ty6Ujk7f+cVtajgBoJ3eRKyC7QiwE43O9a/sGnfj3asxyvMQnyfkYvcXcWqP+4iHpba3sJfiqJcvO6uQpnVjd7QQBloUe9GD3M9mMuvXnhaI8gOK0fu5wKDxV7F0fP0v3ptjm8crLHNkbUFIOcLOVEWABfGMIc0TvuN714psJMCcjixcKYgWLvsppLedo5bfGLJ8v8iSnBcnGg/zoXDPQiQe/xjueb2xKY71jEGstS9275IDA+beJY2fP8d0zWWtLuR0o8SLHwZBbclcuXUVWyYSo3JsvmutPb1vw4r38YywxSLDzrQvJtvLDwCbepsZvFbz4bgBLFQz+S3QzAPq/BQ5PvP/O650t075E9170UwUe1dTVEsfCsvC+qwSrZComlRCzvu53inSfYlX7APiVbFP4iPmvJOhYTwmLvi1XX9d+EnuOk5w6Bm3ihemACu0UK0rxUvVsIviRDyGeXN1e+8z6jt79gRJigVjvuOi+B32JRNPwudLcRYvv3LjZXjTlr8zrYK75bnlssjOapu0XqCOQ51ryzmb5V+HoJNEV9Vqz1R5bqrlpKi0SB+0Xy4GQXBqVuZfH67ZcpmBEqP0PQe2TZ1UJBzF0yqlnwrY/w/QJPGr8LjCL2dvA+1eXwJuPTMadeb9QPPW90lD7/Vyg4GcD1lmm8PWuZ7gK4XFPYHWQ2mZV1YLerttL3SwymYvKSLZe7XelV3etycxS9iAaPsjjMGUEt7qz7v80Lw+nyyC+nJBMou5eZTwWAP5noTTY4AmB+U/qOYqDO1r7uq/CCG68/A5C0d12aFhvW/m/SD5/IfXeWfvU+gAvuXP8IwAy7wbKg/rvszeAmkJJwwrvX7v3oDPPR1UIVjp8AmIV5ydr76zzN3mkLETTeJFwS16jRwbbFlv6fL2apOMRKa/oB18i4qWNLB8Kb53ijrF/3GFp/4L/me49tAPH7ZeN3aiMdSwe8xHXv7EN8uaC9RCAdz85E7CrmrxFc38SyJ33l/eF7hC0LM5A9VQ6MsxDLwN5nHMJjnsBT7UooKA7NOG/MouRPY2RK96vhssfqfsYtxqslMN5fGK3RqVO2slQMOruiD0KXCTeV3xjDXA6m7Na6GhtXPlsPWzKIn5UMYwGz2zsfc8eSB1PORQA7dnqEuCMLDpcjnj9PR7xHpcdB/AT7D7GAV5NRCFNGxm35BOrJ8vARX/fHXmQOwxhsCOqWq/TwISfweL3qwl9QKNgM80Ym5+c7HY/7Nv4COjyjKULypxk/0zTpyv0ID3IjbXFQlkNBYMLrdWQ0XY8vv+OMjP75jKC3mj6fj9ODPX61/wH3i0CFooP1tbSF2xH8at+1SbAD9LrGND/urvNszLSZTh4SJ/z29Pfqj1Bhjxffb/RnaGcpY+JAEbx0f6gaHJAuzAJsjI5f6WluhHwY8Eu7umrTT3DDo0yfA8oTll1b2U3FtiHwyjzIl8DvijH9ngHEoozDtDm6+oSL5rJeNdH6hKXR9MiqbJEH4TZa6j6B7O1OGumsmbgpoFjf8T4BPzM9BIuDzWa9Xgd4ou0u2cmVFn+ZH2TKmpLiJJPALsgaf8AJRmG4mRGBbcAXAPbwTCWohix2J2jaopxlqcKa/vpEZnD3ZV+Ln8sMLc/MlXEj0XR7f7lFpcdz2bgaqn1eT83CunqMjvvaU2QOb2s/1ZEl7c2ZptRZcNn14Vx2wgzWMn0c1o99CCnYKxcamOnkEKj5tWCMQJUNDqUtWAvmdfX7IzLMdyb+GgD6Dz8Sv34hySEz7dTzR+MVCMPLF7QiXHaudxyaWEC+kTXlji8YORpTvUqJXech0+zY7DEmyPTeWbyR6Al3cHxnJNv0CyW8IHDXCDIFV1G/Klh0HWc/myCDN35yO8PzglaErKdkd4ZJDitP12BAVA+549imgkf7JQPS9OYPM+XPXj7ph2dfkUQ57j3eNuH56YvXfL/ojgiiz6iDcFKw84yyCKf89OX+RNm1gU6GZ50X6cWduEqGIfrew835k6EuxTYsXwKgMKxPxU9licKmI++s3Ln+tFxkP9KLCWECj0UHdbez4EqJMShfwBfu9AzrU86cQPRA5iN7orzx89IKCCM4fPODQz//OEoova0xdCyBwMLENjb9sAzh8UPsss02wuExaK6g9/oZlHHtANHU+SihdFdHfJnjYM0lWZbYxv6Aj4gWY8UHGHdRxDRSfFFVNh3fsrPCCB4GGIBiBtCcSg7CATPoZG2ndFleFhsp8G2mQWaTmBnz1G67tRRcNVMhHfYpH1l/1/yYcPHlNzVeUWFdng8AlN3BcwYvr7CzWZSXpf9kcB2MPt44hqTJkxBuzJjHyB3Zy5ojFdJ7Nx1JKfedvrkCl1FMcnlhSSlCcLAe1A+b7db1oqmISx8MnFyyW9OD0tR2KzyDAWQOyAl72TkFl++/u/Pl2PNRl3oCj+BfzqPHO7m87d/IiZ23xb3aBcMYxEZ1HhJWXBTN8RQFUANummQOjHmX58zdX9oZ4GOOF55O8dDYweRrdRZiYcLtZkTGwdUPqPqElHnej1U1ukZJnv6P4rwBC2NDj9G6Oghjnv3bXN//zaFZHHPsTHHuS8QjXHMryJDWVV3oWN9ebKf+mN7sq9MjfJYpnvNJDR8MXL9eLO+JvIKjJYx5udFv6sv+pxTG04vkElTAXBlbbCN3ArauEDM6nzFuIscccSM92PZ6nPCt0Op6ZIIHVduL8oasqcXHAsSSPxV4BT0By+dnFtHgbwhh0UPIg58D9BQqC1Ee35927k8XTePgReWEr3gcl28rM7FmLIFMmzJBirqdlrYlXu8SQHHd7uq/+niWFTIPd4myIjjUOsHAdNkwhHDI/uqgpcs8w4t4f1JOnSOEEUEoXSXMkiUD264EIXsTzIv1A4eDJ4LH04y/+LgnCLcJn1DFNONtsQFMHfmxXnncQFZM5v64gez4afpXbSW5Bo8hJHfC5ztGmhEEIUmhVMyPc/+4xzChosU87+mfNZZknhyQDJNHZi7tfVsNloMFQt2aw3FNTU6q+A8/I59yiv3HDF2/BMIVQ1gGGLED4/5gQZ0Zi1A772ks4kmRIDf7bs+B/y1vAlu4J+kqD6Rsh3bsTHCc7JhxrO/RZxMiQeb7e0X1+uNsIcWFVWsaDmbqzRhfM2jHon7mVnYn3Qc1XG3yqPjTOnz0yBBDnTqDJcPzLmI8maAKvUAM6S7FQvLZmoyqi5+K22zOEuW7BEt3h9HdlfRSF+PB+Xgx9Llo7dmS4cPzCQ+A4SYHZtSW43H5hhxZLNce5xOiOJlAMuc9wo+eoK7+U2mzpCi6DB4cQeQ6ojNWM+MmEdvSm2vMfxEz//h4notFqX2NgteTOuz1zPfqNHzj/4dEcEU4pqnuuvuzwWOTXI7HtxeOSzKLV18/8EmPd7V4XaUypmsbTelJ/IDrdaC11DcNTi0WtRAh4se631XaNDWfdrPrKrKvEgfBpOH+69yQfJApz/MZKR66fxlA09RFHqyTPN6s0cvGdcHtTmUPQ0Fduec1LecofpeN08UvDX5Y+LJKD6bRZREAtizhR00Y0lOXRF8YMBP/fZkMqvXSkyCfhyAnw7B6eQDhQ86m1MNTsEy0dNRN1PwPHEHeZIJBXf1tLyK3s/aV6QBika9Fh9cqyxK+WxuPUUTVvXVz0amCKRjIYbKwNn+9h+fyhKJPIGps25IbKQhHMYdbgnKtejCT82dnqZZ641eEpyxanU+P/PlQenUcU8TOcqVN2zY4tsr+OM8TwVLcy+kJI3DSnforQXQ6g3lGNy6XBv8LoTSuXFp/QDDuq0ozko09XFuXtw/pMA87sPE7H7lZJ9l6aW72Lykp+KeBY6QkaR9fy9gUT03J0wJZLGdI6HJu/OJtXq7PV1H+IwWZMxgxo+LeFAkY0eOD3HnFszZFcHnENgnrUyIYg3HoPznH4PTDUTweNVg99frIWV0FOO0ZSR26yP/ZSZobRM8ex+FbAbehCzgszjbleQ77H4CDaSBuXkZJfFtsbc4oD+YCSJ8Sl9ZcVgH/7yo/+r5DuwlZUF/UwqYD6Hi/Nf78K3VYWY1OBso03QXdyjQAnaOscRAllTV69n81CMe9jUH8SIG7Cxr/xwC6Qnl1DON5wLyWp9H+n5RJHnwZYARhFq5LshUG8F7IxBzvjF0riSTnPwG2a8oalDZ/UwCrIW4XBQPYXt4iysbDGEdEL00PFrsil4Rxt9v2x+v+ZiECOw/1wG5gFpZdc3k3Crwqg12RYwmDlBZ8YXkQEHIbLljgApaxF7D+aO2hGlJg9Oqa7pL1ReZZ/VuHu+JCpOkaC95uI5Vcpfrza++9gPVmAWwHqPWAn7lmLRmoxjjscFGCbLmMS+Blia07Kj5j0pDweb9xhOh9IcwAHQ3OfmhzTTYF7tiLUMTtZa/VEL1oG59aCPYKDF/Acvy/GxK6Q0frkpDwq24Y9y4HtJjawE+rhmSvsKJ3Rd4kZ0z8v1x+GOJYjjMwmR5u1iVgAo8+BMLngKLT1ORvsSOgrpZ7yqY9/NIFrPcC2FybQGYi3jd1EKub/nF/Ucpn4YPXEPSuc+igNN2vX4F5E4DmSlMZv7S55Rw9ajAPIfI4cRGE69vOqQr7BUff+08AeCGBkLOKr8gng9xcrJPpgVw0VlNUogYH5jrTb1V7fxxDx7m0gcKEPcA7KUc+2IWw7hbBreoeAcRef9eAT+KcjcP7ixLpMldPfB6/1OlQbofSDBoint3OG4OPEYzCPC9LsCPI/WyWQ6fPmP+UX/EuCIJRQMCqUzmAHxZQPNc/NBq6m6m7bE7xrufUASMRJyL0Nx16ogn374iie8Ezr4K6S4fIRpOICZ29ld/eNJ5GiImYUIwZxbSkwqmwJ1Q9in+kRO2d8Sywn/BviYspMrT4uR5vKD+eXT/SOxGIXIyp96kmq0hwgudpn1q2ne8vW4Nb1CIW75JBBU52YSH4yQhY25TrKJvIbSe8gEyrWFUazoetIyiLUqZw/Xpt9qQgrayf8K8UGLthOd8X8qzO8+xbEawn0/MyhmucRz0cDMkvFLu3jkcX8+VKXGMWELO+zuG8thBDBTmrONH3IInbywjDdIJKu+XY6j0vAK13lnms6ayb/mp7KE25KNvlzb4/v8XzW9nWKt8loy7mfw+Y/53DEU2fBUNY7SuevGbOSksceBDiwO8VQ3fF89DgPpLiFoch4kJlQ/vK1vMMK3MnzWGZ5TPRjdmDHy/MWLO3Yf93wB5+bYDo8GCHLijXRV5CSYcwhR1pJb3bOvbKY2W8dMe7TZYl44Oc5I4iEsID+WPLBauE/pN0ua3231y78bg60FTMCbULOIlojSVG9IeHaUQIL+bQcYoh4sH2kelsxTxAVVqdOOIJ7y3T9wqDqut9qxajtJyCTCEL667aW2o/SzUzJLY+b0KcLdWqqOBZziJPML+5i7OBgNseubjgI1bJRlp3JJyrNx6z5IETy650Gdp5nufNV2MK8iqdxNuCK6Eroae7J7aO8PD1aoz5wc5glFPXclGFUr7kWp8pKi8MI3jRchY3LcwsL1dkx72ByPH7USvPe9oS+k5Vh5nwUPgTkgRHCKOP20wgZT3IPSTTNdLgDLc3VQe5nXRdsQCPOVqgL74nTe/y+OIyJXmaO+0fZp57guaFJFfXeRA8opG/tITWp/Y11zaVz5NR5C7xLYZIGQ8DKaPiLrIosvcCseszR4eQ48lnczF80k8782Oe2cpCi85QslpN3+0X1uOemZnZp/y+7AdZJM+kGcMLn5KFVZemA1uQzMwizahlhfA48cSfrG674+x9kWMdJAiP4/dBgNjq2at86YHEd9YMBtNp2p3i0+4szDO/SMqrPyggnrVYYC01Lm5GQxRLIYU6dbrctRjH6yeeePujYeQItoC3kbbb3Q4Mw9lp6cN2dJznnPFq7j1Q/4zb+mLpCTrjcPOOWYHCswKErfsMLuKqBNlju9A5IEEPJsXuH/HwBLZm1krJ+tHlVLOK5JjOk4M89JY9f7bm+4eebioJ6kvjIfX8dG+w+R32tjDe5VpfXh0+t5GZfRM/ze5kcALgydpRrgDdWo0vEXKUxR/eO0P6s+srKrzdJeHZI58hjPoaDt9O8M/vXt++D+z+OD+RPUHvoFsZ2gl5B1Pd279M7GH1d2/DON4RwWF+GegRdvDKvtknnLnV6NE5hai83T+PIO8N8tgJRQLkJqItJp4eHYaM5JTYL9Q1GMENoTHG6dgv0R4vNWPW8N7xcxaGvfOUKbL8ORa9MOShnYcUOrEKWex/5aIhFiVYBsdpVBwhsbApHEtq2ty5VEZBYU3h4vxwxjmNnZR5EO1UoqYVi0IuHP/WIKPHV9Cye/wyqPrUNglWuAbj6TpU907Fl/N35JnkVKjs8uuRp7vylw3zvr9TBnkg6S6/vLfqj/IkfE6nqoP77wnHfv258PHYyQzZ60dyF7tE+XSwX7Vk4sJ7/PL+yt7HEwAPen3v5qqK7x7mGVRejpi4dZ3MqfZipLn6ZUZjV84q3mca7I9cCnHh3iTrB2wEevKBYYGvQecv3CXzLtrxSJD/2wdxBZwHe+329t0OF5CPhNZ3TsbzRIQzEb5Dc29q5x5+fFz71+vhfPruwYkI12HCf+ZQIRUOdo9vTk9xJGz7hEdWzURPCEnMJyxSwQw2+YMjJTzPBJ4Lcg6H+hGAIEebQHXhsusg+NZJz/cyA0cpw33CIgYORdQP9sE8B40DFB28Vf34fngyge9HOHghfdGJEWI7uW/djz5+woPF44dXKdOmEBop30y436wes604/qExZX89R54iV+FEBeYq5oc0szwnNQ+YLhlA+pE9n3dU1DT58O4KoG8ao5u2RSuRb+ngV/TpqOkK/DndwPRBQZZVWGzO/sHJZGsF80dUDa6zl5NDqWVPFOK/aQCqCKw5n7OJNuEyeVWzzXFdnAd8/B5VMIHw5+Y/Ix6I42kCaD6Kn9i7XwyCvmmjfZejxikn7KcQ/rh8q8llTg0Cw1+NXBSIBwXwq8hc2M0g6PLvVrNuaOMe6JhzG9EPXWTYrW8DzbqZ3IX8GADpI8dkpw6m+cmZBwRdHhodsK6U8Nbh7uaw9XeR4eB4GiyaHOye5ibDWs95i96qagfvoxJY7RWwfM/C+bqBHBc1d63z3dQ4Yw6AqEwOxpcIiNqbxazafNtZKaYH4HcZJdMyhbCcAaDYhsGDKmHdNFe5D/hPv5FNBOsVenKtZBaA3uBhLrsFU12FntLc+kI6Ap/N1MRkdZYNJBs73LAX+r6rBX0VFl9JTezjguDkEetsDukZR0eD4aXcP7qkiJCbru73KXBq9INS6lnwu871ZA51B0eWw3HSe+cyegeNwffRsVCcVl0yqkw4OOFPtYBpN1LiEbAuaXLud3A+9fG4fzd9UWfOFV93fNxBAHRJ+E8++isBRARTzdgxyWacUL1cnhwCEDbycPQjchP3u2zgaKI/ZgJ3Ur2eqsHtWJE2EYfB8t8rMbqZXwYgyqhTU5Cz9z0ZwH2Tj9QY7TEAscAWwa+rxVj8wmQyfvYMx1Qz5VSj51NiS13lcnNfFlzUHPH+EPwak4czluzUnIt2QzQuFw0+Hv8mBOumv3T0XTeqPZa/aIb8wYVMr9e5MIHjE3P9BLeM6PC1CgkOv0QEMQNH+G3n4Me7J5OtPD6g8QzxNHrn2gUXpTYjF5E+E0AmC56Fn/TV3ekAjvuQi/aHt3J5Q3WbfFFFmqdYZ+L3uKd5HSKZfK0mvBrByHcroi2mb75CBOfGf321qfanD0ozgON/hTqxB8myJGaRQlCVfAOCaIbMFcC5Pe8HANo5Eb/XCGbQqItca/8LlNhx/X1nijlb7jMV+DGAiFqa4yfCg++Hpq1rzAZ+hRvhvbrJQmjpkpwlASSboE9OCb+Qhb7vKEr7NnqYJoTYG5s5tffAC/ebomebjJZJ8lvyYYr5cXN2khCSxZ899OM9HrfBTe+LzMb9KtYaz7VUCw/HH+Pd7BH9R5nI6Ot+Mo2Xc71Bj+ihM2W4TeLNY0mZGV1QLtw+apaiOdd9TSfOWd1sz3rOwPGmwbWNw+yta4frqeqhbYUMfgXFCkaX99f7+87x+va4M1G8djB/1RAD2OvdY+8EGVx9RehXMRvyVZR1dn1bPT3XOxqt5w/bVQlk8OB/vhrzAFF5zb0lQujIVP0ImaNCs+eJqcd7Jf1LD1+BYeXD1Vi2iINC9vcv0XAdOeKZh4N0os/2a3kuYULDVNmN7o8WQlSfdb7OQCtd3zKZHM/IDknh+OX3h39pZaZ0XOIsKDTU+HO5pmR1DnuF4MtqbnkI7A624WOU6gfN9Esfn7bTpr6EmGH/sYxnzqn5FR+F0F+NQbi9iqwxdvZMeMuBzLShh2QHIXwL19RTCuyg/Zodt89LI8cJrgSGvAlDSO7k8hxE+GTH21sdJi1PCKGhwo+VfgqD5rnXlL3D7OxnzXFdxLn5tD3Z07respzVjHvCDx/5dXNLGuf9ui2EPrpnDqStg426oEDoFca5yY/touoGmmwzvJj7F+4ztrcykye/hCipMUJd+ItiKNww/pkY3NxaIyFc9+Rs7gCEexzGyaNeDH8igl05vXNvLxcx795vcTK7QhC0r7S1Ws5q6J7BJtmE+YF5gW6YWYTroMJ9FxVFcaKe3yBy+M7WHIrhLAqLnoT00Z7QC6otLCR8l8o0FYuM43nVYCwRw/HBFA7QpVq2Db7PBLa3JAmL9qmxFRbBYE7vRakt0xWb/nTCuwjWHU8OK8lVr6Kvf4JDZmSAN862ZxA6N0ZU2N6ELSc771/M0ginelCXHpDCbZQXten6C3j+62k0LUkZmL3AEZijgcEaLBw86g4ZslxLW91ED44rGGo+URdEeVM5T0UymOPNNrMekJCG+TnB+sp9lSj2N0F8YfZqKF7BNT5tuMPvcQZ3xw1am9MIw/LVz+gKaxMaPXVdHJ5V4sPwqtIjTRYMNdnDwz517A+E+8jLip4EKqll9ir4tu6xA8nDYw/av3Ly0ODEw+p08eaE4erIWfecIyZJNjrZzSaf2PAND3sHpcHljvTEgO/5y7gX1x6/7c9oRmVXhImszZMwOa4/eOx00GxDDPmTdgb7ACTgT140lW2vbPPEo1gOmemf6S4hi+mCntm1nHINyig43po3KAFnlnjR4QHaKQPQMNtBUYL+exAl90c/NO8bhsnmqSdWSbyLonANFC0neQVq7Sc+TYck6jy6ZAUl8ApDekvJK4gUywj/kpEJv6cgm/JzJvE2ULjpMDLiiEPjT6LoOsczKc89fExmG0U9K36ttWkO03wKgSZE1bc/PuNXNnVQyKZgTAJo4p3t9zs2g5uaR/H1JRLDRi+/cm8ppuLNTx5Gkc9DBQFOXcJIUdaA82Qe78fbDXkLmG9p0S9qKnwnvRcQzCW2BWSulr1bEcCknwFyOYOb87knW8Ul/+WDLtk5zDY/fmLcBWGyf8r2JlVtfGb43u/BVW2Y2n0vbxDz7WTgCKO84VFuBQtILjgQBab/XjfFjPkrFYeFbl9DWuX4/MMmP8WP4sNQriRLPRNE0cIQgsdnnpDUMqLve1Z0chEdxXdIq+quJNllESR5xY9E2huUosGJ/GKbGw1DCcs9I42PuVRt9qvXDOfBDDZPRINX6PXRgoVv3/ADihr6Z2dMY4xuO/4tWNHpf4YiWAMeoJz0lHQzt8RIpOlQirDuiqhuECnHMH3BcYhvZuyAW1d8g/NV5xtsSSh53gASehyvyr0YOYnZlkVXM0eS7urSNORgOqZE122Zk8Npy9IEga4Dyg3JCrOu5rr2HRzla7s6pz8N6SVCqZcQmL0H9seoMkbEL7Kdktf1xSQnegpBRNRAr0RWYrNjztIr0j+8a3LQhAI0MDBNTr8tCZPtdhuQ+NWALhL/UKC0huq6hzXHsux0Rd9NsXOkULGjlwDDHzywzeDUh4jf0RXPRhC8b/C8CdBDoG9Tft0YmQcug8bkWZKENaNXsxUrOnrzidokpm7qCNBlAQVSIaBKmGrNPxBaBGVXbxNS3MwK4NYqsKz/TPxZVQa6f7N/OWXp3L0KG/2R18BBxiN6OORNTxFsFRN/MD7gAGlIBFE6I4S4/sNetS3ZxIUI9QJKa3cUrNQtPgB0yYF3yRVfiGgV2CEqZHBTQ3/KQfoDzi+voU9HEMz6m902FPCa7njD0mdG5bYu+PoE1E4HGlEclvhIJ0kJMe/Fb15tC/ImOX8pa7r9JgK4o9SNrGVOZjlEjB8D7CZfR0VbOZ4zfQVYSug87vGO2u+k3SiSO8YutBnwsaDl90zyJHSFGC6GrbDekr6WNBcThxJ9YCaKHEHdFtt1znSo0GAFagb0HenrdG8XQZlE/yYxRuvHZnDxpKiqkIMhb7qdxNt596OZeGurBziLfCZ5KO4KH3WIaWNKuhQuZyAyqXsRvMAP9BgdkKbfsh0kyeRRSJwM3maYue0MbKchYxdaOW15BXeaAyb4XniyZhxBQ+Zr/NONt7ZmYKrDSW1J8gBebQIc8j7KXSK+k1NZ0j7D+B2VbxfrThctVuLX2uCbagp2cvrLmdJaUCXUQfoe67awVONDPbiRmu/rjyYNIqibcvzzRTrQSrGlL3SiTKwhehRq5XEikxJNTpjQq0DMCm2U4IdJuX7DFp3EroRrTaCnEX0hRdId/+VrnkskbDeEVc3BUBmQyawoe15NCfmhvL8Bn9jBqj2MTrZDs5o+WEGtjuIVTEWR6GVhabsr1mMgAQMOddmRq2D8dFN3dsERftVwWMN6zpF0FhSmK4/XXxEDIswx9L+cUziKYPzq8WDyET7njYfjTggiCMvDEXppTKw2KBSkiPVQJg5rs90liQK/fr6NN70IUvwWywZu0dbwH0HRtJxb8H3hzZrMG+SRMaagjxxDlLGMUiRALpqCbfjjIiQRb4uI/1pPhjiSR4GLwOf/zrEJF4yWZAh3Y2wKBSghQUfxP9xticmZck6AHMLaJiuCYGvhX2osnhK+oDOrBWVU9RqodSyyRiEj36MnS4cvhsMookOHgBrxdCjrAtKDu+OA4yQOw+Ig0vdbS30unw8tNyO7AaRnYDKXboSCe7XlOpt0yXB/08eCqIJi7w/AFI0JxLuwBjfczdopYxRSuRJuOOAvzDl+xivUCMX594xff9/5TrdQRif8X91p4S0pXYTDP6osBfTlTPgHxu0MQE68JHzhKxO12m6gmuxYkXmomGBrbY4BF0JuNufrzHVBzggxdEO2oWUraPCvtnKtAx6bx8PxVj6a2UgX+FeHn1y5BxNEg9oiGZVIA0cq5TWA/IeFvd4K5NiX7qCYOUp8CaJoccgwkrlkITD9HZk4uBebxGVKI/+DzDt3HbC9ro6zrf4n3AF3HXvdfMgS4vIGEOSZCvgAKXieAbjZrI0OQHsE+VsjSIa7kJKKMbxZ0HFD3LoQhDM8n1tAUvFNAdefIb8VW92VPzYEg8bWLrSHg6V//gkDjFjVw2WsoR0fXs3b24MxZOTEqp0DCBOHlA7vP6T4phF9Z9WmP95SUCfClHANRnwz+SddsgkkPLmWmjDi4vfHuA5RigxVUdubwauPWcblVT2Y9YEFFayA4U2xSq0Nz4ZcAIgwpMy7GpqL2JubQ4r/uAZaqB5wRQHuZs0gKmzsduxPDId/KP+hhiAflqwxZLeNadvxlfPYn7UNibL8yIJKIuu1nFWtdX1tA0mtQlLgGvYLVYG2XLfHunLOUigNcUnYEmPIViBUxrAdAW7W5Lslcy6Cg83grjNgxU53XcjN74Hxod9/XN8eCQxuFlQgLjrlwnBUMzaXALJqEnAB3Adq9dLZQDWVvEuFMymEAIXcqFFzRYGFem/yGCEN17cyKQhiD/A6A45xIZhrkZrRcz7BcYwIob3dcg0hI8jkVEFtcOnkEkDsXiAcR8IbRhzNsc3jJMWYQu0wbsFpcLhGJVWOah00IJbyP5x9zefD3AsHjGokmb2AR5saWxD62CVc4UqQufaNut7vqTg1qHnOmgHsZQSH0yiBpbff4PYWDCKfh+JqBBlEytZ2UVGoUCqp0guh4LLSa1RgOaoJGT8E7WcZsC2Dr4t+uG7VnwX92Mc9HWC6vF9lj6OBrd4C2OfCgp9GOIICbbxbk5GrMZYBr9FyhIiYzwTiUNpiFyLUc30twodGCuFq5Hydx1fkKHhMuAFjRU/LeKfzthHZH0KIZb0S23qnBI9TEiAoS1bRMRdWHD5T+NGdeuIsdnacOyeBLLlQUEopP8ShJgqcfEqHW42i/xYFMIufdcCYvpEyeNeXwV3/S+gM+xt+Wi4gqrOU5GC3XNRJArmaXP+vJPOna9v+kMRECQ9mjqZRZyj+a/Q6ghZLVESeAhVCFK3Jwppc8HNxOymAw7hswHhfReBgVwNQeE74ELySjiHJoMtDGNkRwASJL/xoR/5FileoOZMrRo0atem6bRrQ4my5lE9uKORaC1ytVBIJv7bJ+fyfB65hU9oJxL4M7vret7Hh2rn2A68GbAhDyCHbuoOMAWUWwAQ77iUqo7UO7UFQUFAXBGamUC2hfPfQ6iLMAKtU7vtxA9NoKD/9gSkEP0xhYTzkKHigvfg68PoZRL4eLYPyQRhRJJJABvcOIygAJijtkRQ1JIM67CUQOlw2CaaVCb685JKt9JIo4IYD9h17pYsEEh6cvvDgcC+X0nLCzv/hFOQHabKsVxCGSRhuN/YoKsIMAJiRO4UhI4AIQBtjU/iXkO53RYGmR84tDkqxw5qD6KKwlA/Yfawp/8ZXmYaE8mLtwPO/HLujGAp/UdW0GvsVQdQjWKA0jfClapnyknLkoL/pm4S1JrcK+CLb90jE/WrDAbnLRbQDj211DaaEz46eu57n/gnwjhmes7ILVyRXJFGHZo/5OBIoCmwwlZEHPEzAAGbSoiWrxsvOXFqIsgR0kZhm62puFkkVMj3IPCErrLv6w48E/7K+0WhKClBYaNGDbFHK3iYJl7kCQ543SVApbph5JOKmEUltsN4U5I4wk2SGVqw8/0/jJ3rlHlvDpuIYpNEkf2XATxih0Goo5ZBKMWr166TQhGOJQXQydhiyJGU9u0Jmx83dP6Wwd+2hb0FEFrHiuSyjdc1PWbd1CRUv66Zr9aHG9H7Ds6r9KgR01fnjuvoYRJcr6OxEecp+X8mjdWUITUOPrum3+DMMRjNs7mVs9F9/HFE579LTXD03uNOfYfXhH3znqDAsCDpurZjDyyEejir+Q+0xlHanhvdq7I7NP1T+Pf+ef8+/59/z7/n3zHz+D4fuOFrlzqvHAAAAAElFTkSuQmCC';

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

// ---------- ĐA NGÔN NGỮ (ƯU TIÊN: TIẾNG VIỆT → ENGLISH → CÁC TIẾNG KHÁC, CÓ LÁ CỜ) ----------
const LANGS = [
  { code: 'vi', flag: '🇻🇳', label: 'Tiếng Việt', short: 'VI' },
  { code: 'en', flag: '🇬🇧', label: 'English', short: 'EN' },
  { code: 'ja', flag: '🇯🇵', label: '日本語', short: 'JA' },
  { code: 'ko', flag: '🇰🇷', label: '한국어', short: 'KO' },
  { code: 'zh', flag: '🇨🇳', label: '中文', short: 'ZH' },
  { code: 'th', flag: '🇹🇭', label: 'ไทย', short: 'TH' },
];

const I18N = {
  vi: {
    langTitle: 'Chọn ngôn ngữ',
    login: 'Đăng nhập', register: 'Đăng ký', logout: 'Đăng xuất',
    phoneOrEmail: 'Số điện thoại hoặc Email', password: 'Mật khẩu', fullName: 'Họ và tên',
    pickRole: 'Chọn vai trò của bạn', loginBtn: 'Đăng nhập', registerBtn: 'Tạo tài khoản',
    quickDemo: 'Vào dùng thử nhanh (không cần mật khẩu)',
    switchRole: 'Đổi bên', roleQuestion: 'Bạn tham gia với vai trò nào?',
    continueRole: 'Tiếp tục với vai trò', viewLoop: 'Xem sơ đồ tuần hoàn A–B–C–D',
    searchPh: 'Tìm bã mía ẩm, khô, lên men, khu vực…',
    scBuy: 'Mua bã mía', scSell: 'Đăng bán', scLoop: 'Vòng A–D', scMap: 'Bản đồ xe',
    scOrders: 'Đơn hàng', scChat: 'Nhắn tin', scEsg: 'Chỉ số ESG', scStats: 'Thống kê',
    tabHome: 'Trang chủ', tabOrders: 'Giao dịch', tabMap: 'Bản đồ', tabChat: 'Chat', tabStats: 'Thống kê',
    newNearYou: 'Mới đăng gần bạn', seeMore: 'Xem thêm ›',
    refPriceNote: 'Giá tham khảo bán lẻ (đ/kg) · Lấy số lượng lớn thường mềm hơn.',
    viewMapTruck: 'Xem bản đồ xe ›', marketTitle: 'Sàn bã mía', ordersTitle: 'Giao dịch của tôi',
    chatTitle: 'Trao đổi đối tác', mapTitle: 'Bản đồ giao hàng', esgTitle: 'Báo cáo ESG', statsTitle: 'Thống kê',
    loopTitle: 'Chuỗi tuần hoàn A–B–C–D', placeOrder: 'Đặt hàng', chatNow: 'Chat',
    demoFoot: 'Dữ liệu mẫu (Demo data) · Giá hiển thị là giá tham khảo bán lẻ.',
    vnOnlyNote: 'Lộ trình mô phỏng theo quốc lộ & cao tốc (Demo data).',
    roles: { A: 'Nông dân', B: 'Thương lái / Thu mua', C: 'Nhà sản xuất', D: 'Người tiêu dùng' },
  },
  en: {
    langTitle: 'Select Language',
    login: 'Sign In', register: 'Sign Up', logout: 'Sign Out',
    phoneOrEmail: 'Phone number or Email', password: 'Password', fullName: 'Full name',
    pickRole: 'Choose your role', loginBtn: 'Sign In', registerBtn: 'Create Account',
    quickDemo: 'Quick Demo Access (no password)',
    switchRole: 'Role', roleQuestion: 'Which role describes you?',
    continueRole: 'Continue as Role', viewLoop: 'View Circular Loop A–B–C–D',
    searchPh: 'Search wet, dry, fermented bagasse, province…',
    scBuy: 'Buy Bagasse', scSell: 'Post Listing', scLoop: 'Loop A–D', scMap: 'Live Map',
    scOrders: 'Orders', scChat: 'Chat', scEsg: 'ESG Score', scStats: 'Analytics',
    tabHome: 'Home', tabOrders: 'Orders', tabMap: 'Map', tabChat: 'Chat', tabStats: 'Stats',
    newNearYou: 'Recent Listings', seeMore: 'See all ›',
    refPriceNote: 'Retail reference price (VND/kg) · Bulk orders are usually lower.',
    viewMapTruck: 'Track truck ›', marketTitle: 'Marketplace', ordersTitle: 'My Orders',
    chatTitle: 'Partner Chat', mapTitle: 'Delivery Map', esgTitle: 'ESG Report', statsTitle: 'Statistics',
    loopTitle: 'Circular Loop A–B–C–D', placeOrder: 'Place Order', chatNow: 'Chat',
    demoFoot: 'Demo data · Prices shown are retail reference ranges.',
    vnOnlyNote: 'Simulated road delivery routes along main highways (Demo data).',
    roles: { A: 'Farmers', B: 'Vendors / Collectors', C: 'Manufacturers', D: 'Consumers' },
  },
  ja: {
    langTitle: '言語を選択',
    login: 'ログイン', register: '新規登録', logout: 'ログアウト',
    phoneOrEmail: '電話番号またはメール', password: 'パスワード', fullName: '氏名',
    pickRole: '役割を選択', loginBtn: 'ログイン', registerBtn: 'アカウント作成',
    quickDemo: 'デモをすぐに試す',
    switchRole: '役割', roleQuestion: 'あなたの役割を選んでください',
    continueRole: 'この役割で続ける', viewLoop: '循環モデル A–B–C–D を見る',
    searchPh: 'バガス（湿・乾・発酵）、地域を検索…',
    scBuy: 'バガス購入', scSell: '出品する', scLoop: '循環A–D', scMap: '配送マップ',
    scOrders: '注文一覧', scChat: 'チャット', scEsg: 'ESG指標', scStats: '統計',
    tabHome: 'ホーム', tabOrders: '取引', tabMap: 'マップ', tabChat: 'チャット', tabStats: '統計',
    newNearYou: '新着出品', seeMore: 'すべて見る ›',
    refPriceNote: '参考小売価格（VND/kg）・大量購入は割安になります。',
    viewMapTruck: 'トラックを見る ›', marketTitle: 'マーケット', ordersTitle: '注文履歴',
    chatTitle: 'パートナーチャット', mapTitle: '配送マップ', esgTitle: 'ESGレポート', statsTitle: '統計',
    loopTitle: '循環モデル A–B–C–D', placeOrder: '注文する', chatNow: 'チャット',
    demoFoot: 'デモデータ · 表示価格は参考小売価格です。',
    vnOnlyNote: '主要道路沿いの配送ルート（デモデータ）。',
    roles: { A: '農家', B: '集荷・業者', C: '製造工場', D: '消費者' },
  },
  ko: {
    langTitle: '언어 선택',
    login: '로그인', register: '회원가입', logout: '로그아웃',
    phoneOrEmail: '전화번호 또는 이메일', password: '비밀번호', fullName: '이름',
    pickRole: '역할 선택', loginBtn: '로그인', registerBtn: '계정 만들기',
    quickDemo: '빠른 데모 체험',
    switchRole: '역할', roleQuestion: '어떤 역할로 참여하시나요?',
    continueRole: '역할로 계속하기', viewLoop: '순환 모델 A–B–C–D 보기',
    searchPh: '사탕수수 찌꺼기(습식/건식/발효), 지역 검색…',
    scBuy: '구매하기', scSell: '판매등록', scLoop: '순환A–D', scMap: '배송지도',
    scOrders: '주문내역', scChat: '채팅', scEsg: 'ESG 지표', scStats: '통계',
    tabHome: '홈', tabOrders: '거래', tabMap: '지도', tabChat: '채팅', tabStats: '통계',
    newNearYou: '최근 등록 매물', seeMore: '더보기 ›',
    refPriceNote: '참고 소매가(VND/kg) · 대량 구매 시 더 저렴합니다.',
    viewMapTruck: '배송 차량 보기 ›', marketTitle: '마켓플레이스', ordersTitle: '내 거래',
    chatTitle: '파트너 채팅', mapTitle: '배송 지도', esgTitle: 'ESG 리포트', statsTitle: '통계',
    loopTitle: '순환 모델 A–B–C–D', placeOrder: '주문하기', chatNow: '채팅',
    demoFoot: '데모 데이터 · 표시 가격은 참고용입니다.',
    vnOnlyNote: '주요 도로 기준 배송 경로 시뮬레이션 (데모 데이터).',
    roles: { A: '농부', B: '수집·유통사', C: '제조사', D: '소비자' },
  },
  zh: {
    langTitle: '选择语言',
    login: '登录', register: '注册', logout: '退出登录',
    phoneOrEmail: '手机号或邮箱', password: '密码', fullName: '姓名',
    pickRole: '选择您的角色', loginBtn: '登录', registerBtn: '创建账号',
    quickDemo: '快速体验演示',
    switchRole: '角色', roleQuestion: '请选择您的参与角色',
    continueRole: '以该角色继续', viewLoop: '查看 A–B–C–D 循环图',
    searchPh: '搜索湿/干/发酵蔗渣、地区…',
    scBuy: '购买蔗渣', scSell: '发布出售', scLoop: '循环A–D', scMap: '物流地图',
    scOrders: '订单', scChat: '聊天', scEsg: 'ESG指标', scStats: '统计',
    tabHome: '首页', tabOrders: '交易', tabMap: '地图', tabChat: '聊天', tabStats: '统计',
    newNearYou: '最新发布', seeMore: '查看全部 ›',
    refPriceNote: '参考零售价（越南盾/公斤）· 批量采购通常更优惠。',
    viewMapTruck: '查看运输车辆 ›', marketTitle: '蔗渣交易市场', ordersTitle: '我的交易',
    chatTitle: '合作伙伴聊天', mapTitle: '配送地图', esgTitle: 'ESG 报告', statsTitle: '数据统计',
    loopTitle: 'A–B–C–D 循环模型', placeOrder: '立即下单', chatNow: '聊天',
    demoFoot: '演示数据 · 价格为参考零售区间。',
    vnOnlyNote: '按公路主干道模拟的配送路线（演示数据）。',
    roles: { A: '农户', B: '收购商', C: '生产厂家', D: '消费者' },
  },
  th: {
    langTitle: 'เลือกภาษา',
    login: 'เข้าสู่ระบบ', register: 'สมัครสมาชิก', logout: 'ออกจากระบบ',
    phoneOrEmail: 'เบอร์โทรหรืออีเมล', password: 'รหัสผ่าน', fullName: 'ชื่อ-นามสกุล',
    pickRole: 'เลือกบทบาทของคุณ', loginBtn: 'เข้าสู่ระบบ', registerBtn: 'สร้างบัญชี',
    quickDemo: 'ทดลองใช้งานทันที',
    switchRole: 'บทบาท', roleQuestion: 'คุณเข้าร่วมในบทบาทใด?',
    continueRole: 'ดำเนินการต่อด้วยบทบาท', viewLoop: 'ดูแผนภาพวงจร A–B–C–D',
    searchPh: 'ค้นหากากอ้อยเปียก แห้ง หมัก พื้นที่…',
    scBuy: 'ซื้อกากอ้อย', scSell: 'ลงขาย', scLoop: 'วงจร A–D', scMap: 'แผนที่รถ',
    scOrders: 'คำสั่งซื้อ', scChat: 'แชท', scEsg: 'ค่า ESG', scStats: 'สถิติ',
    tabHome: 'หน้าหลัก', tabOrders: 'รายการ', tabMap: 'แผนที่', tabChat: 'แชท', tabStats: 'สถิติ',
    newNearYou: 'ลงขายล่าสุด', seeMore: 'ดูทั้งหมด ›',
    refPriceNote: 'ราคาอ้างอิงปลีก (VND/กก.) · ซื้อจำนวนมากมักถูกกว่า',
    viewMapTruck: 'ดูตำแหน่งรถ ›', marketTitle: 'ตลาดกากอ้อย', ordersTitle: 'รายการของฉัน',
    chatTitle: 'แชทคู่ค้า', mapTitle: 'แผนที่จัดส่ง', esgTitle: 'รายงาน ESG', statsTitle: 'สถิติ',
    loopTitle: 'วงจรหมุนเวียน A–B–C–D', placeOrder: 'สั่งซื้อ', chatNow: 'แชท',
    demoFoot: 'ข้อมูลตัวอย่าง (Demo data) · ราคาเป็นราคาอ้างอิง',
    vnOnlyNote: 'เส้นทางจำลองตามถนนสายหลัก (ข้อมูลตัวอย่าง)',
    roles: { A: 'เกษตรกร', B: 'ผู้รวบรวม', C: 'โรงงานผลิต', D: 'ผู้บริโภค' },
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
  { id: 'XE-01', plate: '65C-102.34', driver: 'Anh Minh', eta: '15:10 hôm nay', routeId: 'A1-B1', order: '#SV10234', cargo: 'Bã mía ẩm · 25 tấn', speed: 0.010, start: 0.34 },
  { id: 'XE-02', plate: '62C-088.19', driver: 'Anh Hùng', eta: '13:45 hôm nay', routeId: 'A2-B2', order: '#SV10239', cargo: 'Bã mía tươi · 18 tấn', speed: 0.018, start: 0.62 },
  { id: 'XE-03', plate: '70C-154.22', driver: 'Anh Tuấn', eta: '14:30 hôm nay', routeId: 'B1-C1', order: '#SV10241', cargo: 'Bã mía khô · 30 tấn', speed: 0.015, start: 0.42 },
  { id: 'XE-04', plate: '63C-209.45', driver: 'Anh Phát', eta: '16:00 hôm nay', routeId: 'B2-C2', order: '#SV10245', cargo: 'Bã mía khô · 22 tấn', speed: 0.013, start: 0.68 },
  { id: 'XE-05', plate: '61C-311.08', driver: 'Anh Khoa', eta: '11:50 hôm nay', routeId: 'C1-D1', order: '#SV10248', cargo: 'Hộp/ly bã mía · 12 tấn', speed: 0.022, start: 0.50 },
  { id: 'XE-06', plate: '60C-412.67', driver: 'Anh Nam', eta: '12:15 hôm nay', routeId: 'C2-D2', order: '#SV10250', cargo: 'Khay sinh học · 9 tấn', speed: 0.024, start: 0.28 },
  { id: 'XE-07', plate: '70C-199.11', driver: 'Anh Sơn', eta: '17:20 hôm nay', routeId: 'B1-A1', order: '#SV10252', cargo: 'Trả sợi B→A · 10 tấn', speed: 0.010, start: 0.55 },
  { id: 'XE-08', plate: '62C-501.77', driver: 'Anh Long', eta: '13:20 hôm nay', routeId: 'A2-D1', order: '#SV10255', cargo: 'Bán thẳng A→D · 5 tấn', speed: 0.020, start: 0.45 },
  { id: 'XE-09', plate: '51C-712.40', driver: 'Anh Hải', eta: '15:40 hôm nay', routeId: 'D1-A2', order: '#SV10258', cargo: 'Hoàn trả D→A · 4 tấn', speed: 0.019, start: 0.30 },
  { id: 'XE-10', plate: '63C-441.09', driver: 'Anh Đạt', eta: '14:15 hôm nay', routeId: 'B2-D1', order: '#SV10261', cargo: 'Giao thẳng B→D · 8 tấn', speed: 0.016, start: 0.52 },
  { id: 'XE-11', plate: '61C-809.21', driver: 'Anh Vũ', eta: '16:30 hôm nay', routeId: 'C1-A2', order: '#SV10264', cargo: 'Trả phụ phẩm C→A · 11 tấn', speed: 0.015, start: 0.38 },
];

const TILE_SIZE = 256;
const toWorldPx = (lat, lng, zoom) => {
  const s = Math.sin((lat * Math.PI) / 180);
  const scale = TILE_SIZE * Math.pow(2, zoom);
  return { x: ((lng + 180) / 360) * scale, y: (0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * scale };
};
const getTileUrl = (tx, ty, z, sat) => `https://mt1.google.com/vt/lyrs=${sat ? 'y' : 'm'}&hl=vi&x=${tx}&y=${ty}&z=${z}`;
const getGMapDir = (r) => {
  const w = r.waypoints;
  const o = `${w[0][0]},${w[0][1]}`;
  const d = `${w[w.length - 1][0]},${w[w.length - 1][1]}`;
  const mid = w.slice(1, -1).filter((_, i) => i % 2 === 0).map((p) => `${p[0]},${p[1]}`).join('|');
  return `https://www.google.com/maps/dir/?api=1&origin=${o}&destination=${d}${mid ? `&waypoints=${encodeURIComponent(mid)}` : ''}&travelmode=driving`;
};

const MONTHLY_VOL = [{ month: 'T6', tons: 300 }, { month: 'T7', tons: 380 }, { month: 'T8', tons: 470 }, { month: 'T9', tons: 560 }, { month: 'T10', tons: 690 }, { month: 'T11', tons: 800 }];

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
  const [newName, setNewName] = useState('Bã mía khô');
  const [newTons, setNewTons] = useState('25');
  const [newLoc, setNewLoc] = useState('Long An');
  const [loopNode, setLoopNode] = useState('B');
  const [branchBA, setBranchBA] = useState(true);
  const [branchAD, setBranchAD] = useState(true);
  const [branchBD, setBranchBD] = useState(true);
  const [branchCA, setBranchCA] = useState(true);
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [orderFilter, setOrderFilter] = useState('Tất cả');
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
  const go = (v, t) => { setView(v); if (t) setTab(t); };
  const openItem = (id) => { setSel(id); go('detail', 'home'); };
  const selectedItem = items.find((x) => x.id === sel) || items[0];
  const activeOrder = orders.find((o) => o.step < 4) || orders[0];

  const handleLogin = () => {
    setAuthErr('');
    const id = loginId.trim().toLowerCase();
    if (!id || !loginPass.trim()) { setAuthErr('Vui lòng nhập đầy đủ tài khoản và mật khẩu.'); return; }
    const found = accounts.find((a) => a.id.toLowerCase() === id && a.pass === loginPass);
    if (!found) { setAuthErr('Sai thông tin (thử demo@strawvolution.vn / 123456 hoặc đăng ký mới).'); return; }
    setUser(found); setRole(found.role); go('home', 'home');
    showToast(`Chào ${found.name}!`);
  };

  const handleRegister = () => {
    setAuthErr('');
    if (!regName.trim() || !regId.trim() || regPass.length < 4) {
      setAuthErr('Nhập tên, SĐT/Email và mật khẩu từ 4 ký tự.');
      return;
    }
    const newAcc = { id: regId.trim(), pass: regPass, name: regName.trim(), role: regRole };
    setAccounts((p) => [newAcc, ...p]);
    setUser(newAcc); setRole(regRole); go('home', 'home');
    showToast(`Đăng ký thành công · Vai trò ${regRole}`);
  };

  const handleQuickDemo = () => {
    const guest = { id: 'guest', name: 'Khách dùng thử', role };
    setUser(guest); go('role');
  };

  const handleLogout = () => {
    setUser(null); setAuthErr(''); go('auth');
    showToast('Đã đăng xuất');
  };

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
      seller: `${user?.name || 'Tin của bạn'} (${newLoc})`, location: newLoc, rating: 5.0,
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

  const LangPill = () => (
    <Pressable onPress={() => setLangOpen(true)} style={st.langPill}>
      <T bold style={{ fontSize: 12.5 }}>{curLang.flag} {curLang.short} ▾</T>
    </Pressable>
  );

  // ---------- MÀN ĐĂNG NHẬP / ĐĂNG KÝ ----------
  const renderAuth = () => (
    <View>
      <View style={{ flexDirection: 'row', justifyContent: 'flex-end', marginBottom: 4 }}>
        <LangPill />
      </View>
      <View style={{ alignItems: 'center', paddingTop: 6, paddingBottom: 18 }}>
        <LogoMark size={80} />
        <T h style={{ fontSize: 24, color: C.forest, marginTop: 12, letterSpacing: -0.3 }}>Strawvolution</T>
        <T style={{ fontSize: 12.5, color: C.mute, marginTop: 2 }}>From Waste to Worth</T>
      </View>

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
            <TextInput value={regName} onChangeText={setRegName} placeholder="VD: Trần Minh Tâm" placeholderTextColor={C.mute} style={st.modalInput} />
            <T bold style={{ fontSize: 12, color: C.mute, marginTop: 10, marginBottom: 5 }}>{tr.phoneOrEmail}</T>
            <TextInput value={regId} onChangeText={setRegId} autoCapitalize="none" placeholder="0901 234 567" placeholderTextColor={C.mute} style={st.modalInput} />
            <T bold style={{ fontSize: 12, color: C.mute, marginTop: 10, marginBottom: 5 }}>{tr.password}</T>
            <TextInput value={regPass} onChangeText={setRegPass} secureTextEntry placeholder="Tối thiểu 4 ký tự" placeholderTextColor={C.mute} style={st.modalInput} />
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
      <DemoFootnote text="Tài khoản mẫu: demo@strawvolution.vn / 123456 · Bước 2 sẽ nối Supabase Auth." />
    </View>
  );

  // ---------- 10 MÀN HÌNH CHÍNH ----------
  const renderRole = () => (
    <View>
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
      <Btn title={`${tr.continueRole} ${role} (${tr.roles[role]})`} onPress={() => go('home', 'home')} style={{ marginTop: 14 }} />
      <Btn title={tr.viewLoop} alt onPress={() => go('loop', 'home')} style={{ marginTop: 8 }} />
      <DemoFootnote text={tr.demoFoot} />
    </View>
  );

  const renderLoop = () => {
    const r = ROLES.find((x) => x.id === loopNode) || ROLES[0];
    const nodes = { A: { x: 56, y: 54 }, B: { x: 264, y: 54 }, C: { x: 264, y: 214 }, D: { x: 56, y: 214 } };
    return (
      <View>
        <Header title={tr.loopTitle} sub="Chạm A, B, C, D để xem chi tiết" onBack={() => go('home', 'home')} />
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
        </Card>

        <Card>
          <T h style={{ fontSize: 14.5, marginBottom: 8 }}>Bật / tắt các nhánh linh hoạt</T>
          <View style={st.switchRow}>
            <View style={{ flex: 1, paddingRight: 8 }}><T bold style={{ fontSize: 13 }}>B → A · Trả sợi/bã về nông dân</T><T style={{ fontSize: 11.5, color: C.mute }}>Hoàn trả bã mía ủ phân, giữ ẩm gốc mía.</T></View>
            <Switch value={branchBA} onValueChange={setBranchBA} trackColor={{ false: C.line, true: '#DFC58B' }} thumbColor={branchBA ? C.gold : '#fff'} />
          </View>
          <View style={[st.switchRow, { borderTopWidth: 1, borderTopColor: C.line, paddingTop: 9, marginTop: 9 }]}>
            <View style={{ flex: 1, paddingRight: 8 }}><T bold style={{ fontSize: 13 }}>A ⇄ D · Bán thẳng & hoàn trả hữu cơ</T><T style={{ fontSize: 11.5, color: C.mute }}>D mua trực tiếp từ A và trả vỏ bã mía về lại A.</T></View>
            <Switch value={branchAD} onValueChange={setBranchAD} trackColor={{ false: C.line, true: '#B8D4B0' }} thumbColor={branchAD ? C.forest : '#fff'} />
          </View>
          <View style={[st.switchRow, { borderTopWidth: 1, borderTopColor: C.line, paddingTop: 9, marginTop: 9 }]}>
            <View style={{ flex: 1, paddingRight: 8 }}><T bold style={{ fontSize: 13 }}>B → D · Giao thẳng tới người tiêu dùng</T><T style={{ fontSize: 11.5, color: C.mute }}>Điểm bán/thu mua cung cấp trực tiếp cho D.</T></View>
            <Switch value={branchBD} onValueChange={setBranchBD} trackColor={{ false: C.line, true: '#DFC58B' }} thumbColor={branchBD ? C.gold : '#fff'} />
          </View>
          <View style={[st.switchRow, { borderTopWidth: 1, borderTopColor: C.line, paddingTop: 9, marginTop: 9 }]}>
            <View style={{ flex: 1, paddingRight: 8 }}><T bold style={{ fontSize: 13 }}>C → A · Nhà sản xuất trả phụ phẩm về A</T><T style={{ fontSize: 11.5, color: C.mute }}>Phụ phẩm chế biến quay vòng về nông trại A.</T></View>
            <Switch value={branchCA} onValueChange={setBranchCA} trackColor={{ false: C.line, true: '#C8BFE6' }} thumbColor={branchCA ? C.purple : '#fff'} />
          </View>
        </Card>

        <Card>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
            <T h style={{ fontSize: 15 }}>{r.id} · {tr.roles[r.id]}</T><Tag label={`${r.demoCount} (mẫu)`} />
          </View>
          <T style={{ fontSize: 12.5, color: C.mute }}>{r.shortDesc}</T>
          <T style={{ fontSize: 12.5, marginTop: 6 }}><T bold style={{ fontSize: 12.5 }}>Đầu ra: </T>{r.provides}</T>
          <T style={{ fontSize: 12.5, marginTop: 4 }}><T bold style={{ fontSize: 12.5 }}>Đầu vào: </T>{r.receives}</T>
        </Card>
        <DemoFootnote text={tr.demoFoot} />
      </View>
    );
  };

  const renderHome = () => {
    const shortcuts = [
      ['cart', tr.scBuy, () => go('market', 'home')],
      ['plus', tr.scSell, () => { setSellOpen(true); go('market', 'home'); }],
      ['loop', tr.scLoop, () => go('loop', 'home')],
      ['map', tr.scMap, () => go('map', 'map')],
      ['box', tr.scOrders, () => go('orders', 'orders')],
      ['chat', tr.scChat, () => go('chat', 'chat')],
      ['leaf', tr.scEsg, () => go('esg', 'home')],
      ['chart', tr.scStats, () => go('stats', 'stats')],
    ];
    return (
      <View>
        <View style={st.brandRow}>
          <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
            <LogoMark size={42} />
            <View style={{ marginLeft: 9, flex: 1 }}>
              <T h numberOfLines={1} style={{ fontSize: 17, color: C.forest }}>Strawvolution</T>
              <T numberOfLines={1} style={{ fontSize: 11, color: C.mute }}>{user?.name ? `${user.name} · ` : ''}{role} ({tr.roles[role]})</T>
            </View>
          </View>
          <LangPill />
          <Pressable onPress={() => go('role')} style={[st.roleSwitch, { marginLeft: 6 }]}><T bold style={{ fontSize: 11.5 }}>{tr.switchRole} {role}</T></Pressable>
        </View>

        <Pressable onPress={() => go('market', 'home')} style={st.searchBar}>
          <SketchIcon name="search" size={18} color={C.mute} />
          <T numberOfLines={1} style={{ color: C.mute, marginLeft: 9, flex: 1, fontSize: 13.5 }}>{tr.searchPh}</T>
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
              <T bold style={{ fontSize: 11.5, color: C.forest }}>{tr.viewMapTruck}</T>
            </View>
          </Card>
        ) : null}

        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 6, marginBottom: 4 }}>
          <T h style={{ fontSize: 15.5 }}>{tr.newNearYou}</T>
          <Pressable onPress={() => go('market', 'home')}><T bold style={{ fontSize: 12.5, color: C.forest }}>{tr.seeMore}</T></Pressable>
        </View>
        <T style={{ fontSize: 11.5, color: C.mute, marginBottom: 10 }}>{tr.refPriceNote}</T>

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
            <T h style={{ fontSize: 14 }}>{tr.loopTitle}</T>
            <T style={{ fontSize: 12, color: C.mute, marginTop: 2 }}>Nhánh linh hoạt B→A, A⇄D, B→D và C→A</T>
          </View>
          <T bold style={{ fontSize: 18, color: C.mute }}>›</T>
        </Card>
        <DemoFootnote text={tr.demoFoot} />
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
        <Header title={tr.marketTitle} sub="Giá tham khảo bán lẻ (đ/kg)" onBack={() => go('home', 'home')}
          right={<Pressable onPress={() => setSellOpen(true)} style={[st.iconBtn, { backgroundColor: C.forest, borderColor: C.forest }]}><T bold style={{ fontSize: 20, color: '#fff', lineHeight: 22 }}>+</T></Pressable>} />
        <View style={st.searchInputBox}>
          <SketchIcon name="search" size={17} color={C.mute} />
          <TextInput value={query} onChangeText={setQuery} placeholder={tr.searchPh} placeholderTextColor={C.mute} style={st.searchInput} />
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
              <Btn title={tr.chatNow} onPress={() => go('chat', 'chat')} style={{ minHeight: 36, paddingVertical: 6, paddingHorizontal: 12 }} />
            </View>
          </Card>
        ))}
        <DemoFootnote text={tr.demoFoot} />
        <Modal visible={sellOpen} transparent animationType="slide" onRequestClose={() => setSellOpen(false)}>
          <View style={st.modalBg}>
            <View style={st.modalCard}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}><T h style={{ fontSize: 17 }}>{tr.scSell}</T><Pressable onPress={() => setSellOpen(false)}><T bold style={{ fontSize: 19 }}>✕</T></Pressable></View>
              <T style={{ fontSize: 12, color: C.mute, marginBottom: 10 }}>Lưu tạm để dùng thử (Bước 2 sẽ nối Supabase).</T>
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
              <Btn title={tr.scSell} onPress={publishListing} style={{ marginTop: 14 }} />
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
            <T style={{ fontSize: 12, color: C.mute, marginTop: 2 }}>{tr.refPriceNote}</T>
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
        <DemoFootnote text={tr.demoFoot} />
      </View>
    );
  };

  const renderOrders = () => {
    const steps = ['Đặt hàng', 'Xác nhận', 'Vận chuyển', 'Hoàn thành'];
    const filters = ['Tất cả', 'Đang xử lý', 'Đang vận chuyển', 'Hoàn thành'];
    const list = orders.filter((o) => orderFilter === 'Tất cả' || o.status === orderFilter);
    return (
      <View>
        <Header title={tr.ordersTitle} sub={`${orders.length} đơn hàng`} />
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
                : <Btn alt title={tr.tabMap} onPress={() => go('map', 'map')} style={{ flex: 1, minHeight: 38, paddingVertical: 7 }} />}
              <Btn title={tr.chatNow} onPress={() => go('chat', 'chat')} style={{ minHeight: 38, paddingVertical: 7, paddingHorizontal: 14 }} />
            </View>
          </Card>
        ))}
        <DemoFootnote text={tr.demoFoot} />
      </View>
    );
  };

  const renderChat = () => {
    const th = threads.find((t) => t.id === threadId) || threads[0];
    return (
      <View>
        <Header title={tr.chatTitle} sub={`${th.name} · ${th.online ? 'Đang hoạt động' : 'Ngoại tuyến'}`} />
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
        <DemoFootnote text={tr.demoFoot} />
      </View>
    );
  };

  const renderMap = () => {
    const MAP_H = 345; const MAP_W = mapWidth;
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
        tiles.push({ key: `${mapZoom}-${tx}-${ty}-${satellite ? 'y' : 'm'}`, left: tx * TILE_SIZE - originX, top: ty * TILE_SIZE - originY, uri: getTileUrl(tx, ty, mapZoom, satellite) });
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
          sub={mapMode === 'my' ? `${myOrg.name} · ${visibleTrucks.length} xe của bạn` : `${visibleFacs.length - 1} đối tác quanh khu vực`}
          onBack={() => go('home', 'home')}
        />

        {/* 2 chế độ: Đơn của tôi (bảo mật riêng tư) | Tìm đối tác kết nối */}
        <View style={st.segWrap}>
          <Pressable onPress={() => { setMapMode('my'); setSelectedMapItem(null); }} style={[st.segItem, mapMode === 'my' && { backgroundColor: C.forest }]}>
            <T bold style={{ fontSize: 12.5, color: mapMode === 'my' ? '#fff' : C.ink }}>Đơn của tôi ({myRoutes.length})</T>
          </Pressable>
          <Pressable onPress={() => { setMapMode('find'); setSelectedMapItem(null); }} style={[st.segItem, mapMode === 'find' && { backgroundColor: C.forest }]}>
            <T bold style={{ fontSize: 12.5, color: mapMode === 'find' ? '#fff' : C.ink }}>Tìm đối tác kết nối</T>
          </Pressable>
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 10, paddingHorizontal: 2 }}>
          <SketchIcon name="shield" size={14} color={C.forest} stroke={1.8} />
          <T style={{ fontSize: 11.5, color: C.mute, marginLeft: 6, flex: 1 }}>
            {mapMode === 'my'
              ? `Bảo mật riêng tư · Chỉ hiện lộ trình của ${myOrg.name} (${role}), ẩn tuyến của doanh nghiệp khác.`
              : `Chạm vào từng cơ sở trên bản đồ để xem vị trí và kết nối (không lộ lộ trình xe của bên khác).`}
          </T>
        </View>

        {/* Thanh lọc tuyến của mình (chế độ 'my') hoặc lọc vai trò đối tác (chế độ 'find') */}
        {mapMode === 'my' ? (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 10 }}>
            <Pressable onPress={() => setMapRoute('ALL')} style={[st.chip, mapRoute === 'ALL' && st.chipActive]}>
              <T bold style={{ fontSize: 12, color: mapRoute === 'ALL' ? '#fff' : C.ink }}>Tất cả đơn của tôi ({myRoutes.length})</T>
            </Pressable>
            {myRoutes.map((r) => (
              <Pressable key={r.id} onPress={() => setMapRoute(r.id)} style={[st.chip, mapRoute === r.id && st.chipActive]}>
                <T bold style={{ fontSize: 12, color: mapRoute === r.id ? '#fff' : C.ink }}>{r.from} → {r.to}</T>
              </Pressable>
            ))}
          </ScrollView>
        ) : (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 10 }}>
            {[['ALL', 'Tất cả đối tác'], ['A', 'Nông dân (A)'], ['B', 'Thu mua (B)'], ['C', 'Nhà sản xuất (C)'], ['D', 'Điểm bán (D)']].map(([k, lb]) => (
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
                  <T numberOfLines={1} style={{ fontSize: 10.5, color: C.mute }}>{selectedPartner.area} · {selectedPartner.stats}</T>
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
                      <T bold style={{ fontSize: 8.5, color: '#fff' }}>Cơ sở của bạn</T>
                    </View>
                  ) : isFrom || isTo ? (
                    <View style={{ backgroundColor: isFrom ? C.forest : C.blue, borderRadius: 5, paddingHorizontal: 5, paddingVertical: 1, marginBottom: 2 }}>
                      <T bold style={{ fontSize: 8.5, color: '#fff' }}>{isFrom ? 'Lấy hàng' : 'Giao đến'}</T>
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
              <Pressable onPress={() => setSatellite((s) => !s)} style={[st.mapCtrlBtn, satellite && { backgroundColor: C.forest, borderColor: C.forest }]}><T bold style={{ fontSize: 9.5, color: satellite ? '#fff' : C.ink }}>{satellite ? 'BĐ' : 'VT'}</T></Pressable>
            </View>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 8, paddingHorizontal: 4 }}>
            <T style={{ fontSize: 11.5, color: C.mute }}>{satellite ? 'Ảnh vệ tinh' : 'Bản đồ đường'} · Zoom {mapZoom}</T>
            <View style={{ flexDirection: 'row', gap: 6 }}>
              {mapMode === 'my' ? (
                <>
                  <Pressable onPress={() => setMoving((m) => !m)} style={st.roleSwitch}><T bold style={{ fontSize: 11.5, color: C.forest }}>{moving ? 'Tạm dừng' : 'Tiếp tục'}</T></Pressable>
                  {focusedRoute ? <Pressable onPress={() => Linking.openURL(getGMapDir(focusedRoute))} style={st.roleSwitch}><T bold style={{ fontSize: 11.5 }}>Chỉ đường ↗</T></Pressable> : null}
                </>
              ) : selectedPartner && selectedPartner.id !== myOrgId ? (
                <Pressable onPress={() => openPartnerDir(selectedPartner)} style={st.roleSwitch}><T bold style={{ fontSize: 11.5 }}>Chỉ đường tới đối tác ↗</T></Pressable>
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
                <T style={{ fontSize: 12.5, color: C.mute, marginTop: 4 }}>{focusedTruck.cargo} · Tài xế {focusedTruck.driver}</T>
                <T style={{ fontSize: 11.5, color: C.forest, marginTop: 2 }}>Tuyến đường: {focusedRoute.via} ({focusedRoute.distance})</T>
                <View style={st.progressTrack}><View style={[st.progressFill, { width: `${Math.round(focusedProg * 100)}%` }]} /></View>
                <View style={{ marginTop: 4, gap: 6 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}><View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: C.forest, marginRight: 8 }} /><T style={{ fontSize: 12 }}><T bold style={{ fontSize: 12 }}>Đã lấy hàng: </T>{focusedFrom.name} ({focusedFrom.id})</T></View>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}><View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: C.gold, marginRight: 8 }} /><T style={{ fontSize: 12, color: C.forest }}><T bold style={{ fontSize: 12, color: C.forest }}>Đang chạy ({Math.round(focusedProg * 100)}%): </T>{focusedRoute.via}</T></View>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}><View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: C.line, marginRight: 8 }} /><T style={{ fontSize: 12, color: C.mute }}><T bold style={{ fontSize: 12, color: C.ink }}>Dự kiến đến ({focusedTruck.eta}): </T>{focusedTo.name} ({focusedTo.id})</T></View>
                </View>
              </Card>
            ) : null}

            <Card>
              <T h style={{ fontSize: 14, marginBottom: 6 }}>Các chuyến xe của {myOrg.name} ({visibleTrucks.length})</T>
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
                      <T style={{ fontSize: 11, color: C.forest }}>{trK.cargo} · Dự kiến {trK.eta}</T>
                    </View>
                    <Tag label={`${prog}%`} tone={active ? 'gold' : 'green'} />
                  </Pressable>
                );
              })}
            </Card>
          </>
        ) : (
          <Card>
            <T h style={{ fontSize: 14, marginBottom: 6 }}>Địa điểm đối tác có thể kết nối ({visibleFacs.filter((f) => f.id !== myOrgId).length})</T>
            {visibleFacs.filter((f) => f.id !== myOrgId).map((f) => {
              const active = selectedPartner && selectedPartner.id === f.id;
              return (
                <Pressable key={f.id} onPress={() => setSelectedMapItem({ type: 'fac', data: f })} style={{ paddingVertical: 9, paddingHorizontal: 6, borderTopWidth: 1, borderTopColor: C.line, backgroundColor: active ? '#EDF3E4' : 'transparent', borderRadius: 6 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <View style={{ width: 28, height: 28, borderRadius: 14, backgroundColor: f.color, alignItems: 'center', justifyContent: 'center', marginRight: 10 }}><T bold style={{ fontSize: 10.5, color: '#fff' }}>{f.id}</T></View>
                    <View style={{ flex: 1 }}>
                      <T bold style={{ fontSize: 13 }}>{f.name} · {tr.roles[f.role]}</T>
                      <T style={{ fontSize: 11.5, color: C.mute }}>{f.area} · {f.stats}</T>
                    </View>
                  </View>
                  <View style={{ flexDirection: 'row', gap: 6, marginTop: 8, paddingLeft: 38 }}>
                    <Btn alt title="Chỉ đường ↗" onPress={() => openPartnerDir(f)} style={{ minHeight: 34, paddingVertical: 5, paddingHorizontal: 11 }} />
                    <Btn title="Nhắn tin kết nối" onPress={() => go('chat', 'chat')} style={{ minHeight: 34, paddingVertical: 5, paddingHorizontal: 12 }} />
                  </View>
                </Pressable>
              );
            })}
          </Card>
        )}
        <DemoFootnote text={tr.vnOnlyNote} />
      </View>
    );
  };

  const renderEsg = () => (
    <View>
      <Header title={tr.esgTitle} sub="Tác động môi trường & cộng đồng" onBack={() => go('home', 'home')} />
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
      <DemoFootnote text={tr.demoFoot} />
    </View>
  );

  const renderStats = () => {
    const active = MONTHLY_VOL[statMonth];
    return (
      <View>
        <Header title={tr.statsTitle} sub="Sản lượng & cơ cấu đối tác" />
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
        <Btn title={tr.esgTitle} onPress={() => go('esg', 'home')} />
        <DemoFootnote text={tr.demoFoot} />
      </View>
    );
  };

  const NAV_TABS = [
    { key: 'home', label: tr.tabHome, icon: 'home' },
    { key: 'orders', label: tr.tabOrders, icon: 'box' },
    { key: 'map', label: tr.tabMap, icon: 'map' },
    { key: 'chat', label: tr.tabChat, icon: 'chat' },
    { key: 'stats', label: tr.tabStats, icon: 'chart' },
  ];

  const screens = { auth: renderAuth, role: renderRole, loop: renderLoop, home: renderHome, market: renderMarket, detail: renderDetail, orders: renderOrders, chat: renderChat, map: renderMap, esg: renderEsg, stats: renderStats };
  const showNav = view !== 'role' && view !== 'auth';

  return (
    <View style={st.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={C.bg} />
      <View style={st.frame}>
        <ScrollView contentContainerStyle={{ padding: 15, paddingBottom: view === 'detail' ? 162 : showNav ? 88 : 28 }} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          {(screens[view] || renderAuth)()}
        </ScrollView>

        {/* Modal chọn ngôn ngữ (ưu tiên Tiếng Việt → English → các tiếng khác, có lá cờ) */}
        <Modal visible={langOpen} transparent animationType="fade" onRequestClose={() => setLangOpen(false)}>
          <Pressable onPress={() => setLangOpen(false)} style={st.modalBg}>
            <Pressable onPress={(e) => e.stopPropagation()} style={st.modalCard}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <T h style={{ fontSize: 16.5 }}>{tr.langTitle}</T>
                <Pressable onPress={() => setLangOpen(false)}><T bold style={{ fontSize: 18 }}>✕</T></Pressable>
              </View>
              <View style={st.listGroup}>
                {LANGS.map((l, i) => {
                  const active = l.code === lang;
                  return (
                    <Pressable key={l.code} onPress={() => { setLang(l.code); setLangOpen(false); showToast(`${l.flag} ${l.label}`); }} style={[st.roleRow, i > 0 && { borderTopWidth: 1, borderTopColor: C.line }, active && { backgroundColor: '#EDF3E4' }]}>
                      <T style={{ fontSize: 22, marginRight: 12 }}>{l.flag}</T>
                      <View style={{ flex: 1 }}>
                        <T bold={active} style={{ fontSize: 14.5, color: active ? C.forest : C.ink }}>{l.label}</T>
                        {i === 0 ? <T style={{ fontSize: 11, color: C.mute }}>Ưu tiên mặc định</T> : null}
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

        {toast ? <View pointerEvents="none" style={[st.toastWrap, { bottom: view === 'detail' ? 144 : 78 }]}><View style={st.toast}><T style={{ color: '#FCFBF6', fontSize: 12.5 }}>{toast}</T></View></View> : null}
        {view === 'detail' ? (
          <View style={st.stickyBar}>
            <View style={{ flex: 1, marginRight: 8 }}>
              <T style={{ fontSize: 11, color: C.mute }}>Tạm tính ({fmtQty(qty)}) · Giá tham khảo</T>
              <T h numberOfLines={1} style={{ fontSize: 14, color: C.forest }}>{fmt(selectedItem.lo * qty)} – {fmt(selectedItem.hi * qty)}đ</T>
            </View>
            <Btn alt title={tr.chatNow} onPress={() => go('chat', 'chat')} style={{ minHeight: 42, paddingHorizontal: 14, marginRight: 8 }} />
            <Btn title={tr.placeOrder} onPress={placeOrder} style={{ minHeight: 42, paddingHorizontal: 16 }} />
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
  langPill: { backgroundColor: C.surface, borderColor: C.line, borderWidth: 1, borderRadius: 8, paddingHorizontal: 9, paddingVertical: 6 },
  roleSwitch: { backgroundColor: C.surface, borderColor: C.line, borderWidth: 1, borderRadius: 8, paddingHorizontal: 9, paddingVertical: 6 },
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