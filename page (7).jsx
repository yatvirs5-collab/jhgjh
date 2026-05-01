@tailwind base;
@tailwind components;
@tailwind utilities;
:root{color-scheme:dark}html{scroll-behavior:smooth}body{margin:0;background:#05060a;color:white}*{box-sizing:border-box}::selection{background:white;color:black}
.seeker-noise{background-image:radial-gradient(circle at top,rgba(99,102,241,.20),transparent 35%),radial-gradient(circle at bottom,rgba(245,158,11,.12),transparent 30%)}
.seeker-card{border:1px solid rgba(255,255,255,.10);background:rgba(255,255,255,.05);backdrop-filter:blur(18px)}
.breathe{animation:breathe 5.5s ease-in-out infinite}.fade-up{animation:fadeUp .7s ease both}
@keyframes breathe{0%,100%{transform:scale(1);filter:brightness(1)}50%{transform:scale(1.025);filter:brightness(1.08)}}
@keyframes fadeUp{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:translateY(0)}}
