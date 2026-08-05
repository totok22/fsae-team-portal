/**
 * 共享配置文件
 * 所有图片链接、轮播图配置等统一管理在此文件中
 * 
 * 注意：内容数据（新闻、赛车、赛事等）已迁移到 Content Collections
 * 详见 content/ 目录和 content.config.ts
 */

import type { ImageUrls, Slide } from '~/types'

// ==================== 图片链接 ====================
export const IMAGE_URLS = {
  // 轮播图
  HERO_0: 'https://img.bitfsae.com/img/20260430184403079.jpg',
  HERO_1: 'https://img.bitfsae.com/img/20260430184403081.jpg',
  HERO_2: 'https://img.bitfsae.com/img/20260430184403082.jpg',
  HERO_3: 'https://img.bitfsae.com/img/20260430184403083.jpg',
  
  // 赞助商大图（旧版，用作后备或展示）
  SPONSORS: 'https://img.bitfsae.com/img/20260430184403084.png',
  
  // 微信公众号
  WECHAT_QRCODE: 'https://img.bitfsae.com/img/20260430184403085.jpg',
  
  // 社交媒体二维码
  SOCIAL_MEDIA_QRCODE: 'https://img.bitfsae.com/img/20260430184403086.jpg',

  // 车队合照
  TEAM_PHOTO: 'https://img.bitfsae.com/img/20260430184403082.jpg',
  
  // 赛车图片
  CAR_E47: 'https://img.bitfsae.com/img/20260430184403087.jpg',
  
  // 动态封面
  NEWS_2025_11_24: 'https://img.bitfsae.com/img/20260430184403088.jpg',
  NEWS_2025_12_11: 'https://img.bitfsae.com/img/20260430184403089.jpg',
  NEWS_2026_01_09: 'https://img.bitfsae.com/img/20260430184403090.jpg',
  NEWS_2026_01_12_1: 'https://img.bitfsae.com/img/20260430184403091.jpg',
} as const satisfies ImageUrls

// ==================== 赞助商列表 ====================
export interface SponsorItem {
  id: number;
  name: string;
  url: string | null;
  image: string;
  whiteBg?: boolean;
  variant?: 'wide' | 'portrait';
}

export interface SponsorTier {
  key: 'marks' | 'premier' | 'core' | 'standard' | 'institutional';
  title: {
    zh: string;
    en: string;
  };
  sponsors: SponsorItem[];
}

export const SPONSOR_TIERS: SponsorTier[] = [
  {
    key: 'marks',
    title: { zh: '顶级标志', en: 'Top Marks' },
    sponsors: [
      { id: 1, name: 'BITFSAE', url: null, image: 'https://img.bitfsae.com/img/20260625225456133.png' },
      { id: 2, name: '北京理工大学', url: 'https://www.bit.edu.cn/', image: 'https://img.bitfsae.com/img/20260430184405654.png' }
    ]
  },
  {
    key: 'premier',
    title: { zh: '顶级合作伙伴', en: 'Premier Partners' },
    sponsors: [
      { id: 3, name: '潍柴 WEICHAI', url: 'https://www.weichai.com/', image: 'https://img.bitfsae.com/img/20260430184405659.png' },
      { id: 4, name: '小米 MI', url: 'https://www.mi.com/', image: 'https://img.bitfsae.com/img/20260430184712728.png' },
      { id: 5, name: 'SMC', url: 'https://www.smc.com.cn/', image: 'https://img.bitfsae.com/img/20260430184405660.png' },
      { id: 6, name: '博格华纳 BORGWARNER', url: 'https://www.borgwarner.com/zh/home', image: 'https://img.bitfsae.com/img/20260625225456138.png' },
      { id: 7, name: '华硕 ASUS', url: 'https://www.asus.com.cn/', image: 'https://img.bitfsae.com/img/20260430184405663.png' },
      { id: 8, name: '安致科技 AGILE', url: null, image: 'https://img.bitfsae.com/img/20260625225456140.png' }
    ]
  },
  {
    key: 'core',
    title: { zh: '核心赞助商', en: 'Core Sponsors' },
    sponsors: [
      { id: 9, name: '同星智能 TOSUN', url: 'https://www.tosunai.com/', image: 'https://img.bitfsae.com/img/20260430184407284.png' },
      { id: 10, name: 'Chroma', url: 'https://www.chromaate.com/', image: 'https://img.bitfsae.com/img/20260430184407282.png' },
      { id: 11, name: '复能科技 FUTURE ENERGY', url: null, image: 'https://img.bitfsae.com/img/20260430184407280.png' },
      { id: 12, name: '多氟多 DFD', url: 'https://www.dfdchem.com/', image: 'https://img.bitfsae.com/img/20260430184407290.png' },
      { id: 13, name: '转子复材 Rotor Composite', url: null, image: 'https://img.bitfsae.com/img/20260430184712723.png' },
      { id: 14, name: '北京超级云计算中心', url: 'https://www.blsc.cn/', image: 'https://img.bitfsae.com/img/20260430184405664.png' },
      { id: 15, name: '铂力特 BLT', url: 'https://www.xa-blt.com/', image: 'https://img.bitfsae.com/img/20260430184405662.png' }
    ]
  },
  {
    key: 'standard',
    title: { zh: '赞助商', en: 'Sponsors' },
    sponsors: [
      { id: 16, name: '科拉斯公司 SC', url: 'http://www.sino-composite.com/', image: 'https://img.bitfsae.com/img/20260430184405665.png' },
      { id: 17, name: 'YATO 雅图', url: 'https://www.yato-sh.com/', image: 'https://img.bitfsae.com/img/20260430184407285.png' },
      { id: 18, name: 'ONE 车模', url: 'https://www.facebook.com/onemodelcar/', image: 'https://img.bitfsae.com/img/20260727220058738.png', variant: 'wide' },
      { id: 19, name: 'BENDER', url: 'https://www.bender-cn.com/', image: 'https://img.bitfsae.com/img/20260625225456151.png' },
      { id: 20, name: 'ISABELLENHÜTTE', url: 'https://www.isabellenhuette.com/en-us/', image: 'https://img.bitfsae.com/img/20260625225456152.png' },
      { id: 21, name: '美沃 Meiwo', url: 'http://www.meiwocell.com/', image: 'https://img.bitfsae.com/img/20260430184407287.png' },
      { id: 22, name: '金升阳 MORNSUN', url: 'https://www.mornsun.cn/', image: 'https://img.bitfsae.com/img/20260625225456154.png' },
      { id: 23, name: '杰', url: null, image: 'https://img.bitfsae.com/img/20260430184408740.png' },
      { id: 24, name: 'IMK', url: 'http://www.imk.net.cn/', image: 'https://img.bitfsae.com/img/20260430184712727.png' },
      { id: 25, name: '三德明科技', url: null, image: 'https://img.bitfsae.com/img/20260430184712725.png' },
      { id: 26, name: '威贝特 VATER', url: 'http://www.esdtech.cn/', image: 'https://img.bitfsae.com/img/20260430184712726.png' },
      { id: 27, name: '华海科技', url: 'https://www.huahtc.com/', image: 'https://img.bitfsae.com/img/20260430184407288.png' },
      { id: 28, name: 'Prof. Zhao', url: null, image: 'https://img.bitfsae.com/img/20260727220058740.jpg', variant: 'portrait' },
      { id: 29, name: '正新轮胎 CST', url: 'http://www.csttires.com.cn/', image: 'https://img.bitfsae.com/img/20260727220058741.png' }
    ]
  },
  {
    key: 'institutional',
    title: { zh: '机构支持', en: 'Institutional Support' },
    sponsors: [
      { id: 30, name: '北理工机械与车辆学院', url: 'https://me.bit.edu.cn/', image: 'https://img.bitfsae.com/img/20260430184405657.png' },
      { id: 31, name: '北理工先进结构技术研究院', url: 'http://xjjg.bit.edu.cn/', image: 'https://img.bitfsae.com/img/20260430184712729.png' },
      { id: 32, name: 'BITFSD', url: 'https://www.bitfsd.com/', image: 'https://img.bitfsae.com/img/20260430184405656.png' },
      { id: 33, name: '中国汽车工程学会 SAE', url: 'http://www.sae-china.org/', image: 'https://img.bitfsae.com/img/20260430184405655.png' }
    ]
  }
]

export const SPONSORS_LIST: SponsorItem[] = SPONSOR_TIERS.flatMap((tier) => tier.sponsors)

// ==================== 下载链接 ====================
export const DOWNLOAD_URLS = {
  SPONSORSHIP_MANUAL_2026: 'https://img.bitfsae.com/downloads/BITFSAE_2026_Sponsorship_Manual.pdf',
  SPONSORSHIP_MANUAL_2026_GATEWAY: '/api/downloads/sponsorship-manual',
  TIDOC_CORE_AUTO_GATEWAY: '/api/downloads/tidoc-core'
} as const

// ==================== 轮播图配置 ====================
export const HERO_SLIDES: Slide[] = [
  {
    image: IMAGE_URLS.HERO_0,
    alt: 'BITFSAE 首页轮播图 1'
  },
  {
    image: IMAGE_URLS.HERO_1,
    alt: 'BITFSAE 首页轮播图 2'
  },
  {
    image: IMAGE_URLS.HERO_2,
    alt: '车队合照'
  },
  {
    image: IMAGE_URLS.HERO_3,
    alt: 'BITFSAE 首页轮播图 4'
  }
]
