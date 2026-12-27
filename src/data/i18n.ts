export type Locale = 'zh' | 'en';
export type DrawerSection = 'products' | 'solutions' | 'docs' | 'pricing';

export interface CopyDictionary {
  metaTitle: string;
  nav: {
    products: string;
    solutions: string;
    docs: string;
    pricing: string;
    login: string;
    onboard: string;
    register: string;
    menuLabel: string;
    closeMenu: string;
  };
  hero: {
    kicker: string;
    headline: string;
    headlineBreak1: string;
    headlineBreak2: string;
    subtitle: string;
    pillars: [string, string, string];
    coverage: [string, string, string];
    paymentsLabel: string;
  };
  card: {
    title: string;
    subtitle: string;
    steps: [string, string, string];
    storeNameLabel: string;
    storeNamePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    urlLabel: string;
    urlPlaceholder: string;
    submit: string;
    noteToken: string;
    noteCompliance: string;
    reviewTitle: string;
    reviewSubtitle: string;
    reviewChecks: [string, string, string];
    reviewRunning: string;
    reviewPassed: string;
    proceedToToken: string;
    editDetails: string;
    readyTitle: string;
    readySubtitle: string;
    tokenLabel: string;
    copy: string;
    copied: string;
    revealToken: string;
    hideToken: string;
    snippetLabel: string;
    resetFlow: string;
    loginTitle: string;
    loginSubtitle: string;
    loginEmailLabel: string;
    loginEmailPlaceholder: string;
    loginPasswordLabel: string;
    loginPasswordPlaceholder: string;
    loginSubmit: string;
    loginSuccessTitle: string;
    loginSuccessBody: string;
    switchToLogin: string;
    switchToOnboard: string;
    langToggleLabel: string;
  };
  errors: {
    storeNameRequired: string;
    storeNameTooShort: string;
    emailRequired: string;
    emailInvalid: string;
    urlRequired: string;
    urlInvalid: string;
    passwordRequired: string;
    passwordTooShort: string;
  };
  drawer: {
    close: string;
    startOnboarding: string;
    sections: Record<
      DrawerSection,
      {
        title: string;
        lead: string;
        items: Array<{ index: string; heading: string; detail: string }>;
        codeTitle?: string;
        calculator?: {
          heading: string;
          rateNote: string;
          inputLabel: string;
          feeLabel: string;
          netLabel: string;
          effectiveLabel: string;
        };
      }
    >;
  };
  footer: {
    copyright: string;
    securityNote: string;
  };
}

export const COPY: Record<Locale, CopyDictionary> = {
  zh: {
    metaTitle: 'Meridian — 全球 Merchant of Record 支付基础设施',
    nav: {
      products: '产品功能',
      solutions: '解决方案',
      docs: '开发者文档',
      pricing: '定价',
      login: '商户登录',
      onboard: '商户入驻',
      register: '免费注册',
      menuLabel: '打开导航菜单',
      closeMenu: '关闭导航菜单',
    },
    hero: {
      kicker: '全球 Merchant of Record 基础设施',
      headline: '让你的数字产品走向全球',
      headlineBreak1: '让你的数字产品',
      headlineBreak2: '走向全球',
      subtitle: '一次接入，管理全球收款、订阅、税务与数字交付。',
      pillars: ['全球本地支付', '税务合规管理', '安全交易基础设施'],
      coverage: ['180+ 国家与地区', '135+ 结算币种', '自动代扣 VAT / 销售税'],
      paymentsLabel: '支持的主流支付方式',
    },
    card: {
      title: '商户入驻',
      subtitle: '只需 3 步，开启全球合规收款',
      steps: ['店铺资料', '平台审核', '开始销售'],
      storeNameLabel: '店铺名称',
      storeNamePlaceholder: '请输入店铺名称',
      emailLabel: '联系邮箱',
      emailPlaceholder: '请输入联系邮箱',
      urlLabel: '店铺网址',
      urlPlaceholder: '请输入店铺网址（如：https://yourstore.com）',
      submit: '提交审核',
      noteToken: '审核通过后，我们将为您生成一次性商户 Token，用于安全接入 Meridian。',
      noteCompliance: '自动处理全球 VAT / 销售税 · PCI-DSS 金融级安全认证',
      reviewTitle: '正在核验店铺资料',
      reviewSubtitle: '自动预审通常在数秒内完成，请核对您的入驻信息。',
      reviewChecks: ['域名归属与 HTTPS 证书校验', '数字商品类目合规预审', '全球税务主体与结算路由匹配'],
      reviewRunning: '核验中',
      reviewPassed: '已通过',
      proceedToToken: '获取接入 Token',
      editDetails: '返回修改',
      readyTitle: '入驻已就绪',
      readySubtitle: '请妥善保存以下一次性商户 Token，用于初始化您的服务端接入。',
      tokenLabel: '一次性商户 Token',
      copy: '复制',
      copied: '已复制',
      revealToken: '显示完整 Token',
      hideToken: '隐藏 Token',
      snippetLabel: '快速接入示例',
      resetFlow: '提交另一家店铺',
      loginTitle: '商户登录',
      loginSubtitle: '登录 Meridian 控制台，管理全球订单与结算。',
      loginEmailLabel: '工作邮箱',
      loginEmailPlaceholder: 'name@company.com',
      loginPasswordLabel: '密码',
      loginPasswordPlaceholder: '请输入登录密码',
      loginSubmit: '登录控制台',
      loginSuccessTitle: '验证邮件已发送',
      loginSuccessBody: '为保障账户安全，我们已向您的邮箱发送一次性登录确认链接。',
      switchToLogin: '已有账号？登录',
      switchToOnboard: '新商户？申请入驻',
      langToggleLabel: '切换界面语言',
    },
    errors: {
      storeNameRequired: '请输入店铺名称',
      storeNameTooShort: '店铺名称至少需要 2 个字符',
      emailRequired: '请输入联系邮箱',
      emailInvalid: '请输入有效的邮箱地址',
      urlRequired: '请输入店铺网址',
      urlInvalid: '请输入有效的 http/https 网址（如 https://yourstore.com）',
      passwordRequired: '请输入登录密码',
      passwordTooShort: '密码长度至少为 8 位',
    },
    drawer: {
      close: '关闭面板',
      startOnboarding: '立即申请入驻',
      sections: {
        products: {
          title: '产品功能',
          lead: '将收款、计费引擎与全球税务责任收敛至同一套 API，让您专注于产品本身。',
          items: [
            {
              index: '01',
              heading: '全局收银台与本地支付',
              detail: '原生支持 Visa、Mastercard、Apple Pay、PayPal、支付宝与微信支付，按买家所在地区自动匹配币种与语言。',
            },
            {
              index: '02',
              heading: '订阅与用量计费',
              detail: '灵活配置周期订阅、阶梯席位、免费试用与按量计费，内置智能扣款重试与流失挽回通知。',
            },
            {
              index: '03',
              heading: 'Merchant of Record 税务代管',
              detail: '由 Meridian 作为登记商户承担全球 VAT、GST 与美国各州销售税的计算、代收与申报义务。',
            },
          ],
        },
        solutions: {
          title: '解决方案',
          lead: '专为高客单价与跨区域增长的数字商业团队设计。',
          items: [
            {
              index: '01',
              heading: 'SaaS 与开发者工具',
              detail: '开箱即用的自助客户门户、B2B 合规发票与企业级年付报价单流程。',
            },
            {
              index: '02',
              heading: 'AI 应用与算力产品',
              detail: '支持预付额度包、实时用量扣减与高频风控拦截，降低拒付损耗。',
            },
            {
              index: '03',
              heading: '数字资产与桌面软件',
              detail: '自动签发许可证密钥、安全文件分发链接与跨币种购买力平价定价。',
            },
          ],
        },
        docs: {
          title: '开发者文档',
          lead: '使用单一 SDK 与 Webhook 签名校验，十分钟内完成首次全球收款联调。',
          items: [
            {
              index: '01',
              heading: '创建托管结账会话',
              detail: '通过服务端传入商品价格 ID 与回跳地址，即可生成已含税费计算的本地化结账链接。',
            },
            {
              index: '02',
              heading: '订阅 Webhook 实时通知',
              detail: '监听 order.completed 与 subscription.renewed 事件，驱动许可证签发与权限同步。',
            },
          ],
          codeTitle: '创建结账会话（TypeScript）',
        },
        pricing: {
          title: '透明定价',
          lead: '无月费、无隐藏跨境附加费，仅在每笔成功交易后按固定费率结算。',
          items: [
            {
              index: '01',
              heading: '标准费率 5% + $0.50',
              detail: '包含银行卡通道费、全球税务计算与申报、基础反欺诈拦截及合规电子发票。',
            },
            {
              index: '02',
              heading: '高交易额定制方案',
              detail: '月交易额超过 $100,000 的商户可申请阶梯费率、专属客户经理与定制结算周期。',
            },
          ],
          calculator: {
            heading: '单笔实收估算',
            rateNote: '按标准 MoR 费率 5% + $0.50（USD）计算，不含买家端代收税费。',
            inputLabel: '订单金额（USD）',
            feeLabel: '平台综合费',
            netLabel: '预计实收净额',
            effectiveLabel: '综合有效费率',
          },
        },
      },
    },
    footer: {
      copyright: '© 2026 Meridian Payments',
      securityNote: 'PCI-DSS Level 1 · SOC 2 Type II · GDPR',
    },
  },
  en: {
    metaTitle: 'Meridian — Global Merchant of Record Infrastructure',
    nav: {
      products: 'Products',
      solutions: 'Solutions',
      docs: 'Developers',
      pricing: 'Pricing',
      login: 'Sign in',
      onboard: 'Get started',
      register: 'Get started',
      menuLabel: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      kicker: 'Global Merchant of Record infrastructure',
      headline: 'Take your digital products global',
      headlineBreak1: 'Take your digital',
      headlineBreak2: 'products global',
      subtitle: 'One integration for global payments, subscriptions, tax compliance, and digital delivery.',
      pillars: ['Local payments', 'Tax compliance', 'Secure infrastructure'],
      coverage: ['180+ countries', '135+ currencies', 'Automated VAT & sales tax'],
      paymentsLabel: 'Supported payment methods',
    },
    card: {
      title: 'Merchant onboarding',
      subtitle: 'Start accepting compliant global payments in 3 steps.',
      steps: ['Store details', 'Verification', 'Start selling'],
      storeNameLabel: 'Store name',
      storeNamePlaceholder: 'Enter store name',
      emailLabel: 'Contact email',
      emailPlaceholder: 'you@company.com',
      urlLabel: 'Store URL',
      urlPlaceholder: 'https://yourstore.com',
      submit: 'Submit for review',
      noteToken: 'Once approved, we issue a one-time merchant token to connect securely with Meridian.',
      noteCompliance: 'Automated global VAT & sales tax · PCI-DSS certified security',
      reviewTitle: 'Verifying your store',
      reviewSubtitle: 'Automated pre-screening completes in moments. Review your details below.',
      reviewChecks: [
        'Domain ownership & HTTPS check',
        'Digital product category screening',
        'Tax entity & payout route matching',
      ],
      reviewRunning: 'Checking',
      reviewPassed: 'Passed',
      proceedToToken: 'Issue onboarding token',
      editDetails: 'Edit details',
      readyTitle: 'Ready to integrate',
      readySubtitle: 'Store this one-time merchant token securely to initialize your server SDK.',
      tokenLabel: 'One-time merchant token',
      copy: 'Copy',
      copied: 'Copied',
      revealToken: 'Reveal full token',
      hideToken: 'Hide token',
      snippetLabel: 'Quickstart snippet',
      resetFlow: 'Register another store',
      loginTitle: 'Merchant sign in',
      loginSubtitle: 'Access your Meridian console for orders, tax filings, and payouts.',
      loginEmailLabel: 'Work email',
      loginEmailPlaceholder: 'name@company.com',
      loginPasswordLabel: 'Password',
      loginPasswordPlaceholder: 'Enter your password',
      loginSubmit: 'Sign in',
      loginSuccessTitle: 'Verification link sent',
      loginSuccessBody: 'For account security, we sent a one-time confirmation link to your email.',
      switchToLogin: 'Already registered? Sign in',
      switchToOnboard: 'New merchant? Apply now',
      langToggleLabel: 'Switch interface language',
    },
    errors: {
      storeNameRequired: 'Enter your store name',
      storeNameTooShort: 'Store name must be at least 2 characters',
      emailRequired: 'Enter a contact email',
      emailInvalid: 'Enter a valid email address',
      urlRequired: 'Enter your store URL',
      urlInvalid: 'Enter a valid http or https URL (e.g. https://yourstore.com)',
      passwordRequired: 'Enter your password',
      passwordTooShort: 'Password must be at least 8 characters',
    },
    drawer: {
      close: 'Close panel',
      startOnboarding: 'Start onboarding',
      sections: {
        products: {
          title: 'Products',
          lead: 'Consolidate payments, billing, and global tax liability behind a single API.',
          items: [
            {
              index: '01',
              heading: 'Localized checkout',
              detail: 'Accept Visa, Mastercard, Apple Pay, PayPal, Alipay, and WeChat Pay with automatic currency and language selection.',
            },
            {
              index: '02',
              heading: 'Subscriptions & usage billing',
              detail: 'Run recurring plans, seat tiers, trials, and metered credits with automated retry logic and recovery emails.',
            },
            {
              index: '03',
              heading: 'Merchant of Record tax engine',
              detail: 'Meridian acts as the legal seller—calculating, collecting, and remitting VAT, GST, and US sales tax worldwide.',
            },
          ],
        },
        solutions: {
          title: 'Solutions',
          lead: 'Purpose-built for modern, high-margin digital commerce teams.',
          items: [
            {
              index: '01',
              heading: 'SaaS & developer tools',
              detail: 'Self-serve customer portal, compliant B2B invoices, and annual enterprise quotes out of the box.',
            },
            {
              index: '02',
              heading: 'AI apps & compute platforms',
              detail: 'Prepaid credit wallets, real-time usage metering, and adaptive fraud screening to protect margins.',
            },
            {
              index: '03',
              heading: 'Digital products & desktop apps',
              detail: 'Automated license key generation, signed download delivery, and localized purchasing-power pricing.',
            },
          ],
        },
        docs: {
          title: 'Developers',
          lead: 'Go live in minutes with a typed SDK and verified webhook events.',
          items: [
            {
              index: '01',
              heading: 'Create a checkout session',
              detail: 'Pass a price ID and return URL from your backend to receive a localized, tax-ready checkout link.',
            },
            {
              index: '02',
              heading: 'Subscribe to webhooks',
              detail: 'Listen for order.completed and subscription.renewed events to fulfill licenses and entitlements.',
            },
          ],
          codeTitle: 'Create checkout session (TypeScript)',
        },
        pricing: {
          title: 'Transparent pricing',
          lead: 'No monthly minimums or hidden cross-border fees. Pay only when a transaction succeeds.',
          items: [
            {
              index: '01',
              heading: 'Standard 5% + $0.50',
              detail: 'Includes card processing, global tax calculation and remittance, fraud protection, and compliant invoicing.',
            },
            {
              index: '02',
              heading: 'Volume pricing',
              detail: 'Merchants processing over $100,000 monthly qualify for custom rates, dedicated support, and tailored payout terms.',
            },
          ],
          calculator: {
            heading: 'Net payout estimator',
            rateNote: 'Calculated at 5% + $0.50 USD per transaction, excluding buyer-paid indirect tax.',
            inputLabel: 'Order amount (USD)',
            feeLabel: 'Meridian fee',
            netLabel: 'Estimated net payout',
            effectiveLabel: 'Effective rate',
          },
        },
      },
    },
    footer: {
      copyright: '© 2026 Meridian Payments',
      securityNote: 'PCI-DSS Level 1 · SOC 2 Type II · GDPR',
    },
  },
};
