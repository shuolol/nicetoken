/*
Copyright (C) 2025 QuantumNous

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as
published by the Free Software Foundation, either version 3 of the
License, or (at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with this program. If not, see <https://www.gnu.org/licenses/>.

For commercial licensing, please contact support@quantumnous.com
*/

import React from 'react';
import { useTokenKeys } from '../../hooks/chat/useTokenKeys';
import { Spin } from '@douyinfe/semi-ui';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const ChatPage = () => {
    const { t } = useTranslation();
    const { id } = useParams();
    const { keys, serverAddress, isLoading } = useTokenKeys(id);

    const comLink = (key) => {
        if (!serverAddress || !key) return '';
        let link = '';
        if (id) {
            let chats = localStorage.getItem('chats');
            if (chats) {
                chats = JSON.parse(chats);
                if (Array.isArray(chats) && chats.length > 0) {
                    for (let k in chats[id]) {
                        link = chats[id][k];
                        link = link.replaceAll(
                            '{address}',
                            encodeURIComponent(serverAddress),
                        );
                        link = link.replaceAll('{key}', 'sk-' + key);
                    }
                }
            }
        }
        return link;
    };

    const iframeSrc = keys.length > 0 ? comLink(keys[0]) : '';

    const HEADER_HEIGHT = '64px';

    return !isLoading && iframeSrc ? (
        <div
            style={{
                position: 'fixed', // 绝杀：固定在浏览器视口上，绝对不会随鼠标滚轮滑动！
                top: HEADER_HEIGHT, // 顶部永远距离 64px，绝不钻到导航栏下面
                bottom: 0,          // 底部永远贴边
                left: 'var(--sidebar-current-width, 240px)', // 左侧永远动态贴合侧边栏的宽度
                right: 0,           // 右侧贴边
                zIndex: 50,         // 保证层级，盖住底部的 footer，但不遮挡头部(通常头部 zIndex 较高)
                backgroundColor: '#fff' // 防止底部原有的 footer 透过来
            }}
        >
            <iframe
                src={iframeSrc}
                style={{
                    width: '100%',
                    height: '100%',
                    border: 'none',
                    display: 'block'
                }}
                title='Token Frame'
                allow='camera;microphone'
            />
        </div>
    ) : (
        <div
            className='flex items-center justify-center bg-white/80'
            style={{
                position: 'fixed',
                top: HEADER_HEIGHT,
                bottom: 0,
                left: 'var(--sidebar-current-width, 240px)',
                right: 0,
                zIndex: 1000
            }}
        >
            <div className='flex flex-col items-center'>
                <Spin size='large' spinning={true} tip={null} />
                <span
                    className='whitespace-nowrap mt-2 text-center'
                    style={{ color: 'var(--semi-color-primary)' }}
                >
          {t('正在跳转...')}
        </span>
            </div>
        </div>
    );
};

export default ChatPage;