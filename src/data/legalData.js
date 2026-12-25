export const LAST_UPDATED = 'December 25, 2026';

export const legalDocuments = {
  privacy: {
    id: 'privacy',
    path: '/privacy',
    shortLabel: 'Privacy Policy',
    title: 'Privacy Policy',
    seoTitle: 'Privacy Policy — Kavya Dhengare (k4vy)',
    seoDescription:
      'Privacy Policy for Kavya Dhengare (k4vy) portfolio and technical blog, explaining how minimal visitor data, hosting logs, and third-party links are handled.',
    intro:
      'This Privacy Policy explains how Kavya Dhengare ("I", "me", or "my") collects, uses, and protects information when you visit this portfolio and technical blog website.',
    sections: [
      {
        heading: '1. Information I Collect',
        paragraphs: [
          'This website is primarily an informational portfolio and technical blog. It does not require user accounts, does not process payments, and does not intentionally collect sensitive personal information.',
          'If you choose to contact me directly via email (kavyadhengare2006@gmail.com), I will receive your email address, name (if included), and any message content you voluntarily share.',
        ],
      },
      {
        heading: '2. Automatically Collected Technical Data',
        paragraphs: [
          'Like most websites hosted on Vercel, standard server and edge logs may temporarily record non-personally-identifying technical metadata such as IP address, browser type, device category, referring page, and request timestamps for security, reliability, and performance monitoring.',
        ],
      },
      {
        heading: '3. How Information Is Used',
        paragraphs: [
          'Any information you provide directly via email is used solely to respond to your inquiry, collaboration request, or message. I do not sell, rent, or trade your personal information to third parties.',
        ],
      },
      {
        heading: '4. Third-Party Services & External Links',
        paragraphs: [
          'This site loads fonts from Google Fonts and is hosted on Vercel. It also links to external platforms including GitHub, LinkedIn, and Microsoft Learn / Student Ambassadors.',
          'Once you follow an external link, that third-party website’s own privacy policy governs how your data is collected and processed.',
        ],
      },
      {
        heading: '5. Data Retention & Your Rights',
        paragraphs: [
          'Email correspondence is retained only as long as reasonably necessary to continue our conversation or maintain records. You may request deletion of any personal communication you have sent by emailing me directly.',
        ],
      },
      {
        heading: '6. Changes to This Policy',
        paragraphs: [
          'This Privacy Policy may be updated occasionally to reflect new features (such as analytics or contact forms). Updates will be posted on this page with a revised "Last updated" date.',
        ],
      },
    ],
  },

  cookies: {
    id: 'cookies',
    path: '/cookies',
    shortLabel: 'Cookies Policy',
    title: 'Cookies Policy',
    seoTitle: 'Cookies Policy — Kavya Dhengare (k4vy)',
    seoDescription:
      'Cookies Policy for Kavya Dhengare (k4vy) portfolio and technical blog, detailing browser storage, essential preferences, and how to manage cookies.',
    intro:
      'This Cookies Policy explains how this website uses cookies and similar browser storage technologies (such as localStorage) to provide a smooth browsing experience.',
    sections: [
      {
        heading: '1. What Are Cookies & Local Storage?',
        paragraphs: [
          'Cookies are small text files stored in your browser when you visit a website. Local storage is a related browser feature that allows a site to remember simple preferences directly on your device without sending them on every network request.',
        ],
      },
      {
        heading: '2. What This Website Uses',
        paragraphs: [
          'This portfolio does not set advertising cookies, cross-site tracking cookies, or marketing retargeting pixels.',
          'Currently, browser storage is limited to essential client-side preferences:',
        ],
        list: [
          'Essential Preference (k4vy_cookie_consent in localStorage): Remembers whether you accepted or dismissed the cookie notice banner so it does not appear repeatedly.',
          'Hosting & Security: Vercel infrastructure may use strictly necessary technical mechanisms to route traffic reliably and protect against abusive requests.',
        ],
      },
      {
        heading: '3. Third-Party Cookies',
        paragraphs: [
          'External sites linked from this portfolio (such as GitHub, LinkedIn, and Microsoft) may set their own cookies when you visit them. Please review their respective cookie policies for details.',
        ],
      },
      {
        heading: '4. Managing or Disabling Cookies',
        paragraphs: [
          'You can clear or disable cookies and local storage at any time through your browser settings (for example, in Chrome, Edge, Firefox, or Safari under Privacy & Security settings). Disabling storage will not block access to portfolio content or blog articles, though the cookie notice banner may reappear on future visits.',
        ],
      },
      {
        heading: '5. Updates to This Policy',
        paragraphs: [
          'If analytics or additional interactive tools are added in the future, this Cookies Policy will be updated accordingly to reflect any new cookies or storage keys.',
        ],
      },
    ],
  },

  terms: {
    id: 'terms',
    path: '/terms',
    shortLabel: 'Terms & Conditions',
    title: 'Terms and Conditions',
    seoTitle: 'Terms and Conditions — Kavya Dhengare (k4vy)',
    seoDescription:
      'Terms and Conditions governing the use of Kavya Dhengare (k4vy) portfolio, technical blog articles, code snippets, and creative assets.',
    intro:
      'By accessing or using this website, you agree to be bound by these Terms and Conditions. If you disagree with any part of these terms, please do not use the website.',
    sections: [
      {
        heading: '1. Intellectual Property',
        paragraphs: [
          'Unless otherwise stated, all original written content, blog articles, layout design, branding elements, and custom graphics on this website are the intellectual property of Kavya Dhengare.',
          'You may share links to articles or quote brief excerpts with clear attribution and a link back to the original page. Republishing entire articles or claiming original visuals as your own without permission is not permitted.',
        ],
      },
      {
        heading: '2. Code Snippets & Technical Content',
        paragraphs: [
          'Technical blog posts and example code snippets are provided for educational and informational purposes. You are welcome to learn from, test, and adapt the example snippets in your own projects at your own discretion and risk.',
        ],
      },
      {
        heading: '3. Acceptable Use',
        paragraphs: [
          'You agree not to use this website for any unlawful purpose, attempt to interfere with its availability or security, scrape content in a way that degrades service, or impersonate the site owner.',
        ],
      },
      {
        heading: '4. External Links',
        paragraphs: [
          'This site contains links to third-party platforms (such as GitHub, LinkedIn, and Microsoft). I have no control over the content, availability, or practices of external websites and assume no responsibility for them.',
        ],
      },
      {
        heading: '5. Disclaimer & Limitation of Liability',
        paragraphs: [
          'The content on this portfolio and blog is provided "as is" without warranties of any kind, express or implied. While I strive for technical accuracy, I am not liable for any errors, omissions, or damages arising from the use of information or code presented on this site.',
        ],
      },
      {
        heading: '6. Changes to These Terms',
        paragraphs: [
          'These Terms and Conditions may be revised from time to time. Continued use of the website after updates are posted constitutes acceptance of the revised terms.',
        ],
      },
    ],
  },
};
