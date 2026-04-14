"use client";

import React, { useRef, useState } from 'react';

/**
 * 定义网站归档数据的结构体
 */
export interface Site {
  // 网站的唯一标识符
  id: number;
  // 网站显示的标题
  title: string;
  // 网站的完整访问链接
  url: string;
  // 网站的域名
  domain: string;
  // 网站的简短描述
  description: string;
}

/**
 * 网站预览卡片组件的属性
 */
export interface SiteCardProps {
  // 传入的网站数据对象
  site: Site;
  // 用于淡入淡出动画的延迟索引
  index: number;
}

/**
 * 网站归档预览卡片组件
 * 用于在主页上展示单个网站的信息以及 iframe 缩放预览
 * 增加了 Apple 风格的毛玻璃和动态光源效果
 *
 * @param props 包含 site 网站数据的属性对象和动画索引
 * @returns 渲染出的 Apple 风格卡片
 */
export default function SiteCard({ site, index }: SiteCardProps) {
  // 引用卡片的 DOM 元素以计算鼠标相对位置
  const cardRef = useRef<HTMLDivElement>(null);
  
  // 记录鼠标是否在卡片上悬停
  const [isHovered, setIsHovered] = useState(false);
  
  // 记录鼠标的相对坐标
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  /**
   * 处理鼠标移动事件，计算鼠标相对于卡片的位置
   */
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      // 增加 animate-fade-in-up 动画以及透明度初始为0
      className="relative flex flex-col overflow-hidden rounded-[24px] bg-[var(--card-bg)] backdrop-blur-[30px] shadow-[0_8px_32px_rgba(0,0,0,0.08)] border border-[var(--border)] transition-all duration-500 hover:scale-[1.02] hover:shadow-[0_16px_48px_rgba(0,0,0,0.15)] group cursor-pointer h-[400px] animate-fade-in-up opacity-0"
      style={{
        animationDelay: `${index * 150}ms`,
        animationFillMode: 'forwards'
      }}
    >
      {/* 动态光源效果 (Spotlight Effect) */}
      <div
        className="pointer-events-none absolute -inset-px rounded-[24px] opacity-0 transition-opacity duration-300 z-20"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, var(--spotlight-color), transparent 40%)`,
        }}
      />

      {/* 网站标题和元数据区域 */}
      <div className="relative p-6 pb-4 flex flex-col gap-1 z-10 border-b border-[var(--border)] bg-white/40 backdrop-blur-sm">
        <h2 className="text-xl font-semibold tracking-tight text-[var(--foreground)] truncate drop-shadow-sm">
          {site.title}
        </h2>
        <p className="text-sm text-[var(--secondary-text)] truncate">
          {site.domain}
        </p>
      </div>

      {/* iframe 预览区域 */}
      <div className="relative flex-1 w-full bg-[#fbfbfd] overflow-hidden z-0">
        {/* 添加透明遮罩以避免滚动冲突和拦截点击事件 */}
        <div className="absolute inset-0 z-10 bg-transparent group-hover:bg-black/5 transition-colors duration-300" />
        <iframe
          src={site.url}
          title={site.title}
          className="absolute top-0 left-0 w-[1280px] h-[800px] origin-top-left border-none hide-scrollbar pointer-events-none"
          style={{ transform: 'scale(0.3333)', width: '300%', height: '300%' }}
          sandbox="allow-scripts allow-same-origin"
          loading="lazy"
        />
      </div>

      {/* 底部描述区域 */}
      <div className="relative p-4 bg-white/40 backdrop-blur-sm border-t border-[var(--border)] z-10">
        <p className="text-sm text-[var(--secondary-text)] line-clamp-2">
          {site.description}
        </p>
      </div>
    </div>
  );
}
