import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "Tech Study",
  description: "技術学習のナレッジベースへようこそ。クラウド、DevOps、AI などの最新技術トピックを体系的に学習するためのドキュメント集です。",
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'Home', link: '/' }
    ],

    sidebar: [
      {
        text: 'Doc Index',
        items: [
          { 
            text: 'Network', 
            collapsed: true,
            items: [
             { text: 'Overview', link: 'docs/Network/Network.md' },
            ],
          },
          { 
            text: 'Database', 
            collapsed: true,
            items: [
              { text: 'Overview', link: 'docs/Database/Database.md' },
            ],
          },
          { 
            text: 'Languages',
            collapsed: true,
            items: [
              { text: 'Overview', link: 'docs/Languages/Languages.md' },
              { text: 'Java', link: 'docs/Languages/Java.md' },
              { text: 'Python', link: 'docs/Languages/Python.md' },
              { text: 'Apex', link: 'docs/Languages/Apex.md' },
              { text: 'Go', link: 'docs/Languages/Go.md' }
            ],
          },
          { 
            text: 'Cloud', 
            collapsed: true,
            items: [
              { text: 'Overview', link: 'docs/Cloud/Cloud.md' },
              { text: 'AWS', link: 'docs/Cloud/AWS.md' }
            ],
          },
          { 
            text: 'DevOps', 
            collapsed: true,
            items: [
              { text: 'Overview', link: 'docs/DevOps/DevOps.md' },
              { text: 'CI/CD', link: 'docs/DevOps/CICD.md' },
              { text: 'Docker', link: 'docs/DevOps/Docker.md' },
              { text: 'Kubernetes', link: 'docs/DevOps/Kubernetes.md' }
            ],
          },
          { 
            text: 'Security', 
            collapsed: true,
            items: [
              { text: 'Overview', link: 'docs/Security/Security.md' },
              { text: 'AWSSecurity', link: 'docs/Security/AWSSecurity.md' }
            ],
          },
          { 
            text: 'AI', 
            collapsed: true,
            items: [
              { text: 'Overview', link: 'docs/AI/AI.md' }
            ],
          },
          { 
            text: 'UI/UX', 
            collapsed: true,
            items: [
              { text: 'Overview', link: 'docs/UIUX/UIUX.md' }
            ],
          }
        ]
      }
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/pyxudev' }
    ]
  }
})
