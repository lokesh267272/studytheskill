import * as React from "react";
const SVGComponent = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 2000 2300"
    width="100%"
    height="100%"
    {...props}
  >
    <defs>
      <filter id="shadow" x="-5%" y="-5%" width="110%" height="110%">
        <feDropShadow
          dx={0}
          dy={6}
          stdDeviation={8}
          floodColor="#cbd5e1"
          floodOpacity={0.4}
        />
      </filter>
      <linearGradient id="rootGrad" x1={0} y1={0} x2={1} y2={1}>
        <stop offset="0%" stopColor="#f59e0b" />
        <stop offset="100%" stopColor="#d97706" />
      </linearGradient>
    </defs>
    <rect width="100%" height="100%" fill="#f8fafc" />
    <g fill="none" stroke="#f59e0b" strokeWidth={3}>
      <path d="M 850 1200 C 775 1200, 775 490, 700 490" />
      <path d="M 850 1200 C 775 1200, 775 747.5, 700 747.5" />
      <path d="M 850 1200 C 775 1200, 775 900, 700 900" />
      <path d="M 850 1200 C 775 1200, 775 1052.5, 700 1052.5" />
      <path d="M 850 1200 C 775 1200, 775 1397.5, 700 1397.5" />
      <path d="M 850 1200 C 775 1200, 775 1760, 700 1760" />
      <path d="M 850 1200 C 775 1200, 775 1930, 700 1930" />
      <path d="M 1150 1200 C 1225 1200, 1225 310, 1300 310" />
      <path d="M 1150 1200 C 1225 1200, 1225 760, 1300 760" />
      <path d="M 1150 1200 C 1225 1200, 1225 1087.5, 1300 1087.5" />
      <path d="M 1150 1200 C 1225 1200, 1225 1275, 1300 1275" />
      <path d="M 1150 1200 C 1225 1200, 1225 1410, 1300 1410" />
      <path d="M 1150 1200 C 1225 1200, 1225 1772.5, 1300 1772.5" />
      <path d="M 1150 1200 C 1225 1200, 1225 2135, 1300 2135" />
    </g>
    <g fill="none" stroke="#cbd5e1" strokeWidth={2}>
      <path d="M 440 490 L 390 490 M 390 364 L 390 609 M 390 364 L 340 364 M 390 399 L 340 399 M 390 434 L 340 434 M 390 469 L 340 469 M 390 504 L 340 504 M 390 539 L 340 539 M 390 574 L 340 574 M 390 609 L 340 609" />
      <path d="M 440 747.5 L 390 747.5 M 390 674 L 390 814 M 390 674 L 340 674 M 390 709 L 340 709 M 390 744 L 340 744 M 390 779 L 340 779 M 390 814 L 340 814" />
      <path d="M 440 900 L 390 900 M 390 879 L 390 914 M 390 879 L 340 879 M 390 914 L 340 914" />
      <path d="M 440 1052.5 L 390 1052.5 M 390 979 L 390 1119 M 390 979 L 340 979 M 390 1014 L 340 1014 M 390 1049 L 340 1049 M 390 1084 L 340 1084 M 390 1119 L 340 1119" />
      <path d="M 440 1397.5 L 390 1397.5 M 390 1184 L 390 1604 M 390 1184 L 340 1184 M 390 1219 L 340 1219 M 390 1254 L 340 1254 M 390 1289 L 340 1289 M 390 1324 L 340 1324 M 390 1359 L 340 1359 M 390 1394 L 340 1394 M 390 1429 L 340 1429 M 390 1464 L 340 1464 M 390 1499 L 340 1499 M 390 1534 L 340 1534 M 390 1569 L 340 1569 M 390 1604 L 340 1604" />
      <path d="M 440 1760 L 390 1760 M 390 1669 L 390 1844 M 390 1669 L 340 1669 M 390 1704 L 340 1704 M 390 1739 L 340 1739 M 390 1774 L 340 1774 M 390 1809 L 340 1809 M 390 1844 L 340 1844" />
      <path d="M 440 1930 L 390 1930 M 390 1909 L 390 1944 M 390 1909 L 340 1909 M 390 1944 L 340 1944" />
      <path d="M 1560 310 L 1610 310 M 1610 114 L 1610 499 M 1610 114 L 1660 114 M 1610 149 L 1660 149 M 1610 184 L 1660 184 M 1610 219 L 1660 219 M 1610 254 L 1660 254 M 1610 289 L 1660 289 M 1610 324 L 1660 324 M 1610 359 L 1660 359 M 1610 394 L 1660 394 M 1610 429 L 1660 429 M 1610 464 L 1660 464 M 1610 499 L 1660 499" />
      <path d="M 1560 760 L 1610 760 M 1610 564 L 1610 949 M 1610 564 L 1660 564 M 1610 599 L 1660 599 M 1610 634 L 1660 634 M 1610 669 L 1660 669 M 1610 704 L 1660 704 M 1610 739 L 1660 739 M 1610 774 L 1660 774 M 1610 809 L 1660 809 M 1610 844 L 1660 844 M 1610 879 L 1660 879 M 1610 914 L 1660 914 M 1610 949 L 1660 949" />
      <path d="M 1560 1087.5 L 1610 1087.5 M 1610 1014 L 1610 1154 M 1610 1014 L 1660 1014 M 1610 1049 L 1660 1049 M 1610 1084 L 1660 1084 M 1610 1119 L 1660 1119 M 1610 1154 L 1660 1154" />
      <path d="M 1560 1275 L 1610 1275 M 1610 1219 L 1610 1324 M 1610 1219 L 1660 1219 M 1610 1254 L 1660 1254 M 1610 1289 L 1660 1289 M 1610 1324 L 1660 1324" />
      <path d="M 1560 1410 L 1610 1410 M 1610 1389 L 1610 1424 M 1610 1389 L 1660 1389 M 1610 1424 L 1660 1424" />
      <path d="M 1560 1772.5 L 1610 1772.5 M 1610 1489 L 1610 2049 M 1610 1489 L 1660 1489 M 1610 1524 L 1660 1524 M 1610 1559 L 1660 1559 M 1610 1594 L 1660 1594 M 1610 1629 L 1660 1629 M 1610 1664 L 1660 1664 M 1610 1699 L 1660 1699 M 1610 1734 L 1660 1734 M 1610 1769 L 1660 1769 M 1610 1804 L 1660 1804 M 1610 1839 L 1660 1839 M 1610 1874 L 1660 1874 M 1610 1909 L 1660 1909 M 1610 1944 L 1660 1944 M 1610 1979 L 1660 1979 M 1610 2014 L 1660 2014 M 1610 2049 L 1660 2049" />
      <path d="M 1560 2135 L 1610 2135 M 1610 2114 L 1610 2149 M 1610 2114 L 1660 2114 M 1610 2149 L 1660 2149" />
    </g>
    <rect
      x={850}
      y={1140}
      width={300}
      height={120}
      rx={16}
      fill="url(#rootGrad)"
      filter="url(#shadow)"
      stroke="#fef3c7"
      strokeWidth={2}
    />
    <text
      x={1000}
      y={1180}
      fontFamily="system-ui, -apple-system, sans-serif"
      fontSize={24}
      fontWeight={800}
      fill="#ffffff"
      textAnchor="middle"
    >
      {"Data Structures"}
    </text>
    <text
      x={1000}
      y={1210}
      fontFamily="system-ui, -apple-system, sans-serif"
      fontSize={24}
      fontWeight={800}
      fill="#ffffff"
      textAnchor="middle"
    >
      {"& Algorithms"}
    </text>
    <text
      x={1000}
      y={1240}
      fontFamily="system-ui, -apple-system, sans-serif"
      fontSize={14}
      fontWeight={600}
      fill="#fef3c7"
      textAnchor="middle"
    >
      {"Complete Learning Roadmap"}
    </text>
    <rect
      x={440}
      y={470}
      width={260}
      height={40}
      rx={8}
      fill="#ffffff"
      filter="url(#shadow)"
      stroke="#e2e8f0"
      strokeWidth={1.5}
    />
    <text
      x={570}
      y={496}
      fontFamily="system-ui, sans-serif"
      fontSize={16}
      fontWeight={700}
      fill="#1e293b"
      textAnchor="middle"
    >
      {"Phase 1: Choose a Language"}
    </text>
    <rect
      x={120}
      y={350}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={369}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"C#"}
    </text>
    <rect
      x={120}
      y={385}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={404}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"JavaScript"}
    </text>
    <rect
      x={120}
      y={420}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={439}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"C++"}
    </text>
    <rect
      x={120}
      y={455}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={474}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"Java"}
    </text>
    <rect
      x={120}
      y={490}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={509}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"Python"}
    </text>
    <rect
      x={120}
      y={525}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={544}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"Go"}
    </text>
    <rect
      x={120}
      y={560}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={579}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"Rust"}
    </text>
    <rect
      x={120}
      y={595}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={614}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"Ruby"}
    </text>
    <rect
      x={440}
      y={727.5}
      width={260}
      height={40}
      rx={8}
      fill="#ffffff"
      filter="url(#shadow)"
      stroke="#e2e8f0"
      strokeWidth={1.5}
    />
    <text
      x={570}
      y={753.5}
      fontFamily="system-ui, sans-serif"
      fontSize={16}
      fontWeight={700}
      fill="#1e293b"
      textAnchor="middle"
    >
      {"Phase 2: Programming Fundamentals"}
    </text>
    <rect
      x={120}
      y={660}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={679}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"Language Syntax"}
    </text>
    <rect
      x={120}
      y={695}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={714}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"Control Structures"}
    </text>
    <rect
      x={120}
      y={730}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={749}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"Pseudo Code"}
    </text>
    <rect
      x={120}
      y={765}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={784}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"Functions"}
    </text>
    <rect
      x={120}
      y={800}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={819}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"OOP Basics"}
    </text>
    <rect
      x={440}
      y={880}
      width={260}
      height={40}
      rx={8}
      fill="#ffffff"
      filter="url(#shadow)"
      stroke="#e2e8f0"
      strokeWidth={1.5}
    />
    <text
      x={570}
      y={906}
      fontFamily="system-ui, sans-serif"
      fontSize={16}
      fontWeight={700}
      fill="#1e293b"
      textAnchor="middle"
    >
      {"Phase 3: Basic Understanding"}
    </text>
    <rect
      x={120}
      y={865}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={884}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"What are Data Structures?"}
    </text>
    <rect
      x={120}
      y={900}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={919}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"Why are Data Structures Important?"}
    </text>
    <rect
      x={440}
      y={1032.5}
      width={260}
      height={40}
      rx={8}
      fill="#ffffff"
      filter="url(#shadow)"
      stroke="#e2e8f0"
      strokeWidth={1.5}
    />
    <text
      x={570}
      y={1058.5}
      fontFamily="system-ui, sans-serif"
      fontSize={16}
      fontWeight={700}
      fill="#1e293b"
      textAnchor="middle"
    >
      {"Phase 4: Basic Data Structures"}
    </text>
    <rect
      x={120}
      y={965}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={984}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"Array"}
    </text>
    <rect
      x={120}
      y={1000}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={1019}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"Linked Lists"}
    </text>
    <rect
      x={120}
      y={1035}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={1054}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"Queues"}
    </text>
    <rect
      x={120}
      y={1070}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={1089}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"Stacks"}
    </text>
    <rect
      x={120}
      y={1105}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={1124}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"Hash Tables"}
    </text>
    <rect
      x={440}
      y={1377.5}
      width={260}
      height={40}
      rx={8}
      fill="#ffffff"
      filter="url(#shadow)"
      stroke="#e2e8f0"
      strokeWidth={1.5}
    />
    <text
      x={570}
      y={1403.5}
      fontFamily="system-ui, sans-serif"
      fontSize={16}
      fontWeight={700}
      fill="#1e293b"
      textAnchor="middle"
    >
      {"Phase 5: Algorithmic Complexity"}
    </text>
    <rect
      x={120}
      y={1170}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={1189}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"Time vs Space Complexity"}
    </text>
    <rect
      x={120}
      y={1205}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={1224}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"How to Calculate Complexity?"}
    </text>
    <rect
      x={120}
      y={1240}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={1259}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"Asymptotic Notation"}
    </text>
    <rect
      x={120}
      y={1275}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={1294}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"Big-O Notation"}
    </text>
    <rect
      x={120}
      y={1310}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={1329}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"Big-\u03B8 (Theta) Notation"}
    </text>
    <rect
      x={120}
      y={1345}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={1364}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"Big-\u03A9 (Omega) Notation"}
    </text>
    <rect
      x={120}
      y={1380}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={1399}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"Common Runtimes"}
    </text>
    <rect
      x={120}
      y={1415}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={1434}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"Constant"}
    </text>
    <rect
      x={120}
      y={1450}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={1469}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"Logarithmic"}
    </text>
    <rect
      x={120}
      y={1485}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={1504}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"Linear"}
    </text>
    <rect
      x={120}
      y={1520}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={1539}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"Polynomial"}
    </text>
    <rect
      x={120}
      y={1555}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={1574}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"Exponential"}
    </text>
    <rect
      x={120}
      y={1590}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={1609}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"Factorial"}
    </text>
    <rect
      x={440}
      y={1740}
      width={260}
      height={40}
      rx={8}
      fill="#ffffff"
      filter="url(#shadow)"
      stroke="#e2e8f0"
      strokeWidth={1.5}
    />
    <text
      x={570}
      y={1766}
      fontFamily="system-ui, sans-serif"
      fontSize={16}
      fontWeight={700}
      fill="#1e293b"
      textAnchor="middle"
    >
      {"Phase 6: Sorting Algorithms"}
    </text>
    <rect
      x={120}
      y={1655}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={1674}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"Bubble Sort"}
    </text>
    <rect
      x={120}
      y={1690}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={1709}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"Merge Sort"}
    </text>
    <rect
      x={120}
      y={1725}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={1744}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"Insertion Sort"}
    </text>
    <rect
      x={120}
      y={1760}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={1779}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"Quick Sort"}
    </text>
    <rect
      x={120}
      y={1795}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={1814}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"Selection Sort"}
    </text>
    <rect
      x={120}
      y={1830}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={1849}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"Heap Sort"}
    </text>
    <rect
      x={440}
      y={1910}
      width={260}
      height={40}
      rx={8}
      fill="#ffffff"
      filter="url(#shadow)"
      stroke="#e2e8f0"
      strokeWidth={1.5}
    />
    <text
      x={570}
      y={1936}
      fontFamily="system-ui, sans-serif"
      fontSize={16}
      fontWeight={700}
      fill="#1e293b"
      textAnchor="middle"
    >
      {"Phase 7: Search Algorithms"}
    </text>
    <rect
      x={120}
      y={1895}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={1914}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"Binary Search"}
    </text>
    <rect
      x={120}
      y={1930}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={1949}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"Linear Search"}
    </text>
    <rect
      x={1300}
      y={290}
      width={260}
      height={40}
      rx={8}
      fill="#ffffff"
      filter="url(#shadow)"
      stroke="#e2e8f0"
      strokeWidth={1.5}
    />
    <text
      x={1430}
      y={316}
      fontFamily="system-ui, sans-serif"
      fontSize={16}
      fontWeight={700}
      fill="#1e293b"
      textAnchor="middle"
    >
      {"Phase 8: Graph Data Structures"}
    </text>
    <rect
      x={1660}
      y={100}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={119}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Directed Graph"}
    </text>
    <rect
      x={1660}
      y={135}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={154}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Undirected Graph"}
    </text>
    <rect
      x={1660}
      y={170}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={189}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Graph Search Algorithms"}
    </text>
    <rect
      x={1660}
      y={205}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={224}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Breadth First Search (BFS)"}
    </text>
    <rect
      x={1660}
      y={240}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={259}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Depth First Search (DFS)"}
    </text>
    <rect
      x={1660}
      y={275}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={294}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Shortest Path Algorithms"}
    </text>
    <rect
      x={1660}
      y={310}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={329}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Dijkstra's Algorithm"}
    </text>
    <rect
      x={1660}
      y={345}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={364}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Bellman-Ford Algorithm"}
    </text>
    <rect
      x={1660}
      y={380}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={399}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"A* Algorithm"}
    </text>
    <rect
      x={1660}
      y={415}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={434}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Minimum Spanning Tree"}
    </text>
    <rect
      x={1660}
      y={450}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={469}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Prim's Algorithm"}
    </text>
    <rect
      x={1660}
      y={485}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={504}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Kruskal's Algorithm"}
    </text>
    <rect
      x={1300}
      y={740}
      width={260}
      height={40}
      rx={8}
      fill="#ffffff"
      filter="url(#shadow)"
      stroke="#e2e8f0"
      strokeWidth={1.5}
    />
    <text
      x={1430}
      y={766}
      fontFamily="system-ui, sans-serif"
      fontSize={16}
      fontWeight={700}
      fill="#1e293b"
      textAnchor="middle"
    >
      {"Phase 9: Tree Data Structures"}
    </text>
    <rect
      x={1660}
      y={550}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={569}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Binary Trees"}
    </text>
    <rect
      x={1660}
      y={585}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={604}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Binary Search Trees"}
    </text>
    <rect
      x={1660}
      y={620}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={639}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"AVL Trees"}
    </text>
    <rect
      x={1660}
      y={655}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={674}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"B-Trees"}
    </text>
    <rect
      x={1660}
      y={690}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={709}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Heap"}
    </text>
    <rect
      x={1660}
      y={725}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={744}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Tree Traversal"}
    </text>
    <rect
      x={1660}
      y={760}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={779}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"In-Order Traversal"}
    </text>
    <rect
      x={1660}
      y={795}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={814}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Pre-Order Traversal"}
    </text>
    <rect
      x={1660}
      y={830}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={849}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Post-Order Traversal"}
    </text>
    <rect
      x={1660}
      y={865}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={884}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Tree Search Algorithms"}
    </text>
    <rect
      x={1660}
      y={900}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={919}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Breadth First Search"}
    </text>
    <rect
      x={1660}
      y={935}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={954}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Depth First Search"}
    </text>
    <rect
      x={1300}
      y={1067.5}
      width={260}
      height={40}
      rx={8}
      fill="#ffffff"
      filter="url(#shadow)"
      stroke="#e2e8f0"
      strokeWidth={1.5}
    />
    <text
      x={1430}
      y={1093.5}
      fontFamily="system-ui, sans-serif"
      fontSize={16}
      fontWeight={700}
      fill="#1e293b"
      textAnchor="middle"
    >
      {"Phase 10: Advanced Data Structures"}
    </text>
    <rect
      x={1660}
      y={1000}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={1019}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Trie"}
    </text>
    <rect
      x={1660}
      y={1035}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={1054}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Segment Trees"}
    </text>
    <rect
      x={1660}
      y={1070}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={1089}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Fenwick Trees"}
    </text>
    <rect
      x={1660}
      y={1105}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={1124}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Disjoint Set (Union-Find)"}
    </text>
    <rect
      x={1660}
      y={1140}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={1159}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Suffix Trees and Arrays"}
    </text>
    <rect
      x={1300}
      y={1255}
      width={260}
      height={40}
      rx={8}
      fill="#ffffff"
      filter="url(#shadow)"
      stroke="#e2e8f0"
      strokeWidth={1.5}
    />
    <text
      x={1430}
      y={1281}
      fontFamily="system-ui, sans-serif"
      fontSize={16}
      fontWeight={700}
      fill="#1e293b"
      textAnchor="middle"
    >
      {"Phase 11: Complex Data Structures"}
    </text>
    <rect
      x={1660}
      y={1205}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={1224}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"2\u20133 Trees"}
    </text>
    <rect
      x={1660}
      y={1240}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={1259}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"B/B+ Trees"}
    </text>
    <rect
      x={1660}
      y={1275}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={1294}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Skip List"}
    </text>
    <rect
      x={1660}
      y={1310}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={1329}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"ISAM"}
    </text>
    <rect
      x={1300}
      y={1390}
      width={260}
      height={40}
      rx={8}
      fill="#ffffff"
      filter="url(#shadow)"
      stroke="#e2e8f0"
      strokeWidth={1.5}
    />
    <text
      x={1430}
      y={1416}
      fontFamily="system-ui, sans-serif"
      fontSize={16}
      fontWeight={700}
      fill="#1e293b"
      textAnchor="middle"
    >
      {"Phase 12: Indexing"}
    </text>
    <rect
      x={1660}
      y={1375}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={1394}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Linear"}
    </text>
    <rect
      x={1660}
      y={1410}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={1429}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Tree-Based"}
    </text>
    <rect
      x={1300}
      y={1752.5}
      width={260}
      height={40}
      rx={8}
      fill="#ffffff"
      filter="url(#shadow)"
      stroke="#e2e8f0"
      strokeWidth={1.5}
    />
    <text
      x={1430}
      y={1778.5}
      fontFamily="system-ui, sans-serif"
      fontSize={16}
      fontWeight={700}
      fill="#1e293b"
      textAnchor="middle"
    >
      {"Phase 13: Problem Solving Techniques"}
    </text>
    <rect
      x={1660}
      y={1475}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={1494}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Brute Force"}
    </text>
    <rect
      x={1660}
      y={1510}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={1529}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Backtracking"}
    </text>
    <rect
      x={1660}
      y={1545}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={1564}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Greedy Algorithms"}
    </text>
    <rect
      x={1660}
      y={1580}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={1599}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Randomized Algorithms"}
    </text>
    <rect
      x={1660}
      y={1615}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={1634}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Divide and Conquer"}
    </text>
    <rect
      x={1660}
      y={1650}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={1669}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Recursion"}
    </text>
    <rect
      x={1660}
      y={1685}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={1704}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Dynamic Programming"}
    </text>
    <rect
      x={1660}
      y={1720}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={1739}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Two Pointer Technique"}
    </text>
    <rect
      x={1660}
      y={1755}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={1774}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Sliding Window Technique"}
    </text>
    <rect
      x={1660}
      y={1790}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={1809}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Common Problem Patterns"}
    </text>
    <rect
      x={1660}
      y={1825}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={1844}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Island Traversal"}
    </text>
    <rect
      x={1660}
      y={1860}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={1879}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Multi-threaded"}
    </text>
    <rect
      x={1660}
      y={1895}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={1914}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Two Heaps"}
    </text>
    <rect
      x={1660}
      y={1930}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={1949}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Kth Element"}
    </text>
    <rect
      x={1660}
      y={1965}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={1984}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Merge Intervals"}
    </text>
    <rect
      x={1660}
      y={2000}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={2019}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Cyclic Sort"}
    </text>
    <rect
      x={1660}
      y={2035}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={2054}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Fast and Slow Pointers"}
    </text>
    <rect
      x={1300}
      y={2115}
      width={260}
      height={40}
      rx={8}
      fill="#ffffff"
      filter="url(#shadow)"
      stroke="#e2e8f0"
      strokeWidth={1.5}
    />
    <text
      x={1430}
      y={2141}
      fontFamily="system-ui, sans-serif"
      fontSize={16}
      fontWeight={700}
      fill="#1e293b"
      textAnchor="middle"
    >
      {"Platforms to Practice"}
    </text>
    <rect
      x={1660}
      y={2100}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={2119}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"LeetCode"}
    </text>
    <rect
      x={1660}
      y={2135}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={2154}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Edabit"}
    </text>
  </svg>
);
export default SVGComponent;
