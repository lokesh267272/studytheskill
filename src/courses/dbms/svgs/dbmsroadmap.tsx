import * as React from "react";
const SVGComponent = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 2000 2500"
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
        <stop offset="0%" stopColor="#3b82f6" />
        <stop offset="100%" stopColor="#1d4ed8" />
      </linearGradient>
    </defs>
    <rect width="100%" height="100%" fill="#f8fafc" />
    <g fill="none" stroke="#3b82f6" strokeWidth={3}>
      <path d="M 850 1250 C 775 1250, 775 327.5, 700 327.5" />
      <path d="M 850 1250 C 775 1250, 775 810, 700 810" />
      <path d="M 850 1250 C 775 1250, 775 1217.5, 700 1217.5" />
      <path d="M 850 1250 C 775 1250, 775 1560, 700 1560" />
      <path d="M 850 1250 C 775 1250, 775 1837.5, 700 1837.5" />
      <path d="M 850 1250 C 775 1250, 775 2075, 700 2075" />
      <path d="M 850 1250 C 775 1250, 775 2300, 700 2300" />
      <path d="M 1150 1250 C 1225 1250, 1225 445, 1300 445" />
      <path d="M 1150 1250 C 1225 1250, 1225 827.5, 1300 827.5" />
      <path d="M 1150 1250 C 1225 1250, 1225 1030, 1300 1030" />
      <path d="M 1150 1250 C 1225 1250, 1225 1202.5, 1300 1202.5" />
      <path d="M 1150 1250 C 1225 1250, 1225 1485, 1300 1485" />
      <path d="M 1150 1250 C 1225 1250, 1225 1825, 1300 1825" />
    </g>
    <g fill="none" stroke="#cbd5e1" strokeWidth={2}>
      <path d="M 440 327.5 L 390 327.5 M 390 114 L 390 534 M 390 114 L 340 114 M 390 149 L 340 149 M 390 184 L 340 184 M 390 219 L 340 219 M 390 254 L 340 254 M 390 289 L 340 289 M 390 324 L 340 324 M 390 359 L 340 359 M 390 394 L 340 394 M 390 429 L 340 429 M 390 464 L 340 464 M 390 499 L 340 499 M 390 534 L 340 534" />
      <path d="M 440 810 L 390 810 M 390 614 L 390 999 M 390 614 L 340 614 M 390 649 L 340 649 M 390 684 L 340 684 M 390 719 L 340 719 M 390 754 L 340 754 M 390 789 L 340 789 M 390 824 L 340 824 M 390 859 L 340 859 M 390 894 L 340 894 M 390 929 L 340 929 M 390 964 L 340 964 M 390 999 L 340 999" />
      <path d="M 440 1217.5 L 390 1217.5 M 390 1074 L 390 1354 M 390 1074 L 340 1074 M 390 1109 L 340 1109 M 390 1144 L 340 1144 M 390 1179 L 340 1179 M 390 1214 L 340 1214 M 390 1249 L 340 1249 M 390 1284 L 340 1284 M 390 1319 L 340 1319 M 390 1354 L 340 1354" />
      <path d="M 440 1560 L 390 1560 M 390 1434 L 390 1679 M 390 1434 L 340 1434 M 390 1469 L 340 1469 M 390 1504 L 340 1504 M 390 1539 L 340 1539 M 390 1574 L 340 1574 M 390 1609 L 340 1609 M 390 1644 L 340 1644 M 390 1679 L 340 1679" />
      <path d="M 440 1837.5 L 390 1837.5 M 390 1764 L 390 1904 M 390 1764 L 340 1764 M 390 1799 L 340 1799 M 390 1834 L 340 1834 M 390 1869 L 340 1869 M 390 1904 L 340 1904" />
      <path d="M 440 2075 L 390 2075 M 390 1984 L 390 2159 M 390 1984 L 340 1984 M 390 2019 L 340 2019 M 390 2054 L 340 2054 M 390 2089 L 340 2089 M 390 2124 L 340 2124 M 390 2159 L 340 2159" />
      <path d="M 440 2300 L 390 2300 M 390 2244 L 390 2349 M 390 2244 L 340 2244 M 390 2279 L 340 2279 M 390 2314 L 340 2314 M 390 2349 L 340 2349" />
      <path d="M 1560 445 L 1610 445 M 1610 214 L 1610 669 M 1610 214 L 1660 214 M 1610 249 L 1660 249 M 1610 284 L 1660 284 M 1610 319 L 1660 319 M 1610 354 L 1660 354 M 1610 389 L 1660 389 M 1610 424 L 1660 424 M 1610 459 L 1660 459 M 1610 494 L 1660 494 M 1610 529 L 1660 529 M 1610 564 L 1660 564 M 1610 599 L 1660 599 M 1610 634 L 1660 634 M 1610 669 L 1660 669" />
      <path d="M 1560 827.5 L 1610 827.5 M 1610 754 L 1610 894 M 1610 754 L 1660 754 M 1610 789 L 1660 789 M 1610 824 L 1660 824 M 1610 859 L 1660 859 M 1610 894 L 1660 894" />
      <path d="M 1560 1030 L 1610 1030 M 1610 974 L 1610 1079 M 1610 974 L 1660 974 M 1610 1009 L 1660 1009 M 1610 1044 L 1660 1044 M 1610 1079 L 1660 1079" />
      <path d="M 1560 1202.5 L 1610 1202.5 M 1610 1164 L 1610 1234 M 1610 1164 L 1660 1164 M 1610 1199 L 1660 1199 M 1610 1234 L 1660 1234" />
      <path d="M 1560 1485 L 1610 1485 M 1610 1324 L 1610 1639 M 1610 1324 L 1660 1324 M 1610 1359 L 1660 1359 M 1610 1394 L 1660 1394 M 1610 1429 L 1660 1429 M 1610 1464 L 1660 1464 M 1610 1499 L 1660 1499 M 1610 1534 L 1660 1534 M 1610 1569 L 1660 1569 M 1610 1604 L 1660 1604 M 1610 1639 L 1660 1639" />
      <path d="M 1560 1825 L 1610 1825 M 1610 1734 L 1610 1909 M 1610 1734 L 1660 1734 M 1610 1769 L 1660 1769 M 1610 1804 L 1660 1804 M 1610 1839 L 1660 1839 M 1610 1874 L 1660 1874 M 1610 1909 L 1660 1909" />
    </g>
    <rect
      x={850}
      y={1190}
      width={300}
      height={120}
      rx={16}
      fill="url(#rootGrad)"
      filter="url(#shadow)"
      stroke="#bfdbfe"
      strokeWidth={2}
    />
    <text
      x={1000}
      y={1235}
      fontFamily="system-ui, -apple-system, sans-serif"
      fontSize={26}
      fontWeight={800}
      fill="#ffffff"
      textAnchor="middle"
    >
      {"SQL & Databases"}
    </text>
    <text
      x={1000}
      y={1265}
      fontFamily="system-ui, -apple-system, sans-serif"
      fontSize={24}
      fontWeight={800}
      fill="#ffffff"
      textAnchor="middle"
    >
      {"Roadmap"}
    </text>
    <text
      x={1000}
      y={1295}
      fontFamily="system-ui, -apple-system, sans-serif"
      fontSize={14}
      fontWeight={600}
      fill="#dbeafe"
      textAnchor="middle"
    >
      {"Complete Learning Path"}
    </text>
    <rect
      x={440}
      y={307.5}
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
      y={333.5}
      fontFamily="system-ui, sans-serif"
      fontSize={16}
      fontWeight={700}
      fill="#1e293b"
      textAnchor="middle"
    >
      {"Phase 1: Database Fundamentals"}
    </text>
    <rect
      x={120}
      y={100}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={119}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"What is a Database?"}
    </text>
    <rect
      x={120}
      y={135}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={154}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"Relational Databases (RDBMS)"}
    </text>
    <rect
      x={120}
      y={170}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={189}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"SQL vs NoSQL"}
    </text>
    <rect
      x={120}
      y={205}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={224}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"Tables / Rows / Columns"}
    </text>
    <rect
      x={120}
      y={240}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={259}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"Primary vs Foreign Key"}
    </text>
    <rect
      x={120}
      y={275}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={294}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"Schema Design Basics"}
    </text>
    <rect
      x={120}
      y={310}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={329}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"Normalization (1NF, 2NF, 3NF)"}
    </text>
    <rect
      x={120}
      y={345}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={364}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"ER Diagrams"}
    </text>
    <rect
      x={120}
      y={380}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={399}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"Database Design Principles"}
    </text>
    <rect
      x={120}
      y={415}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={434}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"Data Modeling"}
    </text>
    <rect
      x={120}
      y={450}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={469}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"1:1 Relationships"}
    </text>
    <rect
      x={120}
      y={485}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={504}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"1:M Relationships"}
    </text>
    <rect
      x={120}
      y={520}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={539}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"M:M Relationships"}
    </text>
    <rect
      x={440}
      y={790}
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
      y={816}
      fontFamily="system-ui, sans-serif"
      fontSize={16}
      fontWeight={700}
      fill="#1e293b"
      textAnchor="middle"
    >
      {"Phase 2: Basic SQL Syntax"}
    </text>
    <rect
      x={120}
      y={600}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={619}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"SELECT"}
    </text>
    <rect
      x={120}
      y={635}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={654}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"WHERE"}
    </text>
    <rect
      x={120}
      y={670}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={689}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"ORDER BY"}
    </text>
    <rect
      x={120}
      y={705}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={724}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"LIMIT"}
    </text>
    <rect
      x={120}
      y={740}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={759}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"AND / OR / NOT"}
    </text>
    <rect
      x={120}
      y={775}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={794}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"IN"}
    </text>
    <rect
      x={120}
      y={810}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={829}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"BETWEEN"}
    </text>
    <rect
      x={120}
      y={845}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={864}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"LIKE"}
    </text>
    <rect
      x={120}
      y={880}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={899}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"IS NULL"}
    </text>
    <rect
      x={120}
      y={915}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={934}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"INT / VARCHAR"}
    </text>
    <rect
      x={120}
      y={950}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={969}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"DATE / TIMESTAMP"}
    </text>
    <rect
      x={120}
      y={985}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={1004}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"BOOLEAN"}
    </text>
    <rect
      x={440}
      y={1197.5}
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
      y={1223.5}
      fontFamily="system-ui, sans-serif"
      fontSize={16}
      fontWeight={700}
      fill="#1e293b"
      textAnchor="middle"
    >
      {"Phase 3: DDL"}
    </text>
    <rect
      x={120}
      y={1060}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={1079}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"CREATE TABLE"}
    </text>
    <rect
      x={120}
      y={1095}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={1114}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"ALTER TABLE"}
    </text>
    <rect
      x={120}
      y={1130}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={1149}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"DROP TABLE"}
    </text>
    <rect
      x={120}
      y={1165}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={1184}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"TRUNCATE"}
    </text>
    <rect
      x={120}
      y={1200}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={1219}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"Primary Key Constraint"}
    </text>
    <rect
      x={120}
      y={1235}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={1254}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"Foreign Key Constraint"}
    </text>
    <rect
      x={120}
      y={1270}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={1289}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"UNIQUE Constraint"}
    </text>
    <rect
      x={120}
      y={1305}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={1324}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"NOT NULL Constraint"}
    </text>
    <rect
      x={120}
      y={1340}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={1359}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"CHECK Constraint"}
    </text>
    <rect
      x={440}
      y={1540}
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
      y={1566}
      fontFamily="system-ui, sans-serif"
      fontSize={16}
      fontWeight={700}
      fill="#1e293b"
      textAnchor="middle"
    >
      {"Phase 4: DML"}
    </text>
    <rect
      x={120}
      y={1420}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={1439}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"INSERT"}
    </text>
    <rect
      x={120}
      y={1455}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={1474}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"UPDATE"}
    </text>
    <rect
      x={120}
      y={1490}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={1509}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"DELETE"}
    </text>
    <rect
      x={120}
      y={1525}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={1544}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"SELECT (Deep Dive)"}
    </text>
    <rect
      x={120}
      y={1560}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={1579}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"Filtering & Sorting"}
    </text>
    <rect
      x={120}
      y={1595}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={1614}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"GROUP BY"}
    </text>
    <rect
      x={120}
      y={1630}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={1649}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"HAVING"}
    </text>
    <rect
      x={120}
      y={1665}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={1684}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"ORDER BY"}
    </text>
    <rect
      x={440}
      y={1817.5}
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
      y={1843.5}
      fontFamily="system-ui, sans-serif"
      fontSize={16}
      fontWeight={700}
      fill="#1e293b"
      textAnchor="middle"
    >
      {"Phase 5: Aggregation"}
    </text>
    <rect
      x={120}
      y={1750}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={1769}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"COUNT"}
    </text>
    <rect
      x={120}
      y={1785}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={1804}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"SUM"}
    </text>
    <rect
      x={120}
      y={1820}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={1839}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"AVG"}
    </text>
    <rect
      x={120}
      y={1855}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={1874}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"MIN / MAX"}
    </text>
    <rect
      x={120}
      y={1890}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={1909}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"GROUP BY Logic"}
    </text>
    <rect
      x={440}
      y={2055}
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
      y={2081}
      fontFamily="system-ui, sans-serif"
      fontSize={16}
      fontWeight={700}
      fill="#1e293b"
      textAnchor="middle"
    >
      {"Phase 6: Joins"}
    </text>
    <rect
      x={120}
      y={1970}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={1989}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"INNER JOIN"}
    </text>
    <rect
      x={120}
      y={2005}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={2024}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"LEFT JOIN"}
    </text>
    <rect
      x={120}
      y={2040}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={2059}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"RIGHT JOIN"}
    </text>
    <rect
      x={120}
      y={2075}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={2094}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"FULL JOIN"}
    </text>
    <rect
      x={120}
      y={2110}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={2129}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"CROSS JOIN"}
    </text>
    <rect
      x={120}
      y={2145}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={2164}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"Self Join"}
    </text>
    <rect
      x={440}
      y={2280}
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
      y={2306}
      fontFamily="system-ui, sans-serif"
      fontSize={16}
      fontWeight={700}
      fill="#1e293b"
      textAnchor="middle"
    >
      {"Phase 7: Subqueries & Views"}
    </text>
    <rect
      x={120}
      y={2230}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={2249}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"Nested Subqueries"}
    </text>
    <rect
      x={120}
      y={2265}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={2284}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"Correlated Subqueries"}
    </text>
    <rect
      x={120}
      y={2300}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={2319}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"Views"}
    </text>
    <rect
      x={120}
      y={2335}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={330}
      y={2354}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="end"
    >
      {"Materialized Views"}
    </text>
    <rect
      x={1300}
      y={425}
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
      y={451}
      fontFamily="system-ui, sans-serif"
      fontSize={16}
      fontWeight={700}
      fill="#1e293b"
      textAnchor="middle"
    >
      {"Phase 8: SQL Functions"}
    </text>
    <rect
      x={1660}
      y={200}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={219}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"String Functions"}
    </text>
    <rect
      x={1660}
      y={235}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={254}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"CONCAT"}
    </text>
    <rect
      x={1660}
      y={270}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={289}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"SUBSTRING"}
    </text>
    <rect
      x={1660}
      y={305}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={324}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"LENGTH"}
    </text>
    <rect
      x={1660}
      y={340}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={359}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"UPPER / LOWER"}
    </text>
    <rect
      x={1660}
      y={375}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={394}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Numeric Functions"}
    </text>
    <rect
      x={1660}
      y={410}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={429}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"ROUND / FLOOR"}
    </text>
    <rect
      x={1660}
      y={445}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={464}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"ABS"}
    </text>
    <rect
      x={1660}
      y={480}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={499}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Date Functions"}
    </text>
    <rect
      x={1660}
      y={515}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={534}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"DATE / TIMESTAMP"}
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
      {"DATEADD"}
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
      {"Conditional Functions"}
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
      {"CASE"}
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
      {"COALESCE / NULLIF"}
    </text>
    <rect
      x={1300}
      y={807.5}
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
      y={833.5}
      fontFamily="system-ui, sans-serif"
      fontSize={16}
      fontWeight={700}
      fill="#1e293b"
      textAnchor="middle"
    >
      {"Phase 9: Indexes & Perf."}
    </text>
    <rect
      x={1660}
      y={740}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={759}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Indexes"}
    </text>
    <rect
      x={1660}
      y={775}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={794}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Query Optimization"}
    </text>
    <rect
      x={1660}
      y={810}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={829}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Execution Plans"}
    </text>
    <rect
      x={1660}
      y={845}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={864}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Performance Tuning"}
    </text>
    <rect
      x={1660}
      y={880}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={899}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Using Indexes Effectively"}
    </text>
    <rect
      x={1300}
      y={1010}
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
      y={1036}
      fontFamily="system-ui, sans-serif"
      fontSize={16}
      fontWeight={700}
      fill="#1e293b"
      textAnchor="middle"
    >
      {"Phase 10: Transactions"}
    </text>
    <rect
      x={1660}
      y={960}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={979}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"ACID Properties"}
    </text>
    <rect
      x={1660}
      y={995}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={1014}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"BEGIN/COMMIT/ROLLBACK"}
    </text>
    <rect
      x={1660}
      y={1030}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={1049}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Isolation Levels"}
    </text>
    <rect
      x={1660}
      y={1065}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={1084}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Locks & Deadlocks"}
    </text>
    <rect
      x={1300}
      y={1182.5}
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
      y={1208.5}
      fontFamily="system-ui, sans-serif"
      fontSize={16}
      fontWeight={700}
      fill="#1e293b"
      textAnchor="middle"
    >
      {"Phase 11: Security"}
    </text>
    <rect
      x={1660}
      y={1150}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={1169}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"GRANT / REVOKE"}
    </text>
    <rect
      x={1660}
      y={1185}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={1204}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Data Integrity Constraints"}
    </text>
    <rect
      x={1660}
      y={1220}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={1239}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Database Security Best Practices"}
    </text>
    <rect
      x={1300}
      y={1465}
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
      y={1491}
      fontFamily="system-ui, sans-serif"
      fontSize={16}
      fontWeight={700}
      fill="#1e293b"
      textAnchor="middle"
    >
      {"Phase 12: Advanced SQL"}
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
      {"Window Functions"}
    </text>
    <rect
      x={1660}
      y={1345}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={1364}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"ROW_NUMBER"}
    </text>
    <rect
      x={1660}
      y={1380}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={1399}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"RANK"}
    </text>
    <rect
      x={1660}
      y={1415}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={1434}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"LEAD / LAG"}
    </text>
    <rect
      x={1660}
      y={1450}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={1469}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"DENSE_RANK"}
    </text>
    <rect
      x={1660}
      y={1485}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={1504}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Common Table Expressions"}
    </text>
    <rect
      x={1660}
      y={1520}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={1539}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Recursive Queries"}
    </text>
    <rect
      x={1660}
      y={1555}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={1574}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Stored Procedures"}
    </text>
    <rect
      x={1660}
      y={1590}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={1609}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Dynamic SQL"}
    </text>
    <rect
      x={1660}
      y={1625}
      width={220}
      height={28}
      rx={6}
      fill="#ffffff"
      stroke="#e2e8f0"
    />
    <text
      x={1670}
      y={1644}
      fontFamily="system-ui, sans-serif"
      fontSize={14}
      fontWeight={500}
      fill="#475569"
      textAnchor="start"
    >
      {"Pivot / Unpivot"}
    </text>
    <rect
      x={1300}
      y={1805}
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
      y={1831}
      fontFamily="system-ui, sans-serif"
      fontSize={16}
      fontWeight={700}
      fill="#1e293b"
      textAnchor="middle"
    >
      {"Phase 13: Production Skills"}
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
      {"Query Debugging"}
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
      {"Database Migration"}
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
      {"Backup & Recovery"}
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
      {"Scaling Databases"}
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
      {"Partitioning & Sharding"}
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
      {"Monitoring Databases"}
    </text>
  </svg>
);
export default SVGComponent;
