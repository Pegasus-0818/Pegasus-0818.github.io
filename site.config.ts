import { defineSiteConfig } from 'valaxy'

export default defineSiteConfig({
  url: 'https://pegasus-0818.github.io/',
  lang: 'zh-CN',
  languages: ['zh-CN'],
  title: '天马要行空的个人主页',
  subtitle: 'Accounting · Shanghai Jiao Tong University',
  description: '',
  author: {
    name: '天马要行空',
    email: '1526717032@qq.com',
    avatar: '/images/avatar.png',
  },
  social: [
    {
      name: '知乎',
      link: 'https://www.zhihu.com/people/hao-32-96',
      icon: 'i-ri-zhihu-line',
      color: '#0084ff',
    },
    {
      name: '洛谷',
      link: 'https://www.luogu.com.cn/user/184121',
      icon: 'i-ri-code-s-slash-line',
      color: '#4b91e2',
    },
    {
      name: 'Email',
      link: 'mailto:1526717032@qq.com',
      icon: 'i-ri-mail-line',
      color: '#A67C52',
    },
  ],
  timezone: 'Asia/Shanghai',
  frontmatter: {
    time_warning: false,
  },
  search: {
    enable: true,
  },
  mediumZoom: {
    enable: true,
  },
})
