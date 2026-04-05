/*
Copyright (C) 2025 QuantumNous

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as
published by the Free Software Foundation, either version 3 of the
License, or (at your option) any later version.
*/

import React from 'react';
import NewYearButton from './NewYearButton';
import NotificationButton from './NotificationButton';
import ThemeToggle from './ThemeToggle';
import LanguageSelector from './LanguageSelector';
import UserArea from './UserArea';

const ActionButtons = ({
                           isNewYear,
                           unreadCount,
                           onNoticeOpen,
                           theme,
                           onThemeToggle,
                           currentLang,
                           onLanguageChange,
                           userState,
                           isLoading,
                           isMobile,
                           isSelfUseMode,
                           logout,
                           navigate,
                           t,
                       }) => {
    return (
        // 使用毛玻璃质感的胶囊容器将所有按钮包裹起来
        <div className='flex items-center justify-center gap-1 md:gap-2 px-2 py-1.5 rounded-full bg-slate-50/60 dark:bg-[#1e293b]/60 backdrop-blur-xl border border-slate-200/80 dark:border-slate-700/80 shadow-sm'>

            <NewYearButton isNewYear={isNewYear} />

            <NotificationButton
                unreadCount={unreadCount}
                onNoticeOpen={onNoticeOpen}
                t={t}
            />

            <ThemeToggle theme={theme} onThemeToggle={onThemeToggle} t={t} />

            <LanguageSelector
                currentLang={currentLang}
                onLanguageChange={onLanguageChange}
                t={t}
            />

            {/* 增加一条细微的分割线，区分系统工具和用户账户区域 */}
            <div className="w-[1px] h-5 bg-slate-300/80 dark:bg-slate-600/80 mx-1 hidden md:block"></div>

            <UserArea
                userState={userState}
                isLoading={isLoading}
                isMobile={isMobile}
                isSelfUseMode={isSelfUseMode}
                logout={logout}
                navigate={navigate}
                t={t}
            />
        </div>
    );
};

export default ActionButtons;