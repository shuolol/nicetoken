/*
Copyright (C) 2025 QuantumNous

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as
published by the Free Software Foundation, either version 3 of the
License, or (at your option) any later version.
*/

import React, { useContext, useEffect, useState } from 'react';
import {
    Button,
    Typography,
    Input,
    ScrollList,
    ScrollItem,
    Tabs,
    TabPane,
} from '@douyinfe/semi-ui';
import { API, showError, copy, showSuccess } from '../../helpers';
import { useIsMobile } from '../../hooks/common/useIsMobile';
import { API_ENDPOINTS } from '../../constants/common.constant';
import { StatusContext } from '../../context/Status';
import { useActualTheme } from '../../context/Theme';
import { marked } from 'marked';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import {
    IconGithubLogo,
    IconPlay,
    IconCopy,
    IconBox,
    IconShield,
    IconBolt,
    IconCode,
    IconCustomerSupport,
    IconLock,
    IconTickCircle,
    IconClear
} from '@douyinfe/semi-icons';
import { Link } from 'react-router-dom';
import NoticeModal from '../../components/layout/NoticeModal';
import {
    Moonshot, OpenAI, XAI, Zhipu, Volcengine, Cohere, Claude, Gemini,
    Suno, Minimax, Wenxin, Spark, Qingyan, DeepSeek, Qwen, Midjourney,
    Grok, AzureAI, Hunyuan, Xinference,
} from '@lobehub/icons';

const { Text, Title } = Typography;

const Home = () => {
    const { t, i18n } = useTranslation();
    const [statusState] = useContext(StatusContext);
    const actualTheme = useActualTheme(); // 'light' or 'dark'
    const [homePageContentLoaded, setHomePageContentLoaded] = useState(false);
    const [homePageContent, setHomePageContent] = useState('');
    const [noticeVisible, setNoticeVisible] = useState(false);
    const isMobile = useIsMobile();
    const serverAddress = statusState?.status?.server_address || `${window.location.origin}`;
    const endpointItems = API_ENDPOINTS.map((e) => ({ value: e }));
    const [endpointIndex, setEndpointIndex] = useState(0);

    const displayHomePageContent = async () => {
        setHomePageContent(localStorage.getItem('home_page_content') || '');
        const res = await API.get('/api/home_page_content');
        const { success, message, data } = res.data;
        if (success) {
            let content = data;
            if (!data.startsWith('https://')) {
                content = marked.parse(data);
            }
            setHomePageContent(content);
            localStorage.setItem('home_page_content', content);
        } else {
            showError(message);
            setHomePageContent(t('加载首页内容失败...'));
        }
        setHomePageContentLoaded(true);
    };

    const handleCopyBaseURL = async () => {
        const ok = await copy(serverAddress);
        if (ok) {
            showSuccess(t('已复制到剪切板'));
        }
    };

    const handleCopyCode = async (code) => {
        const ok = await copy(code);
        if (ok) {
            showSuccess(t('代码已复制'));
        }
    };

    useEffect(() => {
        const checkNoticeAndShow = async () => {
            const lastCloseDate = localStorage.getItem('notice_close_date');
            const today = new Date().toDateString();
            if (lastCloseDate !== today) {
                try {
                    const res = await API.get('/api/notice');
                    const { success, data } = res.data;
                    if (success && data && data.trim() !== '') {
                        setNoticeVisible(true);
                    }
                } catch (error) {
                    console.error(t('获取公告失败:'), error);
                }
            }
        };
        checkNoticeAndShow();
        displayHomePageContent().then();
    }, []);

    useEffect(() => {
        const timer = setInterval(() => {
            setEndpointIndex((prev) => (prev + 1) % endpointItems.length);
        }, 3000);
        return () => clearInterval(timer);
    }, [endpointItems.length]);

    // 动画配置
    const fadeInUp = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
    };
    const staggerContainer = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
    };

    // 核心优势卡片：多语言适配
    const features = [
        {
            title: t('极速响应与高可用'),
            desc: t('自建全球优选高速节点，企业级负载均衡，保障 API 调用的毫秒级响应与 99.99% 的稳定性。'),
            tag: '99.99%',
            icon: <IconBolt size="extra-large" />,
            lightBg: 'linear-gradient(135deg, #e6ffe6 0%, #f0fdf4 100%)',
            darkBg: 'linear-gradient(135deg, #064e3b 0%, #14532d 100%)',
            colorLight: '#16a34a', colorDark: '#4ade80'
        },
        {
            title: t('一行代码无缝接入'),
            desc: t('100% 兼容 OpenAI 接口规范，无需重构现有代码，只需修改 Base URL 和 API Key 即可。'),
            tag: t('0 代码'),
            icon: <IconCode size="extra-large" />,
            lightBg: 'linear-gradient(135deg, #e0f2fe 0%, #eff6ff 100%)',
            darkBg: 'linear-gradient(135deg, #1e3a8a 0%, #172554 100%)',
            colorLight: '#2563eb', colorDark: '#60a5fa'
        },
        {
            title: t('一站式模型聚合'),
            desc: t('集成涵盖 OpenAI、Claude、Gemini 等 400+ 顶尖大模型，文本、画图、多模态全支持。'),
            tag: '400+',
            icon: <IconBox size="extra-large" />,
            lightBg: 'linear-gradient(135deg, #f3e8ff 0%, #faf5ff 100%)',
            darkBg: 'linear-gradient(135deg, #4c1d95 0%, #3b0764 100%)',
            colorLight: '#9333ea', colorDark: '#c084fc'
        },
        {
            title: t('透明的按量计费'),
            desc: t('拒绝套路与隐藏费用，精确到 Token 的计费面板。极致的性价比，大幅降低研发成本。'),
            tag: '-20%',
            icon: <IconShield size="extra-large" />,
            lightBg: 'linear-gradient(135deg, #ffe4e6 0%, #fef2f2 100%)',
            darkBg: 'linear-gradient(135deg, #7f1d1d 0%, #450a0a 100%)',
            colorLight: '#dc2626', colorDark: '#f87171'
        },
        {
            title: t('7×24 专业支持'),
            desc: t('专业技术团队全天候待命，提供快速响应的工单服务与社群一对一技术指导。'),
            tag: '24/7',
            icon: <IconCustomerSupport size="extra-large" />,
            lightBg: 'linear-gradient(135deg, #ffedd5 0%, #fffbeb 100%)',
            darkBg: 'linear-gradient(135deg, #7c2d12 0%, #431407 100%)',
            colorLight: '#ea580c', colorDark: '#fb923c'
        },
        {
            title: t('企业级数据安全'),
            desc: t('端到端 TLS 1.3 数据加密，严格的数据隔离策略，平台绝不保存任何对话与生成内容。'),
            tag: t('安全'),
            icon: <IconLock size="extra-large" />,
            lightBg: 'linear-gradient(135deg, #ccfbf1 0%, #ecfeff 100%)',
            darkBg: 'linear-gradient(135deg, #164e63 0%, #083344 100%)',
            colorLight: '#0d9488', colorDark: '#22d3ee'
        },
    ];

    const samplePrompt = t('你好，请介绍一下你自己');

    const curlCode = `curl ${serverAddress}/v1/chat/completions \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer sk-YOUR-API-KEY" \\
  -d '{
    "model": "gpt-4o",
    "messages": [
      {"role": "user", "content": "${samplePrompt}"}
    ]
  }'`;

    const pythonCode = `from openai import OpenAI

client = OpenAI(
    api_key="sk-YOUR-API-KEY",
    base_url="${serverAddress}/v1"
)

response = client.chat.completions.create(
    model="gpt-4o",
    messages=[
        {"role": "user", "content": "${samplePrompt}"}
    ]
)

print(response.choices[0].message.content)`;

    const nodeCode = `import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: 'sk-YOUR-API-KEY',
  baseURL: '${serverAddress}/v1',
});

async function main() {
  const chatCompletion = await openai.chat.completions.create({
    messages: [{ role: 'user', content: '${samplePrompt}' }],
    model: 'gpt-4o',
  });
  console.log(chatCompletion.choices[0].message.content);
}

main();`;

    const MacTerminal = ({ code }) => (
        <div style={{ background: '#0d1117', border: '1px solid #30363d', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.2)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px', background: '#161b22', borderBottom: '1px solid #30363d' }}>
                <div style={{ display: 'flex', gap: '8px' }}>
                    <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ff5f56' }}></div>
                    <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ffbd2e' }}></div>
                    <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#27c93f' }}></div>
                </div>
                <Button icon={<IconCopy />} size="small" theme="borderless" style={{ color: '#8b949e' }} onClick={() => handleCopyCode(code)}>
                    {t('复制代码')}
                </Button>
            </div>
            <div style={{ padding: '20px', overflowX: 'auto' }}>
        <pre style={{ margin: 0, color: '#c9d1d9', fontFamily: 'monospace', fontSize: '14px', lineHeight: '1.6' }}>
          <code>{code}</code>
        </pre>
            </div>
        </div>
    );

    return (
        <div className='w-full overflow-x-hidden' style={{ backgroundColor: actualTheme === 'dark' ? '#000' : '#f8fafc' }}>
            <NoticeModal visible={noticeVisible} onClose={() => setNoticeVisible(false)} isMobile={isMobile} />

            {homePageContentLoaded && homePageContent === '' ? (
                <div className='w-full font-sans'>

                    {/* 1. 大气科技感 Hero Section (使用超强的渐变背景) */}
                    <div style={{
                        position: 'relative',
                        width: '100%',
                        padding: '120px 20px 100px',
                        overflow: 'hidden',
                        background: actualTheme === 'dark'
                            ? 'linear-gradient(135deg, #0f172a 0%, #000000 100%)'
                            : 'linear-gradient(180deg, #e0f2fe 0%, #ffffff 100%)'
                    }}>
                        <motion.div initial="hidden" animate="visible" variants={staggerContainer} style={{ maxWidth: '1000px', margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', position: 'relative', zIndex: 10 }}>

                            <motion.div variants={fadeInUp} style={{ marginBottom: '24px' }}>
                                <h1 style={{
                                    fontSize: isMobile ? '40px' : '64px',
                                    fontWeight: '900',
                                    margin: '0',
                                    lineHeight: '1.2',
                                    color: actualTheme === 'dark' ? '#fff' : '#0f172a',
                                    letterSpacing: '-1px'
                                }}>
                                    {t('聚合全网顶尖 AI 模型')} <br className="hidden md:block"/>
                                    <span style={{
                                        background: 'linear-gradient(90deg, #2563eb, #06b6d4)',
                                        WebkitBackgroundClip: 'text',
                                        WebkitTextFillColor: 'transparent'
                                    }}>
                    {t('稳定可靠 · 极致性能')}
                  </span>
                                </h1>
                            </motion.div>

                            <motion.div variants={fadeInUp}>
                                <p style={{ fontSize: isMobile ? '16px' : '20px', color: actualTheme === 'dark' ? '#94a3b8' : '#475569', maxWidth: '700px', margin: '0 auto 40px', lineHeight: '1.8' }}>
                                    {t('企业级专业稳定的 API 分发网关。一次接入，即刻拥有涵盖 OpenAI、Claude、Gemini 等全网数百款大模型能力。')}
                                </p>
                            </motion.div>

                            <motion.div variants={fadeInUp} style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '16px', width: '100%', maxWidth: '600px', marginBottom: '40px' }}>
                                <Input
                                    readonly
                                    value={serverAddress}
                                    size='large'
                                    style={{
                                        flex: 1,
                                        borderRadius: '50px',
                                        padding: '8px 8px 8px 16px',
                                        border: actualTheme === 'dark' ? '1px solid #334155' : '1px solid #cbd5e1',
                                        background: actualTheme === 'dark' ? '#1e293b' : '#fff',
                                        boxShadow: '0 10px 25px rgba(0,0,0,0.05)'
                                    }}
                                    prefix={<span style={{ fontWeight: 'bold', color: actualTheme === 'dark' ? '#94a3b8' : '#64748b', marginRight: '8px', whiteSpace: 'nowrap' }}>Base URL</span>}
                                    suffix={
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            <ScrollList bodyHeight={32} style={{ border: 'unset', boxShadow: 'unset', minWidth: '80px' }}>
                                                <ScrollItem mode='wheel' cycled={true} list={endpointItems} selectedIndex={endpointIndex} onSelect={({ index }) => setEndpointIndex(index)} />
                                            </ScrollList>
                                            <Button theme='solid' style={{ borderRadius: '50px', background: '#3b82f6', color: '#fff', border: 'none' }} onClick={handleCopyBaseURL} icon={<IconCopy />}>
                                                {t('复制')}
                                            </Button>
                                        </div>
                                    }
                                />
                            </motion.div>

                            <motion.div variants={fadeInUp} style={{ display: 'flex', gap: '16px', justifyContent: 'center', width: '100%' }}>
                                <Link to='/console'>
                                    <Button theme='solid' size='large' style={{ borderRadius: '50px', padding: '0 32px', height: '56px', fontSize: '18px', fontWeight: 'bold', background: '#0f172a', color: '#fff', border: 'none', boxShadow: '0 10px 20px rgba(15,23,42,0.2)' }} icon={<IconPlay />}>
                                        {t('一键获取密钥')}
                                    </Button>
                                </Link>
                                <Button size='large' theme='light' style={{ borderRadius: '50px', padding: '0 32px', height: '56px', fontSize: '18px', fontWeight: 'bold', background: actualTheme === 'dark' ? '#334155' : '#fff', color: actualTheme === 'dark' ? '#fff' : '#0f172a', border: actualTheme === 'dark' ? 'none' : '1px solid #cbd5e1' }} onClick={() => window.open('https://docs.nicetoken.shop/', '_blank')}>
                                    {t('开发文档')}
                                </Button>
                            </motion.div>

                            {/* 生态矩阵 */}
                            <motion.div variants={fadeInUp} style={{ marginTop: '80px', width: '100%' }}>
                                <p style={{ fontSize: '14px', fontWeight: 'bold', color: actualTheme === 'dark' ? '#64748b' : '#94a3b8', letterSpacing: '2px', marginBottom: '24px', textTransform: 'uppercase' }}>
                                    {t('完美兼容主流大模型生态')}
                                </p>
                                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: isMobile ? '20px' : '40px', opacity: 0.6, filter: 'grayscale(100%)', transition: 'all 0.3s ease' }}>
                                    <OpenAI size={48} /> <Claude.Color size={48} /> <Gemini.Color size={48} /> <Midjourney size={48} /> <DeepSeek.Color size={48} />
                                </div>
                            </motion.div>

                        </motion.div>
                    </div>

                    {/* 2. 高亮彩色特性卡片 (完美复刻) */}
                    <div style={{ padding: '100px 20px', background: actualTheme === 'dark' ? '#000' : '#fff' }}>
                        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} style={{ textAlign: 'center', marginBottom: '60px' }}>
                                <h2 style={{ fontSize: '36px', fontWeight: 'bold', color: actualTheme === 'dark' ? '#fff' : '#0f172a', marginBottom: '16px' }}>{t('为什么选择 NiceToken？')}</h2>
                                <p style={{ fontSize: '18px', color: actualTheme === 'dark' ? '#94a3b8' : '#64748b' }}>{t('专为极客与企业打造的生产级 AI 接口分发网络')}</p>
                            </motion.div>

                            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
                                {features.map((item, idx) => (
                                    <motion.div key={idx} variants={fadeInUp} style={{
                                        position: 'relative',
                                        borderRadius: '24px',
                                        overflow: 'hidden',
                                        background: actualTheme === 'dark' ? item.darkBg : item.lightBg,
                                        border: actualTheme === 'dark' ? '1px solid rgba(255,255,255,0.05)' : '1px solid rgba(0,0,0,0.05)',
                                        padding: '32px',
                                        boxShadow: '0 10px 30px rgba(0,0,0,0.03)',
                                        transition: 'transform 0.3s ease'
                                    }}>
                                        <div style={{ position: 'relative', zIndex: 10 }}>
                                            <div style={{
                                                width: '56px', height: '56px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px',
                                                background: actualTheme === 'dark' ? 'rgba(0,0,0,0.3)' : 'rgba(255,255,255,0.6)',
                                                color: actualTheme === 'dark' ? item.colorDark : item.colorLight,
                                                boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
                                            }}>
                                                {item.icon}
                                            </div>
                                            <h3 style={{ fontSize: '22px', fontWeight: 'bold', marginBottom: '12px', color: actualTheme === 'dark' ? '#fff' : '#0f172a' }}>{item.title}</h3>
                                            <p style={{ fontSize: '15px', lineHeight: '1.6', color: actualTheme === 'dark' ? '#cbd5e1' : '#475569', minHeight: '70px' }}>
                                                {item.desc}
                                            </p>
                                        </div>
                                        <div style={{
                                            position: 'absolute', right: '-10px', bottom: '-20px',
                                            fontSize: '100px', fontWeight: '900', zIndex: 1, pointerEvents: 'none',
                                            color: actualTheme === 'dark' ? item.colorDark : item.colorLight,
                                            opacity: 0.1
                                        }}>
                                            {item.tag}
                                        </div>
                                    </motion.div>
                                ))}
                            </motion.div>
                        </div>
                    </div>

                    {/* 3. 价格对比与极致优惠 */}
                    <div style={{ padding: '100px 20px', background: actualTheme === 'dark' ? '#0f172a' : '#f8fafc' }}>
                        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
                            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} style={{ textAlign: 'center', marginBottom: '60px' }}>
                                <h2 style={{ fontSize: '36px', fontWeight: 'bold', color: actualTheme === 'dark' ? '#fff' : '#0f172a', marginBottom: '16px' }}>{t('透明定价，极致优惠')}</h2>
                                <p style={{ fontSize: '18px', color: actualTheme === 'dark' ? '#94a3b8' : '#64748b' }}>{t('采用与官方一致的按量计费模式。配合固定汇率及大额充值赠送，尽享折上折')}</p>
                            </motion.div>

                            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', gap: '30px', justifyContent: 'center' }}>

                                {/* 官方卡片 */}
                                <motion.div variants={fadeInUp} style={{
                                    flex: 1, background: actualTheme === 'dark' ? '#1e293b' : '#fff', borderRadius: '32px', padding: '40px',
                                    border: actualTheme === 'dark' ? '1px solid #334155' : '1px solid #e2e8f0'
                                }}>
                                    <h3 style={{ fontSize: '24px', fontWeight: 'bold', textAlign: 'center', color: actualTheme === 'dark' ? '#94a3b8' : '#64748b', marginBottom: '40px' }}>{t('官方直接采购')}</h3>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', marginBottom: '40px' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', color: actualTheme === 'dark' ? '#cbd5e1' : '#475569', fontSize: '16px' }}><IconClear style={{ color: '#ef4444' }}/> {t('需海外信用卡 (门槛极高)')}</div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', color: actualTheme === 'dark' ? '#cbd5e1' : '#475569', fontSize: '16px' }}><IconClear style={{ color: '#ef4444' }}/> {t('汇率约 1:7.3 (随市场波动)')}</div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', color: actualTheme === 'dark' ? '#cbd5e1' : '#475569', fontSize: '16px' }}><IconClear style={{ color: '#ef4444' }}/> {t('无任何充值金额赠送或折扣')}</div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', color: actualTheme === 'dark' ? '#cbd5e1' : '#475569', fontSize: '16px' }}><IconClear style={{ color: '#ef4444' }}/> {t('遇到问题只能发邮件极慢回复')}</div>
                                    </div>
                                    <div style={{ background: actualTheme === 'dark' ? '#0f172a' : '#f1f5f9', padding: '24px', borderRadius: '24px', textAlign: 'center' }}>
                                        <p style={{ fontSize: '14px', color: actualTheme === 'dark' ? '#64748b' : '#94a3b8', marginBottom: '8px' }}>{t('综合购买成本 (以 $2.5 为例)')}</p>
                                        <p style={{ fontSize: '32px', fontWeight: 'bold', color: actualTheme === 'dark' ? '#e2e8f0' : '#0f172a', margin: 0 }}>¥18.25</p>
                                    </div>
                                </motion.div>

                                {/* NiceToken 卡片 */}
                                <motion.div variants={fadeInUp} style={{
                                    flex: 1, background: 'linear-gradient(135deg, #2563eb 0%, #4f46e5 100%)', borderRadius: '32px', padding: '40px',
                                    boxShadow: '0 20px 40px rgba(37,99,235,0.3)', position: 'relative', transform: isMobile ? 'none' : 'scale(1.05)', zIndex: 10
                                }}>
                                    <div style={{ position: 'absolute', top: '24px', right: '24px', background: '#fbbf24', color: '#78350f', padding: '6px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold' }}>{t('强烈推荐')}</div>
                                    <h3 style={{ fontSize: '24px', fontWeight: 'bold', textAlign: 'center', color: '#bfdbfe', marginBottom: '40px' }}>{t('通过 NiceToken')}</h3>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', marginBottom: '40px' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', color: '#fff', fontSize: '16px', fontWeight: '500' }}><div style={{ background: 'rgba(255,255,255,0.2)', borderRadius: '50%', padding: '4px' }}><IconTickCircle style={{ color: '#fff' }}/></div> {t('支持微信、支付宝快捷支付')}</div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', color: '#fff', fontSize: '16px', fontWeight: '500' }}><div style={{ background: 'rgba(255,255,255,0.2)', borderRadius: '50%', padding: '4px' }}><IconTickCircle style={{ color: '#fff' }}/></div> {t('固定的 1:7 超低充值专属汇率')}</div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', color: '#fff', fontSize: '16px', fontWeight: '500' }}><div style={{ background: 'rgba(255,255,255,0.2)', borderRadius: '50%', padding: '4px' }}><IconTickCircle style={{ color: '#fff' }}/></div> {t('充值额度最高可享 20% 额外赠送')}</div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', color: '#fff', fontSize: '16px', fontWeight: '500' }}><div style={{ background: 'rgba(255,255,255,0.2)', borderRadius: '50%', padding: '4px' }}><IconTickCircle style={{ color: '#fff' }}/></div> {t('7×24 小时专业工程师社群支持')}</div>
                                    </div>
                                    <div style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.2)', padding: '24px', borderRadius: '24px', textAlign: 'center' }}>
                                        <p style={{ fontSize: '14px', color: '#bfdbfe', marginBottom: '8px' }}>{t('综合购买成本 (以 $2.5 为例)')}</p>
                                        <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#fff', margin: 0 }}>¥14.00 <span style={{ fontSize: '16px', fontWeight: 'normal', color: '#93c5fd', marginLeft: '8px' }}>{t('立省 23%')}</span></p>
                                    </div>
                                </motion.div>

                            </motion.div>
                        </div>
                    </div>

                    {/* 4. 代码接入 */}
                    <div style={{ padding: '100px 20px', background: actualTheme === 'dark' ? '#000' : '#fff' }}>
                        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} style={{ textAlign: 'center', marginBottom: '60px' }}>
                                <h2 style={{ fontSize: '36px', fontWeight: 'bold', color: actualTheme === 'dark' ? '#fff' : '#0f172a', marginBottom: '16px' }}>{t('多语言，全兼容')}</h2>
                                <p style={{ fontSize: '18px', color: actualTheme === 'dark' ? '#94a3b8' : '#64748b' }}>{t('只需修改 Base URL 和 API Key，一行代码无缝接入')}</p>
                            </motion.div>

                            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', gap: '40px', alignItems: 'center' }}>
                                <div style={{ flex: 1, width: '100%' }}>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
                                        <div style={{ display: 'flex', gap: '20px' }}>
                                            <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#dbeafe', color: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0 }}>1</div>
                                            <div>
                                                <h4 style={{ fontSize: '20px', fontWeight: 'bold', color: actualTheme === 'dark' ? '#fff' : '#0f172a', marginBottom: '8px' }}>{t('注册账号')}</h4>
                                                <p style={{ color: actualTheme === 'dark' ? '#94a3b8' : '#475569', fontSize: '15px' }}>{t('仅需邮箱，注册即免费获取测试体验额度。')}</p>
                                            </div>
                                        </div>
                                        <div style={{ display: 'flex', gap: '20px' }}>
                                            <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#dbeafe', color: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0 }}>2</div>
                                            <div>
                                                <h4 style={{ fontSize: '20px', fontWeight: 'bold', color: actualTheme === 'dark' ? '#fff' : '#0f172a', marginBottom: '8px' }}>{t('创建 API 密钥')}</h4>
                                                <p style={{ color: actualTheme === 'dark' ? '#94a3b8' : '#475569', fontSize: '15px' }}>{t('在控制台生成你的专属密钥，可无限制创建。')}</p>
                                            </div>
                                        </div>
                                        <div style={{ display: 'flex', gap: '20px' }}>
                                            <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#dbeafe', color: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0 }}>3</div>
                                            <div>
                                                <h4 style={{ fontSize: '20px', fontWeight: 'bold', color: actualTheme === 'dark' ? '#fff' : '#0f172a', marginBottom: '8px' }}>{t('修改代码配置')}</h4>
                                                <p style={{ color: actualTheme === 'dark' ? '#94a3b8' : '#475569', fontSize: '15px' }}>{t('如右侧代码所示，将官方 URL 替换为网关地址即可。')}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div style={{ flex: 1.5, width: '100%' }}>
                                    <div style={{ background: actualTheme === 'dark' ? '#111' : '#f8fafc', padding: '16px', borderRadius: '24px', border: actualTheme === 'dark' ? '1px solid #333' : '1px solid #e2e8f0' }}>
                                        <Tabs type="card">
                                            <TabPane tab="cURL" itemKey="1">
                                                <MacTerminal code={curlCode} />
                                            </TabPane>
                                            <TabPane tab="Node.js" itemKey="2">
                                                <MacTerminal code={nodeCode} />
                                            </TabPane>
                                            <TabPane tab="Python" itemKey="3">
                                                <MacTerminal code={pythonCode} />
                                            </TabPane>
                                        </Tabs>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>

                </div>
            ) : (
                <div className='overflow-x-hidden w-full'>
                    {homePageContent.startsWith('https://') ? (
                        <iframe src={homePageContent} className='w-full h-screen border-none' />
                    ) : (
                        <div className='mt-[60px]' dangerouslySetInnerHTML={{ __html: homePageContent }} />
                    )}
                </div>
            )}
        </div>
    );
};

export default Home;