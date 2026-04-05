/*
Copyright (C) 2025 QuantumNous

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as
published by the Free Software Foundation, either version 3 of the
License, or (at your option) any later version.
*/

import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import SkeletonWrapper from '../components/SkeletonWrapper';

const Navigation = ({
                        mainNavLinks,
                        isMobile,
                        isLoading,
                        userState,
                        pricingRequireAuth,
                    }) => {
    // 引入 useLocation 来获取当前路由，用于判断哪个菜单处于“激活”状态
    const location = useLocation();

    const renderNavLinks = () => {
        return mainNavLinks.map((link) => {
            let targetPath = link.to;

            // 权限拦截逻辑
            if (link.itemKey === 'console' && !userState.user) {
                targetPath = '/login';
            }
            if (link.itemKey === 'pricing' && pricingRequireAuth && !userState.user) {
                targetPath = '/login';
            }

            // 核心：判断当前链接是否为当前所在的页面
            // 这里针对首页 '/' 做精确匹配，其余采用包含匹配（例如选中 /console/xxx 也能高亮 /console）
            const isActive = targetPath === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(targetPath);

            // 1. 基础样式：圆润、平滑的过渡动画
            const baseClasses = 'flex-shrink-0 flex items-center gap-1.5 font-bold rounded-full transition-all duration-300 ease-out tracking-wide cursor-pointer';

            // 2. 激活状态 (Active)：呈现出立体的“按钮”质感
            const activeClasses = 'bg-white dark:bg-[#1e293b] text-blue-600 dark:text-blue-400 shadow-[0_2px_8px_rgba(0,0,0,0.08)] border border-slate-100 dark:border-slate-700';

            // 3. 未激活状态 (Inactive) + 悬浮效果
            const inactiveClasses = 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white/50 dark:hover:bg-white/10 border border-transparent';

            // 4. 移动端与 PC 端尺寸适配
            const spacingClasses = isMobile ? 'px-3 py-1.5 text-xs' : 'px-5 py-2 text-sm';

            const linkClasses = `${baseClasses} ${isActive ? activeClasses : inactiveClasses} ${spacingClasses}`;

            const linkContent = <span>{link.text}</span>;

            if (link.isExternal) {
                return (
                    <a
                        key={link.itemKey}
                        href={link.externalLink}
                        target='_blank'
                        rel='noopener noreferrer'
                        className={linkClasses}
                    >
                        {linkContent}
                    </a>
                );
            }

            return (
                <Link key={link.itemKey} to={targetPath} className={linkClasses}>
                    {linkContent}
                </Link>
            );
        });
    };

    return (
        <nav className='flex flex-1 items-center mx-2 md:mx-6 overflow-x-auto whitespace-nowrap scrollbar-hide'>
            <SkeletonWrapper
                loading={isLoading}
                type='navigation'
                count={3}
                width={70}
                height={36}
                isMobile={isMobile}
            >
                {/* 高级感核心：外层包裹一个毛玻璃背景的胶囊容器 */}
                <div className="flex items-center p-1.5 gap-1.5 bg-slate-500/5 dark:bg-white/5 backdrop-blur-xl rounded-full border border-white/60 dark:border-slate-700/50 shadow-[inset_0_1px_4px_rgba(0,0,0,0.02)]">
                    {renderNavLinks()}
                </div>
            </SkeletonWrapper>
        </nav>
    );
};

export default Navigation;